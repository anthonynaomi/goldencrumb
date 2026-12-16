import { useEffect } from "react";
import { Outlet, useLocation, Link } from "react-router";
import Header from "../components/header";
import Footer from "../components/footer";

export default function Layout() {
  const { pathname } = useLocation();

  // start each new page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Link
        to="/order"
        className="fixed right-5 bottom-5 rounded-full bg-[#E83E74] px-5 py-3 font-semibold text-white shadow-lg transition hover:scale-110"
      >
        Order now
      </Link>
    </>
  );
}