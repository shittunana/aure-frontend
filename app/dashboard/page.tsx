"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faBoxOpen, faHeart, faArrowRightFromBracket, faLocationDot } from "@fortawesome/free-solid-svg-icons";

export default function DashboardPage() {
    const recentOrders = [
        { id: "AUR-739102", date: "Sep 2, 2026", status: "Processing", total: "₦ 33,000" },
        { id: "AUR-194857", date: "Aug 15, 2026", status: "Delivered", total: "₦ 14,500" }
    ];

    return (
        <main className="min-h-screen bg-stone-50 pt-10 pb-20 px-4">
            <div className="max-w-6xl mx-auto w-full">
                
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-ink">My Account</h1>
                </div>

                <div className="flex flex-col md:flex-row gap-8">
                    
                    <aside className="w-full md:w-64 shrink-0">
                        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
                            <div className="p-6 border-b border-stone-100 bg-emerald/5">
                                <h3 className="font-bold text-ink text-lg">Welcome back!</h3>
                                <p className="text-sm text-stone-500">you@example.com</p>
                            </div>
                            <nav className="flex flex-col py-2">
                                <Link href="/dashboard" className="flex items-center gap-3 px-6 py-3 text-emerald font-semibold bg-stone-50 border-r-4 border-emerald">
                                    <FontAwesomeIcon icon={faUser} className="w-4 h-4" /> Overview
                                </Link>
                                <Link href="#" className="flex items-center gap-3 px-6 py-3 text-stone-500 hover:text-ink hover:bg-stone-50 transition-colors font-medium">
                                    <FontAwesomeIcon icon={faBoxOpen} className="w-4 h-4" /> Order History
                                </Link>
                                <Link href="/wishlist" className="flex items-center gap-3 px-6 py-3 text-stone-500 hover:text-ink hover:bg-stone-50 transition-colors font-medium">
                                    <FontAwesomeIcon icon={faHeart} className="w-4 h-4" /> Wishlist
                                </Link>
                                <Link href="#" className="flex items-center gap-3 px-6 py-3 text-stone-500 hover:text-ink hover:bg-stone-50 transition-colors font-medium">
                                    <FontAwesomeIcon icon={faLocationDot} className="w-4 h-4" /> Addresses
                                </Link>
                                <button className="flex items-center gap-3 px-6 py-3 text-red-500 hover:bg-red-50 transition-colors font-medium text-left w-full mt-2 border-t border-stone-100">
                                    <FontAwesomeIcon icon={faArrowRightFromBracket} className="w-4 h-4" /> Sign Out
                                </button>
                            </nav>
                        </div>
                    </aside>

                    <div className="flex-1 space-y-6">
                        
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-stone-100">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-ink">Recent Orders</h2>
                                <Link href="#" className="text-sm font-semibold text-emerald hover:underline">View All</Link>
                            </div>
                            
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="border-b border-stone-200 text-stone-500">
                                        <tr>
                                            <th className="pb-3 font-medium">Order ID</th>
                                            <th className="pb-3 font-medium">Date</th>
                                            <th className="pb-3 font-medium">Status</th>
                                            <th className="pb-3 font-medium text-right">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-stone-100">
                                        {recentOrders.map((order) => (
                                            <tr key={order.id} className="hover:bg-stone-50 transition-colors">
                                                <td className="py-4 font-semibold text-ink">{order.id}</td>
                                                <td className="py-4 text-stone-500">{order.date}</td>
                                                <td className="py-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'Processing' ? 'bg-amber-100 text-amber-700' : 'bg-emerald/10 text-emerald'}`}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="py-4 text-right font-bold text-ink">{order.total}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-stone-100">
                                <h2 className="text-lg font-bold text-ink mb-4">Account Details</h2>
                                <div className="space-y-1 text-sm text-stone-600">
                                    <p className="font-semibold text-ink">Jane Doe</p>
                                    <p>you@example.com</p>
                                    <p>+234 800 000 0000</p>
                                </div>
                                <button className="mt-4 text-sm font-semibold text-emerald hover:underline">Edit Details</button>
                            </div>

                            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-stone-100">
                                <h2 className="text-lg font-bold text-ink mb-4">Default Address</h2>
                                <div className="space-y-1 text-sm text-stone-600">
                                    <p className="font-semibold text-ink">Jane Doe</p>
                                    <p>123 Example Street</p>
                                    <p>Victoria Island, Lagos</p>
                                    <p>Nigeria</p>
                                </div>
                                <button className="mt-4 text-sm font-semibold text-emerald hover:underline">Edit Address</button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    );
}