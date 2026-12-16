import { Link } from "react-router";
import Reveal from "../components/Reveal";

const timeline = [
  { year: "2019", icon: "🏠", title: "The home kitchen", text: "Mama Ade bakes bread for her family with one small oven and a recipe from her mother." },
  { year: "2020", icon: "💛", title: "Neighbours come knocking", text: "The smell reaches the whole street, and orders start arriving by word of mouth." },
  { year: "2022", icon: "🏪", title: "Our first shop", text: "The kitchen grows into a bakery with a proper counter and a pink door." },
  { year: "2024", icon: "🚚", title: "Delivery begins", text: "Fresh treats now travel to doors across the city, still warm." },
  { year: "Today", icon: "🧁", title: "Still baking", text: "More treats, more happy customers, and the same hands mixing the dough." },
];

const values = [
  { icon: "🌾", title: "Honest ingredients", text: "Real butter, real flour, nothing we can't pronounce." },
  { icon: "⏰", title: "Fresh every day", text: "If it isn't baked today, it isn't on the shelf." },
  { icon: "🤝", title: "Community first", text: "We buy local and bake for our neighbours." },
  { icon: "💌", title: "Made with love", text: "Every box is packed like a little gift." },
];

const colors = ["bg-[#FFD9E4]", "bg-[#FFEDB3]", "bg-[#D5F0E3]", "bg-[#E9DBFF]"];

export default function AboutPage() {
  return (
    <div className="text-[#5A1F48]">
      <section className="bg-[#FFD9E4] px-4 py-16 text-center">
        <p className="text-2xl text-[#E83E74]">♥ ✦ ♥</p>
        <h1 className="text-5xl font-extrabold md:text-6xl">
          Our <span className="text-[#E83E74]">story</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg">
          Golden Crumb began in Mama Ade's home kitchen. What started as bread for
          the family soon became the smell the whole street woke up to.
        </p>
      </section>

      <Reveal>
        <section className="mx-auto max-w-3xl px-4 py-20">
          <h2 className="text-center text-4xl font-extrabold">
            How we <span className="text-[#E83E74]">grew</span>
          </h2>

          <ol className="relative mt-12 border-l-4 border-dashed border-[#E83E74]/40 pl-8">
            {timeline.map((step) => (
              <li key={step.year} className="relative mb-10 last:mb-0">
                <span className="absolute -left-[3.2rem] grid h-12 w-12 place-items-center rounded-full border-4 border-white bg-[#FFE08A] text-2xl shadow-md">
                  {step.icon}
                </span>
                <div className="rounded-[2rem] bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:rotate-1">
                  <p className="font-extrabold text-[#E83E74]">{step.year}</p>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-1">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-[#FFEDB3] px-4 py-20">
          <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-[auto_1fr]">
            <div className="mx-auto grid h-48 w-48 -rotate-3 place-items-center rounded-full border-8 border-dashed border-white bg-[#FFD9E4] text-8xl shadow-xl transition duration-500 hover:rotate-3 hover:scale-105">
              👩🏾‍🍳
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-extrabold">
                Meet <span className="text-[#E83E74]">Mama Ade</span>
              </h2>
              <p className="mt-4 text-lg">
                Mama Ade has been baking since she was ten, standing on a stool
                beside her grandmother. She still mixes the dough by hand every
                morning, and she'll tell you the secret is patience (and a little
                extra butter).
              </p>
              <p className="mt-4 italic">Imaginary baker, real passion for this portfolio demo.</p>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-5xl px-4 py-20 text-center">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            What we <span className="text-[#E83E74]">believe</span>
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <div
                key={value.title}
                className={"rounded-[2rem] border-4 border-white p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:rotate-1 " + colors[i % colors.length]}
              >
                <span className="text-5xl">{value.icon}</span>
                <h3 className="mt-3 text-xl font-bold">{value.title}</h3>
                <p className="mt-2">{value.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-4 pb-20 text-center">
          <div className="mx-auto max-w-3xl rounded-[2rem] bg-[#5A1F48] p-10 text-white shadow-xl">
            <span className="text-6xl motion-safe:animate-bounce">🥐</span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#FFE08A]">Come taste the story</h2>
            <p className="mt-3 text-lg">Order a treat box or drop by the shop and say hi.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link to="/order" className="rounded-full bg-[#E83E74] px-6 py-3 font-bold shadow-[0_5px_0_#A81F50] transition hover:-translate-y-1">
                Order now
              </Link>
              <Link to="/visit" className="rounded-full border-2 border-[#FFD9E4] px-6 py-3 font-bold transition hover:-translate-y-1 hover:bg-[#FFD9E4] hover:text-[#5A1F48]">
                Visit us
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}