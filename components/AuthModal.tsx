"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) { 
    const router = useRouter();
    const [view, setView] = useState<"signin" | "signup">("signin");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const userName = view === "signin" ? "Shopper" : fullName.trim() || "Shopper";
        const userEmail = email || "user@example.com";
        
        localStorage.setItem('aure_user', JSON.stringify({ email: userEmail, name: userName }));
        window.dispatchEvent(new Event('authStatusChanged'));
        
        onClose();
        router.push('/dashboard');
    };

    const handleGoogleLogin = () => {
        localStorage.setItem('aure_user', JSON.stringify({ email: "google.user@example.com", name: "Google Shopper" }));
        window.dispatchEvent(new Event('authStatusChanged'));
        onClose();
        router.push('/dashboard');
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-md p-6 md:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto [&::-webkit-scrollbar]:hidden">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-stone-400 hover:text-emerald transition-colors">
                    <FontAwesomeIcon icon={faXmark} className="w-6 h-6" />
                </button>

                <h2 className="text-2xl font-bold text-center text-ink mb-6">
                    {view === "signin" ? "Sign In" : "Create an account."}
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {view === "signup" && (
                        <>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold text-ink">Full Name *</label>
                                <input 
                                    type="text" 
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                    placeholder="Enter your full name" 
                                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:outline-none focus:border-emerald"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold text-ink">Date of Birth *</label>
                                <input type="date" required className="w-full px-4 py-3 rounded-md border border-stone-300 focus:outline-none focus:border-emerald"/>
                            </div>
                        </>
                    )}

                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-semibold text-ink">Email *</label>
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="Enter your email address" 
                            className="w-full px-4 py-3 rounded-md border border-stone-300 focus:outline-none focus:border-emerald"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-semibold text-ink">Password *</label>
                        <input type="password" required placeholder="Enter your password" className="w-full px-4 py-3 rounded-md border border-stone-300 focus:outline-none focus:border-emerald"/>
                    </div>


                    {view === "signup" && (
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-semibold text-ink">Confirm Password *</label>
                            <input type="password" required placeholder="Confirm your password" className="w-full px-4 py-3 rounded-md border border-stone-300 focus:outline-none focus:border-emerald" />
                        </div>
                    )}

                    {view === "signin" && (
                        <div className="flex justify-between items-center mt-2">
                            <label className="flex items-center gap-2 text-sm text-stone-600 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 accent-emerald" />
                                Remember Me
                            </label>
                            <Link href="/forgot-password" onClick={onClose} className="text-xs font-medium text-emerald hover:underline">Forgot Password?</Link>
                        </div>
                    )}

                    <button type="submit" className="w-full bg-emerald text-white font-bold py-3 rounded-md hover:bg-emerald/90 transition-colors mt-2">
                        {view === "signin" ? "Sign In" : "Create an account"}
                    </button>
                </form>

                <div className="flex items-center gap-3 mb-4 text-stone-400 text-sm">
                    <div className="flex-1 h-px bg-stone-200 my-7"></div>
                    <span>or</span>
                    <div className="flex-1 h-px bg-stone-200"></div>
                </div>

                <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="w-full flex items-center mt-0 justify-center gap-3 bg-white border border-stone-300 text-ink font-semibold py-3 rounded-md hover:bg-stone-100 transition-all active:scale-[0.98] cursor-pointer">
                    <Image
                        src="/images/logo/google.png"
                        alt="Google Logo"
                        height={20}
                        width={20}
                    />
                    {view === "signin" ? "Sign in with Google" : "Sign up with Google"}
                </button>

                <p className="text-center text-sm text-stone-500 mt-6">
                    {view === "signin" ? "Don't have account?" : "Already have an account?"}
                    {" "}
                    <button
                        onClick={() => setView(view === "signin" ? "signup" : "signin")}
                        className="font-bold text-emerald hover:underline"
                    >
                        {view === "signin" ? "Sign Up" : "Sign In"}
                    </button>
                </p>

            </div>
        </div>
    );
}