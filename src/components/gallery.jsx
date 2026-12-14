import photo1 from "../assets/gallery1.jpg";
import photo2 from "../assets/gallery2.jpg";
import photo3 from "../assets/gallery3.jpg";
import photo4 from "../assets/gallery4.jpg";

const photos = [photo1, photo2, photo3, photo4];
// repeated so the strip is wide enough for big screens
const strip = [...photos, ...photos];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-[#FFEDB3] py-16 text-center text-[#5A1F48]">
      <h2 className="text-4xl font-extrabold md:text-5xl">
        From our <span className="text-[#E83E74]">oven</span>
      </h2>

      <div className="mt-10 overflow-hidden motion-reduce:overflow-x-auto">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-6 py-4 pr-6" aria-hidden={copy === 1}>
              {strip.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={copy === 0 && i < 4 ? "Treats from Golden Crumb" : ""}
                  className="h-64 w-64 rounded-[2rem] border-8 border-white object-cover shadow-lg odd:rotate-2 even:-rotate-2"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}