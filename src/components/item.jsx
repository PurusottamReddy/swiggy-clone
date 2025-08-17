
function Item({namee,image}) {
  return (
    <div className="item">
      <img src={image} alt={namee}/>
      <p> {namee}</p>
    </div>
  );
}

export default Item;
