import { useState } from "react";
import { Link } from "react-router";
import Reveal from "../components/Reveal";
import { items } from "../data/items";

const categoryOf = {
  "Agege bread": "Breads",
  "Meat pie": "Pastries",
  "Sausage roll": "Pastries",
  "Cinnamon roll": "Pastries",
  "Chin chin": "Sweets",
  "Puff puff": "Sweets",
  "Vanilla cupcake": "Sweets",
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

const tabs = ["All", "Breads", "Pastries", "Sweets"];
const colors = ["bg-[#FFD9E4]", "bg-[#FFEDB3]", "bg-[#D5F0E3]"];

const faqs = [
  { q: "How early should I order?", a: "Same-day orders placed before 10am are ready by afternoon. For big orders, give us a day's notice." },
  { q: "Do you deliver?", a: "Yes! Delivery is available nearby, and you can always collect from the shop." },
  { q: "Can I order for a party?", a: "Of course. Send us your numbers on WhatsApp and we'll make you a bundle." },
  { q: "Do you bake custom cakes?", a: "We do. Tell us the flavour, size and date and we'll send a quote." },
];

function TreatCard({ item, color }) {
  const cardClass =
    "group relative w-full rounded-[2rem] border-4 border-white px-6 pt-14 pb-6 text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:rotate-1 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] " +
    color;

  return (
    <li className={cardClass}>
      <span className="absolute -top-9 left-1/2 grid h-20 w-20 -translate-x-1/2 place-items-center rounded-full bg-white text-4xl shadow-md transition group-hover:scale-110 group-hover:rotate-12">
        {icons[item.name] || "🍞"}
      </span>
      <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold">
        {categoryOf[item.name] || "Treats"}
      </span>
      <h3 className="mt-3 text-xl font-bold">{item.name}</h3>
      <p className="mt-2">{item.description}</p>
      <div className="mt-4 flex items-center justify-center gap-3">
        <span className="rounded-full bg-[#E83E74] px-5 py-2 font-bold text-white">
          ₦{item.price.toLocaleString()}
        </span>
        <Link to="/order" className="font-bold underline decoration-wavy underline-offset-4">
          Order
        </Link>
      </div>
    </li>
  );
}

export default function MenuPage() {
  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");

  const shown = items.filter((item) => {
    const matchesTab = tab === "All" || categoryOf[item.name] === tab;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="text-[#5A1F48]">
      <section className="bg-[#FFD9E4] px-4 py-16 text-center">
        <p className="text-2xl text-[#E83E74]">♥ ✦ ♥</p>
        <h1 className="text-5xl font-extrabold md:text-6xl">
          Our <span className="text-[#E83E74]">sweet</span> menu
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg">
          Everything is baked fresh every morning. Pick your favourites and add them to your treat box.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-12 text-center">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for a treat..."
          aria-label="Search the menu"
          className="w-full max-w-md rounded-full border-4 border-white bg-[#FFFDF6] px-6 py-3 shadow-md outline-none focus:border-[#E83E74]"
        />

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {tabs.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setTab(name)}
              aria-pressed={tab === name}
              className={
                "rounded-full border-2 border-[#E83E74] px-5 py-2 font-semibold transition hover:-translate-y-1 " +
                (tab === name ? "bg-[#E83E74] text-white" : "")
              }
            >
              {name}
            </button>
          ))}
        </div>

        <p className="mt-4 text-sm">
          Showing {shown.length} treat{shown.length === 1 ? "" : "s"}
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-14 pb-20">
        {shown.length === 0 ? (
          <p className="text-center text-xl">Nothing matches that yet 🥺 Try another word.</p>
        ) : (
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-14">
            {shown.map((item, index) => (
              <TreatCard key={item.id} item={item} color={colors[index % colors.length]} />
            ))}
          </ul>
        )}
      </section>

      <Reveal>
        <section className="px-4 pb-20">
          <div className="mx-auto grid max-w-4xl items-center gap-6 rounded-[2rem] bg-[#5A1F48] p-10 text-center text-white shadow-xl md:grid-cols-[auto_1fr] md:text-left">
            <span className="text-7xl motion-safe:animate-bounce">🎂</span>
            <div>
              <h2 className="text-3xl font-extrabold text-[#FFE08A]">Dreaming of a custom cake?</h2>
              <p className="mt-2">Birthdays, weddings, graduations. Tell us your idea and we'll bake it.</p>
              <a
                href="https://wa.me/2347033453254"
                className="mt-5 inline-block rounded-full bg-[#E83E74] px-6 py-3 font-bold shadow-[0_5px_0_#A81F50] transition hover:-translate-y-1"
              >
                Chat with us
              </a>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-2xl px-4 pb-24">
          <h2 className="text-center text-4xl font-extrabold">
            Good to <span className="text-[#E83E74]">know</span>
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