import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import Sell from "./pages/Sell";
import PayWithMpesa from "./paywithmpesa";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/pay" element={<PayWithMpesa />} />
      </Routes>
    </Layout>
  );
}
