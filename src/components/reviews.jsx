const reviews = [
  { name: "Tola", text: "The meat pies are always warm and full of filling." },
  { name: "Emeka", text: "My family won't start Saturday without this bread." },
  { name: "Zainab", text: "Ordering on WhatsApp was quick and easy." },
];

export default function Reviews() {
  return (
    <section id="reviews" className="bg-butter/30">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-3xl font-bold text-plum">What customers say</h2>
        <p className="mt-2 text-sm text-plum/70">Sample reviews for this demo site.</p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="rounded-3xl bg-white p-6 shadow-md transition hover:-translate-y-2 hover:shadow-xl"
            >
              <p className="text-berry" aria-label="5 out of 5 stars">★★★★★</p>
              <blockquote className="mt-3 text-plum">{review.text}</blockquote>
              <figcaption className="mt-4 font-semibold text-plum">{review.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}