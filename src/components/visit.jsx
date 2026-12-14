const hours = [
  { days: "Monday to Friday", time: "7am – 7pm" },
  { days: "Saturday", time: "8am – 6pm" },
  { days: "Sunday", time: "Closed" },
];

function isOpenNow() {
  const now = new Date();
  const day = now.getDay(); // 0 is Sunday
  const hour = now.getHours();
  if (day === 0) return false;
  if (day === 6) return hour >= 8 && hour < 18;
  return hour >= 7 && hour < 19;
}

export default function Visit() {
  const open = isOpenNow();

  return (
    <section id="visit" className="px-4 py-20 text-center text-[#5A1F48]">
      <h2 className="text-4xl font-extrabold md:text-5xl">
        Come <span className="text-[#E83E74]">say hi</span>
      </h2>

      <div className="mx-auto mt-10 max-w-md overflow-hidden rounded-[2rem] bg-white shadow-xl">
        {/* awning */}
        <div className="flex">
          {Array.from({ length: 8 }, (_, i) => (
            <span
              key={i}
              className={`h-14 flex-1 rounded-b-full ${i % 2 ? "bg-[#FFD9E4]" : "bg-[#E83E74]"}`}
            />
          ))}
        </div>

        <div className="p-6">
          <span className={`inline-block rounded-full px-4 py-2 font-bold ${open ? "bg-[#D5F0E3]" : "bg-[#FFEDB3]"}`}>
            {open ? "♥ We're open!" : "☾ We're closed"}
          </span>

          <p className="mt-4 text-lg font-semibold">📍 12 Baker’s Close, Lagos</p>

          <ul className="mt-4 text-left">
            {hours.map((item) => (
              <li key={item.days} className="flex justify-between border-b-2 border-dashed border-[#FFD9E4] py-3">
                <span>{item.days}</span>
                <span className="font-bold">{item.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}