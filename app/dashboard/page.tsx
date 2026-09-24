"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBoxOpen, faHeart, faUser } from "@fortawesome/free-solid-svg-icons";

export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState<{name: string, email: string} | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('aure_user');
        if (!storedUser) {
            router.push('/');
        } else {
            setUser(JSON.parse(storedUser));
        }
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem('aure_user');
        window.dispatchEvent(new Event('authStatusChanged'));
        router.push('/');
    };

    if (!user) return <div className="min-h-screen bg-ivory pt-32 text-center font-bold">Loading...</div>;

    return (
        <main className="min-h-screen bg-stone-50 pt-12 pb-20 px-4">
            <div className="max-w-6xl mx-auto w-full">
                
                <div className="mb-10 flex items-center text-sm font-medium text-stone-500">
                    <Link href="/" className="hover:text-emerald transition-colors">Home</Link>
                    <span className="mx-2">&gt;</span>
                    <span className="text-ink font-bold">Dashboard</span>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between mb-10 border-b border-stone-200 pb-6 gap-4">
                    <div>
                        <h1 className="text-4xl font-bold text-ink mb-2">Welcome, {user.name}</h1>
                        <p className="text-stone-500">{user.email}</p>
                    </div>
                    <button onClick={handleLogout} className="px-6 py-3 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors">
                        Sign Out
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-emerald/10 text-emerald rounded-full flex items-center justify-center mb-4">
                            <FontAwesomeIcon icon={faBoxOpen} className="w-8 h-8" />
                        </div>
                        <h3 className="font-bold text-xl text-ink mb-2">Orders</h3>
                        <p className="text-stone-500 mb-6">Track, return, or buy things again.</p>
                        <button className="w-full py-3 bg-stone-100 text-ink font-bold rounded-xl hover:bg-stone-200">View Orders</button>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-emerald/10 text-emerald rounded-full flex items-center justify-center mb-4">
                            <FontAwesomeIcon icon={faHeart} className="w-8 h-8" />
                        </div>
                        <h3 className="font-bold text-xl text-ink mb-2">Wishlist</h3>
                        <p className="text-stone-500 mb-6">View your saved skincare items.</p>
                        <Link href="/wishlist" className="w-full py-3 bg-stone-100 text-ink font-bold rounded-xl hover:bg-stone-200 block">View Wishlist</Link>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-emerald/10 text-emerald rounded-full flex items-center justify-center mb-4">
                            <FontAwesomeIcon icon={faUser} className="w-8 h-8" />
                        </div>
                        <h3 className="font-bold text-xl text-ink mb-2">Addresses</h3>
                        <p className="text-stone-500 mb-6">Manage shipping and billing addresses.</p>
                        <button className="w-full py-3 bg-stone-100 text-ink font-bold rounded-xl hover:bg-stone-200">Edit Addresses</button>
                    </div>
                </div>
            </div>
        </main>
    );
}