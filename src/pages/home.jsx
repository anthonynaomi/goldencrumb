import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import Hero from "../components/hero";
import Reviews from "../components/reviews";
import Reveal from "../components/reveal";
import { items } from "../data/items";

const ticker = ["Fresh bread", "Meat pies", "Cinnamon rolls", "Puff puff", "Cupcakes", "Chin chin"];

const perks = [
  { icon: "🌅", title: "Baked at dawn", text: "Everything is out of the oven before breakfast." },
  { icon: "🤲", title: "Mixed by hand", text: "No shortcuts, just patient hands and family recipes." },
  { icon: "🚚", title: "Fast delivery", text: "Order on WhatsApp and we bring it to your door." },
];

const steps = [
  { n: 1, title: "Pick your treats", text: "Browse the menu and choose your favourites." },
  { n: 2, title: "Send your order", text: "Tap send and WhatsApp opens with your order ready." },
  { n: 3, title: "Enjoy!", text: "Collect it warm, or have it delivered." },
];

const stats = [
  { value: 5000, suffix: "+", label: "Happy customers" },
  { value: items.length, suffix: "", label: "Treats on the menu" },
  { value: 5, suffix: "★", label: "Average rating" },
];

const cardColors = ["bg-[#FFD9E4]", "bg-[#FFEDB3]", "bg-[#D5F0E3]"];

function CountUp({ to, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / 1500, 1);
        setN(Math.round(to * progress));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [to]);

  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

export default function Home() {
  return (
    <div className="text-[#5A1F48]">
      <Hero />

      {/* ticker */}
      <div className="overflow-hidden bg-[#E83E74] py-3 text-white">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {ticker.map((word) => (
                <span key={word} className="px-6 text-lg font-bold whitespace-nowrap">
                  {word} ♥
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* why us */}
      <Reveal>
        <section className="mx-auto max-w-5xl px-4 py-20 text-center">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Why <span className="text-[#E83E74]">Golden Crumb?</span>
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {perks.map((perk) => (
              <div key={perk.title} className="rounded-[2rem] bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:rotate-1">
                <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#FFEDB3] text-4xl">
                  {perk.icon}
                </span>
                <h3 className="mt-4 text-xl font-bold">{perk.title}</h3>
                <p className="mt-2">{perk.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* bestsellers */}
      <Reveal>
        <section className="bg-[#FFD9E4] px-4 py-20 text-center">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Our <span className="text-[#E83E74]">bestsellers</span>
          </h2>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {items.slice(0, 3).map((item, i) => (
              <div key={item.id} className={`rounded-[2rem] border-4 border-white p-6 shadow-lg transition duration-300 hover:-translate-y-2 ${cardColors[i]}`}>
                <h3 className="text-2xl font-bold">{item.name}</h3>
                <p className="mt-2">{item.description}</p>
                <span className="mt-4 inline-block rounded-full bg-[#E83E74] px-5 py-2 font-bold text-white">
                  ₦{item.price.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
          <Link to="/menu" className="mt-10 inline-block rounded-full bg-[#5A1F48] px-7 py-3 font-semibold text-white shadow-[0_6px_0_#2E0F26] transition hover:-translate-y-1">
            See the full menu →
          </Link>
        </section>
      </Reveal>

      {/* how it works */}
      <Reveal>
        <section className="mx-auto max-w-5xl px-4 py-20 text-center">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Ordering is <span className="text-[#E83E74]">easy</span>
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.n}>
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#E83E74] text-2xl font-extrabold text-white shadow-lg">
                  {step.n}
                </span>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2">{step.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* stats */}
      <section className="bg-[#5A1F48] px-4 py-16 text-center text-white">
        <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-5xl font-extrabold text-[#FFE08A]">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs opacity-70">Demo numbers for this portfolio project.</p>
      </section>

      <Reveal><Reviews /></Reveal>

      {/* final call to action */}
      <Reveal>
        <section className="px-4 pb-20 text-center">
          <div className="mx-auto max-w-3xl rounded-[2rem] bg-[#FFE08A] p-10 shadow-xl">
            <h2 className="text-3xl font-extrabold md:text-4xl">Hungry yet?</h2>
            <p className="mt-3 text-lg">Fill your treat box and we'll have it warm and waiting.</p>
            <Link to="/order" className="mt-6 inline-block rounded-full bg-[#E83E74] px-7 py-4 text-lg font-bold text-white shadow-[0_6px_0_#A81F50] transition hover:-translate-y-1">
              Order now 💌
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}