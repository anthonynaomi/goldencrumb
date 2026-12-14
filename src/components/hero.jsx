import roll from "../assets/roll.png";

export default function Hero() {
  return (
    <section id="hero" className="stripes mt-4">
      <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-20">
        <div className="rounded-3xl bg-cream/95 p-6 shadow-lg md:p-8 motion-safe:animate-rise">
          <h1 className="text-4xl font-bold text-plum md:text-5xl">
            Fresh from our oven to your table
          </h1>
          <p className="mt-4 text-lg text-plum">
            Soft bread, flaky meat pies and sweet treats, baked every morning.
          </p>
          <a
            href="#order"
            className="mt-6 inline-block rounded-full bg-plum px-6 py-3 font-semibold text-butter transition hover:bg-berry hover:text-white"
          >
            Order now
          </a>
        </div>

        <div className="motion-safe:animate-spin-in">
          <div className="motion-safe:animate-float">
            <img
              src={roll}
              alt="Cinnamon roll with icing"
              className="mx-auto w-full max-w-md drop-shadow-2xl transition-transform duration-700 motion-safe:hover:rotate-360"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
