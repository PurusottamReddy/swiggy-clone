import {NavLink} from "react-router-dom"

function Restr({id,rest_image,rest_name,rating,time,price}){

    
    return(
        <NavLink style={{textDecoration:"none" , color:"rgba(0,0,0)"}} to={`/restaurant/${id}`}>
        <div className="resti">
          <div className="imgcont"><img src={rest_image} alt={rest_name}/> <div className="overlay">ITEMS AT ₹{price}</div></div>  
            <p className="restr-text"><strong>{rest_name}</strong></p>
             <p className="restr-text">⭐ {rating} • {time} mins</p>
        </div>
        </NavLink>
    )
}

export default Restr