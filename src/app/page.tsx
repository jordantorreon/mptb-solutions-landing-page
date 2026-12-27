import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { About, Contact, Equipment, Process, Stats } from "@/components/Sections";
import { Software } from "@/components/Software";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Software />
        <Equipment />
        <About />
        <Stats />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
