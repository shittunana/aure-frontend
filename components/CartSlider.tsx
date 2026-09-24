"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faTrash, faArrowRight } from "@fortawesome/free-solid-svg-icons";

interface CartSliderProps {
    isOpen: boolean;
    onClose: () => void;
    cartItems: any[];
    onUpdateQuantity: (id: string, delta: number) => void;
    onRemoveItem: (id: string) => void;
}

export default function CartSlider({
    isOpen,
    onClose,
    cartItems,
    onUpdateQuantity,
    onRemoveItem,
}: CartSliderProps) {
    const [subtotal, setSubtotal] = useState(0);

    useEffect(() => {
        const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        setSubtotal(total);
    }, [cartItems]);

    return (
        <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-100 invisible pointer-events-none'}`}>
            <div 
                className={`absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} 
                onClick={onClose} 
            />

            <div className={`absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                
                <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
                    <h2 className="font-bold text-lg text-ink">Your Cart ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</h2>
                    <button onClick={onClose} className="p-2 text-stone-400 hover:text-ink transition-colors">
                        <FontAwesomeIcon icon={faXmark} className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                    {cartItems.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-stone-400 mb-4">Your cart is currently empty.</p>
                            <button 
                                onClick={onClose}
                                className="px-6 py-3 bg-ink text-white font-bold rounded-xl hover:bg-emerald transition-colors"
                            >
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4 items-center bg-stone-50 p-4 rounded-2xl border border-stone-100">
                                <div className="relative w-20 h-20 bg-white rounded-xl overflow-hidden shrink-0 border border-stone-200">
                                    <Image src={item.image} alt={item.name} fill className="object-contain p-2" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold text-sm text-ink truncate mb-1">{item.name}</h4>
                                    <p className="text-sm font-bold text-emerald mb-3">₦ {item.price.toLocaleString()}</p>
                                    
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center border border-stone-200 bg-white rounded-lg px-2 py-1 gap-3">
                                            <button onClick={() => onUpdateQuantity(item.id, -1)} className="text-stone-400 hover:text-ink font-bold">-</button>
                                            <span className="text-xs font-bold text-ink">{item.quantity}</span>
                                            <button onClick={() => onUpdateQuantity(item.id, 1)} className="text-stone-400 hover:text-ink font-bold">+</button>
                                        </div>
                                        <button onClick={() => onRemoveItem(item.id)} className="text-stone-400 hover:text-red-500 transition-colors p-1">
                                            <FontAwesomeIcon icon={faTrash} className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="p-6 border-t border-stone-100 bg-stone-50 space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-stone-500 font-medium">Subtotal</span>
                            <span className="text-xl font-bold text-ink">₦ {subtotal.toLocaleString()}</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                            <Link 
                                href="/cart"
                                onClick={onClose}
                                className="w-full text-center bg-white border-2 border-ink text-ink font-bold py-3.5 rounded-xl hover:bg-stone-100 transition-colors shadow-sm"
                            >
                                View Cart
                            </Link>
                            <Link 
                                href="/checkout"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={onClose}
                                className="w-full text-center bg-ink text-white font-bold py-3.5 rounded-xl hover:bg-emerald transition-colors shadow-lg flex items-center justify-center gap-2"
                            >
                                Checkout <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}