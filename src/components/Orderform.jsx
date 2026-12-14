import { useState } from "react";
import { items } from "../data/items";

export default function OrderForm() {
  const [itemId, setItemId] = useState(items[0].id);
  const [quantity, setQuantity] = useState(1);

  const item = items.find((i) => i.id === itemId);
  const total = item.price * quantity;

  function handleSubmit(e) {
    e.preventDefault();
    const message = `Hello! I'd like ${quantity} x ${item.name}. Total: ₦${total.toLocaleString()}`;
    window.open(`https://wa.me/2347033453254?text=${encodeURIComponent(message)}`, "_blank");
  }

  const field = "mt-1 w-full rounded-xl border border-plum/20 bg-white p-3";

  return (
    <section id="order" className="mx-auto max-w-md px-4 py-16">
      <h2 className="text-3xl font-bold text-plum">Place an order</h2>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-plum">
        <label className="block">
          Item
          <select className={field} value={itemId} onChange={(e) => setItemId(Number(e.target.value))}>
            {items.map((i) => (
              <option key={i.id} value={i.id}>{i.name}</option>
            ))}
          </select>
        </label>

        <label className="block">
          Quantity
          <input type="number" min="1" max="50" required className={field}
            value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
        </label>

        <p className="text-xl font-bold">Total: ₦{total.toLocaleString()}</p>

        <button className="w-full rounded-full bg-berry py-3 font-semibold text-white transition hover:bg-plum">
          Send order on WhatsApp
        </button>
      </form>
    </section>
  );
}