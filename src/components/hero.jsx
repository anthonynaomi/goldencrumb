import heroImage from "../assets/hero.jpg";


export default function Hero() {
  return (
    <div className="bg-pink-300 motion-safe:transition motion-safe:duration-700 motion-safe:ease-in-out motion-safe:delay-100">
        <section id="hero" className="bg-dough">
      <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="text-4xl font-bold text-plum md:text-6xl">
            Fresh from our oven to your table
          </h1>
          <p className="mt-4 text-lg text-plum/80">
            Soft bread, flaky meat pies and sweet treats, baked every morning.
          </p>
          <a
            href="https://wa.me/2347033453254"
            className="mt-6 inline-block rounded-full bg-plum px-6 py-3 font-semibold text-butter"
          >
            <button className="border-2px bg-pink-300 border-black">Order on WhatsApp</button>
          </a>
        </div>

        <img
          src={heroImage}
          alt="Freshly baked bread from Golden Crumb"
          className="h-72 w-full rounded-3xl object-cover md:h-112 mr-14"
        />
      </div>
    </section>
    </div>
  );
}