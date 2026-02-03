import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, totalPrice } =
    useContext(CartContext);

  return (
    <div className="cart">
      <h2>Shopping Cart</h2>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <span>
            {item.name} × {item.quantity}
          </span>
          <span>₹{item.price * item.quantity}</span>
          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹{totalPrice}</h3>
    </div>
  );
}

export default Cart;
