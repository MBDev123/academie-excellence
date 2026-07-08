import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import LevelsPage from "./pages/LevelsPage";
import ProgramsPage from "./pages/ProgramsPage";
import ServicesPage from "./pages/ServicesPage";
import AdmissionsPage from "./pages/AdmissionsPage";
import GalleryPage from "./pages/GalleryPage";
import NewsPage from "./pages/NewsPage";
import ContactPage from "./pages/ContactPage";
import MaternellePage from "./pages/MaternellePage";
import PrimairePage from "./pages/PrimairePage";
import CollegePage from "./pages/CollegePage";
import LyceePage from "./pages/LyceePage";


export default function App() {
  useEffect(() => {
    document.body.classList.remove("theme-sunshine", "theme-mint", "theme-peach");
    document.body.classList.add("theme-peach");
  }, []);

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/presentation" element={<AboutPage />} />
          <Route path="/niveaux" element={<LevelsPage />} />
          <Route path="/programmes" element={<ProgramsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/pre-inscription" element={<AdmissionsPage />} />
          <Route path="/galerie" element={<GalleryPage />} />
          <Route path="/actualites" element={<NewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/niveaux/maternelle" element={<MaternellePage />} />
          <Route path="/niveaux/primaire" element={<PrimairePage />} />
          <Route path="/niveaux/college" element={<CollegePage />} />
          <Route path="/niveaux/lycee" element={<LyceePage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}