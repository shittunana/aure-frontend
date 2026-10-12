"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { allProducts } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";

export default function BrandProductsPage({ params }: { params: Promise<{ brandName: string }> }) {
    const resolvedParams = use(params);
    const [products, setProducts] = useState(allProducts);

    useEffect(() => {
        const customProducts = JSON.parse(localStorage.getItem('aure_custom_products') || '[]');
        setProducts([...customProducts, ...allProducts]);
    }, []);
    
    const formattedBrandSlug = resolvedParams.brandName.toLowerCase();
    
    const brandNameDisplay = formattedBrandSlug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
        .replace(' And ', ' & ');

    const brandProducts = products.filter(product => {
        const productBrandSlug = product.brand.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and').replace(/'/g, '');
        return productBrandSlug === formattedBrandSlug || product.brand.toLowerCase() === formattedBrandSlug;
    });

    return (
        <main className="min-h-screen bg-ivory pt-8 pb-20 px-4">
            <div className="max-w-7xl mx-auto w-full">
                
                <div className="mb-10 flex items-center text-sm font-medium text-stone-500">
                    <Link href="/" className="hover:text-emerald transition-colors">Home</Link>
                    <span className="mx-2">&gt;</span>
                    <Link href="/brands" className="hover:text-emerald transition-colors">Brands</Link>
                    <span className="mx-2">&gt;</span>
                    <span className="text-ink font-bold">{brandNameDisplay}</span>
                </div>

                <div className="mb-12 border-b border-stone-200 pb-6 flex items-end justify-between">
                    <div>
                        <h1 className="text-4xl font-bold text-ink mb-2">{brandNameDisplay}</h1>
                        <p className="text-stone-500">
                            {brandProducts.length} product{brandProducts.length === 1 ? '' : 's'} available
                        </p>
                    </div>
                </div>

                {brandProducts.length === 0 ? (
                    <div className="py-24 text-center bg-white border border-stone-100 rounded-3xl shadow-sm">
                        <h2 className="text-2xl font-bold text-ink mb-2">No products found</h2>
                        <p className="text-stone-500 mb-8">We currently do not have any products for this brand.</p>
                        <Link href="/brands" className="px-8 py-4 bg-ink text-white font-bold rounded-xl hover:bg-emerald transition-colors shadow-lg">
                            Back to Brands
                        </Link>
                    </div>
                ) : (
                    <ProductGrid products={brandProducts} />
                )}
            </div>
        </main>
    );
}