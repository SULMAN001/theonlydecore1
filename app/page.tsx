import Hero from "@/components/home/Hero";
import Portfolio from "@/components/home/Portfolio";
import Consultation from "@/components/home/Consultation"; // Import it
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Portfolio />
      <Consultation /> {/* Add it here */}
      
      
    </main>
  );
}