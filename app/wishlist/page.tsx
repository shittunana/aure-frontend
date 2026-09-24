"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import ProductGrid from "@/components/ProductGrid";

export default function WishlistPage() {
    const [wishlistItems, setWishlistItems] = useState<any[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const loadWishlist = () => {
            const stored = JSON.parse(localStorage.getItem('aure_wishlist') || '[]');
            setWishlistItems(stored);
            setIsLoaded(true);
        };

        loadWishlist();

        window.addEventListener('wishlistUpdated', loadWishlist);
        return () => window.removeEventListener('wishlistUpdated', loadWishlist);
    }, []);

    if (!isLoaded) {
        return <div className="min-h-screen bg-ivory pt-32 text-center font-bold text-ink text-xl">Loading your wishlist...</div>;
    }

    return (
        <main className="min-h-screen bg-ivory pt-8 pb-20 px-4">
            <div className="max-w-7xl mx-auto w-full">
                
                <div className="mb-10 flex items-center text-sm font-medium text-stone-500">
                    <Link href="/" className="hover:text-emerald transition-colors">Home</Link>
                    <span className="mx-2">&gt;</span>
                    <span className="text-ink font-bold">Wishlist</span>
                </div>

                <div className="mb-10 border-b border-stone-200 pb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-bold text-ink mb-2">My Wishlist</h1>
                        <p className="text-stone-500">
                            {wishlistItems.length === 0 
                                ? "Your wishlist is empty" 
                                : `You have ${wishlistItems.length} saved item${wishlistItems.length === 1 ? '' : 's'}`}
                        </p>
                    </div>
                </div>

                {wishlistItems.length === 0 ? (
                    <div className="py-24 text-center bg-white border border-stone-100 rounded-3xl shadow-sm flex flex-col items-center">
                        <div className="w-16 h-16 bg-stone-50 rounded-full flex items-center justify-center text-stone-300 mb-4">
                            <FontAwesomeIcon icon={faHeart} className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-bold text-ink mb-2">Nothing saved yet</h2>
                        <p className="text-stone-500 mb-8 max-w-sm">Keep track of your favorite skincare items by clicking the heart icon on products.</p>
                        <Link href="/shop" className="px-8 py-4 bg-ink text-white font-bold rounded-xl hover:bg-emerald transition-colors shadow-lg">
                            Discover Products
                        </Link>
                    </div>
                ) : (
                    <ProductGrid products={wishlistItems} />
                )}
            </div>
        </main>
    );
}