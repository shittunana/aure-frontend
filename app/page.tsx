import HeroBanner from "@/components/HeroBanner";
import ProductGrid from "@/components/ProductGrid";
import BrandCarousel from "@/components/BrandCarousel";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import Link from "next/link";
import { getNewArrivals } from "@/data/products"; // IMPORT YOUR DATA

export default function Home() {
    const newArrivals = getNewArrivals(); // GRAB THE DATA

    return (
        <main className="flex flex-col items-center min-h-screen bg-ivory">
            <HeroBanner />
            
            <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 w-full">
                <div className="flex justify-between items-end mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-ink">New Arrivals</h2>
                    <Link href="/shop" className="text-sm font-semibold text-ink hover:text-emerald transition-colors">
                        View All
                    </Link>
                </div>
                
                <ProductGrid products={newArrivals} />
            </section>

            <BrandCarousel />
            <Testimonials />
            <Footer />
        </main>
    );
}