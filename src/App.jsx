import { Routes, Route } from "react-router";
import Layout from "./components/layout";
import Home from "./pages/home";
import MenuPage from "./pages/MenuPage";
import AboutPage from "./pages/aboutpage";
import GalleryPage from "./pages/gallerypage";
import OrderPage from "./pages/orderpage";
import VisitPage from "./pages/visitpage";
import CheckoutPage from "./pages/checkoutpage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/visit" element={<VisitPage />} />
      </Route>
    </Routes>
  );
}