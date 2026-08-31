import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faTwitter, faTiktok } from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
    return (
        <footer className="w-full bg-ink text-white pt-20 pb-10 px-4">
            <div className="max-w-7xl mx-auto">
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-b border-stone-700 pb-16">
                    
                    <div className="md:col-span-1">
                        <Link href="/" className="font-bold text-3xl tracking-wide text-emerald mb-6 block">
                            AURÉ
                        </Link>
                        <p className="text-stone-400 text-sm leading-relaxed mb-6">
                            Your trusted destination for authentic, premium skincare essentials. Carefully curated to help you achieve your best skin.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-stone-400 hover:text-emerald transition-colors"><FontAwesomeIcon icon={faInstagram} className="w-5 h-5" /></a>
                            <a href="#" className="text-stone-400 hover:text-emerald transition-colors"><FontAwesomeIcon icon={faTwitter} className="w-5 h-5" /></a>
                            <a href="#" className="text-stone-400 hover:text-emerald transition-colors"><FontAwesomeIcon icon={faTiktok} className="w-5 h-5" /></a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg mb-6 tracking-wide">Shop</h3>
                        <ul className="space-y-4 text-stone-400 text-sm">
                            <li><Link href="/shop" className="hover:text-emerald transition-colors">All Products</Link></li>
                            <li><Link href="/shop" className="hover:text-emerald transition-colors">New Arrivals</Link></li>
                            <li><Link href="/shop" className="hover:text-emerald transition-colors">Best Sellers</Link></li>
                            <li><Link href="/shop" className="hover:text-emerald transition-colors">Shop by Brand</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg mb-6 tracking-wide">Support</h3>
                        <ul className="space-y-4 text-stone-400 text-sm">
                            <li><a href="#" className="hover:text-emerald transition-colors">Contact Us</a></li>
                            <li><a href="#" className="hover:text-emerald transition-colors">FAQs</a></li>
                            <li><a href="#" className="hover:text-emerald transition-colors">Shipping & Delivery</a></li>
                            <li><a href="#" className="hover:text-emerald transition-colors">Returns & Refunds</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg mb-6 tracking-wide">Stay Connected</h3>
                        <p className="text-stone-400 text-sm mb-4">
                            Subscribe to receive updates, access to exclusive deals, and more.
                        </p>
                        <form className="flex flex-col gap-3">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                className="w-full bg-stone-800 text-white placeholder-stone-500 border border-stone-700 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald transition-colors"
                            />
                            <button className="w-full bg-emerald text-white font-bold rounded-lg px-4 py-3 hover:bg-emerald/90 transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>

                </div>

                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-stone-500 gap-4">
                    <p>©2026 AURÉ Skincare. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}