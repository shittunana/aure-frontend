"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function HeroBanner() {
    const slides = [
        {
            id: 1,
            image: "/images/hero/cerave.jpg",
            title: "Cerave Cleanser",
            subtitle: "A gentle cleanser for all skin types.",   
        },
        {
            id: 2,
            image: "/images/hero/dove.jpg",
            title: "Dove Bar Soap",
            subtitle: "A beauty bar for the ladies.",  
        },
        {
            id: 3,
            image: "/images/hero/ordinary.jpg",
            title: "The Ordinary",
            subtitle: "Scientifically formulated for all skin types and concerns.",  
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

    };

    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);

        return () => clearInterval(timer);
    }, [currentSlide]);

    return (
        <section className="w-full relative group">
            <div className="w-full h-[350px] md:h-[500px] relative overflow-hidden bg-stone-200">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={` absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                        index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                    >
                        <Image
                            src={slide.image}
                            alt={slide.title}
                            fill
                            className="object-cover object-center"
                            priority={index === 0}
                        />
                        <div className="absolute inset-0 bg-black/20 "></div>
                        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4 z-20">
                            <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-md mb-4">{slide.title }</h1>
                            <p className="text-lg md:text-xl text-white drop-shadow-md mb-8">{ slide.subtitle}</p>
                            <Link href="/shop" className="bg-white text-ink px-8 py-3 rounded-md font-bold hover:bg-emerald hover:text-white transition-colors">Shop Now</Link>
                        </div>
                    </div>
                ))}
            </div>

            <button onClick={prevSlide} className="absolute top-1/2 left-4 -translate-y-1/2 z-30 bg-white/70 hover:bg-white text-ink w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md cursor-pointer">
                <FontAwesomeIcon icon={faChevronLeft } />
            </button>

            <button onClick={nextSlide} className="absolute top-1/2 right-4 -translate-y-1/2 z-30 bg-white/70 hover:bg-white text-ink w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md cursor-pointer">
                <FontAwesomeIcon icon={faChevronRight } />
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
                {slides.map((_, index) => (
                <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                        index === currentSlide ? "bg-white w-6" : "bg-white/50 hover:bg-white/80"
                    }`}
                />
                ))}

            </div>

        </section>

    );
}