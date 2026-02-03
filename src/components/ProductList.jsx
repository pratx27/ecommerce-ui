import products from "../data/products";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

function ProductList() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

function ProductCard({ product, addToCart }) {
  const [qty, setQty] = useState(1);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h4>{product.name}</h4>
      <p className="price">₹{product.price}</p>

      {/* Quantity Controls */}
      <div className="qty-box">
        <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>−</button>
        <span>{qty}</span>
        <button onClick={() => setQty(qty + 1)}>+</button>
      </div>

      <button onClick={() => addToCart(product, qty)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductList;
