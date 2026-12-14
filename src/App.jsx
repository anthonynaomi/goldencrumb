import Hero from "./components/hero";
import Header from "./components/header";
import Menu from "./components/menu";
import About from "./components/about";
import Visit from "./components/visit";
import Footer from "./components/footer";
import Reveal from "./components/reveal";
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Reveal>
          <Menu />
          <About />
          <Visit />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}