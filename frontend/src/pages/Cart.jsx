import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createOrder, formatKsh } from "../api";
import { useCart } from "../cart";
import CropArt from "../components/CropArt";

export default function Cart() {
  const { items, total, setQuantity, removeItem, clear } = useCart();
  const navigate = useNavigate();
  const [buyerName, setBuyerName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  async function handleCheckout(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const created = await createOrder({
        buyer_name: buyerName,
        phone,
        items: items.map((item) => ({ product: item.id, quantity: item.quantity })),
      });
      setOrder(created);
      const amountToPay = total;
      const phoneToPay = phone;
      clear();
      navigate("/pay", { state: { amount: amountToPay, phone: phoneToPay } });
      setBuyerName("");
      setPhone("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="wrap page-block">
      <p className="eyebrow">Your order</p>
      <h1>Cart</h1>

      {order ? (
        <div className="banner ok" role="status">
          Order #{order.id} is {order.status}. Total {formatKsh(order.total)}. We will use{" "}
          {order.phone} to confirm delivery around Eldoret.
        </div>
      ) : null}

      {items.length === 0 ? (
        <div className="empty">
          <p>Your cart is empty.</p>
          <Link className="btn" to="/">
            Browse produce
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="thumb">
                  {item.image ? <img src={item.image} alt="" /> : <CropArt name={item.name} />}
                </div>
                <div>
                  <h2>{item.name}</h2>
                  <p>
                    {item.farmerName}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  <p className="price">
                    {formatKsh(item.price)} <span>/ {item.unit}</span>
                  </p>
                </div>
                <div className="stepper">
                  <button type="button" onClick={() => setQuantity(item.id, item.quantity - 1)} aria-label={`Reduce ${item.name}`}>
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(item.id, item.quantity + 1)}
                    disabled={item.quantity >= item.stock}
                    aria-label={`Increase ${item.name}`}
                  >
                    +
                  </button>
                </div>
                <strong>{formatKsh(Number(item.price) * item.quantity)}</strong>
                <button type="button" className="text-btn" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <form className="panel" onSubmit={handleCheckout}>
            <h2>Checkout</h2>
            <p className="total-line">
              Total <strong>{formatKsh(total)}</strong>
            </p>
            {error ? (
              <div className="banner error" role="alert">
                {error}
              </div>
            ) : null}
            <label>
              Buyer name
              <input
                value={buyerName}
                onChange={(event) => setBuyerName(event.target.value)}
                required
                placeholder="Amina Wafula"
                autoComplete="name"
              />
            </label>
            <label>
              Phone
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                required
                placeholder="0700 000 000"
                inputMode="tel"
                autoComplete="tel"
              />
            </label>
            <button className="btn" type="submit" disabled={submitting}>
              {submitting ? "Placing order…" : "Place order"}
            </button>
            <p className="fine">
              The order is saved as pending. Stock on the shamba drops by what you buy.
            </p>
          </form>
        </div>
      )}
    </section>
  );
}
