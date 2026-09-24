"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faArrowRight, faShoppingCart, faXmark } from "@fortawesome/free-solid-svg-icons";

export default function CartPage() {
    const [cartItems, setCartItems] = useState<any[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const loadCart = () => {
            const stored = JSON.parse(localStorage.getItem('aure_cart') || '[]');
            setCartItems(stored);
            setIsLoaded(true);
        };

        loadCart();

        window.addEventListener('cartUpdated', loadCart);
        return () => window.removeEventListener('cartUpdated', loadCart);
    }, []);

    const updateQuantity = (id: string, delta: number) => {
        const updated = cartItems.map(item => {
            if (item.id.toString() === id.toString()) {
                const newQty = item.quantity + delta;
                return newQty > 0 ? { ...item, quantity: newQty } : item;
            }
            return item;
        });
        setCartItems(updated);
        localStorage.setItem('aure_cart', JSON.stringify(updated));
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const removeItem = (id: string) => {
        const updated = cartItems.filter(item => item.id.toString() !== id.toString());
        setCartItems(updated);
        localStorage.setItem('aure_cart', JSON.stringify(updated));
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const clearCart = () => {
        setCartItems([]);
        localStorage.setItem('aure_cart', JSON.stringify([]));
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    if (!isLoaded) {
        return <div className="min-h-screen bg-ivory pt-32 text-center font-bold text-ink text-xl">Loading your cart...</div>;
    }

    return (
        <main className="min-h-screen bg-ivory pt-8 pb-20 px-4">
            <div className="max-w-6xl mx-auto w-full">
                
                <div className="mb-10 flex items-center text-sm font-medium text-stone-500">
                    <Link href="/" className="hover:text-emerald transition-colors">Home</Link>
                    <span className="mx-2">&gt;</span>
                    <span className="text-ink font-bold">Cart</span>
                </div>

                <div className="mb-10 flex items-center justify-between">
                    <h1 className="text-4xl font-bold text-ink">Cart</h1>
                    
                    {cartItems.length > 0 && (
                        <button 
                            onClick={clearCart} 
                            className="flex items-center gap-2 text-sm font-bold text-red-500 hover:text-red-600 transition-colors"
                        >
                            <FontAwesomeIcon icon={faXmark} className="w-4 h-4" /> Clear Cart
                        </button>
                    )}
                </div>

                {cartItems.length === 0 ? (
                    <div className="py-24 text-center bg-white border border-stone-100 rounded-3xl shadow-sm flex flex-col items-center">
                        <div className="w-16 h-16 bg-stone-50 rounded-full flex items-center justify-center text-stone-300 mb-4">
                            <FontAwesomeIcon icon={faShoppingCart} className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-bold text-ink mb-2">Your cart is feeling light</h2>
                        <p className="text-stone-500 mb-8 max-w-sm">Explore our collection of skincare essentials and add your favorites to the cart.</p>
                        <Link href="/shop" className="px-8 py-4 bg-ink text-white font-bold rounded-xl hover:bg-emerald transition-colors shadow-lg">
                            Explore Shop
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        
                        <div className="lg:col-span-2 space-y-4">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                                    <div className="relative w-28 h-28 bg-stone-50 rounded-xl overflow-hidden shrink-0 border border-stone-100">
                                        <Image src={item.image} alt={item.name} fill className="object-contain p-2" />
                                    </div>

                                    <div className="flex-1 text-center sm:text-left">
                                        <h3 className="font-semibold text-base text-ink mb-1">{item.name}</h3>
                                        <p className="text-emerald font-bold text-lg mb-4">₦ {item.price.toLocaleString()}</p>
                                        
                                        <div className="flex items-center justify-center sm:justify-start gap-6">
                                            <div className="flex items-center border-2 border-stone-200 rounded-xl px-3 py-1.5 gap-4 bg-stone-50">
                                                <button onClick={() => updateQuantity(item.id, -1)} className="text-stone-400 hover:text-ink font-bold text-lg">-</button>
                                                <span className="text-sm font-bold text-ink">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)} className="text-stone-400 hover:text-ink font-bold text-lg">+</button>
                                            </div>

                                            <button onClick={() => removeItem(item.id)} className="text-stone-400 hover:text-red-500 transition-colors flex items-center gap-1.5 text-sm font-semibold">
                                                <FontAwesomeIcon icon={faTrash} className="w-4 h-4" /> Remove
                                            </button>
                                        </div>
                                    </div>

                                    <div className="text-right hidden sm:block">
                                        <span className="text-xs text-stone-400 uppercase tracking-widest block mb-1">Total</span>
                                        <span className="font-bold text-lg text-ink">₦ {(item.price * item.quantity).toLocaleString()}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm sticky top-10 space-y-6">
                                <h3 className="text-xl font-bold text-ink border-b border-stone-100 pb-4">Order Summary</h3>
                                
                                <div className="space-y-4 max-h-60 overflow-y-auto pr-2 border-b border-stone-100 pb-4">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="flex justify-between text-sm text-stone-600">
                                            <span className="pr-4 leading-relaxed">{item.name} x{item.quantity}</span>
                                            <span className="font-bold text-ink whitespace-nowrap">₦ {(item.price * item.quantity).toLocaleString()}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-3 text-stone-600">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span className="font-bold text-ink">₦ {subtotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Shipping</span>
                                        <span className="text-emerald font-medium">Calculated at checkout</span>
                                    </div>
                                </div>

                                <div className="border-t border-stone-100 pt-4 flex justify-between items-center text-lg font-bold text-ink">
                                    <span>Estimated Total</span>
                                    <span className="text-2xl text-emerald">₦ {subtotal.toLocaleString()}</span>
                                </div>

                                <Link 
                                    href="/checkout"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full bg-ink text-white font-bold py-4 rounded-xl hover:bg-emerald transition-colors shadow-lg flex items-center justify-center gap-2 text-center"
                                >
                                    Proceed to Checkout <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </main>
    );
}