import roll from "../assets/roll.png";

const colors = ["bg-[#FF5C8A]", "bg-[#FFC93C]", "bg-[#5BC0BE]", "bg-[#9B5DE5]"];

export default function Hero() {
  return (
    <section id="hero" className="relative mt-4 overflow-hidden bg-[#FFD9E4] px-5 pt-12 pb-24 text-[#5A1F48]">
      {/* sprinkles */}
      {Array.from({ length: 22 }, (_, i) => (
        <span
          key={i}
          className={`absolute h-4 w-1.5 rounded-full ${colors[i % 4]}`}
          style={{ left: `${(i * 37) % 97}%`, top: `${(i * 53) % 85}%`, rotate: `${i * 67}deg` }}
        />
      ))}

      <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        <div className="text-center md:text-left">
          <h1 className="curvy text-5xl leading-tight md:text-6xl">
            Fresh from our oven to <span className="text-[#E83E74]">your table</span>
          </h1>
          <p className="mt-4 text-lg">
            Soft bread, flaky meat pies and sweet treats, baked every morning.
          </p>
          <a
            href="#order"
            className="mt-8 inline-block rounded-full bg-[#E83E74] px-7 py-4 text-lg font-semibold text-white shadow-[0_6px_0_#A81F50] transition hover:-translate-y-1"
          >
            Order something sweet
          </a>
        </div>

        <div className="relative mx-auto grid aspect-square w-full max-w-md place-items-center">
          <div className="absolute inset-4 rounded-full border-8 border-dashed border-white bg-[#FFE08A]" />
          <div className="relative w-4/5 motion-safe:animate-bob">
            <img
              src={roll}
              alt="Cinnamon roll with icing"
              className="w-full drop-shadow-2xl transition-all duration-700 motion-safe:hover:rotate-360 motion-safe:hover:scale-110"
            />
          </div>
          <span className="absolute top-2 right-0 rounded-full bg-white px-4 py-2 font-bold shadow-lg motion-safe:animate-wiggle">
            Freshly baked!
          </span>
          <span className="absolute top-16 left-0 text-4xl text-[#E83E74] motion-safe:animate-bob">♥</span>
          <span className="absolute bottom-8 left-6 text-4xl text-white motion-safe:animate-bob">✦</span>
        </div>
      </div>

      {/* wavy edge */}
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute -bottom-px left-0 h-12 w-full fill-[#FCF8EF]">
        <path d="M0 60V25Q50 55 100 25T200 25T300 25T400 25T500 25T600 25T700 25T800 25T900 25T1000 25T1100 25T1200 25V60Z" />
      </svg>
    </section>
  );
}