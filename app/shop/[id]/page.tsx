"use client";

import { useState, useEffect, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";
import { faHeart as faHeartSolid, faCheck } from "@fortawesome/free-solid-svg-icons";
import { allProducts } from "../../../data/products";

export default function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const [quantity, setQuantity] = useState(1);
    const [wishlist, setWishlist] = useState<string[]>([]);
    const [cartStatus, setCartStatus] = useState<string>('idle');
    const [product, setProduct] = useState<any>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const customProducts = JSON.parse(localStorage.getItem('aure_custom_products') || '[]');
        const combined = [...customProducts, ...allProducts];
        const found = combined.find(p => p.id.toString() === resolvedParams.id);
        setProduct(found);
        setIsLoaded(true);

        const loadWishlist = () => {
            const storedWishlist = JSON.parse(localStorage.getItem('aure_wishlist') || '[]');
            setWishlist(storedWishlist.map((item: any) => item.id.toString()));
        };

        loadWishlist();

        window.addEventListener('wishlistUpdated', loadWishlist);
        return () => window.removeEventListener('wishlistUpdated', loadWishlist);
    }, [resolvedParams.id]);

    const increaseQuantity = () => setQuantity((prev) => prev + 1);
    const decreaseQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

    if (!isLoaded) return <div className="min-h-screen bg-ivory pt-32 text-center font-bold">Loading product...</div>;

    if (!product) {
        return (
            <main className="min-h-screen bg-ivory pt-32 text-center">
                <h1 className="text-3xl font-bold text-ink mb-4">Product Not Found</h1>
                <p className="text-stone-500">We couldn't find the product you're looking for.</p>
            </main>
        );
    }

    const isWishlisted = wishlist.includes(product.id.toString());

    const toggleWishlist = () => {
        const stored = JSON.parse(localStorage.getItem('aure_wishlist') || '[]');
        let updatedStorage;

        if (isWishlisted) {
            updatedStorage = stored.filter((item: any) => item.id.toString() !== product.id.toString());
            setWishlist(wishlist.filter(id => id !== product.id.toString()));
        } else {
            const alreadyInStorage = stored.some((item: any) => item.id.toString() === product.id.toString());
            updatedStorage = alreadyInStorage ? stored : [...stored, product];
            setWishlist([...wishlist, product.id.toString()]);
        }

        localStorage.setItem('aure_wishlist', JSON.stringify(updatedStorage));
        window.dispatchEvent(new Event('wishlistUpdated'));
    };

    const handleAddToCart = () => {
        const isLoggedIn = localStorage.getItem('aure_user');
        if (!isLoggedIn) {
            window.dispatchEvent(new Event('openAuthModal'));
            return;
        }

        setCartStatus('adding');

        setTimeout(() => {
            const numericPrice = typeof product.price === 'string' 
                ? parseInt(product.price.replace(/[^\d]/g, ''), 10) 
                : product.price;

            const cartItem = { id: product.id.toString(), name: product.name, price: numericPrice, image: product.image };
            const storedCart = JSON.parse(localStorage.getItem('aure_cart') || '[]');
            const existingItemIndex = storedCart.findIndex((item: any) => item.id === cartItem.id);

            if (existingItemIndex > -1) {
                storedCart[existingItemIndex].quantity += quantity;
            } else {
                storedCart.push({ ...cartItem, quantity: quantity });
            }

            localStorage.setItem('aure_cart', JSON.stringify(storedCart));
            window.dispatchEvent(new Event('cartUpdated')); 

            setCartStatus('added');

            setTimeout(() => {
                setCartStatus('idle');
            }, 2000);
        }, 400);
    };

    return (
        <main className="min-h-screen bg-ivory pt-8 pb-20 px-4">
            
            <div className="max-w-6xl mx-auto w-full mb-8 flex items-center text-sm font-medium text-stone-500">
                <Link href="/" className="hover:text-emerald transition-colors">Home</Link>
                <span className="mx-2">&gt;</span>
                <Link href="/shop" className="hover:text-emerald transition-colors">Shop</Link>
                <span className="mx-2">&gt;</span>
                <span className="text-ink font-bold truncate">{product.name}</span>
            </div>

            <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row gap-12">
                <div className="w-full md:w-1/2">
                    <div className="relative w-full aspect-square bg-white border border-stone-200 rounded-2xl overflow-hidden p-8 shadow-sm">
                        <Image src={product.image} alt={product.name} fill className="object-contain p-8" />
                    </div>
                </div>

                <div className="w-full md:w-1/2 flex flex-col justify-center">
                    <span className="text-sm font-bold text-emerald uppercase tracking-widest mb-2">{product.brand}</span>
                    <h1 className="text-3xl md:text-4xl font-bold text-ink mb-4 leading-tight">{product.name}</h1>
                    <p className="text-2xl text-ink font-semibold mb-6">{product.price}</p>
                    <p className="text-stone-600 leading-relaxed mb-8">{product.description}</p>

                    <div className="flex gap-3 md:gap-4 mb-10 h-14">
                        <div className="flex items-center justify-between border-2 border-stone-200 rounded-xl px-4 w-32 text-ink font-bold">
                            <button onClick={decreaseQuantity} className="text-stone-300 hover:text-emerald transition-colors text-2xl w-6 h-6 flex items-center justify-center leading-none">-</button>
                            <span>{quantity}</span>
                            <button onClick={increaseQuantity} className="text-stone-400 hover:text-emerald transition-colors text-2xl w-6 h-6 flex items-center justify-center leading-none">+</button>
                        </div>
                        
                        <button 
                            onClick={handleAddToCart} 
                            disabled={cartStatus === 'adding' || cartStatus === 'added'}
                            className={`flex-1 font-bold py-4 rounded-xl transition-colors shadow-lg disabled:cursor-not-allowed flex items-center justify-center gap-2 ${
                                cartStatus === 'added' ? 'bg-emerald text-white' : 'bg-ink text-white hover:bg-emerald'
                            }`}
                        >
                            {cartStatus === 'adding' ? 'Adding...' : cartStatus === 'added' ? <><FontAwesomeIcon icon={faCheck} /> Added!</> : 'Add to Cart'}
                        </button>

                        <button onClick={toggleWishlist} className={`flex items-center justify-center w-14 h-14 border-2 rounded-xl transition-colors ${isWishlisted ? "border-emerald text-emerald" : "border-stone-200 text-stone-400 hover:text-emerald hover:border-emerald"}`}>
                            <FontAwesomeIcon icon={isWishlisted ? faHeartSolid : faHeartRegular} className="w-6 h-6"/>
                        </button>
                    </div>

                    <div className="border-t border-stone-200 pt-6">
                        <h3 className="font-bold text-ink mb-2">Key Ingredients</h3>
                        <p className="text-sm text-stone-500 leading-relaxed">{product.ingredients}</p>
                    </div>
                </div>
            </div>
        </main>
    );
}