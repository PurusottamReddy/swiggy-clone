import { useCart } from "../context/CartContext";
import "./cart.css";

function Cart() {
  const { cart, dispatch } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={{ marginTop: "100px", marginBottom: "100px" }}>
      <h2 style={{ textAlign: "center" }}>🛒 Your Cart</h2>
      {cart.length === 0 ? (
        <p style={{ textAlign: "center" }}>Your cart is empty.</p>
      ) : (
        <div className="cart-page">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <h4>{item.name}</h4>
                  <h6 style={{ opacity: "30%" }}>{item.restName}</h6>
                </div>
                <p>Price: ₹{item.price}</p>
                <p>Subtotal: ₹{item.price * item.qty}</p>
                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      dispatch({ type: "DECREMENT", payload: item.id })
                    }
                  >
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button
                    onClick={() =>
                      dispatch({ type: "INCREMENT", payload: item.id })
                    }
                  >
                    +
                  </button>
                  <button
                    onClick={() =>
                      dispatch({ type: "REMOVE", payload: item.id })
                    }
                  >
                    ❌
                  </button>
                </div>
              </div>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
        </div>
      )}
    </div>
  );
}

export default Cart;
