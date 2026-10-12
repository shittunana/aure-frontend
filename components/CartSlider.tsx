"use client";

import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faTrash, faPlus, faMinus, faShoppingBag } from "@fortawesome/free-solid-svg-icons";

export default function CartSlider({
    isOpen,
    onClose,
    cartItems,
    onUpdateQuantity,
    onRemoveItem
}: {
    isOpen: boolean;
    onClose: () => void;
    cartItems: any[];
    onUpdateQuantity: (id: string, delta: number) => void;
    onRemoveItem: (id: string) => void;
}) {
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
            <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
            <div className={`absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                
                <div className="flex items-center justify-between p-6 border-b border-stone-100">
                    <div className="flex items-center gap-2">
                        <FontAwesomeIcon icon={faShoppingBag} className="w-5 h-5 text-emerald" />
                        <h2 className="font-bold text-lg text-ink">Your Shopping Cart ({cartItems.length})</h2>
                    </div>
                    <button onClick={onClose} className="text-stone-400 hover:text-ink transition-colors p-2">
                        <FontAwesomeIcon icon={faXmark} className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {cartItems.length === 0 ? (
                        <div className="text-center py-20 text-stone-400">
                            <p className="font-medium text-sm">Your cart is currently empty.</p>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4 p-4 rounded-2xl bg-stone-50 border border-stone-100 items-center justify-between">
                                <div className="relative w-16 h-16 bg-white rounded-xl border border-stone-200 shrink-0">
                                    <Image src={item.image} alt={item.name} fill className="object-contain p-1" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-xs text-ink line-clamp-1">{item.name}</h4>
                                    <span className="font-bold text-emerald text-xs block mb-2">₦ {item.price.toLocaleString()}</span>
                                    <div className="flex items-center gap-2">
                                        <button onClick={() => onUpdateQuantity(item.id, -1)} className="w-6 h-6 rounded-md bg-white border border-stone-200 text-stone-600 flex items-center justify-center hover:bg-stone-100">
                                            <FontAwesomeIcon icon={faMinus} className="w-2.5 h-2.5" />
                                        </button>
                                        <span className="font-bold text-xs text-ink">{item.quantity}</span>
                                        <button onClick={() => onUpdateQuantity(item.id, 1)} className="w-6 h-6 rounded-md bg-white border border-stone-200 text-stone-600 flex items-center justify-center hover:bg-stone-100">
                                            <FontAwesomeIcon icon={faPlus} className="w-2.5 h-2.5" />
                                        </button>
                                    </div>
                                </div>
                                <button onClick={() => onRemoveItem(item.id)} className="text-stone-400 hover:text-red-500 transition-colors p-2">
                                    <FontAwesomeIcon icon={faTrash} className="w-4 h-4" />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="p-6 border-t border-stone-100 bg-stone-50 space-y-4">
                        <div className="flex justify-between items-center font-bold text-ink">
                            <span>Subtotal:</span>
                            <span className="text-emerald text-xl">₦ {subtotal.toLocaleString()}</span>
                        </div>
                        <Link 
                            href="/checkout" 
                            target="_blank" 
                            onClick={onClose}
                            className="w-full bg-ink text-white font-bold py-4 rounded-xl hover:bg-emerald transition-colors shadow-lg flex items-center justify-center gap-2"
                        >
                            Proceed to Checkout
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}