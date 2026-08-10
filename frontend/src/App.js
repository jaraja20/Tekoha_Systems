import { useEffect } from "react";
import "@/App.css";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import Benefits from "./components/Benefits";
import Process from "./components/Process";
import Quote from "./components/Quote";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import useReveal from "./hooks/useReveal";

function App() {
  useReveal();

  useEffect(() => {
    // Remove the Emergent badge (overrides inline !important by mutating DOM)
    const remove = () => {
      const badge = document.getElementById("emergent-badge");
      if (badge) badge.remove();
    };
    remove();
    const interval = setInterval(remove, 500);
    setTimeout(() => clearInterval(interval), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App bg-[#F8F9FA]" data-testid="app-root">
      <Toaster position="top-center" theme="dark" richColors />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Benefits />
        <Process />
        <Quote />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Analytics />
    </div>
  );
}

export default App;
