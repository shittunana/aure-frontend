"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBoxOpen, faStore, faSignOutAlt, faShieldHalved } from "@fortawesome/free-solid-svg-icons";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();

    if (pathname === "/admin/login") {
        return <>{children}</>;
    }

    const handleLogout = () => {
        localStorage.removeItem("aure_admin_token");
        router.push("/admin/login");
    };

    return (
        <div className="min-h-screen bg-stone-100 flex flex-col md:flex-row">
            
            <aside className="w-full md:w-64 bg-ink text-white flex flex-col justify-between p-6 shrink-0 border-r border-stone-800">
                <div>
                    <div className="flex items-center gap-3 mb-10 pb-6 border-b border-stone-800">
                        <FontAwesomeIcon icon={faShieldHalved} className="w-6 h-6 text-stone-500" />
                        <div>
                            <h2 className="font-bold text-xl tracking-wide text-white">AURÉ</h2>
                            <span className="text-[10px] uppercase font-bold text-stone-500 tracking-widest block mt-0.5">ADMIN PORTAL</span>
                        </div>
                    </div>

                    <nav className="space-y-2">
                        <Link 
                            href="/admin/dashboard" 
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-colors ${
                                pathname === '/admin/dashboard' ? 'bg-emerald text-white shadow-md' : 'text-stone-200 hover:text-white hover:bg-white/10'
                            }`}
                        >
                            <FontAwesomeIcon icon={faBoxOpen} className="w-4 h-4" />
                            Orders & Inventory
                        </Link>
                        
                        <Link 
                            href="/" 
                            target="_blank"
                            className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm text-stone-200 hover:text-white hover:bg-white/10 transition-colors"
                        >
                            <FontAwesomeIcon icon={faStore} className="w-4 h-4" />
                            View Storefront
                        </Link>
                    </nav>
                </div>

                <div className="pt-6 border-t border-stone-800">
                    <button 
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                        <FontAwesomeIcon icon={faSignOutAlt} className="w-4 h-4" />
                        Sign Out
                    </button>
                </div>
            </aside>

            <div className="flex-1 p-6 md:p-10 overflow-y-auto">
                {children}
            </div>

        </div>
    );
}