import { items } from "../data/items";

const colors = ["bg-butter/40", "bg-berry/15", "bg-leaf/15"];



export default function Menu() {
  return (
    <section id="menu" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="text-3xl font-bold text-plum">Our menu</h2>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <li key={item.id}
            className={`rounded-2xl ${colors[index % colors.length]}
            border border-plum/10 p-6 shadow-md
            transition-all duration-300
            hover:-translate-y-1 hover:shadow-xl`}
          >
            <h3 className="text-xl font-semibold text-plum">{item.name}</h3>
            <p className="mt-2 text-plum/70">{item.description}</p>
            <p className="mt-4 font-bold text-plum">
              ₦{item.price.toLocaleString()}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
