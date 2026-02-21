import { Box } from "@mui/material";
import Navbar from "../app/components/Navbar";
import Footer from "../app/components/Footer";
import Hero from "../app/components/sections/Hero";
import ProofBar from "../app/components/sections/ProofBar";
import About from "../app/components/sections/About";
import StackSection from "../app/components/sections/Stack";
import FeaturedProject from "../app/components/sections/FeaturedProject";
import Projects from "../app/components/sections/Projects";
import Process from "../app/components/sections/Process";
import Contact from "../app/components/sections/Contact";

export default function Page() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        scrollBehavior: "smooth",
      }}
    >
      <Navbar />

      {/* Minimal premium glow (subtle) */}
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          background:
            "radial-gradient(900px 600px at 20% 10%, rgba(91,167,255,0.14), transparent 60%)," +
            "radial-gradient(800px 520px at 80% 30%, rgba(34,211,238,0.08), transparent 55%)",
        }}
      />

      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Hero />
        <ProofBar />
        <About />
        <StackSection />
        <FeaturedProject />
        <Projects />
        <Process />
        <Contact />
        <Footer />
      </Box>
    </Box>
  );
}
