import { useState } from "react";

import { Link, NavLink } from "react-router";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/order", label: "Order" },
  { to: "/visit", label: "Visit" },
];

const linkClass = ({ isActive }) =>
  `transition hover:text-[#E83E74] ${isActive ? "font-bold text-[#E83E74]" : ""}`;




export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 mx-3 mt-3 rounded-3xl border border-white/70 bg-linear-to-b from-white/70 to-[#E8D5B0]/60 shadow-lg backdrop-blur-lg md:mx-auto md:max-w-5xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <a href="#" className="text-xl font-bold text-plum">
          Golden Crumb
        </a>

        <nav className="hidden gap-6 text-plum md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/2347033453254"
            className="hidden rounded-full bg-butter px-4 py-2 text-sm font-semibold text-plum sm:block"
          >
            <button className="border-5px border-black">Order on WhatsApp</button>
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            className="font-semibold text-plum md:hidden"
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav className="flex flex-col gap-4 px-4 pb-4 text-plum md:hidden">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}