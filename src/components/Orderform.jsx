// import { useState } from "react";
// import { items } from "../data/items";

// export default function OrderForm() {
//   const [itemId, setItemId] = useState(items[0].id);
//   const [quantity, setQuantity] = useState(1);

//   const item = items.find((i) => i.id === itemId);
//   const total = item.price * quantity;

//   function handleSubmit(e) {
//     e.preventDefault();
//     const message = `Hello! I'd like ${quantity} x ${item.name}. Total: ₦${total.toLocaleString()}`;
//     window.open(`https://wa.me/2347033453254?text=${encodeURIComponent(message)}`, "_blank");
//   }

//   const round = "h-12 w-12 rounded-full bg-[#FFE08A] text-2xl font-bold shadow transition hover:scale-110";

//   return (
//     <section id="order" className="bg-[#FFD9E4] px-4 py-20 text-center text-[#5A1F48]">
//       <h2 className="text-4xl font-extrabold md:text-5xl">
//         Fill your <span className="text-[#E83E74]">treat box</span>
//       </h2>

//       <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-lg rounded-[2rem] bg-white p-6 shadow-xl">
//         <p className="font-bold">1. Pick a treat</p>
//         <div className="mt-3 flex flex-wrap justify-center gap-2">
//           {items.map((i) => (
//             <button
//               key={i.id}
//               type="button"
//               onClick={() => setItemId(i.id)}
//               aria-pressed={i.id === itemId}
//               className={`rounded-full border-2 border-[#E83E74] px-4 py-2 transition hover:-translate-y-1 ${
//                 i.id === itemId ? "bg-[#E83E74] text-white" : ""
//               }`}
//             >
//               {i.name}
//             </button>
//           ))}
//         </div>

//         <p className="mt-6 font-bold">2. How many?</p>
//         <div className="mt-3 flex items-center justify-center gap-6">
//           <button type="button" aria-label="Remove one" className={round}
//             onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
//           <span className="w-12 text-3xl font-extrabold">{quantity}</span>
//           <button type="button" aria-label="Add one" className={round}
//             onClick={() => setQuantity(Math.min(50, quantity + 1))}>+</button>
//         </div>

//         <div className="mt-6 border-y-4 border-dashed border-[#FFD9E4] py-4">
//           <p>{quantity} × {item.name}</p>
//           <p className="text-3xl font-extrabold text-[#E83E74]">₦{total.toLocaleString()}</p>
//         </div>

//         <button className="mt-6 w-full rounded-full bg-[#E83E74] py-4 text-lg font-bold text-white shadow-[0_6px_0_#A81F50] transition hover:-translate-y-1">
//           Send my order 💌
//         </button>
//       </form>
//     </section>
//   );
// }

import OrderForm from "../components/Orderform";
import Reveal from "../components/Reveal";

const steps = [
  { icon: "🍰", title: "Fill your box", text: "Choose a treat and how many you'd like." },
  { icon: "💌", title: "Send on WhatsApp", text: "Your order opens in WhatsApp, ready to send." },
  { icon: "✅", title: "We confirm", text: "We reply with a time and the final total." },
  { icon: "🎁", title: "Enjoy it fresh", text: "Pick it up or have it delivered, still warm." },
];

const options = [
  {
    icon: "🛍️",
    title: "Pickup",
    text: "Collect from our shop at 12 Baker’s Close. Free, and usually ready within an hour.",
    color: "bg-[#FFEDB3]",
  },
  {
    icon: "🚚",
    title: "Delivery",
    text: "Nearby areas, same day. The delivery fee depends on distance and is confirmed on WhatsApp.",
    color: "bg-[#D5F0E3]",
  },
  {
    icon: "🎉",
    title: "Party orders",
    text: "Ordering for 20 or more? Message us a day ahead and we'll make a bundle.",
    color: "bg-[#E9DBFF]",
  },
];

const faqs = [
  { q: "How do I pay?", a: "We confirm payment on WhatsApp. Pay on pickup, or by transfer for delivery orders." },
  { q: "Can I change my order?", a: "Yes. Message us on WhatsApp before we start baking and we'll update it." },
  { q: "What if I want a few different treats?", a: "Send one order for each treat, or just tell us the mix in the chat and we'll sort it out." },
  { q: "Do you take allergy requests?", a: "Tell us about any allergies when you order. Our treats may contain wheat, milk, eggs and nuts." },
];

export default function OrderPage() {
  return (
    <div className="text-[#5A1F48]">
      <section className="bg-[#FFD9E4] px-4 py-16 text-center">
        <p className="text-2xl text-[#E83E74]">♥ ✦ ♥</p>
        <h1 className="text-5xl font-extrabold md:text-6xl">
          Let's fill your <span className="text-[#E83E74]">box</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg">
          Pick a treat, choose how many and send it to us. It takes less than a minute.
        </p>
      </section>

      <OrderForm />

      <Reveal>
        <section className="mx-auto max-w-5xl px-4 py-20 text-center">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            How it <span className="text-[#E83E74]">works</span>
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step.title} className="rounded-[2rem] bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:rotate-1">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#FFEDB3] text-3xl">
                  {step.icon}
                </span>
                <p className="mt-3 text-sm font-extrabold text-[#E83E74]">Step {i + 1}</p>
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-1 text-sm">{step.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-[#FFEDB3] px-4 py-20 text-center">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Pickup or <span className="text-[#E83E74]">delivery?</span>
          </h2>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {options.map((option) => (
              <div
                key={option.title}
                className={"rounded-[2rem] border-4 border-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 " + option.color}
              >
                <span className="text-5xl">{option.icon}</span>
                <h3 className="mt-3 text-xl font-bold">{option.title}</h3>
                <p className="mt-2">{option.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs opacity-70">Demo details for this portfolio project.</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-2xl px-4 py-20">
          <h2 className="text-center text-4xl font-extrabold">
            Order <span className="text-[#E83E74]">questions</span>
          </h2>
          <div className="mt-8 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-3xl bg-white p-5 shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold">
                  {faq.q}
                  <span className="text-2xl text-[#E83E74] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-4 pb-20 text-center">
          <div className="mx-auto max-w-3xl rounded-[2rem] bg-[#5A1F48] p-10 text-white shadow-xl">
            <span className="text-6xl motion-safe:animate-bounce">💬</span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#FFE08A]">Something special in mind?</h2>
            <p className="mt-3 text-lg">Custom cakes, party bundles or a question? Just chat with us.</p>
            <a
              href="https://wa.me/2340000000000"
              className="mt-6 inline-block rounded-full bg-[#E83E74] px-6 py-3 font-bold shadow-[0_5px_0_#A81F50] transition hover:-translate-y-1"
            >
              Chat on WhatsApp
            </a>
          </div>
        </section>
      </Reveal>
    </div>
  );
}