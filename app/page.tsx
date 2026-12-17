import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import OrbitWork from "@/components/sections/OrbitWork";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import StackMetrics from "@/components/sections/StackMetrics";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <OrbitWork />
      <Services />
      <About />
      <StackMetrics />
      <Footer />
    </main>
  );
}
