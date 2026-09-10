"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faCartPlus, faHeartCrack } from "@fortawesome/free-solid-svg-icons";

export default function WishlistPage() {
    // MOCK WISHLIST ITEMS (Will be fetched from your Django backend later)
    const [wishlistItems, setWishlistItems] = useState([
        {
            id: 5,
            name: "Corsx Hyaluronic Acid Intensive Cream",
            brand: "COSRX",
            price: "₦12,900",
            image: "/images/products/corsx-cream.jpg",
        },
        {
            id: 10,
            name: "CeraVe Skin Renewing Retinol Serum",
            brand: "CeraVe",
            price: "₦18,500",
            image: "/images/products/cerave-serum.jpg"
        }
    ]);

    // Handle removing an item from the wishlist
    const removeFromWishlist = (id: number) => {
        setWishlistItems(prev => prev.filter(item => item.id !== id));
    };

    return (
        <main className="min-h-screen bg-ivory pt-12 pb-20 px-4">
            <div className="max-w-7xl mx-auto w-full">
                
                {/* Page Header */}
                <div className="mb-10 border-b border-stone-200 pb-6">
                    <h1 className="text-4xl font-bold text-ink mb-2">My Wishlist</h1>
                    <p className="text-stone-500">Items you've saved for later.</p>
                </div>

                {/* Conditional Rendering: Empty State vs Grid */}
                {wishlistItems.length === 0 ? (
                    
                    <div className="flex flex-col items-center justify-center py-20 text-center bg-white border border-stone-100 rounded-2xl shadow-sm">
                        <FontAwesomeIcon icon={faHeartCrack} className="w-16 h-16 text-stone-200 mb-6" />
                        <h2 className="text-2xl font-bold text-ink mb-3">Your wishlist is empty</h2>
                        <p className="text-stone-500 mb-8 max-w-md">Looks like you haven't saved any products yet. Explore our shop to find your next skincare favorite!</p>
                        <Link href="/shop" className="bg-ink text-white font-bold py-3 px-8 rounded-xl hover:bg-emerald transition-colors shadow-lg">
                            Continue Shopping
                        </Link>
                    </div>

                ) : (
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {wishlistItems.map((item) => (
                            <div key={item.id} className="bg-white border border-stone-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col group">
                                
                                {/* Image Container */}
                                <div className="relative w-full aspect-square p-4 bg-white">
                                    {/* Delete Button */}
                                    <button 
                                        onClick={() => removeFromWishlist(item.id)}
                                        className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-stone-50 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors border border-stone-200 hover:border-red-200 shadow-sm"
                                        title="Remove from wishlist"
                                    >
                                        <FontAwesomeIcon icon={faTrash} className="w-4 h-4" />
                                    </button>
                                    
                                    <Link href={`/shop/${item.id}`}>
                                        <Image 
                                            src={item.image} 
                                            alt={item.name} 
                                            fill 
                                            sizes="(max-width: 768px) 100vw, 25vw" 
                                            className="object-contain p-4 group-hover:scale-105 transition-transform duration-500" 
                                        />
                                    </Link>
                                </div>
                                
                                {/* Details & Actions */}
                                <div className="p-5 flex flex-col flex-1 border-t border-stone-50">
                                    <span className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">
                                        {item.brand}
                                    </span>
                                    <Link href={`/shop/${item.id}`}>
                                        <h3 className="text-sm font-semibold text-ink line-clamp-2 hover:text-emerald transition-colors mb-2">
                                            {item.name}
                                        </h3>
                                    </Link>
                                    <p className="text-emerald font-bold mb-4 mt-auto">
                                        {item.price}
                                    </p>
                                    
                                    <button 
                                        onClick={() => alert("Backend will move this to cart soon.")}
                                        className="w-full bg-stone-100 text-ink font-semibold py-2.5 rounded-lg text-sm hover:bg-emerald hover:text-white transition-colors flex items-center justify-center gap-2"
                                    >
                                        <FontAwesomeIcon icon={faCartPlus} className="w-4 h-4" />
                                        Move to Cart
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}