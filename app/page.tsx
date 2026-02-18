import Hero from "@/components/Hero";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-slate-200">
      <Nav />
      <Hero />
      <About />
      <Contact />
    </main>
  );
}
