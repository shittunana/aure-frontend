"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";
import { faHeart as faHeartSolid, faShoppingCart, faFilter } from "@fortawesome/free-solid-svg-icons";

function ShopContent() {
    const searchParams = useSearchParams();
    const searchQuery = searchParams.get("q")?.toLowerCase() || "";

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

    // --- NEW ADD TO CART FUNCTION ---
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

    const products = [
        { id: "1", name: "CeraVe Foaming Facial Cleanser", brand: "CeraVe", price: "₦13,500", image: "/images/products/cerave-cleanser.jpg" },
        { id: "2", name: "CeraVe Moisturizing Cream", brand: "CeraVe", price: "₦11,500", image: "/images/products/cerave-cream.jpg" },
        { id: "3", name: "Dove Vanilla and Shea Butter Beauty Bar", brand: "Dove", price: "₦8,500", image: "/images/products/dove-soap.jpg" },
        { id: "4", name: "Dove Dry Spray Anti-perspirant", brand: "Dove", price: "₦10,500", image: "/images/products/dove-spray.jpg" },
        { id: "5", name: "Corsx Hyaluronic Acid Intensive Cream", brand: "Corsx", price: "₦12,900", image: "/images/products/corsx-cream.jpg" },
        { id: "6", name: "Dove Vanilla and Shea Butter Scrub", brand: "Dove", price: "₦5,900", image: "/images/products/dove-scrub-2.jpg" },
        { id: "7", name: "Cerave Facial Moisturizing PM Lotion", brand: "CeraVe", price: "₦14,900", image: "/images/products/cerave-cream-2.jpg" },
        { id: "8", name: "Corsx Propolis Synergy Toner", brand: "Corsx", price: "₦17,900", image: "/images/products/corsx-toner.jpg" },
        { id: "9", name: "CeraVe Hydrating Facial Cleanser", brand: "CeraVe", price: "₦14,500", image: "/images/products/cerave-cleanser-2.jpg" },
        { id: "10", name: "CeraVe Skin Renewing Retinol Serum", brand: "CeraVe", price: "₦18,500", image: "/images/products/cerave-serum.jpg" },
        { id: "11", name: "COSRX Low pH Good Morning Gel Cleanser", brand: "COSRX", price: "₦11,000", image: "/images/products/corsx-cleanser-1.jpg" },
        { id: "12", name: "COSRX AHA/BHA Clarifying Treatment Toner", brand: "COSRX", price: "₦13,500", image: "/images/products/corsx-toner-2.jpg" },
        { id: "13", name: "COSRX Hyaluronic Acid Hydra Power Essence", brand: "COSRX", price: "₦15,000", image: "/images/products/corsx-toner-3.jpg" },
        { id: "14", name: "Dove Whole Body Deo (Coconut Vanilla)", brand: "Dove", price: "₦9,500", image: "/images/products/dove-deo.jpg" },
        { id: "15", name: "Dove Original Beauty Bar (8 Pack)", brand: "Dove", price: "₦12,500", image: "/images/products/dove-soap-2.jpg" },
    ];

    const displayedProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchQuery) ||
        product.brand.toLowerCase().includes(searchQuery)
    );

    return (
        <main className="min-h-screen bg-ivory pt-12 pb-20 px-4">
            <div className="max-w-7xl mx-auto w-full">
                
                <div className="mb-10 border-b border-stone-200 pb-6">
                    <h1 className="text-4xl font-bold text-ink mb-2">
                        {searchQuery ? `Search Results for "${searchParams.get("q")}"` : "Shop All"}
                    </h1>
                    <p className="text-stone-500">
                        {searchQuery 
                            ? `Found ${displayedProducts.length} product${displayedProducts.length === 1 ? '' : 's'}` 
                            : "Discover our curated collection of skincare essentials"}
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-8">
                    <aside className="w-full md:w-64 shrink-0">
                        <div className="flex items-center gap-2 mb-4 font-bold text-ink md:hidden">
                            <FontAwesomeIcon icon={faFilter} className="w-4 h-4"/> Filters
                        </div>

                        <div className="space-y-8 md:block hidden">
                            <div>
                                <h3 className="font-bold text-ink mb-4">Brands</h3>
                                <div className="flex flex-col gap-2">
                                    {["CeraVe", "COSRX", "Dove", "Facefacts", "Dr. Rashel", "Mary & May", "Beauty Formulas", "Simple", "Skin Aqua", "Paula's Choice", "Vaseline"].map((brand) => (
                                        <label key={brand} className="flex items-center gap-2 text-sm text-stone-600 cursor-pointer hover:text-emerald">
                                            <input type="checkbox" className="accent-emerald"/>
                                            {brand}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="font-bold text-ink mb-4">Skin Type</h3>
                                <div className="flex flex-col gap-2">
                                    {["Oily", "Combination", "Normal", "Dry", "Sensitive"].map((type) => (
                                        <label key={type} className="flex gap-2 items-center text-sm text-stone-600 cursor-pointer hover:text-emerald">
                                            <input type="checkbox" className="accent-emerald"/>
                                            {type}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    <div className="flex-1">
                        {displayedProducts.length === 0 ? (
                            <div className="py-20 text-center bg-white border border-stone-100 rounded-2xl shadow-sm">
                                <h2 className="text-xl font-bold text-ink mb-2">No products found</h2>
                                <p className="text-stone-500">We couldn't find anything matching "{searchParams.get("q")}".</p>
                                <Link href="/shop" className="inline-block mt-6 px-6 py-3 bg-stone-100 hover:bg-stone-200 text-ink font-bold rounded-xl transition-colors">
                                    Clear Search
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                                {displayedProducts.map((product) => {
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
                                                    sizes="(max-width: 768px) 100vw, 33vw" 
                                                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-500" 
                                                />
                                                
                                                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm border border-stone-200 text-ink font-semibold py-3 px-4 rounded-xl text-sm shadow-lg opacity-0 translate-y-4 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:text-emerald flex items-center justify-center z-20">
                                                    {/* TRIGGER ADD TO CART HERE */}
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
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}

export default function ShopPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-ivory pt-32 text-center font-bold text-ink text-xl">Loading products...</div>}>
            <ShopContent />
        </Suspense>
    );
}