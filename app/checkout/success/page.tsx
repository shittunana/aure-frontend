"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faBoxOpen, faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default function CheckoutSuccessPage() {
    const orderNumber = "ORD-" + Math.floor(100000 + Math.random() * 900000);

    return (
        <main className="min-h-screen bg-stone-50 flex flex-col items-center justify-center py-20 px-4">
            <div className="max-w-md w-full bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-stone-100 text-center">
                
                <div className="w-20 h-20 bg-emerald/10 text-emerald rounded-full flex items-center justify-center mx-auto mb-6">
                    <FontAwesomeIcon icon={faCircleCheck} className="w-10 h-10" />
                </div>
                
                <h1 className="text-3xl font-bold text-ink mb-2">Order Confirmed!</h1>
                <p className="text-stone-500 mb-8">
                    Thank you for your purchase. We have received your order and will begin processing it right away.
                </p>

                <div className="bg-stone-50 rounded-xl p-5 mb-8 border border-stone-100 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-ink font-semibold">
                        <FontAwesomeIcon icon={faBoxOpen} className="text-stone-400" />
                        Order Number
                    </div>
                    <span className="font-bold text-emerald">{orderNumber}</span>
                </div>

                <div className="space-y-3">
                    <Link href="/dashboard" className="w-full block bg-ink text-white font-bold py-4 rounded-xl hover:bg-black transition-colors shadow-md">
                        View Order Status
                    </Link>
                    <Link href="/shop" className="w-full block bg-white text-ink border-2 border-stone-200 font-bold py-3.5 rounded-xl hover:border-ink transition-colors flex items-center justify-center gap-2">
                        Continue Shopping <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
                    </Link>
                </div>

            </div>
        </main>
    );
}