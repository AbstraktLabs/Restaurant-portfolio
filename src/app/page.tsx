import { Booking } from "@/components/Booking";
import { Courtyard } from "@/components/Courtyard";
import { Dishes } from "@/components/Dishes";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Menu } from "@/components/Menu";
import { Nav } from "@/components/Nav";
import { RevealObserver } from "@/components/RevealObserver";
import { Statement } from "@/components/Statement";
import { Visit } from "@/components/Visit";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <Dishes />
        <Courtyard />
        <Menu />
        <Statement />
        <Booking />
        <Gallery />
        <Visit />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
