"use client";

import { useState, useEffect } from 'react';
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass, faShoppingCart, faBars, faArrowLeft, faXmark } from '@fortawesome/free-solid-svg-icons';
import { faHeart, faUser } from '@fortawesome/free-regular-svg-icons';
import AuthModal from './AuthModal';
import CartSlider from './CartSlider';

export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname();
    const [isAuthModalOpen, setisAuthModalOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [cartItems, setCartItems] = useState<any[]>([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const loadState = () => {
            const storedCart = JSON.parse(localStorage.getItem('aure_cart') || '[]');
            setCartItems(storedCart);
            setIsLoggedIn(!!localStorage.getItem('aure_user'));
        };
        
        loadState();

        const handleOpenAuth = () => setisAuthModalOpen(true);
        const handleAuthChange = () => setIsLoggedIn(!!localStorage.getItem('aure_user'));

        window.addEventListener('cartUpdated', loadState);
        window.addEventListener('openAuthModal', handleOpenAuth);
        window.addEventListener('authStatusChanged', handleAuthChange);

        return () => {
            window.removeEventListener('cartUpdated', loadState);
            window.removeEventListener('openAuthModal', handleOpenAuth);
            window.removeEventListener('authStatusChanged', handleAuthChange);
        };
    }, []);

    if (pathname.startsWith('/admin')) {
        return null;
    }

    const searchBestsellers = [
        { id: "1", name: "CeraVe Foaming Facial Cleanser", price: 13500, image: "/images/products/cerave-cleanser.jpg" },
        { id: "5", name: "Corsx Hyaluronic Acid Intensive Cream", price: 12900, image: "/images/products/corsx-cream.jpg" },
        { id: "10", name: "CeraVe Skin Renewing Retinol Serum", price: 18500, image: "/images/products/cerave-serum.jpg" },
        { id: "11", name: "COSRX Low pH Good Morning Gel", price: 11000, image: "/images/products/corsx-cleanser-1.jpg" },
        { id: "14", name: "Dove Whole Body Deo (Coconut Vanilla)", price: 9500, image: "/images/products/dove-deo.jpg" }
    ];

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
        window.dispatchEvent(new Event('cartUpdated')); 
    };

    const handleRemoveItem = (id: string) => {
        const updatedCart = cartItems.filter(item => item.id.toString() !== id.toString());
        setCartItems(updatedCart);
        localStorage.setItem('aure_cart', JSON.stringify(updatedCart));
        window.dispatchEvent(new Event('cartUpdated')); 
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/shop?q=${encodeURIComponent(searchQuery)}`;
        }
    };

    const handleAccountClick = () => {
        if (isLoggedIn) {
            router.push('/dashboard');
        } else {
            setisAuthModalOpen(true);
        }
    };

    return (
        <>
            <header className="w-full bg-ivory text-ink relative z-40 border-b border-stone-100">
                <div className="flex items-center justify-between px-4 md:px-6 py-5 max-w-7xl mx-auto w-full">

                    <div className="flex-1 md:hidden">
                        <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 -ml-2 text-ink hover:text-emerald transition-colors">
                            <FontAwesomeIcon icon={faBars} className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex-1 hidden md:flex items-center gap-8 h-full">
                        <Link href="/shop" className="font-medium text-sm hover:text-emerald transition-colors py-2">Shop</Link>
                        <Link href="/brands" className="font-medium text-sm hover:text-emerald transition-colors py-2">Brands</Link>
                    </div>

                    <div className="flex-1 flex justify-center">
                        <Link href="/" className="font-bold text-3xl tracking-wide text-emerald">AURÉ</Link>
                    </div>

                    <div className="flex-1 flex justify-end items-center gap-5 md:gap-6">
                        <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="text-ink hover:text-emerald transition-colors cursor-pointer relative z-50">
                            <FontAwesomeIcon icon={isSearchOpen ? faXmark : faMagnifyingGlass} className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                        
                        <Link href="/wishlist" className="hidden md:block relative hover:text-emerald transition-colors cursor-pointer group text-ink">
                            <FontAwesomeIcon icon={faHeart} className="w-6 h-6" />
                        </Link>
            
                        <button onClick={handleAccountClick} className="hidden md:block relative hover:text-emerald transition-colors cursor-pointer group text-ink">
                            <FontAwesomeIcon icon={faUser} className="w-6 h-6" />
                        </button>

                        <button onClick={() => setIsCartOpen(true)} className="relative text-ink hover:text-emerald transition-colors cursor-pointer group">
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
                                    <Link href={`/shop/${product.id}`} key={product.id} onClick={() => setIsSearchOpen(false)} className="group flex items-center gap-3">
                                        <div className="relative w-16 h-16 shrink-0 bg-stone-50 rounded-md overflow-hidden border border-stone-100">
                                            <Image src={product.image} alt={product.name} fill sizes="64px" className="object-contain p-1 group-hover:scale-105 transition-transform duration-300" />
                                        </div>
                                        <div className="flex flex-col">
                                            <h4 className="text-xs font-semibold text-ink line-clamp-2 group-hover:text-emerald transition-colors leading-snug mb-1">{product.name}</h4>
                                            <span className="text-xs font-bold text-emerald">₦ {product.price.toLocaleString()}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {isSearchOpen && <div className="fixed inset-0 bg-ink/40 backdrop-blur-sm z-30" onClick={() => setIsSearchOpen(false)} />}

            <div className={`fixed inset-0 z-50 transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
                <div className={`absolute inset-y-0 left-0 w-80 bg-white shadow-2xl flex flex-col transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="flex items-center px-6 py-5 border-b border-stone-100">
                        <button onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 text-stone-500 hover:text-ink font-semibold transition-colors">
                            <FontAwesomeIcon icon={faArrowLeft} className="w-5 h-5" /> Go Back
                        </button>
                    </div>
                    <div className="flex-1 px-6 py-8 flex flex-col gap-6 overflow-y-auto">
                        <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-ink hover:text-emerald transition-colors">Shop</Link>
                        <Link href="/brands" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-ink hover:text-emerald transition-colors">Brands</Link>
                    </div>
                    <div className="p-6 border-t border-stone-100 flex flex-col gap-4 bg-stone-50">
                        <button onClick={() => { setIsMobileMenuOpen(false); handleAccountClick(); }} className="w-full flex items-center gap-3 bg-white border border-stone-200 p-4 rounded-xl font-bold text-ink hover:border-emerald transition-colors shadow-sm">
                            <FontAwesomeIcon icon={faUser} className="w-5 h-5 text-emerald" /> {isLoggedIn ? 'My Dashboard' : 'My Account'}
                        </button>
                    </div>
                </div>
            </div>

            <AuthModal isOpen={isAuthModalOpen} onClose={() => setisAuthModalOpen(false)} />
            <CartSlider isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cartItems={cartItems} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} />
        </>
    );
}