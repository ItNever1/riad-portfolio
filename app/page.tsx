import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { LangProvider } from "@/components/Lang";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <LangProvider>
      <SmoothScroll />
      <main className="relative">
        <Nav />
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </LangProvider>
  );
}
