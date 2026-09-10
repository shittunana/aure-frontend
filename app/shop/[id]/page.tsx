"use client";
import { useState, use } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-regular-svg-icons";

export default function ProductDetails({ params }: { params: Promise<{ id: string }> }) {

    const resolvedParams = use(params);
    const [quantity, setQuantity] = useState(1);

    const increaseQuantity = () => setQuantity((prev) => prev + 1);

    const decreaseQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

    const product = {
    id: resolvedParams.id,
    name: "CeraVe Foaming Facial Cleanser",
    brand: "CeraVe",
    price: "₦ 13,500",
    description: "Formulated with three essential ceramides and hyaluronic acid, this gentle foaming cleanser effectively removes oil, dirt, and makeup without disrupting the natural skin barrier. Ideal for normal to oily skin.",
    image: "/images/products/cerave-cleanser.jpg",
    ingredients: "Aqua / Water / Eau, Cocamidopropyl Hydroxysultaine, Glycerin, Sodium Lauroyl Sarcosinate, Peg-150 Pentaerythrityl Tetrastearate, Niacinamide, Peg-6 Caprylic/Capric Glycerides, Sodium Methyl Cocoyl Taurate, Propylene Glycol, Ceramide Np, Ceramide Ap..."
    };
    
    return (
        <main className="min-h-screen bg-ivory pt-12 pb-20 px-4">
            <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row gap-12">

                <div className="w-full md:w-1/2">
                    <div className="relative w-full aspect-square bg-white border border-stone-200 rounded-2xl overflow-hidden p-8 shadow-sm">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-contain p-8"
                        />
                    </div>
                </div>

                <div className="w-full md:w-1/2  flex flex-col justify-center">
                    
                    <span className="text-sm font-bold text-emerald uppercase tracking-widest mb-2">
                        {product.brand}
                    </span>

                    <h1 className="text-3xl md:text-4xl font-bold text-ink mb-4 leading-tight">
                        {product.name}
                    </h1>

                    <p className="text-2xl text-ink font-semibold mb-6">
                        {product.price}
                    </p>

                    <p className="text-stone-600 leading-relaxed mb-8">
                        {product.description}
                    </p>

                    <div className="flex gap-3 md:gap-4 mb-10 h-14">
                        <div className="flex items-center justify-between border-2 border-stone-200 rounded-xl px-4 w-32 text-ink font-bold">
                            <button
                                onClick={decreaseQuantity}
                                className="text-stone-200 hover:text-emerald transition-colors text-2xl w-6 h-6 flex items-center justify-center leading-none"
                            >-
                            </button>
                            <span>{quantity}</span>
                            <button
                                onClick={increaseQuantity}
                                className="text-stone-400 hover:text-emerald transition-colors text-2xl w-6 h-6 flex items-center justify-center leading-none"
                            >+
                            </button>
                        </div>

                        {/* <div className="flex gap-4 mb-10"> */}
                            <button onClick={() => alert("Backend will work on this soon!")} className="flex-1 bg-ink text-white font-bold py-4 rounded-xl hover:bg-ink/90 transition-colors shadow-lg">
                                Add to Cart
                            </button>

                            <button className="flex items-center justify-center w-14 h-14 border-2 border-stone-200 rounded-xl text-stone-400 hover:text-red-500 hover:border-red-500 transition-colors">
                                <FontAwesomeIcon icon={ faHeart } className="w-6 h-6"/>
                            </button>
                        </div>

                        <div className="border-t border-stone-200 pt-6">
                            <h3 className="font-bold text-ink mb-2">Key Ingredients</h3>
                            <p className="text-sm text-stone-500 leading-relaxed">{ product.ingredients}</p>
                        </div>

                    </div>
                </div>
             {/* </div> */}

        </main>
    );
}