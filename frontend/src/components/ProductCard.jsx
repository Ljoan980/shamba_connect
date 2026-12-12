import { useState } from "react";
import { formatKsh } from "../api";
import { useCart } from "../cart";
import CropArt from "./CropArt";

export default function ProductCard({ product }) {
  const { addItem, items } = useCart();
  const [note, setNote] = useState("");
  const inCart = items.find((item) => item.id === product.id)?.quantity || 0;
  const soldOut = product.quantity < 1;
  const atLimit = inCart >= product.quantity;

  function handleAdd() {
    if (soldOut || atLimit) {
      setNote(soldOut ? "Sold out" : `Only ${product.quantity} ${product.unit} available`);
      return;
    }
    addItem(product);
    setNote("Added to cart");
  }

  return (
    <article className="card">
      <div className="card-art">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <CropArt name={product.name} />
        )}
        <span className="pill">{product.farmer?.location}</span>
      </div>
      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="farmer">{product.farmer?.name}</p>
        <p className="price">
          {formatKsh(product.price)}
          <span> / {product.unit}</span>
        </p>
        <p className="stock">
          {soldOut ? "Sold out" : `${product.quantity} ${product.unit} available`}
        </p>
        <button type="button" className="btn" onClick={handleAdd} disabled={soldOut}>
          {soldOut ? "Sold out" : "Add to cart"}
        </button>
        {note ? <p className="note">{note}</p> : null}
      </div>
    </article>
  );
}
