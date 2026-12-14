const reviews = [
  { name: "Tola", face: "👩🏾", text: "The meat pies are always warm and full of filling.", color: "bg-[#FFD9E4]", tail: "bg-[#FFD9E4]", tilt: "-rotate-2" },
  { name: "Emeka", face: "👨🏾", text: "My family won't start Saturday without this bread.", color: "bg-[#FFEDB3]", tail: "bg-[#FFEDB3]", tilt: "rotate-2" },
  { name: "Zainab", face: "🧕🏾", text: "Ordering on WhatsApp was quick and easy.", color: "bg-[#D5F0E3]", tail: "bg-[#D5F0E3]", tilt: "-rotate-1" },
];

export default function Reviews() {
  return (
    <section id="reviews" className="px-4 py-20 text-center text-[#5A1F48]">
      <h2 className="text-4xl font-extrabold md:text-5xl">
        Sweet <span className="text-[#E83E74]">words</span>
      </h2>
      <p className="mt-2 text-sm">Sample reviews for this demo site.</p>

      <div className="mx-auto mt-12 grid max-w-5xl gap-10 md:grid-cols-3">
        {reviews.map((review) => (
          <figure
            key={review.name}
            className={`flex flex-col items-center transition duration-300 hover:rotate-0 hover:scale-105 ${review.tilt}`}
          >
            <blockquote className={`relative w-full flex-1 rounded-[2rem] p-6 shadow-lg ${review.color}`}>
              <p className="text-xl text-[#E83E74]" aria-label="5 out of 5 stars">★★★★★</p>
              <p className="mt-3 text-lg">{review.text}</p>
              {/* bubble tail */}
              <span className={`absolute -bottom-2 left-1/2 h-5 w-5 -translate-x-1/2 rotate-45 ${review.tail}`} />
            </blockquote>

            <figcaption className="mt-6 flex flex-col items-center">
              <span className="grid h-16 w-16 place-items-center rounded-full border-4 border-white bg-[#FFE08A] text-3xl shadow-md">
                {review.face}
              </span>
              <span className="mt-2 font-bold">{review.name}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}