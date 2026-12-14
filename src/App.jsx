import Hero from "./components/hero";
import Header from "./components/header";
import Menu from "./components/menu";
import About from "./components/about";
import Visit from "./components/visit";
import Footer from "./components/footer";
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Menu />
        <About />
        <Visit />
      </main>
      <Footer />
    </>
  );
}