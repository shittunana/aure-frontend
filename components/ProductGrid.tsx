"use client";
import { useState,useEffect,useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartPlus, faHeart as faHeartSolid } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
export default function ProductGrid() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);
    const products = [
        {
            id: 1,
            name: "CeraVe Foaming Facial Cleanser",
            brand: "CeraVe",
            price: "₦13,500",
            image: "/images/products/cerave-cleanser.jpg",

        },
        {
            id: 2,
            name: "CeraVe Moisturizing Cream",
            brand: "CeraVe",
            price: "₦11,500",
            image: "/images/products/cerave-cream.jpg",

        },
        {
            id: 3,
            name: "Dove Vanilla and Shea Butter Beauty Bar",
            brand: "Dove",
            price: "₦8,500",
            image: "/images/products/dove-soap.jpg",
        },
        {
            id: 4,
            name: "Dove Dry Spray Anti-perspirant",
            brand: "Dove",
            price: "₦10,500",
            image: "/images/products/dove-spray.jpg",

        },
        {
            id: 5,
            name: "Corsx Hyaluronic Acid Intensive Cream",
            brand: "Corsx",
            price: "₦12,900",
            image: "/images/products/corsx-cream.jpg",

        },

        {
            id: 6,
            name: "CeraVe Hydrating Facial Cleanser",
            brand: "Cerave",
            price: "₦15,00",
            image: "/images/products/cerave-cleanser-2.jpg",

        },
        // {
        //     id: 7,
        //     name: "Dove Vanilla and Shea Butter Scrub",
        //     brand: "Dove",
        //     price: "₦5,900",
        //     image: "/images/products/dove-scrub-2.jpg",

        // },
        // {
        //     id: 8,
        //     name: "Cerave Facial Moisturizing PM Lotion",
        //     brand: "CeraVe",
        //     price: "₦14,900",
        //     image: "/images/products/cerave-cream-2.jpg",

        // },
        // {
        //     id: 9,
        //     name: "Corsx Propolis Synergy Toner",
        //     brand: "Corsx",
        //     price: "₦17,900",
        //     image: "/images/products/corsx-toner.jpg",

        // },
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            if (scrollRef.current && !isPaused) {
                const { scrollLeft, scrollWidth, clientWidth, children } = scrollRef.current;
                
                if (scrollLeft + clientWidth >= scrollWidth - 10) {
                    scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
                } else {
                    const firstCard = children[0] as HTMLElement;
                    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 300; 
                    scrollRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
                }
            }
        }, 4000); // 4 seconds

        return () => clearInterval(timer);
    }, [isPaused]);

    return (
        <section className="w-full max-w-7xl mx-auto mt-20 px-4 mb-20">
            <div className="flex justify-between items-end mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-ink">New Arrivals</h2>
                <Link href="/shop" className="text-sm font-medium text-emerald hover:underline">View All</Link>
            </div>

            <div ref={scrollRef} className="flex gap-4 md:gap-6 overflow-x-auto pb-8 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {products.map((products) => (
                    <div key={products.id} className="min-w-[220px] md:min-w-[280px] snap-start group cursor-pointer flex flex-col">
                        <div className="relative w-full aspect-square bg-white border border-stone-100 rounded-xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                            <button
                                onClick={() => { <FontAwesomeIcon icon={faHeartSolid} />; alert("Backend will work on this soon.") }}
                                className="absolute top-3 left-3 z-10 text-stone-400 hover:text-emerald ">
                                <FontAwesomeIcon icon={ faHeart } className="w-4 h-4" />
                            </button>
                            <Image
                                src={products.image}
                                alt={products.name}
                                fill
                                className="object-contain group-hover:scale-105 transition-transform duration-500 p-2"
                            />

                            <button
                                onClick={() => alert("Backend will work on this soon.")}
                                className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-ink font-semibold py-2 px-4 rounded-sm text-sm shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all hover:bg-emerald hover:text-white flex items-center gap-2 w-11/12 justify-center">
                                <FontAwesomeIcon icon={faCartPlus} />
                                Add to Cart
                            </button>
                        </div>

                        <span className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">
                            {products.brand}
                        </span>
                        <h3 className="text-sm md:text-base font-semibold text-ink line-clamp-2 hover:text-emerald transition-colors">
                            {products.name}
                        </h3>
                        <p className="text-emerald font-bold mt-2">{ products.price}</p>
                    </div>
                ))}
            </div>

        </section>
        
    );
}