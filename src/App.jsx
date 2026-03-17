import { useState, useEffect } from "react";

const tg = window.Telegram?.WebApp;

const products = [
  { id: 1, name: "Krossovka Nike", price: 450000, img: "👟" },
  { id: 2, name: "Futbolka Adidas", price: 180000, img: "👕" },
  { id: 3, name: "Shim Zara", price: 320000, img: "👖" },
];

export default function App() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    tg?.ready();
    tg?.expand();
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  return (
    <div style={{ padding: 16, fontFamily: "sans-serif" }}>
      <h2>🛒 Do'konimiz</h2>

      {products.map((p) => (
        <div key={p.id} style={{
          display: "flex", alignItems: "center", gap: 12,
          padding: 12, border: "1px solid #ddd",
          borderRadius: 8, marginBottom: 8
        }}>
          <span style={{ fontSize: 36 }}>{p.img}</span>
          <div style={{ flex: 1 }}>
            <b>{p.name}</b>
            <p style={{ margin: 0 }}>{p.price.toLocaleString()} so'm</p>
          </div>
          <button
            onClick={() => addToCart(p)}
            style={{
              padding: "8px 14px", background: "#0088cc",
              color: "white", border: "none",
              borderRadius: 6, cursor: "pointer"
            }}
          >
            + Qo'shish
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <div style={{
          marginTop: 16, padding: 12,
          background: "#f0f8ff", borderRadius: 8
        }}>
          <h3>🧺 Savat</h3>
          {cart.map((p) => (
            <p key={p.id}>{p.img} {p.name} × {p.qty} — {(p.price * p.qty).toLocaleString()} so'm</p>
          ))}
          <b>💰 Jami: {total.toLocaleString()} so'm</b>
        </div>
      )}
    </div>
  );
}