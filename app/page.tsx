import Image from "next/image";
import HeroBanner from "@/components/HeroBanner"; 
import BrandCarousel from "@/components/BrandCarousel";
import ProductGrid from "@/components/ProductGrid";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col items-center min-h-screen bg-ivory">
      <HeroBanner />
      <ProductGrid />
      <BrandCarousel />
     <Testimonials/>
    <Footer/>
    </main>
    
  );
}
