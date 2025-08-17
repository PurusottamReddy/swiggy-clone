import Item from "../components/item";
import biriyani from "/biriyani.png";
import "./home.css";
import Restr from "../components/restaurant";
import Hero from "../components/hero"
function Home() {
  const items = [
    { pic: biriyani, namee: "biriyani" },
    { pic: "north.png", namee: "north-indian" },
    { pic: "south.png", namee: "south-indian" },
    { pic: "roll.png", namee: "roll" },
    { pic: "ice-cream.png", namee: "ice-cream" },
    { pic: "cake.png", namee: "cake" },
    { pic: "momo.png", namee: "momo" },
    { pic: "pizza.png", namee: "pizza" },
    { pic: biriyani, namee: "biriyani" },
    { pic: "north.png", namee: "north-indian" },
    { pic: "south.png", namee: "south" },
    { pic: "roll.png", namee: "roll" },
  ];

  const restaurant = [
    { id: "res1", pic: "pizzahut.avif", name: "pizza hut" },
    { id: "res2", pic: "mysuru-veg.avif", name: "mysuru veg hotel" },
    { id: "res3", pic: "mcdonald.avif", name: "mc donald" },
    { id: "res4", pic: "hotel nandan.avif", name: "hotel nandan" },
    { id: "res5", pic: "mandi.avif", name: "btech mandi wala" },
    { id: "res6", pic: "burger-king.avif", name: "burger king" },
    { id: "res7", pic: "hotelempire.avif", name: "hotel empire" },
    { id: "res8", pic: "cake.avif", name: "patanjali bakery" },
  ];

  const getRating = () => {
    return (Math.random() * 2 + 3).toFixed(1);
  };
  const getTime = () => {
    return Math.floor(Math.random() * 10) + 25;
  };
  const getPrice = () => {
    const price = [99, 199, 49, 59, 79, 139, 89, 69];
    return price[Math.floor(Math.random() * price.length)];
  };

  return (
    <div>
    <div className="whole">
      <h3>What's on your mind</h3>
      <div className="home">
        <div className="top">
          {items.map((item, id) => (
            <Item key={id} image={item.pic} namee={item.namee} />
          ))}
        </div>
      </div>
      <h3>Top Restraurant chains in your Area</h3>
      <div className="rest">
        <div className="bot">
          {restaurant.map((res) => (
            <Restr
              key={res.id}
              id={res.id}
              rest_image={res.pic}
              rest_name={res.name}
              rating={getRating()}
              time={getTime()}
              price={getPrice()}/>
          ))}
        </div>
      </div>
    </div>
    <Hero />
    </div>
  );
}

export default Home;
