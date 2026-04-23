import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Solutions from "@/components/Solutions";
import About from "@/components/About";
import ProductSection from "@/components/ProductSection";
import SystemCalculator from "@/components/SystemCalculator";
import Features from "@/components/Features";
import QuotationForm from "@/components/QuotationForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Solutions />
      <About />
      <ProductSection />
      <SystemCalculator />
      <Features />
      <QuotationForm />
      <Footer />
    </main>
  );
}
