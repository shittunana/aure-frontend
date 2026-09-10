"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faTrash, faShoppingBag } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";

interface CartItem {
    id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
}

interface CartSliderProps {
    isOpen: boolean;
    onClose: () => void;
    cartItems: CartItem[];
    onUpdateQuantity: (id: string, delta: number) => void;
    onRemoveItem: (id: string) => void;
}

export default function CartSlider({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }: CartSliderProps) {
    if (!isOpen) return null;

    // Calculate total price dynamically
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop overlay */}
            <div 
                className="absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Sliding Drawer */}
            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
                <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
                    
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
                        <div className="flex items-center gap-2">
                            <FontAwesomeIcon icon={faShoppingBag} className="text-emerald w-5 h-5" />
                            <h2 className="font-bold text-lg text-ink">Your Shopping Cart</h2>
                        </div>
                        <button 
                            onClick={onClose}
                            className="text-stone-400 hover:text-ink transition-colors p-2"
                        >
                            <FontAwesomeIcon icon={faTimes} className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Cart Items List */}
                    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                        {cartItems.length === 0 ? (
                            <div className="text-center py-20 text-stone-400 flex flex-col items-center gap-3">
                                <FontAwesomeIcon icon={faShoppingBag} className="w-12 h-12 text-stone-200" />
                                <p>Your cart is currently empty.</p>
                            </div>
                        ) : (
                            cartItems.map((item) => (
                                <div key={item.id} className="flex gap-4 items-center bg-stone-50 p-4 rounded-xl border border-stone-100">
                                    <div className="relative w-16 h-16 bg-white rounded-lg overflow-hidden flex-shrink-0 border border-stone-200">
                                        <Image src={item.image} alt={item.name} fill className="object-contain p-2" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-sm text-ink line-clamp-1">{item.name}</h4>
                                        <p className="text-emerald font-bold text-sm mt-1">₦ {item.price.toLocaleString()}</p>
                                        
                                        {/* Quantity Controller */}
                                        <div className="flex items-center gap-3 mt-2">
                                            <div className="flex items-center border border-stone-200 bg-white rounded-lg px-2 py-0.5 text-xs font-bold gap-2">
                                                <button onClick={() => onUpdateQuantity(item.id, -1)} className="text-stone-400 hover:text-ink">&minus;</button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => onUpdateQuantity(item.id, 1)} className="text-stone-400 hover:text-ink">+</button>
                                            </div>
                                            <button 
                                                onClick={() => onRemoveItem(item.id)} 
                                                className="text-stone-400 hover:text-red-500 transition-colors ml-auto"
                                            >
                                                <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer / Total & Checkout */}
                    {cartItems.length > 0 && (
                        <div className="border-t border-stone-100 px-6 py-6 bg-stone-50/50">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-stone-500 font-medium">Subtotal</span>
                                <span className="text-xl font-bold text-ink">₦ {totalPrice.toLocaleString()}</span>
                            </div>
                            <p className="text-xs text-stone-400 mb-6">Shipping and taxes calculated at checkout.</p>
                            
                            <Link 
                                href="/checkout" 
                                onClick={onClose}
                                className="w-full bg-ink text-white font-bold py-4 rounded-xl hover:bg-emerald transition-colors text-center block shadow-lg"
                            >
                                Proceed to Checkout
                            </Link>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}