import { useParams} from "react-router-dom";
import { restaurants } from "../data/data";
import "./restrpage.css";
import { useCart } from "../context/CartContext";
import PopUp from "../addons/popup";
import {useState} from "react"
function RestrPage() {
  const { dispatch } = useCart();
  const { id } = useParams();
  const restaurant = restaurants.find((r) => r.id === id);
  if (!restaurant) return <div>Restaurant not found</div>;
  
  const [popUp,setPopup]=useState(false)
  return (
    <div style={{ marginTop: "100px" }}>
      <h3
        className="head-menu"
      >
        {restaurant.name} Menu
      </h3>

      {restaurant.items.map((item) => (
        <div className="menu" key={item.id}>
          <li >
            <div className="left">
              <p style={{ fontWeight: "bold", fontSize: "19px" }}>
                {item.name}
              </p>
              <p>
                <strong>₹{item.price}🏷️</strong>
              </p>
              <p style={{ fontSize: "14px" }}>⭐{item.rating}</p>
              <p>{item.description}</p>
            </div>
            <div className="right">
              <div className="imgcontainer">
                <img src={item.image} alt={item.name} />
                <button
                  id="add"
                  onClick={() =>{
                    dispatch({
                      type: "ADD_TO_CART",
                      payload: { ...item, restName: restaurant.name },
                    }); setPopup(true)}
                  }>
                  ADD
                </button>
               
              </div>
            </div>
          </li>
        </div>
      ))}
       {popUp && <PopUp message="item added to cart" onClose={()=>setPopup(false)}/>}
    </div>
  );
}

export default RestrPage;
