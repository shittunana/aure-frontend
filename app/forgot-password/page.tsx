"use client";

import Link from "next/link";
import { useState } from "react";

export default function ForgotPasswordPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);

    return (
        <main className="min-h-screen bg-ivory flex flex-col items-center justify-center py-20 px-4">
            <div className="max-w-md w-full bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-stone-100">
                
                <div className="text-center mb-8">
                    <Link href="/" className="font-bold text-3xl tracking-wide text-emerald mb-6 block">
                        AURÉ
                    </Link>
                    <h1 className="text-2xl font-bold text-ink mb-2">Reset Password</h1>
                    <p className="text-sm text-stone-500">
                        {isSubmitted 
                            ? "Check your email for a link to reset your password. If it doesn't appear within a few minutes, check your spam folder."
                            : "Enter the email address associated with your account and we'll send you a link to reset your password."}
                    </p>
                </div>

                {!isSubmitted ? (
                    <form onSubmit={(e) => { e.preventDefault(); setIsSubmitted(true); }} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-ink mb-1.5">Email Address</label>
                            <input 
                                type="email" 
                                required
                                placeholder="you@example.com" 
                                className="w-full p-3 border border-stone-200 rounded-lg focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald transition-colors text-sm" 
                            />
                        </div>
                        <button type="submit" className="w-full bg-ink text-white font-bold py-3.5 rounded-xl hover:bg-black transition-colors shadow-md">
                            Send Reset Link
                        </button>
                    </form>
                ) : (
                    <button 
                        onClick={() => setIsSubmitted(false)} 
                        className="w-full bg-stone-100 text-ink font-bold py-3.5 rounded-xl hover:bg-stone-200 transition-colors"
                    >
                        Try another email
                    </button>
                )}

                <div className="mt-8 text-center">
                    <Link href="/" className="text-sm font-semibold text-stone-500 hover:text-emerald transition-colors">
                        Return to Login
                    </Link>
                </div>

            </div>
        </main>
    );
}