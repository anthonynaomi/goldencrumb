import { Link } from "react-router";
import Reveal from "../components/reveal";
import { items } from "../data/items";
import { useCart } from "../context/cart";
import { photos as gallery } from "../data/photos";
import roll from "../assets/roll.png";


const photos = {
  "Agege bread": { src: gallery[0].src },
  "Meat pie": { src: gallery[1].src },
  "Vanilla cupcake": { src: gallery[2].src },
  "Sausage roll": { src: gallery[4].src },
  "Puff puff": { src: gallery[5].src },
  "Chin chin": { src: gallery[6].src },
  "Cinnamon roll": { src: roll, contain: true },
};

const icons = {
  "Agege bread": "🍞",
  "Meat pie": "🥟",
  "Chin chin": "🍪",
  "Puff puff": "🍩",
  "Sausage roll": "🌭",
  "Vanilla cupcake": "🧁",
  "Cinnamon roll": "🥐",
};

const colors = ["bg-[#FFD9E4]", "bg-[#FFEDB3]", "bg-[#D5F0E3]"];

const options = [
  { icon: "🛍️", title: "Pickup", text: "Collect from 12 Baker’s Close. Free, usually ready within an hour.", color: "bg-[#FFEDB3]" },
  { icon: "🚚", title: "Delivery", text: "Nearby areas, same day. Fee confirmed at checkout.", color: "bg-[#D5F0E3]" },
  { icon: "🎉", title: "Party orders", text: "20 or more? Message us a day ahead for a bundle.", color: "bg-[#E9DBFF]" },
];

const faqs = [
  { q: "How do I pay?", a: "At checkout you choose card (demo), bank transfer or pay on pickup. We confirm everything on WhatsApp." },
  { q: "Can I change my order?", a: "Yes. Message us on WhatsApp before we start baking and we'll update it." },
  { q: "Do you take allergy requests?", a: "Add a note at checkout. Our treats may contain wheat, milk, eggs and nuts." },
];

function Stepper({ quantity, id, name }) {
  const { change } = useCart();
  const round = "h-10 w-10 rounded-full bg-white text-xl font-bold shadow transition hover:scale-110";

  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={() => change(id, 1)}
        className="rounded-full bg-[#E83E74] px-5 py-2 font-bold text-white shadow-[0_4px_0_#A81F50] transition hover:-translate-y-1"
      >
        Add to box
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <button type="button" aria-label={"Remove one " + name} className={round} onClick={() => change(id, -1)}>−</button>
      <span className="w-8 text-xl font-extrabold">{quantity}</span>
      <button type="button" aria-label={"Add one " + name} className={round} onClick={() => change(id, 1)}>+</button>
    </div>
  );
}

function CartPanel() {
  const { lines, subtotal, count, change } = useCart();

  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-xl">
      <h2 className="text-2xl font-extrabold">Your treat box 🧺</h2>

      {count === 0 ? (
        <p className="mt-4">Nothing here yet. Tap "Add to box" on a treat you like.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {lines.map(({ item, quantity }) => (
            <li key={item.id} className="flex items-center justify-between gap-2">
              <span>
                <span className="font-bold">{quantity} ×</span> {item.name}
              </span>
              <span className="flex items-center gap-2">
                <span className="font-bold">₦{(item.price * quantity).toLocaleString()}</span>
                <button type="button" aria-label={"Remove all " + item.name} onClick={() => change(item.id, -quantity)} className="text-[#E83E74]">✕</button>
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex justify-between border-t-4 border-dashed border-[#FFD9E4] pt-4 text-xl font-extrabold text-[#E83E74]">
        <span>Subtotal</span>
        <span>₦{subtotal.toLocaleString()}</span>
      </div>

      {count > 0 ? (
        <Link
          to="/checkout"
          className="mt-4 block rounded-full bg-[#E83E74] py-3 text-center font-bold text-white shadow-[0_5px_0_#A81F50] transition hover:-translate-y-1"
        >
          Go to checkout →
        </Link>
      ) : (
        <p className="mt-4 text-center text-sm opacity-70">Checkout opens once you add something.</p>
      )}
    </div>
  );
}

export default function OrderPage() {
  const { cart, count, subtotal } = useCart();

  return (
    <div className="text-[#5A1F48]">
      <section className="bg-[#FFD9E4] px-4 py-16 text-center">
        <p className="text-2xl text-[#E83E74]">♥ ✦ ♥</p>
        <h1 className="text-5xl font-extrabold md:text-6xl">
          The <span className="text-[#E83E74]">treat</span> shop
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg">
          Add as many treats as you like, then head to checkout.
        </p>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 pb-32 lg:grid-cols-[1fr_340px] lg:pb-14">
        <ul className="grid gap-6 sm:grid-cols-2">
          {items.map((item, i) => {
            const photo = photos[item.name];
            const quantity = cart[item.id] || 0;
            return (
              <li
                key={item.id}
                className={"rounded-[2rem] border-4 p-4 shadow-lg transition duration-300 hover:-translate-y-1 " + colors[i % colors.length] + (quantity > 0 ? " border-[#E83E74]" : " border-white")}
              >
                <div className="grid h-44 place-items-center overflow-hidden rounded-3xl bg-white/70">
                  {photo ? (
                    <img
                      src={photo.src}
                      alt={item.name}
                      className={"h-full w-full " + (photo.contain ? "object-contain p-3" : "object-cover")}
                    />
                  ) : (
                    <span className="text-7xl">{icons[item.name] || "🍞"}</span>
                  )}
                </div>
                <h3 className="mt-4 text-xl font-bold">{item.name}</h3>
                <p className="mt-1 text-sm">{item.description}</p>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-xl font-extrabold">₦{item.price.toLocaleString()}</span>
                  <Stepper quantity={quantity} id={item.id} name={item.name} />
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <CartPanel />
          </div>
        </aside>
      </div>

      {/* phone cart bar */}
      {count > 0 && (
        <div className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-between rounded-full bg-[#5A1F48] px-5 py-3 text-white shadow-2xl lg:hidden">
          <span className="font-bold">
            🧺 {count} item{count === 1 ? "" : "s"} · ₦{subtotal.toLocaleString()}
          </span>
          <Link to="/checkout" className="rounded-full bg-[#E83E74] px-5 py-2 font-bold">
            Checkout
          </Link>
        </div>
      )}

      <Reveal>
        <section className="bg-[#FFEDB3] px-4 py-20 text-center">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Pickup or <span className="text-[#E83E74]">delivery?</span>
          </h2>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {options.map((option) => (
              <div key={option.title} className={"rounded-[2rem] border-4 border-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 " + option.color}>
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
    </div>
  );
}