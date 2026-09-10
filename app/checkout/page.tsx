"use client";

import { useState } from "react";
import Link from "next/link";

export default function CheckoutPage() {
    const [selectedDelivery, setSelectedDelivery] = useState("door");
    const [selectedPayment, setSelectedPayment] = useState("paystack");

    const orderItems = [
        {
            id: 1,
            name: "CeraVe Foaming Facial Cleanser",
            price: 13500,
            quantity: 1
        },
        {
            id: 3,
            name: "Dove Vanilla and Shea Butter Beauty Bar",
            price: 8500,
            quantity: 2
        }
    ];

    const subtotal = orderItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const transactionFee = 241;
    const total = subtotal + transactionFee;

    const Label = ({ text, required = true }: { text: string, required?: boolean }) => (
        <label className="block text-sm font-semibold text-ink mb-1.5">
            {text} {required && <span className="text-red-500">*</span>}
        </label>
    );

    return (
        <main className="min-h-screen bg-stone-50 pt-10 pb-20 px-4">
            <div className="max-w-6xl mx-auto w-full">
                
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    
                    <div className="w-full lg:w-3/5 space-y-6">
                        
                        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-stone-100">
                            <h2 className="text-xl font-bold text-ink mb-1">Billing details</h2>
                            <p className="text-sm text-stone-500 mb-6">Enter your billing details</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <Label text="First Name" />
                                    <input type="text" placeholder="Enter first name" className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald transition-colors text-sm" />
                                </div>
                                <div>
                                    <Label text="Last Name" />
                                    <input type="text" placeholder="Enter last name" className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald transition-colors text-sm" />
                                </div>
                                <div>
                                    <Label text="Email Address" />
                                    <input type="email" placeholder="Enter email address" className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald transition-colors text-sm" />
                                </div>
                                <div>
                                    <Label text="Country/Region" />
                                    <select className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald transition-colors text-sm bg-white">
                                        <option>Nigeria</option>
                                    </select>
                                </div>
                                <div>
                                    <Label text="Phone" />
                                    <input type="tel" placeholder="Enter phone number" className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald transition-colors text-sm" />
                                </div>
                                <div>
                                    <Label text="State" />
                                    <select className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald transition-colors text-sm bg-white">
                                        <option>Select an option...</option>
                                        <option>Lagos</option>
                                        <option>Abuja</option>
                                        <option>Rivers</option>
                                    </select>
                                </div>
                                <div className="md:col-span-2">
                                    <Label text="Address" required={false} />
                                    <input type="text" placeholder="Enter your address" className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald transition-colors text-sm" />
                                </div>
                                <div className="md:col-span-2">
                                    <Label text="City" />
                                    <select className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald transition-colors text-sm bg-white">
                                        <option>Select an option...</option>
                                    </select>
                                </div>
                                <div className="md:col-span-2">
                                    <Label text="Birthday (optional)" required={false} />
                                    <input type="date" className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald transition-colors text-sm text-stone-500" />
                                </div>
                            </div>
                        </section>

                        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-stone-100">
                            <h2 className="text-lg font-bold text-ink mb-4">Delivery Method</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                
                                <div 
                                    onClick={() => setSelectedDelivery('door')}
                                    className={`p-4 rounded-xl border-2 cursor-pointer transition-colors ${selectedDelivery === 'door' ? 'border-emerald bg-emerald/5 text-emerald' : 'border-stone-200 hover:border-emerald/50'}`}
                                >
                                    <h3 className={`font-semibold text-sm ${selectedDelivery === 'door' ? 'text-emerald' : 'text-ink'}`}>Door Delivery</h3>
                                </div>
                                
                                <div 
                                    onClick={() => setSelectedDelivery('store')}
                                    className={`p-4 rounded-xl border-2 cursor-pointer transition-colors ${selectedDelivery === 'store' ? 'border-emerald bg-emerald/5 text-emerald' : 'border-stone-200 hover:border-emerald/50'}`}
                                >
                                    <h3 className={`font-semibold text-sm ${selectedDelivery === 'store' ? 'text-emerald' : 'text-ink'}`}>Store Pickup</h3>
                                    <p className="text-xs text-stone-500 mt-1">Ready within 48 hours. We will email you when it is ready.</p>
                                </div>

                                <div 
                                    onClick={() => setSelectedDelivery('locker')}
                                    className={`p-4 rounded-xl border-2 cursor-pointer transition-colors sm:col-span-2 ${selectedDelivery === 'locker' ? 'border-emerald bg-emerald/5 text-emerald' : 'border-stone-200 hover:border-emerald/50'}`}
                                >
                                    <h3 className={`font-semibold text-sm ${selectedDelivery === 'locker' ? 'text-emerald' : 'text-ink'}`}>Locker Pickup</h3>
                                    <p className="text-xs text-stone-500 mt-1">Ready within 48 hours. We will email you when it is ready.</p>
                                </div>
                            </div>
                        </section>

                        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-stone-100">
                            <h2 className="text-lg font-bold text-ink mb-1">Shipping Details</h2>
                            <p className="text-sm text-stone-500 mb-4">Enter your shipping details</p>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" defaultChecked className="w-4 h-4 accent-emerald rounded border-stone-300" />
                                <span className="text-sm font-semibold text-ink">Same as billing address</span>
                            </label>
                        </section>
                    </div>

                    <div className="w-full lg:w-2/5 space-y-6">
                        
                        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-stone-100 lg:sticky lg:top-8">
                            <h2 className="text-xl font-bold text-ink mb-6">Summary</h2>
                            
                            <div className="space-y-4 mb-6">
                                {orderItems.map((item) => (
                                    <div key={item.id} className="flex justify-between items-start gap-4">
                                        <div className="flex-1">
                                            <h4 className="font-medium text-sm text-stone-600 line-clamp-2">{item.name}</h4>
                                            <span className="text-stone-400 text-xs mt-1 block">× {item.quantity}</span>
                                        </div>
                                        <div className="font-semibold text-stone-500 text-sm shrink-0">
                                            ₦ {(item.price * item.quantity).toLocaleString()}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-stone-100 pt-4 space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-stone-500">Subtotal</span>
                                    <span className="font-semibold text-ink">₦ {subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-stone-500">Transaction fees</span>
                                    <span className="font-semibold text-ink">₦ {transactionFee.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-lg pt-4 border-t border-stone-100 mt-2">
                                    <span className="font-medium text-stone-500">Total</span>
                                    <span className="font-bold text-ink">₦ {total.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="mt-8 space-y-4">
                                <label className={`block p-4 border-2 rounded-xl cursor-pointer transition-colors ${selectedPayment === 'seerbit' ? 'border-emerald bg-emerald/5' : 'border-stone-100 hover:border-stone-200'}`}>
                                    <div className="flex items-center gap-3 mb-2">
                                        <input 
                                            type="radio" 
                                            name="payment_method"
                                            checked={selectedPayment === 'seerbit'} 
                                            onChange={() => setSelectedPayment('seerbit')}
                                            className="w-4 h-4 accent-emerald" 
                                        />
                                        <span className="font-bold text-sm text-ink">SeerBit</span>
                                    </div>
                                    <div className="pl-7">
                                        <p className="text-xs text-stone-500">Debit/Credit Cards, Online Banking, Bank Transfers, Mobile Money, USSD</p>
                                    </div>
                                </label>

                                <label className={`block p-4 border-2 rounded-xl cursor-pointer transition-colors ${selectedPayment === 'paystack' ? 'border-emerald bg-emerald/5' : 'border-stone-100 hover:border-stone-200'}`}>
                                    <div className="flex items-center gap-3 mb-2">
                                        <input 
                                            type="radio" 
                                            name="payment_method"
                                            checked={selectedPayment === 'paystack'} 
                                            onChange={() => setSelectedPayment('paystack')}
                                            className="w-4 h-4 accent-emerald" 
                                        />
                                        <span className="font-bold text-sm text-ink">Paystack</span>
                                    </div>
                                    <div className="pl-7">
                                        <p className="text-xs text-stone-500">Pay with Debit/Credit Cards / Bank Transfer / USSD</p>
                                    </div>
                                </label>

                                <label className={`block p-4 border-2 rounded-xl cursor-pointer transition-colors ${selectedPayment === 'opay' ? 'border-emerald bg-emerald/5' : 'border-stone-100 hover:border-stone-200'}`}>
                                    <div className="flex items-center gap-3">
                                        <input 
                                            type="radio" 
                                            name="payment_method"
                                            checked={selectedPayment === 'opay'} 
                                            onChange={() => setSelectedPayment('opay')}
                                            className="w-4 h-4 accent-emerald" 
                                        />
                                        <span className="font-bold text-sm text-ink">OPay Payment Gateway</span>
                                    </div>
                                </label>
                            </div>

                            <div className="mt-8 space-y-4">
                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 mt-0.5 accent-emerald rounded border-stone-300 shrink-0" />
                                    <span className="text-sm text-stone-500 leading-tight">
                                        I have read and agree to the website <Link href="#" className="text-ink font-bold underline">terms and conditions</Link> <span className="text-red-500">*</span>
                                    </span>
                                </label>
                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 mt-0.5 accent-emerald rounded border-stone-300 shrink-0" />
                                    <span className="text-sm text-stone-500 leading-tight">
                                        I want to receive updates about products and promotions.
                                    </span>
                                </label>
                            </div>

                            <Link href="/checkout/success" className="w-full bg-ink text-white font-bold py-4 rounded-xl hover:bg-black transition-colors mt-8 flex items-center justify-center shadow-md text-sm">
                                Place order
                            </Link>

                        </section>
                    </div>

                </div>
            </div>
        </main>
    );
}