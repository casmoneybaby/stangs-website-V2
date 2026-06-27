import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Marquee from "./sections/Marquee";
import Manifesto from "./sections/Manifesto";
import Menu from "./sections/Menu";
import Build from "./sections/Build";
import Counter from "./sections/Counter";
import Press from "./sections/Press";
import Gallery from "./sections/Gallery";
import Visit from "./sections/Visit";
import FAQ from "./sections/FAQ";
import Final from "./sections/Final";
import Footer from "./sections/Footer";
import StickyMobileCTA from "./components/StickyMobileCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <Marquee />
        <Manifesto />
        <Menu />
        <Build />
        <Counter />
        <Press />
        <Gallery />
        <Visit />
        <FAQ />
        <Final />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
