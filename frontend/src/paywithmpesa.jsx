import { useState } from "react";
import { useLocation } from "react-router-dom";

export default function PayWithMpesa() {
  const location = useLocation();
  const [phone, setPhone] = useState(location.state?.phone ||"");
  const [amount, setAmount] = useState(location.state?.amount ||"");
  const [msg, setMsg] = useState("");

  async function payNow() {
    setMsg("Sending... Check your phone!");
    try {
      const res = await fetch("https://shamba_connect.onrender.com/api/pay/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone, amount: amount }),
      });
      const data = await res.json();
      console.log(data);
      setMsg("Request sent! Check your phone for M-Pesa prompt!");
    } catch (e) {
      setMsg("Failed! Is Backend running? Check CORS!");
    }
  }

  return (
    <div style={{ background: "white", padding: 30, borderRadius: 15, maxWidth: 400, margin: "auto", textAlign: "center" }}>
      <h1>🌾 ShambaConnect</h1>
      <p>Pay with M-Pesa</p>
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="2547XXXXXXXX" style={{ width: "90%", padding: 12, margin: 10 }} />
      <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder="Amount" style={{ width: "90%", padding: 12, margin: 10 }} />
      <br />
      <button onClick={payNow} style={{ background: "#4CAF50", color: "white", padding: 15, width: "95%", border: "none", borderRadius: 8, fontSize: 18 }}>
        PAY WITH M-PESA
      </button>
      <p style={{ color: "green", fontWeight: "bold" }}>{msg}</p>
    </div>
  );
}