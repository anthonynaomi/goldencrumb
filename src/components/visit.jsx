const hours = [
  { days: "Monday to Friday", time: "7am – 7pm" },
  { days: "Saturday", time: "8am – 6pm" },
  { days: "Sunday", time: "Closed" },
];

export default function Visit() {
  return (
    <section id="visit" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="text-3xl font-bold text-plum">Visit us</h2>
      <p className="mt-4 text-plum/80">12 Baker’s Close, Lagos</p>

      <ul className="mt-6 max-w-md">
        {hours.map((item) => (
          <li key={item.days} className="flex justify-between border-b border-plum/10 py-3 text-plum">
            <span>{item.days}</span>
            <span className="font-semibold">{item.time}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}