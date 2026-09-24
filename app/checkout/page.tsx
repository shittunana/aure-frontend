"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTag } from "@fortawesome/free-solid-svg-icons";

export default function CheckoutPage() {
    const [cartItems, setCartItems] = useState<any[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [deliveryMethod, setDeliveryMethod] = useState("door");
    const [paymentMethod, setPaymentMethod] = useState("paystack");
    const [couponCode, setCouponCode] = useState("");

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem('aure_cart') || '[]');
        setCartItems(storedCart);
        setIsLoaded(true);
    }, []);

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    
    const shippingFee = deliveryMethod === "door" ? 3500 : 0;
    const transactionFee = Math.round((subtotal + shippingFee) * 0.015);
    const total = subtotal + shippingFee + transactionFee;

    const handleApplyCoupon = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Coupon code "${couponCode}" applied! (Backend logic pending)`);
    };

    if (!isLoaded) return <div className="min-h-screen bg-ivory pt-32 text-center font-bold">Loading checkout...</div>;

    return (
        <main className="min-h-screen bg-stone-50 pt-8 pb-20 px-4">
            
            <div className="max-w-7xl mx-auto mb-8 flex items-center text-sm font-medium text-stone-500">
                <Link href="/" className="hover:text-emerald transition-colors">Home</Link>
                <span className="mx-2">&gt;</span>
                <Link href="/cart" className="hover:text-emerald transition-colors">Cart</Link>
                <span className="mx-2">&gt;</span>
                <span className="text-ink font-bold">Checkout</span>
            </div>

            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
                
                <div className="w-full lg:w-3/5 space-y-6">
                    
                    <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-stone-100">
                        <h2 className="text-xl md:text-2xl font-bold text-ink mb-2">Shipping address</h2>
                        <p className="text-stone-500 mb-8">Enter your delivery details</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-ink mb-2">First Name <span className="text-red-500">*</span></label>
                                <input type="text" placeholder="Enter first name" className="w-full p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald bg-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-2">Last Name <span className="text-red-500">*</span></label>
                                <input type="text" placeholder="Enter last name" className="w-full p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald bg-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-2">Email Address <span className="text-red-500">*</span></label>
                                <input type="email" placeholder="Enter email address" className="w-full p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald bg-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-2">Phone <span className="text-red-500">*</span></label>
                                <input type="tel" placeholder="Enter phone number" className="w-full p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald bg-transparent" />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-bold text-ink mb-2">Country/Region <span className="text-red-500">*</span></label>
                                <input type="text" placeholder="E.g., Nigeria, USA, UK" className="w-full p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald bg-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-2">State/Province <span className="text-red-500">*</span></label>
                                <input type="text" placeholder="E.g., Lagos, Texas, London" className="w-full p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald bg-transparent" />
                            </div>
                            
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-ink mb-2">Address <span className="text-red-500">*</span></label>
                                <input type="text" placeholder="Enter your full street address" className="w-full p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald bg-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-2">City <span className="text-red-500">*</span></label>
                                <input type="text" placeholder="Enter city" className="w-full p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald bg-transparent" />
                            </div>
                            
                            <div className="md:col-span-2 pt-4">
                                <label className="block text-sm font-bold text-ink mb-2">Order Notes (Optional)</label>
                                <textarea placeholder="Notes about your order, e.g. special notes for delivery." rows={3} className="w-full p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald bg-transparent"></textarea>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-stone-100">
                        <h3 className="text-xl font-bold text-ink mb-6">Delivery Method</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <label className={`border-2 p-5 rounded-2xl cursor-pointer transition-colors ${deliveryMethod === 'door' ? 'border-emerald bg-emerald/5' : 'border-stone-200 hover:border-stone-300'}`}>
                                <input type="radio" name="delivery" className="hidden" checked={deliveryMethod === 'door'} onChange={() => setDeliveryMethod('door')} />
                                <h4 className="font-bold text-ink mb-2">Door Delivery</h4>
                                <p className="text-xs text-stone-500">Delivered directly to your provided address.</p>
                            </label>
                            <label className={`border-2 p-5 rounded-2xl cursor-pointer transition-colors ${deliveryMethod === 'store' ? 'border-emerald bg-emerald/5' : 'border-stone-200 hover:border-stone-300'}`}>
                                <input type="radio" name="delivery" className="hidden" checked={deliveryMethod === 'store'} onChange={() => setDeliveryMethod('store')} />
                                <h4 className="font-bold text-ink mb-2">Store Pickup</h4>
                                <p className="text-xs text-stone-500">Ready within 48 hours. We will email you.</p>
                            </label>
                            <label className={`border-2 p-5 rounded-2xl cursor-pointer transition-colors ${deliveryMethod === 'locker' ? 'border-emerald bg-emerald/5' : 'border-stone-200 hover:border-stone-300'}`}>
                                <input type="radio" name="delivery" className="hidden" checked={deliveryMethod === 'locker'} onChange={() => setDeliveryMethod('locker')} />
                                <h4 className="font-bold text-ink mb-2">Locker Pickup</h4>
                                <p className="text-xs text-stone-500">Secure 24/7 pickup from a local locker.</p>
                            </label>
                        </div>
                    </div>

                </div>

                <div className="w-full lg:w-2/5">
                    <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-stone-100 sticky top-10">
                        <h3 className="text-xl font-bold text-ink mb-6">Summary</h3>
                        
                        <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex items-center gap-4">
                                    <div className="relative w-16 h-16 bg-stone-50 rounded-xl border border-stone-100 shrink-0">
                                        <Image src={item.image} alt={item.name} fill className="object-contain p-1" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-semibold text-ink line-clamp-1">{item.name}</h4>
                                        <span className="text-xs text-stone-500 font-bold">Qty: {item.quantity}</span>
                                    </div>
                                    <div className="text-sm font-bold text-ink whitespace-nowrap">
                                        ₦ {(item.price * item.quantity).toLocaleString()}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <form onSubmit={handleApplyCoupon} className="flex gap-2 mb-8 border-b border-stone-100 pb-8">
                            <div className="relative flex-1">
                                <FontAwesomeIcon icon={faTag} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
                                <input 
                                    type="text" 
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                    placeholder="Coupon code" 
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald text-sm" 
                                />
                            </div>
                            <button type="submit" className="bg-stone-800 text-white px-5 py-3 rounded-xl font-bold text-sm hover:bg-emerald transition-colors">
                                Apply
                            </button>
                        </form>

                        <div className="space-y-3 text-sm text-stone-600 mb-6">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span className="font-bold text-ink">₦ {subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping Fee</span>
                                <span className="font-bold text-ink">{shippingFee === 0 ? "Free" : `₦ ${shippingFee.toLocaleString()}`}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Transaction fees</span>
                                <span className="font-bold text-ink">₦ {transactionFee.toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center text-xl font-bold text-ink mb-8 border-t border-stone-100 pt-4">
                            <span>Total</span>
                            <span className="text-emerald">₦ {total.toLocaleString()}</span>
                        </div>

                        <div className="space-y-3 mb-8">
                            <label className={`block border-2 p-4 rounded-xl cursor-pointer transition-colors ${paymentMethod === 'seerbit' ? 'border-emerald' : 'border-stone-200'}`}>
                                <div className="flex items-center gap-3">
                                    <input type="radio" name="payment" checked={paymentMethod === 'seerbit'} onChange={() => setPaymentMethod('seerbit')} className="accent-emerald" />
                                    <span className="font-bold text-ink">SeerBit</span>
                                </div>
                                <p className="text-xs text-stone-500 mt-1 pl-6">Debit/Credit Cards, Online Banking, Bank Transfers.</p>
                            </label>
                            
                            <label className={`block border-2 p-4 rounded-xl cursor-pointer transition-colors ${paymentMethod === 'paystack' ? 'border-emerald' : 'border-stone-200'}`}>
                                <div className="flex items-center gap-3">
                                    <input type="radio" name="payment" checked={paymentMethod === 'paystack'} onChange={() => setPaymentMethod('paystack')} className="accent-emerald" />
                                    <span className="font-bold text-ink">Paystack</span>
                                </div>
                                <p className="text-xs text-stone-500 mt-1 pl-6">Pay with Debit/Credit Cards / Bank Transfer / USSD</p>
                            </label>

                            <label className={`block border-2 p-4 rounded-xl cursor-pointer transition-colors ${paymentMethod === 'opay' ? 'border-emerald' : 'border-stone-200'}`}>
                                <div className="flex items-center gap-3">
                                    <input type="radio" name="payment" checked={paymentMethod === 'opay'} onChange={() => setPaymentMethod('opay')} className="accent-emerald" />
                                    <span className="font-bold text-ink">OPay Payment Gateway</span>
                                </div>
                            </label>
                        </div>

                        <div className="space-y-3 mb-8 text-sm text-stone-600">
                            <label className="flex gap-3 cursor-pointer">
                                <input type="checkbox" className="mt-1 accent-emerald shrink-0" />
                                <span>I have read and agree to the website <Link href="#" className="font-bold text-ink underline">terms and conditions</Link> *</span>
                            </label>
                            <label className="flex gap-3 cursor-pointer">
                                <input type="checkbox" className="mt-1 accent-emerald shrink-0" />
                                <span>I want to receive updates about products and promotions.</span>
                            </label>
                        </div>

                        <button className="w-full bg-ink text-white font-bold py-4 rounded-xl hover:bg-emerald transition-colors shadow-lg">
                            Place order
                        </button>
                    </div>
                </div>

            </div>
        </main>
    );
}