"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faShoppingCart } from "@fortawesome/free-solid-svg-icons";

export default function WishlistPage() {
    const [wishlistItems, setWishlistItems] = useState<any[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('aure_wishlist') || '[]');
        setWishlistItems(stored);
        setIsLoaded(true);
    }, []);

    const removeFromWishlist = (e: React.MouseEvent, productId: string) => {
        e.preventDefault();
        e.stopPropagation();
        
        const updatedWishlist = wishlistItems.filter((item) => item.id.toString() !== productId);
        setWishlistItems(updatedWishlist);
        localStorage.setItem('aure_wishlist', JSON.stringify(updatedWishlist));
    };

    if (!isLoaded) {
        return <div className="min-h-screen bg-ivory pt-32 text-center font-bold text-ink text-xl">Loading your wishlist...</div>;
    }

    return (
        <main className="min-h-screen bg-ivory pt-12 pb-20 px-4">
            <div className="max-w-7xl mx-auto w-full">
                <div className="mb-10 border-b border-stone-200 pb-6">
                    <h1 className="text-4xl font-bold text-ink mb-2">My Wishlist</h1>
                    <p className="text-stone-500">
                        {wishlistItems.length === 0 
                            ? "Your wishlist is currently empty." 
                            : `You have ${wishlistItems.length} item${wishlistItems.length === 1 ? '' : 's'} saved.`}
                    </p>
                </div>

                {wishlistItems.length === 0 ? (
                    <div className="py-20 text-center bg-white border border-stone-100 rounded-2xl shadow-sm">
                        <h2 className="text-xl font-bold text-ink mb-2">Nothing to see here yet</h2>
                        <p className="text-stone-500">Explore our shop and tap the heart icon to save your favorites.</p>
                        <Link href="/shop" className="inline-block mt-6 px-6 py-3 bg-ink hover:bg-emerald text-white font-bold rounded-xl transition-colors">
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
                        {wishlistItems.map((product) => (
                            <Link href={`/shop/${product.id}`} key={product.id} className="group cursor-pointer flex flex-col">
                                <div className="relative w-full aspect-square bg-white rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                                    <button
                                        onClick={(e) => removeFromWishlist(e, product.id.toString())}
                                        className="absolute top-4 left-4 z-30 text-stone-300 hover:text-red-500 transition-colors"
                                    >
                                        <FontAwesomeIcon icon={faTrash} className="w-5 h-5" />
                                    </button>
                                    
                                    <Image 
                                        src={product.image} 
                                        alt={product.name} 
                                        fill 
                                        sizes="(max-width: 768px) 100vw, 25vw" 
                                        className="object-contain p-8 group-hover:scale-105 transition-transform duration-500" 
                                    />
                                    
                                    <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm border border-stone-200 text-ink font-semibold py-3 px-4 rounded-xl text-sm shadow-lg opacity-0 translate-y-4 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:text-emerald flex items-center justify-center z-20">
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                alert("Added to Cart");
                                            }}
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
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}