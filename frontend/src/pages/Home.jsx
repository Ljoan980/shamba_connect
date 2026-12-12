import { useEffect, useMemo, useState } from "react";
import { fetchProducts } from "../api";
import ProductCard from "../components/ProductCard";

const CROPS = ["All", "Maize", "Potatoes", "Cabbage", "Tomatoes", "Onions"];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [crop, setCrop] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchProducts()
      .then((data) => {
        if (!cancelled) {
          setProducts(data);
          setError("");
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCrop = crop === "All" || product.name.toLowerCase().includes(crop.toLowerCase());
      if (!matchesCrop) return false;
      if (!needle) return true;
      const haystack = [product.name, product.farmer?.name, product.farmer?.location, product.unit]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [products, query, crop]);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">From Local Shambas across Kenya</p>
            <h1>Fresh From Shamba to Your Door</h1>
            <p className="lede">
              Maize, potatoes, cabbage, tomatoes, and onions from farmers in
              Kisumu, Homabay, and across Kenya. Priced in KSh, ready for pickup
              or a call to arrange delivery.
            </p>
            <form
              className="search"
              onSubmit={(event) => event.preventDefault()}
              role="search"
            >
              <label className="sr-only" htmlFor="search">
                Search produce
              </label>
              <input
                id="search"
                type="search"
                placeholder="Search maize, Langas, a farmer's name…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <button type="submit" className="btn">
                Search
              </button>
            </form>
          </div>
          <aside className="board" aria-label="Today's sample prices">
            <p>On the market today</p>
            <ul>
              <li>
                <span>Maize</span>
                <strong>KSh 70 / kg</strong>
              </li>
              <li>
                <span>Potatoes</span>
                <strong>KSh 85 / kg</strong>
              </li>
              <li>
                <span>Cabbage</span>
                <strong>KSh 60 / head</strong>
              </li>
              <li>
                <span>Tomatoes</span>
                <strong>KSh 130 / kg</strong>
              </li>
              <li>
                <span>Onions</span>
                <strong>KSh 100 / kg</strong>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="wrap catalog">
        <div className="catalog-head">
          <h2>On the market today</h2>
          <div className="chips" role="tablist" aria-label="Filter by crop">
            {CROPS.map((item) => (
              <button
                key={item}
                type="button"
                className={item === crop ? "chip active" : "chip"}
                onClick={() => setCrop(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading ? <p className="status">Loading produce from Eldoret…</p> : null}
        {error ? (
          <div className="banner error" role="alert">
            {error}
          </div>
        ) : null}
        {!loading && !error && visible.length === 0 ? (
          <p className="status">No crops match that search. Try maize, tomatoes, or a ward name.</p>
        ) : null}
        <div className="grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
