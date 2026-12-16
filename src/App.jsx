// import Hero from "./components/hero";
// import Header from "./components/header";
// import Menu from "./components/menu";
// import About from "./components/about";
// import Visit from "./components/visit";
// import Footer from "./components/footer";
// import Reveal from "./components/reveal";
// import Gallery from "./components/gallery";
// import Reviews from "./components/reviews";
// import Orderform from "./components/Orderform";

// export default function App() {
//   return (
//     <>
//       <Header />
//       <main>
//         <Hero />
//         <Reveal>
//           <Menu />
//         </Reveal>
//         <Reveal>
//           <About />
//         </Reveal>
//         <Reveal>
//           <Visit />
//         </Reveal>
//         <Reveal>
//           <Gallery />
//         </Reveal>
//         <Reveal>
//           <Reviews />
//         </Reveal>
//         <Reveal>
//           <Orderform />
//         </Reveal>
//       </main>
//       <Footer />
//       <a
//         href="#order"
//         className="fixed bottom-5 right-5 rounded-full bg-[#E83E74] px-5 py-3 font-semibold text-white shadow-lg transition hover:scale-110"
//       >
//         Order now
//       </a>
//     </>
//   );
// }

import { Routes, Route } from "react-router";
import Layout from "./components/layout";
import Home from "./pages/home";
import MenuPage from "./pages/menupage";
import AboutPage from "./pages/aboutpage";
import GalleryPage from "./pages/gallerypage";
import OrderPage from "./pages/orderpage";
import VisitPage from "./pages/visitpage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/visit" element={<VisitPage />} />
      </Route>
    </Routes>
  );
}
