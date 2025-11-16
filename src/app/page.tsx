import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import SimilarTemplates from "@/components/SimilarTemplates";
import VieninoPage from "@/components/VieninoPage";

export default function HomePage() {
  return (
    <div>
      <Navigation />
      <Hero />
      <VieninoPage />
      <SimilarTemplates />
      <Footer />
    </div>
  );
}
