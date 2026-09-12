import "@/App.css";
import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/react";
import IntroLoader from "./components/IntroLoader";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Home from "./pages/Home";
import ServicePage from "./pages/ServicePage";
import useHashScroll from "./hooks/useHashScroll";

function App() {
  useHashScroll();

  return (
    <MotionConfig reducedMotion="user">
      <div className="App bg-[#F8F9FA]" data-testid="app-root">
        <IntroLoader />
        <Toaster position="top-center" theme="dark" richColors />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/servicios/:slug" element={<ServicePage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
        <Analytics />
      </div>
    </MotionConfig>
  );
}

export default App;
