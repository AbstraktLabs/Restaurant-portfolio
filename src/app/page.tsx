import { About } from "@/components/About";
import { Dishes } from "@/components/Dishes";
import { Evenings } from "@/components/Evenings";
import { Footer } from "@/components/Footer";
import { Garland } from "@/components/Garland";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Menu } from "@/components/Menu";
import { Nav } from "@/components/Nav";
import { RevealObserver } from "@/components/RevealObserver";
import { Visit } from "@/components/Visit";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Garland className="-mt-2" />
        <About />
        <Marquee />
        <div className="paper">
          <Dishes />
          <Menu />
        </div>
        <Evenings />
        <Visit />
        <Garland swags={3} bulbsPerSwag={6} />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
