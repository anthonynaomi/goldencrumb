export default function Footer() {
  return (
    <footer className="bg-plum px-4 py-8 text-center text-dough">
      <p className="font-bold text-butter">Golden Crumb Bakery</p>
      <p className="mt-2 text-sm">© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  );
}