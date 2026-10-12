"use client";

import { usePathname } from "next/navigation";

export default function AnnouncementBar() {
    const pathname = usePathname();

    if (pathname.startsWith('/admin')) {
        return null;
    }

    return (
        <div className="w-full bg-emerald text-white text-xs font-bold py-2 overflow-hidden whitespace-nowrap border-b border-emerald-600">
            <div className="inline-block animate-marquee uppercase tracking-widest space-x-12">
                <span>DROP A REVIEW AND GET A DISCOUNT FOR YOUR NEXT ORDER | WHATSAPP: 08146475695</span>
                <span>DROP A REVIEW AND GET A DISCOUNT FOR YOUR NEXT ORDER | WHATSAPP: 08146475695</span>
                <span>DROP A REVIEW AND GET A DISCOUNT FOR YOUR NEXT ORDER | WHATSAPP: 08146475695</span>
            </div>
        </div>
    );
}