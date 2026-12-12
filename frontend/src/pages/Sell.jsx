import { useState } from "react";
import { Link } from "react-router-dom";
import { createProduct, formatKsh } from "../api";

const EMPTY = {
  farmer_name: "",
  farmer_phone: "",
  farmer_location: "",
  name: "",
  price: "",
  quantity: "",
  unit: "kg",
};

export default function Sell() {
  const [form, setForm] = useState(EMPTY);
  const [image, setImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(null);

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setCreated(null);
    setSubmitting(true);
    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.append(key, value));
    if (image) body.append("image", image);
    try {
      const product = await createProduct(body);
      setCreated(product);
      setForm(EMPTY);
      setImage(null);
      event.target.reset();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="wrap page-block">
      <div className="split">
        <div>
          <p className="eyebrow">For farmers</p>
          <h1>Sell Your Crop</h1>
          <p className="lede">
            List what is ready on your shamba. Buyers around Eldoret see the price in KSh,
            your location, and how much is left.
          </p>
          <ul className="points">
            <li>Use the phone number buyers can call.</li>
            <li>Name the ward or estate, such as Langas or Kapseret.</li>
            <li>A photo helps, and the crop still shows without one.</li>
          </ul>
        </div>

        <form className="panel" onSubmit={handleSubmit}>
          <h2>New listing</h2>
          {error ? (
            <div className="banner error" role="alert">
              {error}
            </div>
          ) : null}
          {created ? (
            <div className="banner ok" role="status">
              {created.name} is listed at {formatKsh(created.price)} per {created.unit}.{" "}
              <Link to="/">View it on the home page</Link>
            </div>
          ) : null}

          <label>
            Your name
            <input
              name="farmer_name"
              value={form.farmer_name}
              onChange={update}
              required
              placeholder="Jane Chebet"
              autoComplete="name"
            />
          </label>
          <label>
            Phone
            <input
              name="farmer_phone"
              value={form.farmer_phone}
              onChange={update}
              required
              placeholder="0712 345 601"
              inputMode="tel"
              autoComplete="tel"
            />
          </label>
          <label>
            Location
            <input
              name="farmer_location"
              value={form.farmer_location}
              onChange={update}
              required
              placeholder="Langas, Eldoret"
            />
          </label>
          <label>
            Crop
            <input
              name="name"
              value={form.name}
              onChange={update}
              required
              placeholder="Maize"
            />
          </label>
          <div className="row-2">
            <label>
              Price (KSh)
              <input
                name="price"
                type="number"
                min="1"
                step="0.01"
                value={form.price}
                onChange={update}
                required
                placeholder="70"
              />
            </label>
            <label>
              Quantity
              <input
                name="quantity"
                type="number"
                min="1"
                step="1"
                value={form.quantity}
                onChange={update}
                required
                placeholder="100"
              />
            </label>
          </div>
          <label>
            Unit
            <select name="unit" value={form.unit} onChange={update}>
              <option value="kg">kg</option>
              <option value="head">head</option>
              <option value="bunch">bunch</option>
              <option value="bag">bag</option>
              <option value="tray">tray</option>
            </select>
          </label>
          <label>
            Photo
            <input
              type="file"
              accept="image/*"
              onChange={(event) => setImage(event.target.files?.[0] || null)}
            />
          </label>
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? "Saving…" : "List this crop"}
          </button>
        </form>
      </div>
    </section>
  );
}
