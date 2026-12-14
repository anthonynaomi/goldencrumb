const colors = ["bg-butter/40", "bg-berry/15", "bg-leaf/15"];

const items = [
  {
    id: 1,
    name: "Agege bread",
    price: 1200,
    description: "Soft, stretchy and baked every morning.",
  },
  {
    id: 2,
    name: "Meat pie",
    price: 900,
    description: "Flaky pastry with a rich beef and potato filling.",
  },
  {
    id: 3,
    name: "Chin chin",
    price: 700,
    description: "Crunchy, lightly sweet bites.",
  },
  {
    id: 4,
    name: "Puff puff",
    price: 500,
    description: "Fluffy golden dough balls, served warm.",
  },
  {
    id: 5,
    name: "Sausage roll",
    price: 600,
    description: "Seasoned sausage in buttery pastry.",
  },
  {
    id: 6,
    name: "Vanilla cupcake",
    price: 800,
    description: "Light sponge with creamy frosting.",
  },
];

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
