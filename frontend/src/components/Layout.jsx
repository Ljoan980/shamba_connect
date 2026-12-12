import { NavLink } from "react-router-dom";
import { useCart } from "../cart";

export default function Layout({ children }) {
  const { count } = useCart();

  return (
    <div className="page">
      <div className="topstrip">All over · Kenya · Prices in Kenyan shillings</div>
      <header className="nav">
        <div className="nav-inner">
          <NavLink to="/" className="brand" end>
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32">
                <path d="M16 4c2 6 2 10 0 15 5-1 10-1 13 2-6 1-10 5-11 10-1-7-5-12-10-14 4-1 6-5 8-13z" />
              </svg>
            </span>
            <span>
              <strong>Shamba Connect</strong>
              <small>Farm fresh in Kenya</small>
            </span>
          </NavLink>
          <nav className="nav-links">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/sell">Sell Your Crop</NavLink>
            <NavLink to="/cart" className="cart-link">
              Cart
              <span className="count">{count}</span>
            </NavLink>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <p>Shamba Connect, your best plug to fresh farm produce.</p>
          <p>Serving people across Kenya</p>
          <p>copyright 2026 LeilaJ</p>
        </div>
      </footer>
    </div>
  );
}
