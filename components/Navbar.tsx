"use client";

import { useState } from 'react';
import Link from "next/link";
import {usePathname} from "next/navigation";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass, faShoppingCart, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { faHeart, faUser } from '@fortawesome/free-regular-svg-icons';
import AuthModal from './AuthModal';
import CartSlider from './CartSlider'; // IMPORT THE SLIDER

export default function Navbar() {
    const [isAuthModalOpen, setisAuthModalOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false); 
    const pathname = usePathname();
    const isCheckoutPage = pathname === '/checkout';
    const [cartItems, setCartItems] = useState([
        {
            id: "1",
            name: "CeraVe Foaming Facial Cleanser",
            price: 13500,
            image: "/images/products/cerave-cleanser.jpg",
            quantity: 1
        },
        {
            id: "3",
            name: "Dove Vanilla and Shea Butter Beauty Bar",
            price: 8500,
            image: "/images/products/dove-soap.jpg",
            quantity: 2
        }
    ]);

    // Quantity updater handler
    const handleUpdateQuantity = (id: string, delta: number) => {
        setCartItems(prev => prev.map(item => {
            if (item.id === id) {
                const newQty = item.quantity + delta;
                return newQty > 0 ? { ...item, quantity: newQty } : item;
            }
            return item;
        }));
    };

    // Remove item handler
    const handleRemoveItem = (id: string) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    return (
        <>
            <header className="w-full flex flex-col bg-ivory text-ink relative z-50">
                <div className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto w-full">

                    <div className="flex-1 hidden md:block">
                        <div className="relative w-full max-w-xs">
                            <input
                                type="text"
                                placeholder="Search All Products"
                                className="w-full pl-5 pr-10 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-emerald bg-transparent text-sm"
                            />
                            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-emerald cursor-pointer">
                                <FontAwesomeIcon icon={faMagnifyingGlass} className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                    
                    <div className="flex-1 flex justify-center">
                        <Link href="/" className="font-bold text-3xl tracking-wide text-emerald">
                            AURÉ
                        </Link>
                    </div>

                    <div className="flex-1 flex justify-end items-center gap-6">
                        <div className="flex items-center gap-4">

                            <Link href="/wishlist" className="relative hover:text-emerald transition-colors cursor-pointer group">
                                <FontAwesomeIcon icon={faHeart} className="w-6 h-6" />
                                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-ink text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                                Wishlist
                                </span>
                            </Link>
                
                            <button
                                onClick={() => setisAuthModalOpen(true)}
                                className="relative hover:text-emerald transition-colors cursor-pointer group">
                                <FontAwesomeIcon icon={faUser} className="w-6 h-6" />
                                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-ink text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                                Account
                                </span>
                            </button>

                            {/* CART ICON BUTTON (Triggers the slider) */}
                            <button 
                                onClick={() => setIsCartOpen(true)} 
                                className="relative hover:text-emerald transition-colors cursor-pointer group"
                            >
                                <FontAwesomeIcon icon={faShoppingCart} className="w-6 h-6" />
                                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-ink text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                                Cart
                                </span>
                                <span className="absolute -top-2 -right-2 bg-emerald text-ivory text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>


                {!isCheckoutPage && (
                <nav className="w-full border-t border-b border-gray-200">
                    <ul className="flex items-center justify-center gap-20 md:gap-32 lg:gap-50 text-sm font-medium">

                        <li className="relative group py-4 cursor-pointer">
                            <div className="flex items-center gap-1 group-hover:text-emerald transition-colors">
                                Brands
                                <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
                            </div>
                            
                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-80 bg-ivory border border-stone-100 shadow-md rounded-lg p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <ul className="flex flex-col gap-3 text-ink">
                                    <li className="hover:text-emerald transition-colors"><a href="/brands/cosrx">COSRX</a></li>
                                    <li className="hover:text-emerald transition-colors"><a href="/brands/cerave">CERAVE</a></li>
                                    <li className="hover:text-emerald transition-colors"><a href="/brands/dove">DOVE</a></li>
                                </ul>
                            </div>
                        </li>

                        <li className="relative group py-4 cursor-pointer">
                            <div className="flex items-center gap-1 group-hover:text-emerald transition-colors">
                                Skin Concerns
                                <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
                            </div>
                            
                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-80 bg-ivory border border-stone-100 shadow-md rounded-md p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <ul className="flex flex-col gap-3 text-ink">
                                    <li className="hover:text-emerald transition-colors"><a href="/concerns/acne">Acne & Blemishes</a></li>
                                    <li className="hover:text-emerald transition-colors"><a href="/concerns/hyperpigmentation">Hyperpigmentation</a></li>
                                    <li className="hover:text-emerald transition-colors"><a href="/concerns/Aging">Aging</a></li>
                                </ul>
                            </div>
                        </li>

                        <li className="relative group py-4 cursor-pointer">
                            <div className="flex items-center gap-1 group-hover:text-emerald transition-colors">
                                Ingredients
                                <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
                            </div>
                            
                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-80 bg-ivory border border-stone-100 shadow-md rounded-md p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <ul className="flex flex-col gap-3 text-ink">
                                    <li className="hover:text-emerald transition-colors"><a href="/ingredients/niacinamide">Niacinamide</a></li>
                                    <li className="hover:text-emerald transition-colors"><a href="/ingredients/retinol">Retinol</a></li>
                                    <li className="hover:text-emerald transition-colors"><a href="/ingredients/ceramides">Ceramides</a></li>
                                </ul>
                            </div>
                        </li>

                        <li className="relative group py-4 cursor-pointer">
                            <div className="flex items-center gap-1 group-hover:text-emerald transition-colors">
                                Skin Type
                                <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
                            </div>
                            
                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-80 bg-ivory border border-stone-100 shadow-md rounded-md p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <ul className="flex flex-col gap-3 text-ink">
                                    <li className="hover:text-emerald transition-colors"><a href="/type/oily">Oily</a></li>
                                    <li className="hover:text-emerald transition-colors"><a href="/type/dry">Dry</a></li>
                                    <li className="hover:text-emerald transition-colors"><a href="/type/normal">Normal</a></li>
                                </ul>
                            </div>
                        </li>

                    </ul>
                </nav>
                )}

                <AuthModal
                    isOpen={isAuthModalOpen}
                    onClose={() => setisAuthModalOpen(false)}
                />

            </header>

            {/* CART SLIDER DRAWER */}
            <CartSlider 
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
            />
        </>
    );
}