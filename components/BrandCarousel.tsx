"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function BrandCarousel() {
    // State to track which "page" of logos we are on (0 or 1)
    const [activeIndex, setActiveIndex] = useState(0);

    // Your list of brands
    const brands = [
        { id: 1, name: "Anua", image: "/images/brands/anua.png" },
        { id: 2, name: "Beauty of Joseon", image: "/images/brands/boj.png" },
        { id: 3, name: "ACWELL", image: "/images/brands/acwell.png" },
        { id: 4, name: "medicube", image: "/images/brands/medicube.png" },
        { id: 5, name: "Dove", image: "/images/brands/dove.png" },
        // --- PAGE 2 BRANDS ---
        { id: 6, name: "Dr Teal's", image: "/images/brands/drteals.png" },
        { id: 7, name: "CeraVe", image: "/images/brands/cerave.png" },
        { id: 8, name: "COSRX", image: "/images/brands/cosrx.png" },
        { id: 9, name: "Cetaphil", image: "/images/brands/cetaphil.png" },
        { id: 10, name: "Paula's Choice", image: "/images/brands/paulaschoice.png" },
    ];

    // Split the 10 brands into two pages of 5
    const slides = [brands.slice(0, 5), brands.slice(5, 10)];

    // Auto-slide every 5 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev === 0 ? 1 : 0));
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        // The light grayish-blue background from your screenshot
        <section className="w-full bg-stone-50 border-y border-stone-100 py-16 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
                
                {/* 1. The Sliding Track */}
                <div className="relative w-full overflow-hidden mb-10">
                    <div 
                        className="flex w-full transition-transform duration-700 ease-in-out"
                        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                    >
                        {slides.map((slide, index) => (
                            <div key={index} className="w-full shrink-0 flex justify-between items-center gap-4 px-4 md:px-12">
                                {slide.map(brand => (
                                    <div key={brand.id} className="relative flex items-center justify-center transition-transform duration-300 cursor-pointer h-20 w-32 md:h-32 md:w-56 hover:scale-110">
                                
                                        <Image 
                                            src={brand.image} 
                                            alt={brand.name} 
                                            fill 
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-contain mix-blend-multiply" 
                                        /> 
                                       
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {/* 2. The Pagination Dots */}
                <div className="flex gap-3">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={`h-2.5 rounded-full transition-all duration-300 ${
                                activeIndex === index ? "w-8 bg-ink" : "w-2.5 bg-stone-300"
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}