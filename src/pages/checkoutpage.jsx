import { useState } from "react";
import { Link, useLocation } from "react-router";

const DELIVERY_FEE = 1000;

const payments = [
  { id: "card", icon: "💳", title: "Pay by card", note: "Demo checkout, no real payment" },
  { id: "transfer", icon: "🏦", title: "Bank transfer", note: "We send account details on WhatsApp" },
  { id: "cash", icon: "💵", title: "Pay on pickup or delivery", note: "Cash or transfer when it arrives" },
];

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 text-sm font-semibold text-[#C0204F]">
      {message}
    </p>
  );
}

export default function CheckoutPage() {
  const { state } = useLocation();
  const order = state;

  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "" });
  const [errors, setErrors] = useState({});
  const [delivery, setDelivery] = useState("pickup");
  const [payment, setPayment] = useState("card");
  const [stage, setStage] = useState("form");
  const [ref, setRef] = useState("");

  if (!order) {
    return (
      <section className="px-4 py-24 text-center text-[#5A1F48]">
        <p className="text-6xl">🧺</p>
        <h1 className="mt-4 text-4xl font-extrabold">Your treat box is empty</h1>
        <p className="mt-2">Pick something yummy first, then come back here.</p>
        <Link to="/order" className="mt-6 inline-block rounded-full bg-[#E83E74] px-7 py-3 font-bold text-white shadow-[0_6px_0_#A81F50] transition hover:-translate-y-1">
          Go to the order page
        </Link>
      </section>
    );
  }

  const subtotal = order.item.price * order.quantity;
  const fee = delivery === "delivery" ? DELIVERY_FEE : 0;
  const total = subtotal + fee;

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  function validate() {
    const found = {};
    if (form.name.trim().length < 2) found.name = "Please enter your name.";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 14) found.phone = "Please enter a valid phone number.";
    if (delivery === "delivery" && form.address.trim().length < 8) {
      found.address = "Please enter your full delivery address.";
    }
    return found;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStage("paying");
    setTimeout(() => {
      setRef("GC-" + Math.floor(10000 + Math.random() * 90000));
      setStage("done");
    }, 1800);
  }

  const field =
    "mt-1 w-full rounded-2xl border-4 border-white bg-[#FFFDF6] px-4 py-3 shadow-md outline-none focus:border-[#E83E74]";

  /* ---------- confirmation screen ---------- */
  if (stage === "done") {
    const lines = [
      "Hi Golden Crumb! Order " + ref,
      order.quantity + " x " + order.item.name,
      "Total: ₦" + total.toLocaleString() + (delivery === "delivery" ? " (with delivery)" : " (pickup)"),
      "Name: " + form.name.trim(),
      "Phone: " + form.phone.trim(),
    ];
    if (delivery === "delivery") lines.push("Address: " + form.address.trim());
    if (form.notes.trim()) lines.push("Notes: " + form.notes.trim());
    const whatsapp = "https://wa.me/2340000000000?text=" + encodeURIComponent(lines.join("\n"));

    return (
      <section className="bg-[#FFD9E4] px-4 py-20 text-center text-[#5A1F48]">
        <div className="mx-auto max-w-lg rounded-[2rem] bg-white p-8 shadow-xl">
          <p className="text-7xl motion-safe:animate-bounce">🎉</p>
          <h1 className="mt-4 text-4xl font-extrabold">
            Thank you, <span className="text-[#E83E74]">{form.name.trim().split(" ")[0]}</span>!
          </h1>
          <p className="mt-2">Your order is in. Here's your reference:</p>
          <p className="mt-3 inline-block rounded-full bg-[#FFEDB3] px-6 py-2 text-2xl font-extrabold">{ref}</p>

          <div className="mt-6 rounded-3xl bg-[#FFF8EF] p-5 text-left">
            <p className="font-bold">{order.quantity} × {order.item.name}</p>
            <p>{delivery === "delivery" ? "Delivery to: " + form.address.trim() : "Pickup at 12 Baker’s Close"}</p>
            <p className="mt-2 text-xl font-extrabold text-[#E83E74]">Total: ₦{total.toLocaleString()}</p>
          </div>

          <a href={whatsapp} target="_blank" rel="noreferrer"
            className="mt-6 block rounded-full bg-[#E83E74] py-4 font-bold text-white shadow-[0_6px_0_#A81F50] transition hover:-translate-y-1">
            Send confirmation on WhatsApp
          </a>
          <Link to="/" className="mt-4 inline-block font-bold underline decoration-wavy underline-offset-4">
            Back to home
          </Link>
          <p className="mt-6 text-xs opacity-70">Demo checkout: no payment was taken and nothing was saved.</p>
        </div>
      </section>
    );
  }

  /* ---------- checkout form ---------- */
  const paying = stage === "paying";

  return (
    <div className="text-[#5A1F48]">
      <section className="bg-[#FFD9E4] px-4 py-14 text-center">
        <h1 className="text-5xl font-extrabold">
          Almost <span className="text-[#E83E74]">there</span>
        </h1>
        <p className="mt-2 text-lg">Tell us where to send your treats.</p>
      </section>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-14 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={handleSubmit} noValidate className="space-y-8">
          <div className="rounded-[2rem] bg-[#FFEDB3] p-6 shadow-lg">
            <h2 className="text-2xl font-extrabold">1. Your details</h2>

            <label className="mt-4 block font-bold">
              Full name
              <input type="text" value={form.name} onChange={update("name")} className={field} placeholder="Ada Okafor" autoComplete="name" />
              <FieldError message={errors.name} />
            </label>

            <label className="mt-4 block font-bold">
              Phone number
              <input type="tel" value={form.phone} onChange={update("phone")} className={field} placeholder="0803 000 0000" autoComplete="tel" />
              <FieldError message={errors.phone} />
            </label>
          </div>

          <div className="rounded-[2rem] bg-[#D5F0E3] p-6 shadow-lg">
            <h2 className="text-2xl font-extrabold">2. Pickup or delivery</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { id: "pickup", icon: "🛍️", title: "Pickup", note: "Free, ready in about an hour" },
                { id: "delivery", icon: "🚚", title: "Delivery", note: "₦" + DELIVERY_FEE.toLocaleString() + " demo fee" },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setDelivery(option.id)}
                  aria-pressed={delivery === option.id}
                  className={
                    "rounded-3xl border-4 p-4 text-left transition hover:-translate-y-1 " +
                    (delivery === option.id ? "border-[#E83E74] bg-white" : "border-white bg-white/60")
                  }
                >
                  <span className="text-3xl">{option.icon}</span>
                  <p className="font-bold">{option.title}</p>
                  <p className="text-sm">{option.note}</p>
                </button>
              ))}
            </div>

            {delivery === "delivery" && (
              <label className="mt-4 block font-bold">
                Delivery address
                <textarea rows="3" value={form.address} onChange={update("address")} className={field} placeholder="House number, street, area" autoComplete="street-address" />
                <FieldError message={errors.address} />
              </label>
            )}

            <label className="mt-4 block font-bold">
              Notes (optional)
              <input type="text" value={form.notes} onChange={update("notes")} className={field} placeholder="Gate code, allergies, a birthday message..." />
            </label>
          </div>

          <div className="rounded-[2rem] bg-[#E9DBFF] p-6 shadow-lg">
            <h2 className="text-2xl font-extrabold">3. Payment</h2>
            <div className="mt-4 space-y-3">
              {payments.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPayment(option.id)}
                  aria-pressed={payment === option.id}
                  className={
                    "flex w-full items-center gap-4 rounded-3xl border-4 p-4 text-left transition hover:-translate-y-1 " +
                    (payment === option.id ? "border-[#E83E74] bg-white" : "border-white bg-white/60")
                  }
                >
                  <span className="text-3xl">{option.icon}</span>
                  <span>
                    <span className="block font-bold">{option.title}</span>
                    <span className="block text-sm">{option.note}</span>
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs">This is a demo. No real payment is taken, so please don't enter any card details anywhere.</p>
          </div>

          <button
            disabled={paying}
            className="w-full rounded-full bg-[#E83E74] py-4 text-lg font-bold text-white shadow-[0_6px_0_#A81F50] transition hover:-translate-y-1 disabled:translate-y-0 disabled:opacity-70"
          >
            {paying
              ? "Processing... 🧁"
              : payment === "card"
                ? "Pay ₦" + total.toLocaleString()
                : "Place order · ₦" + total.toLocaleString()}
          </button>
        </form>

        <aside className="h-fit rounded-[2rem] bg-white p-6 shadow-xl lg:sticky lg:top-28">
          <h2 className="text-2xl font-extrabold">Your treat box</h2>
          <div className="mt-4 flex justify-between">
            <span>{order.quantity} × {order.item.name}</span>
            <span className="font-bold">₦{subtotal.toLocaleString()}</span>
          </div>
          <div className="mt-2 flex justify-between">
            <span>{delivery === "delivery" ? "Delivery" : "Pickup"}</span>
            <span className="font-bold">{fee === 0 ? "Free" : "₦" + fee.toLocaleString()}</span>
          </div>
          <div className="mt-4 flex justify-between border-t-4 border-dashed border-[#FFD9E4] pt-4 text-2xl font-extrabold text-[#E83E74]">
            <span>Total</span>
            <span>₦{total.toLocaleString()}</span>
          </div>
          <Link to="/order" className="mt-4 inline-block font-bold underline decoration-wavy underline-offset-4">
            ← Change my order
          </Link>
        </aside>
      </div>
    </div>
  );
}