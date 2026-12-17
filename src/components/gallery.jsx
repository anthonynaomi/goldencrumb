import { photos } from "../data/photo";

export default function Gallery() {
  return (
    <section id="gallery" className="bg-[#FFEDB3] py-16 text-center text-[#5A1F48]">
      <h2 className="text-4xl font-extrabold md:text-5xl">
        From our <span className="text-[#E83E74]">oven</span>
      </h2>

      <div className="mt-10 overflow-hidden">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-6 py-4 pr-6" aria-hidden={copy === 1}>
              {photos.map((photo, i) => (
                <img
                  key={i}
                  src={photo.src}
                  alt={copy === 0 ? photo.title : ""}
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