"use client";

import { useState, useEffect } from 'react';
import Link from "next/link";
import Image from "next/image";
import { usePathname } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass, faShoppingCart, faBars, faArrowLeft, faXmark, faHeart as faSolidHeart } from '@fortawesome/free-solid-svg-icons';
import { faHeart, faUser } from '@fortawesome/free-regular-svg-icons';
import AuthModal from './AuthModal';
import CartSlider from './CartSlider';

export default function Navbar() {
    const [isAuthModalOpen, setisAuthModalOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const pathname = usePathname();
    const isCheckoutPage = pathname === '/checkout';

    // 1. Cart State now starts empty and loads from localStorage
    const [cartItems, setCartItems] = useState<any[]>([]);

    useEffect(() => {
        const loadCart = () => {
            const storedCart = JSON.parse(localStorage.getItem('aure_cart') || '[]');
            setCartItems(storedCart);
        };
        
        // Load on mount
        loadCart();

        // Listen for the custom 'cartUpdated' event from other pages
        window.addEventListener('cartUpdated', loadCart);
        return () => window.removeEventListener('cartUpdated', loadCart);
    }, []);

    const searchBestsellers = [
        { id: "1", name: "CeraVe Foaming Facial Cleanser", price: 13500, image: "/images/products/cerave-cleanser.jpg" },
        { id: "5", name: "Corsx Hyaluronic Acid Intensive Cream", price: 12900, image: "/images/products/corsx-cream.jpg" },
        { id: "10", name: "CeraVe Skin Renewing Retinol Serum", price: 18500, image: "/images/products/cerave-serum.jpg" },
        { id: "11", name: "COSRX Low pH Good Morning Gel", price: 11000, image: "/images/products/corsx-cleanser-1.jpg" },
        { id: "14", name: "Dove Whole Body Deo (Coconut Vanilla)", price: 9500, image: "/images/products/dove-deo.jpg" }
    ];

    // 2. Sync quantity updates back to localStorage
    const handleUpdateQuantity = (id: string, delta: number) => {
        const updatedCart = cartItems.map(item => {
            if (item.id.toString() === id.toString()) {
                const newQty = item.quantity + delta;
                return newQty > 0 ? { ...item, quantity: newQty } : item;
            }
            return item;
        });
        setCartItems(updatedCart);
        localStorage.setItem('aure_cart', JSON.stringify(updatedCart));
    };

    // 3. Sync removals back to localStorage
    const handleRemoveItem = (id: string) => {
        const updatedCart = cartItems.filter(item => item.id.toString() !== id.toString());
        setCartItems(updatedCart);
        localStorage.setItem('aure_cart', JSON.stringify(updatedCart));
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/shop?q=${encodeURIComponent(searchQuery)}`;
        }
    };

    return (
        <>
            <header className="w-full bg-ivory text-ink relative z-40 border-b border-stone-100">
                <div className="flex items-center justify-between px-4 md:px-6 py-5 max-w-7xl mx-auto w-full">

                    <div className="flex-1 md:hidden">
                        <button 
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="p-2 -ml-2 text-ink hover:text-emerald transition-colors"
                        >
                            <FontAwesomeIcon icon={faBars} className="w-6 h-6" />
                        </button>
                    </div>

                    {!isCheckoutPage && (
                        <div className="flex-1 hidden md:flex items-center gap-8 h-full">
                            
                            <div className="group h-full flex items-center cursor-pointer">
                                <span className="font-medium text-sm hover:text-emerald transition-colors py-2 flex items-center gap-1">
                                    Shop
                                </span>
                                
                                <div className="absolute top-full left-0 w-full bg-white border-b border-stone-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                                    <div className="max-w-7xl mx-auto px-6 py-10 flex justify-between">
                                        <div className="grid grid-cols-4 gap-12 w-3/4">
                                            <div>
                                                <h4 className="text-xs font-bold text-stone-400 mb-4 tracking-widest uppercase">By Category</h4>
                                                <ul className="space-y-3 text-sm font-medium text-stone-600">
                                                    <li><Link href="/shop" className="hover:text-emerald transition-colors">Skincare</Link></li>
                                                    <li><Link href="/shop" className="hover:text-emerald transition-colors">Body Care</Link></li>
                                                    <li><Link href="/shop" className="hover:text-emerald transition-colors">Sun Protection</Link></li>
                                                </ul>
                                            </div>
                                            <div>
                                                <h4 className="text-xs font-bold text-stone-400 mb-4 tracking-widest uppercase">By Concern</h4>
                                                <ul className="space-y-3 text-sm font-medium text-stone-600">
                                                    <li><Link href="/concerns/acne" className="hover:text-emerald transition-colors">Acne & Blemishes</Link></li>
                                                    <li><Link href="/concerns/hyperpigmentation" className="hover:text-emerald transition-colors">Hyperpigmentation</Link></li>
                                                    <li><Link href="/concerns/aging" className="hover:text-emerald transition-colors">Anti-Aging</Link></li>
                                                </ul>
                                            </div>
                                            <div>
                                                <h4 className="text-xs font-bold text-stone-400 mb-4 tracking-widest uppercase">By Skin Type</h4>
                                                <ul className="space-y-3 text-sm font-medium text-stone-600">
                                                    <li><Link href="/type/oily" className="hover:text-emerald transition-colors">Oily Skin</Link></li>
                                                    <li><Link href="/type/dry" className="hover:text-emerald transition-colors">Dry Skin</Link></li>
                                                    <li><Link href="/type/normal" className="hover:text-emerald transition-colors">Normal / Combination</Link></li>
                                                </ul>
                                            </div>
                                            <div>
                                                <h4 className="text-xs font-bold text-stone-400 mb-4 tracking-widest uppercase">By Ingredient</h4>
                                                <ul className="space-y-3 text-sm font-medium text-stone-600">
                                                    <li><Link href="/ingredients/niacinamide" className="hover:text-emerald transition-colors">Niacinamide</Link></li>
                                                    <li><Link href="/ingredients/retinol" className="hover:text-emerald transition-colors">Retinol</Link></li>
                                                    <li><Link href="/ingredients/ceramides" className="hover:text-emerald transition-colors">Ceramides</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="w-1/4 bg-stone-50 rounded-xl p-6 flex flex-col justify-center items-center text-center">
                                            <span className="text-xs font-bold text-emerald uppercase tracking-widest mb-2">New Arrivals</span>
                                            <h3 className="font-bold text-xl text-ink mb-4">Discover COSRX</h3>
                                            <Link href="/brands/cosrx" className="text-sm font-bold border-b-2 border-ink pb-1 hover:text-emerald hover:border-emerald transition-colors">Shop Brand</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="group h-full flex items-center cursor-pointer">
                                <span className="font-medium text-sm hover:text-emerald transition-colors py-2 flex items-center gap-1">
                                    Brands
                                </span>
                                
                                <div className="absolute top-full left-0 w-full bg-white border-b border-stone-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                                    <div className="max-w-7xl mx-auto px-6 py-10">
                                        
                                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
                                            <div>
                                                <ul className="space-y-3 text-sm font-medium text-stone-600">
                                                    <li><Link href="/brands/cerave" className="hover:text-emerald transition-colors">CeraVe</Link></li>
                                                    <li><Link href="/brands/cosrx" className="hover:text-emerald transition-colors">COSRX</Link></li>
                                                    <li><Link href="/brands/dove" className="hover:text-emerald transition-colors">Dove</Link></li>
                                                    <li><Link href="/brands/facefacts" className="hover:text-emerald transition-colors">Facefacts</Link></li>
                                                </ul>
                                            </div>
                                            <div>
                                                <ul className="space-y-3 text-sm font-medium text-stone-600">
                                                    <li><Link href="/brands/dr-rashel" className="hover:text-emerald transition-colors">Dr. Rashel</Link></li>
                                                    <li><Link href="/brands/mary-may" className="hover:text-emerald transition-colors">Mary & May</Link></li>
                                                    <li><Link href="/brands/beauty-formulas" className="hover:text-emerald transition-colors">Beauty Formulas</Link></li>
                                                    <li><Link href="/brands/simple" className="hover:text-emerald transition-colors">Simple</Link></li>
                                                </ul>
                                            </div>
                                            <div>
                                                <ul className="space-y-3 text-sm font-medium text-stone-600">
                                                    <li><Link href="/brands/skin-aqua" className="hover:text-emerald transition-colors">Skin Aqua</Link></li>
                                                    <li><Link href="/brands/paulas-choice" className="hover:text-emerald transition-colors">Paula's Choice</Link></li>
                                                    <li><Link href="/brands/vaseline" className="hover:text-emerald transition-colors">Vaseline</Link></li>
                                                </ul>
                                            </div>
                                        </div>

                                        <div className="mt-8 pt-6 border-t border-stone-100 flex justify-center">
                                            <Link href="/brands" className="text-sm font-bold text-emerald hover:text-ink transition-colors underline underline-offset-4">
                                                View All Brands
                                            </Link>
                                        </div>
                                        
                                    </div>
                                </div>
                            </div>

                        </div>
                    )}

                    <div className="flex-1 flex justify-center">
                        <Link href="/" className="font-bold text-3xl tracking-wide text-emerald">
                            AURÉ
                        </Link>
                    </div>

                    <div className="flex-1 flex justify-end items-center gap-5 md:gap-6">
                        
                        <button 
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="text-ink hover:text-emerald transition-colors cursor-pointer relative z-50"
                        >
                            <FontAwesomeIcon icon={isSearchOpen ? faXmark : faMagnifyingGlass} className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                        
                        {!isCheckoutPage && (
                            <>
                                <Link href="/wishlist" className="hidden md:block relative hover:text-emerald transition-colors cursor-pointer group text-ink">
                                    <FontAwesomeIcon icon={faHeart} className="w-6 h-6" />
                                    <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-ink text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                                        Wishlist
                                    </span>
                                </Link>
                    
                                <button
                                    onClick={() => setisAuthModalOpen(true)}
                                    className="hidden md:block relative hover:text-emerald transition-colors cursor-pointer group text-ink"
                                >
                                    <FontAwesomeIcon icon={faUser} className="w-6 h-6" />
                                    <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-ink text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                                        Account
                                    </span>
                                </button>
                            </>
                        )}

                        <button 
                            onClick={() => setIsCartOpen(true)} 
                            className="relative text-ink hover:text-emerald transition-colors cursor-pointer group"
                        >
                            <FontAwesomeIcon icon={faShoppingCart} className="w-5 h-5 md:w-6 md:h-6" />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-emerald text-ivory text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                                </span>
                            )}
                        </button>

                    </div>
                </div>

                <div className={`absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 overflow-hidden ${isSearchOpen ? 'max-h-[600px] opacity-100 border-b border-stone-200' : 'max-h-0 opacity-0'}`}>
                    <div className="max-w-7xl mx-auto px-6 py-6 md:py-8">
                        <form onSubmit={handleSearchSubmit} className="border-b border-stone-200 pb-3 mb-6 flex items-center">
                            <input 
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Let's get you what you need"
                                className="w-full text-lg md:text-xl font-normal text-ink placeholder:text-stone-300 focus:outline-none bg-transparent"
                            />
                            <button type="submit" className="text-stone-400 hover:text-emerald transition-colors ml-4">
                                <FontAwesomeIcon icon={faMagnifyingGlass} className="w-5 h-5" />
                            </button>
                        </form>

                        <div>
                            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4">Shop Bestsellers</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                                {searchBestsellers.map((product) => (
                                    <Link 
                                        href={`/shop/${product.id}`} 
                                        key={product.id} 
                                        onClick={() => setIsSearchOpen(false)}
                                        className="group flex items-center gap-3"
                                    >
                                        <div className="relative w-16 h-16 shrink-0 bg-stone-50 rounded-md overflow-hidden border border-stone-100">
                                            <Image 
                                                src={product.image} 
                                                alt={product.name} 
                                                fill 
                                                sizes="64px" 
                                                className="object-contain p-1 group-hover:scale-105 transition-transform duration-300" 
                                            />
                                        </div>
                                        <div className="flex flex-col">
                                            <h4 className="text-xs font-semibold text-ink line-clamp-2 group-hover:text-emerald transition-colors leading-snug mb-1">
                                                {product.name}
                                            </h4>
                                            <span className="text-xs font-bold text-emerald">
                                                ₦ {product.price.toLocaleString()}
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {isSearchOpen && (
                <div 
                    className="fixed inset-0 bg-ink/40 backdrop-blur-sm z-30" 
                    onClick={() => setIsSearchOpen(false)}
                />
            )}

            <div className={`fixed inset-0 z-50 transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
                
                <div className={`absolute inset-y-0 left-0 w-80 bg-white shadow-2xl flex flex-col transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    
                    <div className="flex items-center px-6 py-5 border-b border-stone-100">
                        <button 
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-3 text-stone-500 hover:text-ink font-semibold transition-colors"
                        >
                            <FontAwesomeIcon icon={faArrowLeft} className="w-5 h-5" />
                            Go Back
                        </button>
                    </div>

                    <div className="flex-1 px-6 py-8 flex flex-col gap-6 overflow-y-auto">
                        
                        <div>
                            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Brands</h3>
                            <div className="flex flex-col gap-3 pl-2">
                                <Link href="/brands/cerave" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-medium text-stone-600 hover:text-emerald transition-colors">CeraVe</Link>
                                <Link href="/brands/cosrx" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-medium text-stone-600 hover:text-emerald transition-colors">COSRX</Link>
                                <Link href="/brands/dove" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-medium text-stone-600 hover:text-emerald transition-colors">Dove</Link>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-stone-100">
                            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Categories</h3>
                            <div className="flex flex-col gap-3 pl-2">
                                <Link href="/concerns/acne" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-medium text-stone-600 hover:text-emerald transition-colors">Skin Concerns</Link>
                                <Link href="/type/oily" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-medium text-stone-600 hover:text-emerald transition-colors">Skin Type</Link>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 border-t border-stone-100 flex flex-col gap-4 bg-stone-50">
                        <button 
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                setisAuthModalOpen(true);
                            }}
                            className="w-full flex items-center gap-3 bg-white border border-stone-200 p-4 rounded-xl font-bold text-ink hover:border-emerald transition-colors shadow-sm"
                        >
                            <FontAwesomeIcon icon={faUser} className="w-5 h-5 text-emerald" />
                            My Account
                        </button>
                        <Link 
                            href="/wishlist"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="w-full flex items-center gap-3 bg-white border border-stone-200 p-4 rounded-xl font-bold text-ink hover:border-emerald transition-colors shadow-sm"
                        >
                            <FontAwesomeIcon icon={faSolidHeart} className="w-5 h-5 text-emerald" />
                            My Wishlist
                        </Link>
                    </div>
                </div>
            </div>

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setisAuthModalOpen(false)}
            />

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