import CosmicBackground from "@/components/CosmicBackground";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Playlist from "@/components/Playlist";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CustomCursor />
      <LoadingScreen />
      <CosmicBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Playlist />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
