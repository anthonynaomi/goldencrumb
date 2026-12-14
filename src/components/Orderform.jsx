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
    window.open(`https://wa.me/2340000000000?text=${encodeURIComponent(message)}`, "_blank");
  }

  const round = "h-12 w-12 rounded-full bg-[#FFE08A] text-2xl font-bold shadow transition hover:scale-110";

  return (
    <section id="order" className="bg-[#FFD9E4] px-4 py-20 text-center text-[#5A1F48]">
      <h2 className="text-4xl font-extrabold md:text-5xl">
        Fill your <span className="text-[#E83E74]">treat box</span>
      </h2>

      <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-lg rounded-[2rem] bg-white p-6 shadow-xl">
        <p className="font-bold">1. Pick a treat</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {items.map((i) => (
            <button
              key={i.id}
              type="button"
              onClick={() => setItemId(i.id)}
              aria-pressed={i.id === itemId}
              className={`rounded-full border-2 border-[#E83E74] px-4 py-2 transition hover:-translate-y-1 ${
                i.id === itemId ? "bg-[#E83E74] text-white" : ""
              }`}
            >
              {i.name}
            </button>
          ))}
        </div>

        <p className="mt-6 font-bold">2. How many?</p>
        <div className="mt-3 flex items-center justify-center gap-6">
          <button type="button" aria-label="Remove one" className={round}
            onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
          <span className="w-12 text-3xl font-extrabold">{quantity}</span>
          <button type="button" aria-label="Add one" className={round}
            onClick={() => setQuantity(Math.min(50, quantity + 1))}>+</button>
        </div>

        <div className="mt-6 border-y-4 border-dashed border-[#FFD9E4] py-4">
          <p>{quantity} × {item.name}</p>
          <p className="text-3xl font-extrabold text-[#E83E74]">₦{total.toLocaleString()}</p>
        </div>

        <button className="mt-6 w-full rounded-full bg-[#E83E74] py-4 text-lg font-bold text-white shadow-[0_6px_0_#A81F50] transition hover:-translate-y-1">
          Send my order 💌
        </button>
      </form>
    </section>
  );
}