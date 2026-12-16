import { useEffect, useState } from "react";
import { Link } from "react-router";
import Gallery from "../components/Gallery";
import Reveal from "../components/Reveal";
import photo1 from "../assets/gallery1.jpg";
import photo2 from "../assets/gallery2.jpg";
import photo3 from "../assets/gallery3.jpg";
import photo4 from "../assets/gallery4.jpg";
import photo5 from "../assets/gallery5.jpg";
import photo6 from "../assets/gallery6.jpg";
import photo7 from "../assets/gallery7.jpg";
import photo8 from "../assets/gallery8.jpg";
import photo9 from "../assets/gallery9.jpg";
import photo10 from "../assets/gallery10.jpg";


const photos = [
  { src: photo1, title: "Fresh out of the oven", note: "Golden loaves cooling on the rack." },
  { src: photo2, title: "Flaky and filled", note: "Our pastries, folded by hand." },
  { src: photo3, title: "Sweet little cupcakes", note: "Frosted just before they leave the shop." },
  { src: photo4, title: "Kneading the dough", note: "Every morning starts with flour on our hands." },
  { src: photo5, title: "Decorating the cakes", note: "Hand-painted designs for special occasions." },
  { src: photo6, title: "The morning routine", note: "Starting the day with fresh ingredients." },
  { src: photo7, title: "Behind the scenes", note: "Our team at work in the kitchen." },
  { src: photo8, title: "Customer favorites", note: "The most popular items on our menu." },
  { src: photo9, title: "Seasonal delights", note: "Limited-time offerings for each season." },
  { src: photo10, title: "Celebration treats", note: "Perfect for birthdays and special events." },
];

const tilts = ["-rotate-2", "rotate-2", "rotate-1", "-rotate-1"];

export default function GalleryPage() {
  const [selected, setSelected] = useState(null);

  // close the enlarged photo with the Escape key
  useEffect(() => {
    if (selected === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const current = selected === null ? null : photos[selected];

  return (
    <div className="text-[#5A1F48]">
      <section className="bg-[#FFD9E4] px-4 py-16 text-center">
        <p className="text-2xl text-[#E83E74]">♥ ✦ ♥</p>
        <h1 className="text-5xl font-extrabold md:text-6xl">
          Treat your <span className="text-[#E83E74]">eyes</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg">
          A peek inside our kitchen and our display. Tap any photo to see it up close.
        </p>
      </section>

      <Gallery />

      <Reveal>
        <section className="mx-auto max-w-5xl px-4 py-20 text-center">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Snapshot <span className="text-[#E83E74]">album</span>
          </h2>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {photos.map((photo, i) => (
              <button
                key={photo.title}
                type="button"
                onClick={() => setSelected(i)}
                aria-label={"Enlarge photo: " + photo.title}
                className={"group rounded-[2rem] bg-white p-4 pb-6 text-left shadow-lg transition duration-300 hover:rotate-0 hover:-translate-y-2 hover:shadow-2xl " + tilts[i % tilts.length]}
              >
                <div className="overflow-hidden rounded-3xl">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <p className="mt-4 text-xl font-bold">{photo.title}</p>
                <p className="text-sm">{photo.note}</p>
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-[#FFEDB3] px-4 py-20 text-center">
          <h2 className="text-4xl font-extrabold">
            Follow the <span className="text-[#E83E74]">crumbs</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg">
            New bakes, behind-the-scenes and special offers. Say hi on social media.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {["Instagram", "TikTok", "WhatsApp"].map((name) => (
              <span
                key={name}
                className="rounded-full bg-white px-6 py-3 font-bold shadow-md transition hover:-translate-y-1 hover:bg-[#E83E74] hover:text-white"
              >
                {name}
              </span>
            ))}
          </div>
          <p className="mt-4 text-xs opacity-70">Demo links for this portfolio project.</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-4 py-20 text-center">
          <h2 className="text-3xl font-extrabold">Made your tummy rumble?</h2>
          <Link
            to="/order"
            className="mt-6 inline-block rounded-full bg-[#E83E74] px-7 py-4 text-lg font-bold text-white shadow-[0_6px_0_#A81F50] transition hover:-translate-y-1"
          >
            Order now 💌
          </Link>
        </section>
      </Reveal>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[60] grid place-items-center bg-[#5A1F48]/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-[2rem] bg-white p-4 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photo"
              className="absolute -top-4 -right-4 h-12 w-12 rounded-full bg-[#E83E74] text-xl font-bold text-white shadow-lg transition hover:scale-110"
            >
              ✕
            </button>
            <img src={current.src} alt={current.title} className="max-h-[70vh] w-full rounded-3xl object-cover" />
            <p className="mt-3 text-center text-xl font-bold">{current.title}</p>
            <div className="mt-3 flex justify-center gap-4">
              <button
                type="button"
                onClick={() => setSelected((selected + photos.length - 1) % photos.length)}
                className="rounded-full bg-[#FFE08A] px-5 py-2 font-bold transition hover:scale-105"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setSelected((selected + 1) % photos.length)}
                className="rounded-full bg-[#FFE08A] px-5 py-2 font-bold transition hover:scale-105"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}