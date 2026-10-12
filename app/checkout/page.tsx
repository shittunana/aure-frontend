"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faCreditCard, faBuildingColumns, faWallet, faCheckCircle, faShieldHalved, faPlus } from "@fortawesome/free-solid-svg-icons";
import { allProducts as staticProducts } from "@/data/products";

export default function CheckoutPage() {
    const [cartItems, setCartItems] = useState<any[]>([]);
    const [availableProducts, setAvailableProducts] = useState<any[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isOrderComplete, setIsOrderComplete] = useState(false);
    const [completedOrderId, setCompletedOrderId] = useState("");

    const [deliveryType, setDeliveryType] = useState<"door" | "store" | "locker">("door");
    const [speedOption, setSpeedOption] = useState<"standard" | "extended">("standard");
    const [paymentMethod, setPaymentMethod] = useState<"card" | "opay" | "transfer">("card");

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        city: "Lagos",
        state: "Lagos",
        cardNumber: "",
        cardExpiry: "",
        cardCvc: ""
    });

    const loadCartAndProducts = () => {
        const storedCart = JSON.parse(localStorage.getItem("aure_cart") || "[]");
        setCartItems(storedCart);

        const customProducts = JSON.parse(localStorage.getItem('aure_custom_products') || '[]');
        const deletedStaticIds = JSON.parse(localStorage.getItem('aure_deleted_static_products') || '[]');
        
        const publishedCustom = customProducts.filter((p: any) => p.isPublished === true);
        const activeStatic = staticProducts.filter((p: any) => !deletedStaticIds.includes(p.id.toString()));

        setAvailableProducts([...publishedCustom, ...activeStatic]);
    };

    useEffect(() => {
        loadCartAndProducts();

        const storedUser = JSON.parse(localStorage.getItem("aure_user") || "null");
        if (storedUser) {
            setForm(prev => ({
                ...prev,
                firstName: storedUser.firstName || "",
                lastName: storedUser.lastName || "",
                email: storedUser.email || "",
                phone: storedUser.phone || ""
            }));
        }

        window.addEventListener("cartUpdated", loadCartAndProducts);
        return () => window.removeEventListener("cartUpdated", loadCartAndProducts);
    }, []);

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingFee = deliveryType === "door" ? (speedOption === "extended" ? 4500 : 3000) : 0;
    const grandTotal = subtotal + shippingFee;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleAddToCart = (product: any) => {
        const storedCart = JSON.parse(localStorage.getItem('aure_cart') || '[]');
        const existingIndex = storedCart.findIndex((item: any) => item.id.toString() === product.id.toString());
        
        let updatedCart = [];
        const rawPrice = product.rawPrice || Number(product.price.toString().replace(/[^0-9]/g, ''));

        if (existingIndex > -1) {
            updatedCart = [...storedCart];
            updatedCart[existingIndex].quantity += 1;
        } else {
            updatedCart = [...storedCart, {
                id: product.id,
                name: product.name,
                price: rawPrice,
                image: product.image,
                quantity: 1
            }];
        }

        localStorage.setItem('aure_cart', JSON.stringify(updatedCart));
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const handleSelectOpay = () => {
        setPaymentMethod("opay");
        alert("Backend integration for OPay gateway coming soon!");
    };

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();

        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        if (paymentMethod === "opay") {
            alert("Backend integration for OPay gateway coming soon!");
            return;
        }

        setIsSubmitting(true);

        setTimeout(() => {
            const orderId = `AURE-${Math.floor(100000 + Math.random() * 900000)}`;

            const methodDisplay = paymentMethod === "card" 
                ? "Pay with Card" 
                : "Bank Transfer";

            const deliveryDisplay = deliveryType === "door" 
                ? `Door Delivery (${speedOption === 'extended' ? 'Extended 3-5 days' : 'Standard 2-3 days'})` 
                : deliveryType === "store" 
                ? "Store Pickup" 
                : "Locker Pickup";

            const newOrder = {
                id: orderId,
                date: new Date().toLocaleDateString("en-NG", { year: 'numeric', month: 'short', day: 'numeric' }),
                customer: {
                    firstName: form.firstName,
                    lastName: form.lastName,
                    email: form.email,
                    phone: form.phone,
                    address: form.address,
                    city: form.city,
                    state: form.state
                },
                items: cartItems,
                paymentMethod: methodDisplay,
                deliveryMethod: deliveryDisplay,
                total: grandTotal
            };

            const storedOrders = JSON.parse(localStorage.getItem("aure_orders") || "[]");
            localStorage.setItem("aure_orders", JSON.stringify([newOrder, ...storedOrders]));

            localStorage.removeItem("aure_cart");
            window.dispatchEvent(new Event("cartUpdated"));

            setCompletedOrderId(orderId);
            setIsSubmitting(false);
            setIsOrderComplete(true);
        }, 1500);
    };

    if (isOrderComplete) {
        return (
            <main className="min-h-screen bg-ivory py-20 px-4 flex items-center justify-center">
                <div className="bg-white p-8 md:p-12 rounded-3xl border border-stone-200 max-w-lg w-full text-center shadow-xl">
                    <FontAwesomeIcon icon={faCheckCircle} className="w-16 h-16 text-emerald mb-6 mx-auto" />
                    <h1 className="text-3xl font-bold text-ink mb-2">Order Confirmed!</h1>
                    <p className="text-stone-500 text-sm mb-6">
                        Thank you for your purchase. Your order ID is <strong className="text-ink">{completedOrderId}</strong>.
                    </p>
                    <div className="p-4 bg-stone-50 rounded-2xl mb-8 text-left text-xs text-stone-600 space-y-1">
                        <p><strong>Deliver To:</strong> {form.firstName} {form.lastName}</p>
                        <p><strong>Address:</strong> {form.address}, {form.city}</p>
                        <p><strong>Payment Status:</strong> {paymentMethod === 'card' ? 'Paid via Card' : 'Pending Transfer Verification'}</p>
                        <p><strong>Total Paid:</strong> ₦ {grandTotal.toLocaleString()}</p>
                    </div>
                    <Link href="/shop" className="inline-block w-full bg-ink text-white font-bold py-4 rounded-xl hover:bg-emerald transition-colors">
                        Continue Shopping
                    </Link>
                </div>
            </main>
        );
    }

    const recommendedProducts = availableProducts.filter(p => 
        !cartItems.some(item => item.id.toString() === p.id.toString())
    ).slice(0, 4);

    return (
        <main className="min-h-screen bg-ivory pt-8 pb-20 px-4">
            <div className="max-w-6xl mx-auto w-full space-y-12">
                
                <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                    <div>
                        <h1 className="text-3xl font-bold text-ink">Checkout</h1>
                        <p className="text-stone-500 text-sm">Complete your delivery and payment details</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald bg-emerald/10 px-3 py-1.5 rounded-full">
                        <FontAwesomeIcon icon={faShieldHalved} /> Secure Encrypted Checkout
                    </div>
                </div>

                {cartItems.length === 0 ? (
                    <div className="bg-white p-12 rounded-3xl border border-stone-200 text-center shadow-sm">
                        <h2 className="text-xl font-bold text-ink mb-2">Your cart is empty</h2>
                        <p className="text-stone-500 mb-6">Add items to your cart before proceeding to checkout.</p>
                        <Link href="/shop" className="px-6 py-3 bg-ink text-white font-bold rounded-xl hover:bg-emerald transition-colors">
                            Return to Shop
                        </Link>
                    </div>
                ) : (
                    <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        
                        <div className="lg:col-span-7 space-y-6">
                            
                            <div className="bg-white p-6 md:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                                <h2 className="text-xl font-bold text-ink mb-2">Delivery Method</h2>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                    <button 
                                        type="button" 
                                        onClick={() => setDeliveryType("door")} 
                                        className={`p-4 rounded-2xl border-2 text-left transition-colors ${deliveryType === "door" ? "border-purple-600 bg-purple-50/20" : "border-stone-200"}`}
                                    >
                                        <h4 className="font-bold text-sm text-ink mb-1">Door Delivery</h4>
                                        <p className="text-[11px] text-stone-500">Delivered directly to your home or office address.</p>
                                    </button>

                                    <button 
                                        type="button" 
                                        onClick={() => setDeliveryType("store")} 
                                        className={`p-4 rounded-2xl border-2 text-left transition-colors ${deliveryType === "store" ? "border-purple-600 bg-purple-50/20" : "border-stone-200"}`}
                                    >
                                        <h4 className="font-bold text-sm text-ink mb-1">Store Pickup</h4>
                                        <p className="text-[11px] text-stone-500">Ready within 48 hours. We will email you when ready.</p>
                                    </button>

                                    <button 
                                        type="button" 
                                        onClick={() => setDeliveryType("locker")} 
                                        className={`p-4 rounded-2xl border-2 text-left transition-colors ${deliveryType === "locker" ? "border-purple-600 bg-purple-50/20" : "border-stone-200"}`}
                                    >
                                        <h4 className="font-bold text-sm text-ink mb-1">Locker Pickup</h4>
                                        <p className="text-[11px] text-stone-500">Ready within 48 hours. Collect securely at designated lockers.</p>
                                    </button>
                                </div>

                                {deliveryType === "door" && (
                                    <div className="pt-4 border-t border-stone-100 space-y-3">
                                        <h3 className="font-bold text-sm text-ink">Shipping Details</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-ink mb-1">First Name *</label>
                                                <input type="text" required name="firstName" value={form.firstName} onChange={handleInputChange} className="w-full p-3 rounded-xl border border-stone-200 text-sm bg-stone-50 focus:outline-none focus:border-emerald" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-ink mb-1">Last Name *</label>
                                                <input type="text" required name="lastName" value={form.lastName} onChange={handleInputChange} className="w-full p-3 rounded-xl border border-stone-200 text-sm bg-stone-50 focus:outline-none focus:border-emerald" />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-ink mb-1">Email *</label>
                                                <input type="email" required name="email" value={form.email} onChange={handleInputChange} className="w-full p-3 rounded-xl border border-stone-200 text-sm bg-stone-50 focus:outline-none focus:border-emerald" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-ink mb-1">Phone Number *</label>
                                                <input type="tel" required name="phone" value={form.phone} onChange={handleInputChange} placeholder="08012345678" className="w-full p-3 rounded-xl border border-stone-200 text-sm bg-stone-50 focus:outline-none focus:border-emerald" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-ink mb-1">Street Address *</label>
                                            <input type="text" required name="address" value={form.address} onChange={handleInputChange} placeholder="House number and street name" className="w-full p-3 rounded-xl border border-stone-200 text-sm bg-stone-50 focus:outline-none focus:border-emerald" />
                                        </div>

                                        <div className="space-y-2 pt-2">
                                            <label onClick={() => setSpeedOption("standard")} className="flex items-center gap-3 text-xs font-bold text-ink cursor-pointer">
                                                <input type="radio" name="speedOption" checked={speedOption === "standard"} onChange={() => setSpeedOption("standard")} className="accent-emerald" />
                                                Standard Delivery (2-3 business days): ₦3,000
                                            </label>
                                            <label onClick={() => setSpeedOption("extended")} className="flex items-center gap-3 text-xs font-bold text-ink cursor-pointer">
                                                <input type="radio" name="speedOption" checked={speedOption === "extended"} onChange={() => setSpeedOption("extended")} className="accent-emerald" />
                                                Extended Delivery (3-5 business days): ₦4,500
                                            </label>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="bg-white p-6 md:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                                <h2 className="text-xl font-bold text-ink mb-2">Payment Options</h2>

                                <div className="space-y-3">
                                    <div className={`p-4 rounded-2xl border-2 transition-colors ${paymentMethod === "card" ? "border-emerald bg-emerald/5" : "border-stone-200"}`}>
                                        <label onClick={() => setPaymentMethod("card")} className="flex items-center justify-between cursor-pointer">
                                            <div className="flex items-center gap-3">
                                                <input type="radio" name="paymentMethod" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} className="accent-emerald" />
                                                <div>
                                                    <h4 className="font-bold text-sm text-ink">Pay with Card</h4>
                                                    <p className="text-xs text-stone-500">Pay with Debit/Credit Cards / Bank Transfer / USSD</p>
                                                </div>
                                            </div>
                                            <FontAwesomeIcon icon={faCreditCard} className="w-5 h-5 text-stone-400" />
                                        </label>

                                        {paymentMethod === "card" && (
                                            <div className="p-4 bg-white rounded-2xl border border-stone-200 space-y-3 mt-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-ink mb-1">Card Number *</label>
                                                    <input type="text" required name="cardNumber" value={form.cardNumber} onChange={handleInputChange} placeholder="1234 5678 9101 1121" className="w-full p-3 rounded-xl border border-stone-200 text-sm bg-stone-50 focus:outline-none focus:border-emerald" />
                                                </div>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div>
                                                        <label className="block text-xs font-bold text-ink mb-1">Expiry Date *</label>
                                                        <input type="text" required name="cardExpiry" value={form.cardExpiry} onChange={handleInputChange} placeholder="MM/YY" className="w-full p-3 rounded-xl border border-stone-200 text-sm bg-stone-50 focus:outline-none focus:border-emerald" />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-bold text-ink mb-1">CVC / CVV *</label>
                                                        <input type="password" required name="cardCvc" value={form.cardCvc} onChange={handleInputChange} placeholder="123" maxLength={4} className="w-full p-3 rounded-xl border border-stone-200 text-sm bg-stone-50 focus:outline-none focus:border-emerald" />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className={`p-4 rounded-2xl border-2 transition-colors ${paymentMethod === "opay" ? "border-emerald bg-emerald/5" : "border-stone-200"}`}>
                                        <label onClick={handleSelectOpay} className="flex items-center justify-between cursor-pointer">
                                            <div className="flex items-center gap-3">
                                                <input type="radio" name="paymentMethod" checked={paymentMethod === "opay"} onChange={handleSelectOpay} className="accent-emerald" />
                                                <div>
                                                    <h4 className="font-bold text-sm text-ink">OPay Payment Gateway</h4>
                                                    <p className="text-xs text-stone-500">Direct wallet payment</p>
                                                </div>
                                            </div>
                                            <FontAwesomeIcon icon={faWallet} className="w-5 h-5 text-emerald" />
                                        </label>
                                    </div>

                                    <div className={`p-4 rounded-2xl border-2 transition-colors ${paymentMethod === "transfer" ? "border-emerald bg-emerald/5" : "border-stone-200"}`}>
                                        <label onClick={() => setPaymentMethod("transfer")} className="flex items-center justify-between cursor-pointer">
                                            <div className="flex items-center gap-3">
                                                <input type="radio" name="paymentMethod" checked={paymentMethod === "transfer"} onChange={() => setPaymentMethod("transfer")} className="accent-emerald" />
                                                <div>
                                                    <h4 className="font-bold text-sm text-ink">Bank Transfer</h4>
                                                    <p className="text-xs text-stone-500">Transfer directly to our GTBank account</p>
                                                </div>
                                            </div>
                                            <FontAwesomeIcon icon={faBuildingColumns} className="w-5 h-5 text-stone-400" />
                                        </label>

                                        {paymentMethod === "transfer" && (
                                            <div className="p-4 bg-white rounded-2xl border border-stone-200 text-xs text-stone-600 space-y-2 mt-4">
                                                <p className="font-bold text-ink text-sm mb-1">Transfer details:</p>
                                                <p><strong>Bank:</strong> GTBank</p>
                                                <p><strong>Account Name:</strong> AURÉ Skincare Ltd</p>
                                                <p><strong>Account Number:</strong> 0123456789</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                        </div>

                        <div className="lg:col-span-5">
                            <div className="bg-white p-6 md:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6 sticky top-8">
                                <h2 className="text-xl font-bold text-ink border-b border-stone-100 pb-4">Order Summary</h2>

                                <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-3">
                                                <div className="relative w-12 h-12 bg-stone-50 rounded-lg border border-stone-100 shrink-0">
                                                    <Image src={item.image} alt={item.name} fill className="object-contain p-1" />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-ink line-clamp-1">{item.name}</h4>
                                                    <span className="text-xs text-stone-500">Qty: {item.quantity}</span>
                                                </div>
                                            </div>
                                            <span className="font-bold text-ink">₦ {(item.price * item.quantity).toLocaleString()}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t border-stone-100 pt-4 space-y-2 text-sm text-stone-600">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span className="font-bold text-ink">₦ {subtotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Shipping</span>
                                        <span className="font-bold text-ink">₦ {shippingFee.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between pt-2 border-t border-stone-100 font-bold text-lg text-ink">
                                        <span>Total</span>
                                        <span className="text-emerald text-2xl">₦ {grandTotal.toLocaleString()}</span>
                                    </div>
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={isSubmitting}
                                    className="w-full bg-ink text-white font-bold py-4 rounded-xl hover:bg-emerald transition-colors shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    <FontAwesomeIcon icon={faLock} />
                                    {isSubmitting ? "Processing Payment..." : `Place Order • ₦ ${grandTotal.toLocaleString()}`}
                                </button>
                            </div>
                        </div>

                    </form>
                )}

                {recommendedProducts.length > 0 && (
                    <section className="pt-10 border-t border-stone-200">
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-ink">Frequently Bought Together</h2>
                            <p className="text-stone-500 text-sm">Add related items to your order before finishing</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                            {recommendedProducts.map((product) => (
                                <div key={product.id} className="bg-white p-4 rounded-2xl border border-stone-200 flex flex-col justify-between shadow-sm">
                                    <div>
                                        <div className="relative w-full h-36 bg-stone-50 rounded-xl mb-3 border border-stone-100">
                                            <Image src={product.image} alt={product.name} fill className="object-contain p-2" />
                                        </div>
                                        <span className="text-[10px] font-bold text-emerald uppercase tracking-widest">{product.brand}</span>
                                        <h3 className="font-bold text-sm text-ink line-clamp-2 mt-1">{product.name}</h3>
                                    </div>
                                    <div className="mt-4 flex items-center justify-between pt-2 border-t border-stone-100">
                                        <span className="font-bold text-ink text-sm">{product.price}</span>
                                        <button 
                                            type="button" 
                                            onClick={() => handleAddToCart(product)}
                                            className="px-3 py-1.5 bg-ink text-white rounded-lg text-xs font-bold hover:bg-emerald transition-colors flex items-center gap-1"
                                        >
                                            <FontAwesomeIcon icon={faPlus} className="w-3 h-3" /> Add
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

            </div>
        </main>
    );
}