import Hero from "./components/hero";
import Header from "./components/header";
import Menu from "./components/menu";
import About from "./components/about";
import Visit from "./components/visit";
import Footer from "./components/footer";
import Reveal from "./components/reveal";
import Gallery from "./components/gallery";
import Reviews from "./components/reviews";
import Orderform from "./components/Orderform";


export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
          <Reveal><Menu /></Reveal>
          <Reveal><About /></Reveal>
          <Reveal><Visit /></Reveal>
          <Reveal><Gallery /></Reveal>
          <Reveal><Reviews /></Reveal>
          <Reveal><Orderform /></Reveal>
      </main>
      <Footer />
    </>
  );
}