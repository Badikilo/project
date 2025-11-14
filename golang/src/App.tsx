import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { FeaturedProperties } from "./components/FeaturedProperties";
import { HowItWorks } from "./components/HowItWorks";
import { PropertyCategories } from "./components/PropertyCategories";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />
      <Hero />
      <FeaturedProperties />
      <HowItWorks />
      <PropertyCategories />
      <Features />
      <Footer />
    </div>
  );
}
