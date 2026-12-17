import { useState } from "react";
import { Link } from "react-router";
import Visit from "../components/visit";
import Reveal from "../components/reveal";

const tips = [
  { icon: "🚌", title: "By bus", text: "Stop at the Baker’s Close junction. We're a two-minute walk away, look for the pink door." },
  { icon: "🚗", title: "By car", text: "Street parking is available in front of the shop, with more on the next road." },
  { icon: "🛵", title: "By delivery", text: "Can't make it? Order online and we'll bring the treats to you." },
];

const spots = [
  { label: "Golden Crumb", x: "50%", y: "45%", main: true },
  { label: "Bus stop", x: "22%", y: "28%" },
  { label: "Parking", x: "76%", y: "68%" },
];

export default function VisitPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === "" || message.trim().length < 5) {
      setError("Please add your name and a short message.");
      return;
    }
    setError("");
    const text = "Hi Golden Crumb, it's " + name.trim() + ". " + message.trim();
    window.open("https://wa.me/2347033453254?text=" + encodeURIComponent(text), "_blank");
  }

  const field =
    "mt-1 w-full rounded-2xl border-4 border-white bg-[#FFFDF6] px-4 py-3 shadow-md outline-none focus:border-[#E83E74]";

  return (
    <div className="text-[#5A1F48]">
      <section className="bg-[#FFD9E4] px-4 py-16 text-center">
        <p className="text-2xl text-[#E83E74]">♥ ✦ ♥</p>
        <h1 className="text-5xl font-extrabold md:text-6xl">
          Visit our <span className="text-[#E83E74]">shop</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg">
          Come smell the bread, pick your treats and say hello. The kettle is always on.
        </p>
      </section>

      <Visit />

      <Reveal>
        <section className="bg-[#FFEDB3] px-4 py-20 text-center">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Find the <span className="text-[#E83E74]">pink door</span>
          </h2>

          <div className="relative mx-auto mt-10 h-72 max-w-3xl overflow-hidden rounded-[2rem] border-8 border-white bg-[#D5F0E3] shadow-xl">
            {/* roads */}
            <span className="absolute top-1/2 left-0 h-6 w-full -translate-y-1/2 bg-white/80" />
            <span className="absolute top-0 left-1/3 h-full w-6 bg-white/80" />
            <span className="absolute top-0 left-[72%] h-full w-4 rotate-12 bg-white/70" />

            {spots.map((spot) => (
              <div
                key={spot.label}
                className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
                style={{ left: spot.x, top: spot.y }}
              >
                <span className={"block text-4xl " + (spot.main ? "motion-safe:animate-bounce" : "")}>
                  {spot.main ? "📍" : "•"}
                </span>
                <span
                  className={
                    "rounded-full px-3 py-1 text-xs font-bold shadow " +
                    (spot.main ? "bg-[#E83E74] text-white" : "bg-white")
                  }
                >
                  {spot.label}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs opacity-70">Illustrated demo map for this portfolio project.</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-5xl px-4 py-20 text-center">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Getting <span className="text-[#E83E74]">here</span>
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {tips.map((tip) => (
              <div
                key={tip.title}
                className="rounded-[2rem] bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:rotate-1"
              >
                <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#FFD9E4] text-4xl">
                  {tip.icon}
                </span>
                <h3 className="mt-4 text-xl font-bold">{tip.title}</h3>
                <p className="mt-2">{tip.text}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-[#FFD9E4] px-4 py-20 text-center">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Send us a <span className="text-[#E83E74]">note</span>
          </h2>
          <p className="mt-3">Questions, ideas or just saying hi? It opens in WhatsApp.</p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-10 max-w-lg rounded-[2rem] bg-white p-6 text-left shadow-xl"
          >
            <label className="block font-bold">
              Your name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={field}
                placeholder="Ada"
              />
            </label>

            <label className="mt-4 block font-bold">
              Your message
              <textarea
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={field}
                placeholder="Hi! Do you have cinnamon rolls on Sundays?"
              />
            </label>

            {error && (
              <p role="alert" className="mt-3 rounded-2xl bg-[#FFEDB3] px-4 py-2 font-semibold">
                {error}
              </p>
            )}

            <button className="mt-6 w-full rounded-full bg-[#E83E74] py-4 text-lg font-bold text-white shadow-[0_6px_0_#A81F50] transition hover:-translate-y-1">
              Send message 💌
            </button>
          </form>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-4 py-20 text-center">
          <div className="mx-auto max-w-3xl rounded-[2rem] bg-[#5A1F48] p-10 text-white shadow-xl">
            <span className="text-6xl motion-safe:animate-bounce">🧁</span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#FFE08A]">Can't wait to see you!</h2>
            <p className="mt-3 text-lg">Order ahead and your treats will be warm and waiting.</p>
            <Link
              to="/order"
              className="mt-6 inline-block rounded-full bg-[#E83E74] px-6 py-3 font-bold shadow-[0_5px_0_#A81F50] transition hover:-translate-y-1"
            >
              Order ahead
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}