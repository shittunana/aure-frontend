"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";
import { faHeart as faHeartSolid, faShoppingCart, faCheck } from "@fortawesome/free-solid-svg-icons";

export default function ProductGrid({ products }: { products: any[] }) {
    const [wishlist, setWishlist] = useState<string[]>([]);
    const [cartStatus, setCartStatus] = useState<Record<string, string>>({});

    useEffect(() => {
        const loadWishlist = () => {
            const storedWishlist = JSON.parse(localStorage.getItem('aure_wishlist') || '[]');
            setWishlist(storedWishlist.map((item: any) => item.id.toString()));
        };

        loadWishlist();

        window.addEventListener('wishlistUpdated', loadWishlist);
        return () => window.removeEventListener('wishlistUpdated', loadWishlist);
    }, []);

    const toggleWishlist = (e: React.MouseEvent, product: any) => {
        e.preventDefault();
        e.stopPropagation();
        
        const productId = product.id.toString();
        const isWishlisted = wishlist.includes(productId);
        const stored = JSON.parse(localStorage.getItem('aure_wishlist') || '[]');
        
        let updatedStorage;
        if (isWishlisted) {
            updatedStorage = stored.filter((item: any) => item.id.toString() !== productId);
            setWishlist(wishlist.filter(id => id !== productId));
        } else {
            const alreadyInStorage = stored.some((item: any) => item.id.toString() === productId);
            updatedStorage = alreadyInStorage ? stored : [...stored, product];
            setWishlist([...wishlist, productId]);
        }

        localStorage.setItem('aure_wishlist', JSON.stringify(updatedStorage));
        window.dispatchEvent(new Event('wishlistUpdated'));
    };

    const handleAddToCart = (e: React.MouseEvent, product: any) => {
        e.preventDefault();
        e.stopPropagation();

        const isLoggedIn = localStorage.getItem('aure_user');
        if (!isLoggedIn) {
            window.dispatchEvent(new Event('openAuthModal'));
            return;
        }

        const productId = product.id.toString();
        setCartStatus(prev => ({ ...prev, [productId]: 'adding' }));

        setTimeout(() => {
            const numericPrice = typeof product.price === 'string' 
                ? parseInt(product.price.replace(/[^\d]/g, ''), 10) 
                : product.price;

            const cartItem = { id: productId, name: product.name, price: numericPrice, image: product.image };
            const storedCart = JSON.parse(localStorage.getItem('aure_cart') || '[]');
            const existingItemIndex = storedCart.findIndex((item: any) => item.id === cartItem.id);

            if (existingItemIndex > -1) {
                storedCart[existingItemIndex].quantity += 1;
            } else {
                storedCart.push({ ...cartItem, quantity: 1 });
            }

            localStorage.setItem('aure_cart', JSON.stringify(storedCart));
            window.dispatchEvent(new Event('cartUpdated')); 

            setCartStatus(prev => ({ ...prev, [productId]: 'added' }));

            setTimeout(() => {
                setCartStatus(prev => {
                    const newState = { ...prev };
                    delete newState[productId];
                    return newState;
                });
            }, 2000);

        }, 400); 
    };

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((product) => {
                const productId = product.id.toString();
                const isWishlisted = wishlist.includes(productId);
                const status = cartStatus[productId];
                
                return (
                    <div key={productId} className="group relative flex flex-col">
                        <div className="relative w-full aspect-square bg-white rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                            
                            <button onClick={(e) => toggleWishlist(e, product)} className={`absolute top-4 left-4 z-30 transition-colors ${isWishlisted ? "text-emerald" : "text-stone-300 hover:text-emerald"}`}>
                                <FontAwesomeIcon icon={isWishlisted ? faHeartSolid : faHeartRegular} className="w-5 h-5" />
                            </button>
                            
                            <Link href={`/shop/${product.id}`} className="block absolute inset-0 z-10">
                                <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain p-2 group-hover:scale-105 transition-transform duration-500" />
                            </Link>
                            
                            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm border border-stone-200 font-semibold py-3 px-4 rounded-xl text-sm shadow-lg z-20 opacity-100 translate-y-0 lg:opacity-0 lg:translate-y-4 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 transition-all duration-300">
                                <button 
                                    onClick={(e) => handleAddToCart(e, product)} 
                                    disabled={status === 'adding' || status === 'added'}
                                    className={`w-full h-full flex items-center justify-center gap-2 transition-colors disabled:cursor-not-allowed ${status === 'added' ? 'text-emerald' : 'text-ink hover:text-emerald'}`}
                                >
                                    {status === 'adding' ? (
                                        "Adding..."
                                    ) : status === 'added' ? (
                                        <><FontAwesomeIcon icon={faCheck} /> Added!</>
                                    ) : (
                                        <><FontAwesomeIcon icon={faShoppingCart} /> Add to Cart</>
                                    )}
                                </button>
                            </div>
                        </div>
                        
                        <Link href={`/shop/${product.id}`} className="flex flex-col z-10">
                            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">{product.brand}</span>
                            <h3 className="text-sm md:text-base font-semibold text-ink line-clamp-2 group-hover:text-emerald transition-colors leading-snug">{product.name}</h3>
                            <p className="text-ink font-bold mt-2">{product.price}</p>
                        </Link>
                    </div>
                );
            })}
        </div>
    );
}