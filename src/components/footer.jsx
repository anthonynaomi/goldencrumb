const links = ["Menu", "Gallery", "Reviews", "About", "Order", "Visit"];

export default function Footer() {
  return (
    <footer className="relative mt-10 bg-[#5A1F48] px-4 pt-24 pb-28 text-center text-[#FFF8EF]">
      {/* icing drip */}
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"
        className="absolute -top-px left-0 h-14 w-full fill-[#FFD9E4]">
        <path d="M0 0H1200V20Q1150 65 1100 20T1000 20T900 20T800 20T700 20T600 20T500 20T400 20T300 20T200 20T100 20T0 20Z" />
      </svg>

      <p className="text-4xl motion-safe:animate-bounce">🧁</p>
      <h2 className="mt-3 text-3xl font-extrabold text-[#FFE08A]">Golden Crumb</h2>
      <p className="mt-2">Baked with love, every morning ♥</p>

      <nav className="mt-6 flex flex-wrap justify-center gap-3">
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`}
            className="rounded-full border-2 border-[#FFD9E4] px-4 py-1 transition hover:-translate-y-1 hover:bg-[#FFD9E4] hover:text-[#5A1F48]">
            {link}
          </a>
        ))}
      </nav>

      <p className="mt-8 text-sm opacity-80">© {new Date().getFullYear()} Golden Crumb Bakery. A portfolio demo.</p>
    </footer>
  );
}