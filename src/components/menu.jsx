import { items } from "../data/items";

const colors = ["bg-[#FFD9E4]", "bg-[#FFEDB3]", "bg-[#D5F0E3]"];

const icons = {
  "Agege bread": "🍞",
  "Meat pie": "🥟",
  "Chin chin": "🍪",
  "Puff puff": "🍩",
  "Sausage roll": "🌭",
  "Vanilla cupcake": "🧁",
  "Cinnamon roll": "🥐",
};

export default function Menu() {
  return (
    <section id="menu" className="mx-auto max-w-5xl px-4 py-16 text-center text-[#5A1F48]">
      <p className="text-2xl text-[#E83E74]">♥ ✦ ♥</p>
      <h2 className="text-4xl font-extrabold md:text-5xl">
        Our <span className="text-[#E83E74]">sweet</span> menu
      </h2>
      <p className="mt-3">Pick your favourite treat.</p>

      <ul className="mt-14 flex flex-wrap justify-center gap-x-6 gap-y-14">
        {items.map((item, index) => (
          <li
            key={item.id}
            className={`group relative w-full rounded-[2rem] border-4 border-white px-6 pt-14 pb-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:rotate-1 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] ${colors[index % colors.length]}`}
          >
            <span className="absolute -top-9 left-1/2 grid h-20 w-20 -translate-x-1/2 place-items-center rounded-full bg-white text-4xl shadow-md transition group-hover:scale-110 group-hover:rotate-12">
              {icons[item.name] || "🍞"}
            </span>
            <h3 className="text-xl font-bold">{item.name}</h3>
            <p className="mt-2">{item.description}</p>
            <span className="mt-4 inline-block rounded-full bg-[#E83E74] px-5 py-2 font-bold text-white">
              ₦{item.price.toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}