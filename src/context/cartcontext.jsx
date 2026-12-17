import { useEffect, useState } from "react";
import { items } from "../data/items";
import { CartContext } from "./cart";

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("gc-cart")) || {};
  } catch {
    return {};
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  useEffect(() => {
    try {
      localStorage.setItem("gc-cart", JSON.stringify(cart));
    } catch {
      // storage unavailable, the cart still works for this visit
    }
  }, [cart]);

  function change(id, amount) {
    setCart((prev) => {
      const next = { ...prev };
      const qty = (prev[id] || 0) + amount;
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(qty, 50);
      return next;
    });
  }

  function clear() {
    setCart({});
  }

  const lines = items
    .filter((item) => cart[item.id])
    .map((item) => ({ item, quantity: cart[item.id] }));
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.item.price * line.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, lines, count, subtotal, change, clear }}>
      {children}
    </CartContext.Provider>
  );
}