import { Background } from "./components/layout/Background";
import { Preloader } from "./components/layout/Preloader";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { BackToTop } from "./components/layout/BackToTop";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { TechStack } from "./components/sections/TechStack";
import { Certificates } from "./components/sections/Certificates";
import { Projects } from "./components/sections/Projects";
import { Languages } from "./components/sections/Languages";
import { Contact } from "./components/sections/Contact";

export default function App() {
  return (
    <>
      <Preloader />
      <Background />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <TechStack />
        <Certificates />
        <Projects />
        <Languages />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
