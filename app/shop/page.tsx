"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter } from "@fortawesome/free-solid-svg-icons";
import ProductGrid from "@/components/ProductGrid";
import { allProducts } from "@/data/products";

function ShopContent() {
    const searchParams = useSearchParams();
    const searchQuery = searchParams.get("q")?.toLowerCase() || "";
    const [products, setProducts] = useState(allProducts);
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

    useEffect(() => {
        const customProducts = JSON.parse(localStorage.getItem('aure_custom_products') || '[]');
        const deletedStaticIds = JSON.parse(localStorage.getItem('aure_deleted_static_products') || '[]');
        
        const publishedCustom = customProducts.filter((p: any) => p.isPublished === true);
        const activeStatic = allProducts.filter((p: any) => !deletedStaticIds.includes(p.id.toString()));

        setProducts([...publishedCustom, ...activeStatic]);
    }, []);

    const handleBrandToggle = (brand: string) => {
        if (selectedBrands.includes(brand)) {
            setSelectedBrands(selectedBrands.filter(b => b !== brand));
        } else {
            setSelectedBrands([...selectedBrands, brand]);
        }
    };

    const brandsList = ["CeraVe", "COSRX", "Dove", "Facefacts", "Dr. Rashel", "Mary & May"];

    const displayedProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery) ||
            product.brand.toLowerCase().includes(searchQuery);
        
        const matchesBrand = selectedBrands.length === 0 || 
            selectedBrands.some(b => b.toLowerCase() === product.brand.toLowerCase());

        return matchesSearch && matchesBrand;
    });

    return (
        <main className="min-h-screen bg-ivory pt-8 pb-20 px-4">
            <div className="max-w-7xl mx-auto w-full">
                
                <div className="mb-8 flex items-center text-sm font-medium text-stone-500">
                    <Link href="/" className="hover:text-emerald transition-colors">Home</Link>
                    <span className="mx-2">&gt;</span>
                    <span className="text-ink font-bold">Shop</span>
                </div>

                <div className="mb-10 border-b border-stone-200 pb-6">
                    <h1 className="text-4xl font-bold text-ink mb-2">
                        {searchQuery ? `Search Results for "${searchParams.get("q")}"` : "Shop All"}
                    </h1>
                    <p className="text-stone-500">
                        {searchQuery ? `Found ${displayedProducts.length} products` : "Discover our curated collection of skincare essentials"}
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-8">
                    <aside className="w-full md:w-64 shrink-0">
                        <div className="flex items-center gap-2 mb-4 font-bold text-ink md:hidden">
                            <FontAwesomeIcon icon={faFilter} className="w-4 h-4"/> Filters
                        </div>
                        <div className="space-y-8 md:block hidden">
                            <div>
                                <h3 className="font-bold text-ink mb-4">Brands</h3>
                                <div className="flex flex-col gap-2">
                                    {brandsList.map((brand) => (
                                        <label key={brand} className="flex items-center gap-2 text-sm text-stone-600 cursor-pointer hover:text-emerald">
                                            <input 
                                                type="checkbox" 
                                                checked={selectedBrands.includes(brand)}
                                                onChange={() => handleBrandToggle(brand)}
                                                className="accent-emerald"
                                            />
                                            {brand}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    <div className="flex-1">
                        {displayedProducts.length === 0 ? (
                            <div className="py-20 text-center bg-white border border-stone-100 rounded-2xl shadow-sm">
                                <h2 className="text-xl font-bold text-ink mb-2">No products found</h2>
                                <Link href="/shop" className="inline-block mt-6 px-6 py-3 bg-stone-100 hover:bg-stone-200 text-ink font-bold rounded-xl transition-colors">
                                    Clear Filters
                                </Link>
                            </div>
                        ) : (
                            <ProductGrid products={displayedProducts} />
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}

export default function ShopPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-ivory pt-32 text-center font-bold text-ink text-xl">Loading products...</div>}>
            <ShopContent />
        </Suspense>
    );
}