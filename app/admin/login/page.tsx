"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldHalved, faLock } from "@fortawesome/free-solid-svg-icons";

export default function AdminLoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();

        if (email === "admin@aure.com" && password === "admin123") {
            localStorage.setItem("aure_admin_token", "authenticated_admin");
            router.push("/admin/dashboard");
        } else {
            alert("Invalid Admin Credentials! Use admin@aure.com / admin123");
        }
    };

    return (
        <main className="min-h-screen bg-ivory flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full border border-stone-200">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-emerald/10 text-emerald rounded-full flex items-center justify-center mx-auto mb-4">
                        <FontAwesomeIcon icon={faShieldHalved} className="w-8 h-8" />
                    </div>
                    <h1 className="text-2xl font-bold text-ink">Admin Sign In</h1>
                    <p className="text-stone-500 text-sm mt-1">Access the operational dashboard</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-ink mb-2">Admin Email</label>
                        <input 
                            type="email" 
                            required 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@aure.com" 
                            className="w-full p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald text-sm bg-stone-50"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-ink mb-2">Password</label>
                        <input 
                            type="password" 
                            required 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••" 
                            className="w-full p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-emerald text-sm bg-stone-50"
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-ink text-white font-bold py-4 rounded-xl hover:bg-emerald transition-colors shadow-lg flex items-center justify-center gap-2 mt-6"
                    >
                        <FontAwesomeIcon icon={faLock} className="w-4 h-4" /> Enter Dashboard
                    </button>
                </form>
            </div>
        </main>
    );
}