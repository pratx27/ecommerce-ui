import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <div className="navbar">
      <h2 className="logo">ShopClone</h2>

      <input
        className="search"
        type="text"
        placeholder="Search products"
      />

      <div className="cart-count">
        🛒 Cart ({cart.length})
      </div>
    </div>
  );
}

export default Navbar;
