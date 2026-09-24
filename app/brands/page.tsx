"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default function BrandsPage() {
    const brands = [
        { name: "CeraVe", slug: "cerave" },
        { name: "COSRX", slug: "cosrx" },
        { name: "Dove", slug: "dove" },
        { name: "Facefacts", slug: "facefacts" },
        { name: "Dr. Rashel", slug: "dr-rashel" },
        { name: "Mary & May", slug: "mary-may" },
        { name: "Beauty Formulas", slug: "beauty-formulas" },
        { name: "Simple", slug: "simple" },
        { name: "Skin Aqua", slug: "skin-aqua" },
        { name: "Paula's Choice", slug: "paulas-choice" },
        { name: "Vaseline", slug: "vaseline" }
    ];

    return (
        <main className="min-h-screen bg-ivory pt-8 pb-20 px-4">
            <div className="max-w-7xl mx-auto w-full">
                
                <div className="mb-10 flex items-center text-sm font-medium text-stone-500">
                    <Link href="/" className="hover:text-emerald transition-colors">Home</Link>
                    <span className="mx-2">&gt;</span>
                    <span className="text-ink font-bold">Brands</span>
                </div>

                <div className="mb-12 border-b border-stone-200 pb-6">
                    <h1 className="text-4xl font-bold text-ink mb-2">Our Brands</h1>
                    <p className="text-stone-500">Explore skincare products from top trusted brands.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {brands.map((brand) => (
                        <Link 
                            key={brand.slug} 
                            href={`/brands/${brand.slug}`}
                            className="group bg-white border border-stone-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-emerald hover:shadow-md transition-all h-48"
                        >
                            <h2 className="text-2xl font-bold text-ink group-hover:text-emerald transition-colors mb-4">
                                {brand.name}
                            </h2>
                            <span className="text-sm font-bold text-stone-400 group-hover:text-emerald flex items-center gap-2 transition-colors">
                                Shop Brand <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}