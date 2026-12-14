const steps = [
  { icon: "🏠", title: "Home kitchen", text: "One small oven and a family recipe." },
  { icon: "💛", title: "Happy neighbours", text: "They kept coming back for more." },
  { icon: "🧁", title: "Our bakery", text: "Mixed by hand, baked fresh daily." },
];

export default function About() {
  return (
    <section id="about" className="bg-[#FFD9E4] px-4 py-20 text-[#5A1F48]">
      <div className="relative mx-auto max-w-3xl -rotate-1 rounded-[2rem] bg-[#FFFDF6] px-6 py-12 text-center shadow-xl md:px-12">
        <span className="absolute -top-4 left-1/2 h-8 w-32 -translate-x-1/2 rotate-2 bg-[#FFE08A]/80" />

        <span className="absolute -top-6 -right-2 rounded-full bg-[#E83E74] px-4 py-3 font-bold text-white shadow-lg motion-safe:animate-wiggle">
          Since 2019
        </span>

        <h2 className="text-4xl font-extrabold md:text-5xl">
          Our <span className="text-[#E83E74]">story</span>
        </h2>
        <p className="mt-5 text-lg">
          Golden Crumb began in Mama Ade's home kitchen. What started as bread
          for the family soon became the smell the whole street woke up to.
        </p>

        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {steps.map((step) => (
            <li key={step.title} className="transition hover:-translate-y-2">
              <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#FFEDB3] text-4xl">
                {step.icon}
              </span>
              <h3 className="mt-3 font-bold">{step.title}</h3>
              <p className="mt-1 text-sm">{step.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}