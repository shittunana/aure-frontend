"use client";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { faCartPlus, faFilter, faHeart} from "@fortawesome/free-solid-svg-icons";

export default function ShopPage() {
    const products = [
        {
            id: 1,
            name: "CeraVe Foaming Facial Cleanser",
            brand: "CeraVe",
            price: "₦13,500",
            image: "/images/products/cerave-cleanser.jpg",

        },
        {
            id: 2,
            name: "CeraVe Moisturizing Cream",
            brand: "CeraVe",
            price: "₦11,500",
            image: "/images/products/cerave-cream.jpg",

        },
        {
            id: 3,
            name: "Dove Vanilla and Shea Butter Beauty Bar",
            brand: "Dove",
            price: "₦8,500",
            image: "/images/products/dove-soap.jpg",
        },
        {
            id: 4,
            name: "Dove Dry Spray Anti-perspirant",
            brand: "Dove",
            price: "₦10,500",
            image: "/images/products/dove-spray.jpg",

        },
        {
            id: 5,
            name: "Corsx Hyaluronic Acid Intensive Cream",
            brand: "Corsx",
            price: "₦12,900",
            image: "/images/products/corsx-cream.jpg",

        },
        {
            id: 6,
            name: "Dove Vanilla and Shea Butter Scrub",
            brand: "Dove",
            price: "₦5,900",
            image: "/images/products/dove-scrub-2.jpg",

        },
        {
            id: 7,
            name: "Cerave Facial Moisturizing PM Lotion",
            brand: "CeraVe",
            price: "₦14,900",
            image: "/images/products/cerave-cream-2.jpg",

        },
        {
            id: 8,
            name: "Corsx Propolis Synergy Toner",
            brand: "Corsx",
            price: "₦17,900",
            image: "/images/products/corsx-toner.jpg",

        },
        {
            id: 9,
            name: "CeraVe Hydrating Facial Cleanser",
            brand: "CeraVe",
            price: "₦ 14,500",
            image: "/images/products/cerave-cleanser-2.jpg"
        },
        {
            id: 10,
            name: "CeraVe Skin Renewing Retinol Serum",
            brand: "CeraVe",
            price: "₦ 18,500",
            image: "/images/products/cerave-serum.jpg"
        },
        {
            id: 11,
            name: "COSRX Low pH Good Morning Gel Cleanser",
            brand: "COSRX",
            price: "₦ 11,000",
            image: "/images/products/corsx-cleanser-1.jpg"
        },
        {
            id: 12,
            name: "COSRX AHA/BHA Clarifying Treatment Toner",
            brand: "COSRX",
            price: "₦ 13,500",
            image: "/images/products/corsx-toner-2.jpg"
        },
        {
            id: 13,
            name: "COSRX Hyaluronic Acid Hydra Power Essence",
            brand: "COSRX",
            price: "₦ 15,000",
            image: "/images/products/corsx-toner-3.jpg"
        },
        {
            id: 14,
            name: "Dove Whole Body Deo (Coconut Vanilla)",
            brand: "Dove",
            price: "₦ 9,500",
            image: "/images/products/dove-deo.jpg"
        },
        {
            id: 15,
            name: "Dove Original Beauty Bar (8 Pack)",
            brand: "Dove",
            price: "₦ 12,500",
            image: "/images/products/dove-soap-2.jpg"
        },
    ];

    return (
        <main className="min-h-screen bg-ivory pt-12 pb-20 px-4">
            <div className="max-w-7xl mx-auto w-full">
                <div className="mb-10 border-b border-stone-200 pb-6">
                    <h1 className="text-4xl font-bold text-ink mb-2">Shop All</h1>
                    <p className="text-stone-500">Discover our curated collection of skincare essentials</p>
                </div>

                <div className="flex flex-col md:flex-row gap-8">
                    <aside className="w-full md:w-64 shrink-0">
                        <div className="flex items-center gap-2 mb-4 font-bold text-ink md:hidden">
                            <FontAwesomeIcon icon={ faFilter } className="w-4 h-4"/> Filters
                        </div>

                        <div className="space-y-8 md:block hidden">
                            <div>
                                <h3 className="font-bold text-ink mb-4">Brands</h3>
                                <div className="flex flex-col gap-2">
                                    {["CeraVe", "COSRX", "Dove"].map((brand) => (
                                        <label key={brand} className="flex items-center gap-2 text-sm text-stone-600 cursor-pointer hover:text-emerald">
                                            <input type="checkbox" className="accent-emerald"/>
                                            {brand}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="font-bold text-ink mb-4">Skin Type</h3>
                                <div className="flex flex-col gap-2">
                                    {["Oily", "Combination", "Normal"].map((type) => (
                                        <label key={type} className="flex gap-2 items-center text-sm text-stone-600 cursor-pointer hover:text-emerald">
                                            <input type="checkbox" className="accent-emerald"/>
                                            {type}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    <div className="flex-1 grid grid-cols-2  lg:grid-cols-3 gap-4 md:gap-6">
                        {products.map((products) => (
                            <Link href={`/shop/${products.id}`} key={products.id} className="group cursor-pointer flex flex-col">
                                <div className="relative w-full aspect-square bg-white border border-stone-100 rounded-xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                                    <button
                                        onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        alert("Backend will add this to wishlist soon.");
                                        }}
                                        className="absolute top-3 left-3 z-30 w-8 h-8 text-stone-300 hover:text-red-500 transition-all  flex items-center justify-center"
                                        >
                                        <FontAwesomeIcon icon={faHeart} className="w-4 h-4" />
                                    </button>
                                    <Image src={products.image} alt={products.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain group-hover:scale-105 transition-transform duration-500 p-4" />
                                    <div className="absolute bottom-4 left-4 right-4 bg-ink text-white font-semibold py-3 px-4 rounded-xl text-sm shadow-xl opacity-0 translate-y-4 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-emerald flex items-center justify-center gap-2 z-20">
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                alert("Backend will work on this soon.")
                                            }}>
                                            <FontAwesomeIcon icon={faCartPlus} />
                                            Add to Cart
                                            </button>
                                    </div>
                                </div>
                                <span className="text-xs font-bold text-stone-400 uppercase tracking wider mb-1">{products.brand}</span>
                                    <h3 className="text-sm md:text-base font-semibold text-ink line-clamp-2 group-hover:text-emerald transition-colors">{ products.name}</h3>
                                    <p className="text-emerald font-bold mt-2">{ products.price}</p>
                                

                            </Link>
                        ))}

                    </div>



                </div>

            </div>

        </main>
    )
}