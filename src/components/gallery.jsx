import photo1 from "../assets/gallery1.jpg";
import photo2 from "../assets/gallery2.jpg";
import photo3 from "../assets/gallery3.jpg";
import photo4 from "../assets/gallery4.jpg";

const photos = [
  { src: photo1, alt: "Fresh bread loaves" },
  { src: photo2, alt: "Savoury pastries" },
  { src: photo3, alt: "Cupcakes" },
  { src: photo4, alt: "Baker kneading dough" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="text-3xl font-bold text-plum">From our oven</h2>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {photos.map((photo) => (
          <div key={photo.src} className="overflow-hidden rounded-3xl">
            <img
              src={photo.src}
              alt={photo.alt}
              className="h-64 w-full object-cover transition duration-500 hover:scale-110"
            />
          </div>
        ))}
      </div>
    </section>
  );
}