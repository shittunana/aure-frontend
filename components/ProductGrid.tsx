"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";
import { faHeart as faHeartSolid, faShoppingCart } from "@fortawesome/free-solid-svg-icons";

export default function HomePage() {
    const [wishlist, setWishlist] = useState<string[]>([]);

    useEffect(() => {
        const storedWishlist = JSON.parse(localStorage.getItem('aure_wishlist') || '[]');
        setWishlist(storedWishlist.map((item: any) => item.id.toString()));
    }, []);

    const toggleWishlist = (e: React.MouseEvent, product: any) => {
        e.preventDefault();
        e.stopPropagation();
        
        const productId = product.id.toString();
        const isWishlisted = wishlist.includes(productId);
        const stored = JSON.parse(localStorage.getItem('aure_wishlist') || '[]');
        
        if (isWishlisted) {
            const updatedStorage = stored.filter((item: any) => item.id.toString() !== productId);
            localStorage.setItem('aure_wishlist', JSON.stringify(updatedStorage));
            setWishlist(wishlist.filter(id => id !== productId));
        } else {
            const alreadyInStorage = stored.some((item: any) => item.id.toString() === productId);
            if (!alreadyInStorage) {
                localStorage.setItem('aure_wishlist', JSON.stringify([...stored, product]));
            }
            setWishlist([...wishlist, productId]);
        }
    };

    const addToCart = (e: React.MouseEvent, product: any) => {
        e.preventDefault();
        e.stopPropagation();

        const numericPrice = typeof product.price === 'string' 
            ? parseInt(product.price.replace(/[^\d]/g, ''), 10) 
            : product.price;

        const cartItem = {
            id: product.id.toString(),
            name: product.name,
            price: numericPrice,
            image: product.image
        };

        const storedCart = JSON.parse(localStorage.getItem('aure_cart') || '[]');
        const existingItemIndex = storedCart.findIndex((item: any) => item.id === cartItem.id);

        if (existingItemIndex > -1) {
            storedCart[existingItemIndex].quantity += 1;
        } else {
            storedCart.push({ ...cartItem, quantity: 1 });
        }

        localStorage.setItem('aure_cart', JSON.stringify(storedCart));
        
        window.dispatchEvent(new Event('cartUpdated')); 
    };

    const newArrivals = [
        { id: "dove-bar", brand: "DOVE", name: "Dove Vanilla and Shea Butter Beauty Bar", price: "₦8,500", image: "/images/products/dove-soap.jpg" },
        { id: "dove-spray", brand: "DOVE", name: "Dove Dry Spray Anti-perspirant", price: "₦10,500", image: "/images/products/dove-spray.jpg" },
        { id: "corsx-cream", brand: "CORSX", name: "Corsx Hyaluronic Acid Intensive Cream", price: "₦12,900", image: "/images/products/corsx-cream.jpg" },
        { id: "cerave-cleanser", brand: "CERAVE", name: "CeraVe Hydrating Facial Cleanser", price: "₦15,000", image: "/images/products/cerave-cleanser-2.jpg" },
        { id: "cerave-cream", brand: "CERAVE", name: "CeraVe Moisturizing Cream", price: "₦11,500", image: "/images/products/cerave-cream.jpg" },
        { id: "corsx-toner", brand: "CORSX", name: "COSRX Full Fit Propolis Synergy Toner ", price: "₦16,000", image: "/images/products/corsx-toner.jpg" },
        { id: "cerave-serum", brand: "CERAVE", name: "CeraVe Skin Renewing Retinol Serum", price: "₦18,500", image: "/images/products/cerave-serum.jpg" },
        { id: "dove-wash", brand: "DOVE", name: "Dove Vanilla Sugar & Shea Butter Exfoliating Body Scrub", price: "₦9,500", image: "/images/products/dove-scrub-2.jpg" },
    ];

    return (
        <main className="min-h-screen bg-ivory">
            <section className="max-w-7xl mx-auto px-4 md:px-6 py-20">
                <div className="flex justify-between items-end mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-ink">New Arrivals</h2>
                    <Link href="/shop" className="text-sm font-semibold text-ink hover:text-emerald transition-colors">
                        View All
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                    {newArrivals.map((product) => {
                        const isWishlisted = wishlist.includes(product.id.toString());
                        
                        return (
                            <Link href={`/shop/${product.id}`} key={product.id} className="group cursor-pointer flex flex-col">
                                
                                <div className="relative w-full aspect-square bg-white rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                                    <button
                                        onClick={(e) => toggleWishlist(e, product)}
                                        className={`absolute top-4 left-4 z-30 transition-colors ${
                                            isWishlisted ? "text-emerald" : "text-stone-300 hover:text-emerald"
                                        }`}
                                    >
                                        <FontAwesomeIcon icon={isWishlisted ? faHeartSolid : faHeartRegular} className="w-5 h-5" />
                                    </button>

                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 25vw"
                                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                                    />

                                    <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm border border-stone-200 text-ink font-semibold py-3 px-4 rounded-xl text-sm shadow-lg opacity-0 translate-y-4 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:text-emerald flex items-center justify-center z-20">
                                        <button
                                            onClick={(e) => addToCart(e, product)}
                                            className="w-full h-full flex items-center justify-center gap-2"
                                        >
                                            <FontAwesomeIcon icon={faShoppingCart} />
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>

                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">
                                        {product.brand}
                                    </span>
                                    <h3 className="text-sm md:text-base font-semibold text-ink line-clamp-2 group-hover:text-emerald transition-colors leading-snug">
                                        {product.name}
                                    </h3>
                                    <p className="text-ink font-bold mt-2">
                                        {product.price}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}