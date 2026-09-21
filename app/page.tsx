import HeroBanner from "@/components/HeroBanner";
import ProductGrid from "@/components/ProductGrid";
import BrandCarousel from "@/components/BrandCarousel";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
   

    return (
        <main className="flex flex-col items-center min-h-screen bg-ivory">
        <HeroBanner />
        <ProductGrid />

            <BrandCarousel />
            <Testimonials />
            <Footer />
        </main>
    );
}