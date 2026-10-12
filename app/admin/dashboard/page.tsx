"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBoxOpen, faPlus, faTrash, faStore, faShoppingBag, faPencil, faGlobe, faEyeSlash, faXmark, faCheck } from "@fortawesome/free-solid-svg-icons";
import { allProducts as staticProducts } from "@/data/products";

export default function AdminDashboard() {
    const router = useRouter();
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [activeTab, setActiveTab] = useState<"products" | "orders">("products");
    const [orders, setOrders] = useState<any[]>([]);
    const [customProducts, setCustomProducts] = useState<any[]>([]);
    const [deletedStaticIds, setDeletedStaticIds] = useState<string[]>([]);
    const [editingProduct, setEditingProduct] = useState<any>(null);

    const [form, setForm] = useState({
        name: "",
        brand: "CeraVe",
        price: "",
        stock: "10",
        description: "",
        ingredients: "",
        image: ""
    });

    useEffect(() => {
        const token = localStorage.getItem("aure_admin_token");
        if (!token) {
            router.push("/admin/login");
        } else {
            setIsAuthorized(true);
        }

        const storedOrders = JSON.parse(localStorage.getItem('aure_orders') || '[]');
        setOrders(storedOrders);

        const storedProducts = JSON.parse(localStorage.getItem('aure_custom_products') || '[]');
        setCustomProducts(storedProducts);

        const storedDeleted = JSON.parse(localStorage.getItem('aure_deleted_static_products') || '[]');
        setDeletedStaticIds(storedDeleted);
    }, [router]);

    const handleAddProduct = (e: React.FormEvent) => {
        e.preventDefault();
        const newProduct = {
            id: `custom-${Date.now()}`,
            name: form.name,
            brand: form.brand,
            price: `₦ ${Number(form.price).toLocaleString()}`,
            rawPrice: Number(form.price),
            stock: Number(form.stock) || 0,
            description: form.description,
            ingredients: form.ingredients,
            image: form.image || "/images/products/cerave-cleanser.jpg",
            isPublished: false
        };

        const updated = [newProduct, ...customProducts];
        setCustomProducts(updated);
        localStorage.setItem('aure_custom_products', JSON.stringify(updated));

        setForm({ name: "", brand: "CeraVe", price: "", stock: "10", description: "", ingredients: "", image: "" });
        alert("Product saved to Admin Dashboard as a Draft!");
    };

    const handleTogglePublish = (id: string) => {
        const updated = customProducts.map(p => {
            if (p.id === id) {
                return { ...p, isPublished: !p.isPublished };
            }
            return p;
        });
        setCustomProducts(updated);
        localStorage.setItem('aure_custom_products', JSON.stringify(updated));
    };

    const handleDeleteProduct = (id: string, isStatic: boolean) => {
        if (confirm("Are you sure you want to delete this product from the store?")) {
            if (isStatic) {
                const updatedDeleted = [...deletedStaticIds, id.toString()];
                setDeletedStaticIds(updatedDeleted);
                localStorage.setItem('aure_deleted_static_products', JSON.stringify(updatedDeleted));
            } else {
                const updatedCustom = customProducts.filter(p => p.id !== id);
                setCustomProducts(updatedCustom);
                localStorage.setItem('aure_custom_products', JSON.stringify(updatedCustom));
            }
        }
    };

    const handleRestoreStaticProduct = (id: string) => {
        const updatedDeleted = deletedStaticIds.filter(deletedId => deletedId !== id.toString());
        setDeletedStaticIds(updatedDeleted);
        localStorage.setItem('aure_deleted_static_products', JSON.stringify(updatedDeleted));
    };

    const handleSaveEdit = (e: React.FormEvent) => {
        e.preventDefault();
        const updated = customProducts.map(p => {
            if (p.id === editingProduct.id) {
                return {
                    ...editingProduct,
                    price: typeof editingProduct.rawPrice === 'number' ? `₦ ${editingProduct.rawPrice.toLocaleString()}` : editingProduct.price,
                    stock: Number(editingProduct.stock) || 0
                };
            }
            return p;
        });
        setCustomProducts(updated);
        localStorage.setItem('aure_custom_products', JSON.stringify(updated));
        setEditingProduct(null);
    };

    const handleDeleteOrder = (id: string) => {
        const updated = orders.filter(o => o.id !== id);
        setOrders(updated);
        localStorage.setItem('aure_orders', JSON.stringify(updated));
    };

    if (!isAuthorized) return <div className="min-h-screen flex items-center justify-center font-bold text-ink">Verifying Admin Access...</div>;

    const visibleStaticProducts = staticProducts.filter(p => !deletedStaticIds.includes(p.id.toString()));

    return (
        <div className="max-w-7xl mx-auto w-full">
            
            <div className="mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-stone-200 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-ink">Store Operations</h1>
                    <p className="text-stone-500 text-sm">Add, publish, edit stock quantities, or manage orders</p>
                </div>
                <div className="flex gap-2 bg-white p-1.5 rounded-2xl border border-stone-200 shadow-sm">
                    <button 
                        onClick={() => setActiveTab("products")}
                        className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-colors ${activeTab === 'products' ? 'bg-ink text-white' : 'text-stone-600 hover:text-ink'}`}
                    >
                        <FontAwesomeIcon icon={faStore} className="mr-2" /> Products ({visibleStaticProducts.length + customProducts.length})
                    </button>
                    <button 
                        onClick={() => setActiveTab("orders")}
                        className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-colors ${activeTab === 'orders' ? 'bg-ink text-white' : 'text-stone-600 hover:text-ink'}`}
                    >
                        <FontAwesomeIcon icon={faBoxOpen} className="mr-2" /> Orders ({orders.length})
                    </button>
                </div>
            </div>

            {activeTab === "products" ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    <div className="lg:col-span-1 bg-white p-6 md:p-8 rounded-3xl border border-stone-200 shadow-sm h-fit">
                        <h2 className="text-xl font-bold text-ink mb-1">Add New Product</h2>
                        <p className="text-xs text-stone-500 mb-6">Product will save as a Draft in your dashboard</p>

                        <form onSubmit={handleAddProduct} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-ink mb-1">Product Name *</label>
                                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="E.g., CeraVe Moisturizing Cream" className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-1">Brand *</label>
                                <input type="text" required value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder="E.g., CeraVe" className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50" />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm font-bold text-ink mb-1">Price (₦) *</label>
                                    <input type="number" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="12500" className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-ink mb-1">Stock Left *</label>
                                    <input type="number" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="10" className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-1">Image Path / URL *</label>
                                <input type="text" required value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="/images/products/sample.jpg" className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-1">Description *</label>
                                <textarea required rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Product details..." className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-1">Ingredients *</label>
                                <input type="text" required value={form.ingredients} onChange={(e) => setForm({ ...form, ingredients: e.target.value })} placeholder="Niacinamide, Ceramides..." className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50" />
                            </div>
                            <button type="submit" className="w-full bg-ink text-white font-bold py-3.5 rounded-xl hover:bg-emerald transition-colors shadow-lg flex items-center justify-center gap-2">
                                <FontAwesomeIcon icon={faPlus} /> Save as Draft
                            </button>
                        </form>
                    </div>

                    <div className="lg:col-span-2 space-y-6">
                        
                        <div>
                            <h2 className="text-xl font-bold text-ink mb-3">Custom Products ({customProducts.length})</h2>
                            <div className="space-y-3">
                                {customProducts.length === 0 ? (
                                    <div className="bg-white p-6 rounded-2xl border border-stone-200 text-stone-500 text-sm">
                                        No custom uploaded products yet.
                                    </div>
                                ) : (
                                    customProducts.map((product) => (
                                        <div key={product.id} className="bg-white p-4 rounded-2xl border border-stone-200 flex flex-col md:flex-row md:items-center justify-between shadow-sm gap-4">
                                            <div className="flex items-center gap-4">
                                                <div className="relative w-14 h-14 bg-stone-50 rounded-xl border border-stone-100 shrink-0">
                                                    <Image src={product.image} alt={product.name} fill className="object-contain p-1" />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="text-[10px] font-bold text-emerald uppercase tracking-widest">{product.brand}</span>
                                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${product.isPublished ? 'bg-emerald/10 text-emerald' : 'bg-amber-100 text-amber-700'}`}>
                                                            {product.isPublished ? 'Published' : 'Draft'}
                                                        </span>
                                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${product.stock > 0 ? 'bg-stone-100 text-ink' : 'bg-red-100 text-red-600'}`}>
                                                            Stock: {product.stock ?? 10} left
                                                        </span>
                                                    </div>
                                                    <h3 className="font-bold text-sm text-ink">{product.name}</h3>
                                                    <span className="font-bold text-ink text-xs">{product.price}</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 self-end md:self-center">
                                                <button onClick={() => setEditingProduct(product)} className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-ink rounded-lg font-bold text-xs">
                                                    <FontAwesomeIcon icon={faPencil} /> Edit
                                                </button>
                                                <button onClick={() => handleTogglePublish(product.id)} className={`px-3 py-1.5 rounded-lg font-bold text-xs text-white ${product.isPublished ? 'bg-amber-600' : 'bg-emerald'}`}>
                                                    <FontAwesomeIcon icon={product.isPublished ? faEyeSlash : faGlobe} /> {product.isPublished ? 'Unpublish' : 'Publish'}
                                                </button>
                                                <button onClick={() => handleDeleteProduct(product.id, false)} className="text-stone-400 hover:text-red-500 p-2">
                                                    <FontAwesomeIcon icon={faTrash} className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-ink mb-3">Static Catalog Products ({staticProducts.length})</h2>
                            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                                {staticProducts.map((product) => {
                                    const isDeleted = deletedStaticIds.includes(product.id.toString());
                                    return (
                                        <div key={product.id} className={`bg-white p-4 rounded-2xl border flex items-center justify-between shadow-sm ${isDeleted ? 'opacity-50 border-red-200' : 'border-stone-200'}`}>
                                            <div className="flex items-center gap-4">
                                                <div className="relative w-12 h-12 bg-stone-50 rounded-xl border border-stone-100 shrink-0">
                                                    <Image src={product.image} alt={product.name} fill className="object-contain p-1" />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-0.5">
                                                        <span className="text-[10px] font-bold text-emerald uppercase tracking-widest">{product.brand}</span>
                                                        <span className="text-[10px] font-bold px-2 py-0.5 bg-stone-100 text-ink rounded-full">Stock: In Stock</span>
                                                    </div>
                                                    <h3 className="font-bold text-sm text-ink line-clamp-1">{product.name}</h3>
                                                    <span className="font-bold text-ink text-xs">{product.price}</span>
                                                </div>
                                            </div>

                                            {isDeleted ? (
                                                <button onClick={() => handleRestoreStaticProduct(product.id.toString())} className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-ink rounded-lg font-bold text-xs whitespace-nowrap">
                                                    Restore to Store
                                                </button>
                                            ) : (
                                                <button onClick={() => handleDeleteProduct(product.id.toString(), true)} className="text-stone-400 hover:text-red-500 p-2 shrink-0">
                                                    <FontAwesomeIcon icon={faTrash} className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                    </div>
                </div>
            ) : (
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-ink">Incoming Orders</h2>
                    {orders.length === 0 ? (
                        <div className="bg-white p-16 rounded-3xl border border-stone-200 text-center shadow-sm">
                            <FontAwesomeIcon icon={faShoppingBag} className="w-12 h-12 text-stone-300 mb-4" />
                            <h3 className="text-xl font-bold text-ink mb-2">No orders placed yet</h3>
                            <p className="text-stone-500">New checkout orders will display here automatically.</p>
                        </div>
                    ) : (
                        orders.map((order) => (
                            <div key={order.id} className="bg-white p-6 md:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-stone-100 pb-4 gap-2">
                                    <div>
                                        <span className="text-xs font-bold text-emerald uppercase tracking-widest block mb-1">Order ID: {order.id}</span>
                                        <h3 className="text-lg font-bold text-ink">{order.customer.firstName} {order.customer.lastName} ({order.customer.email})</h3>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-sm font-semibold text-stone-500">{order.date}</span>
                                        <button onClick={() => handleDeleteOrder(order.id)} className="text-red-500 hover:text-red-600 p-2">
                                            <FontAwesomeIcon icon={faTrash} />
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-stone-600 bg-stone-50 p-4 rounded-2xl">
                                    <div>
                                        <p><strong className="text-ink">Phone:</strong> {order.customer.phone}</p>
                                        <p><strong className="text-ink">Address:</strong> {order.customer.address}, {order.customer.city}, {order.customer.state}</p>
                                    </div>
                                    <div>
                                        <p><strong className="text-ink">Delivery Option:</strong> {order.deliveryMethod}</p>
                                        <p><strong className="text-ink">Payment Option:</strong> {order.paymentMethod}</p>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-bold text-ink mb-3">Items Purchased:</h4>
                                    <div className="space-y-3">
                                        {order.items.map((item: any) => (
                                            <div key={item.id} className="flex items-center justify-between border-b border-stone-100 pb-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="relative w-12 h-12 bg-stone-50 rounded-lg border border-stone-100 shrink-0">
                                                        <Image src={item.image} alt={item.name} fill className="object-contain p-1" />
                                                    </div>
                                                    <div>
                                                        <h5 className="font-semibold text-sm text-ink">{item.name}</h5>
                                                        <span className="text-xs text-stone-500">Qty: {item.quantity}</span>
                                                    </div>
                                                </div>
                                                <span className="font-bold text-ink text-sm">₦ {(item.price * item.quantity).toLocaleString()}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-4 border-t border-stone-100 font-bold text-lg text-ink">
                                    <span>Total:</span>
                                    <span className="text-emerald text-2xl">₦ {order.total.toLocaleString()}</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}

            {/* Edit Product Modal */}
            {editingProduct && (
                <div className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center border-b border-stone-100 pb-4">
                            <h3 className="font-bold text-xl text-ink">Edit Product Details</h3>
                            <button onClick={() => setEditingProduct(null)} className="text-stone-400 hover:text-ink">
                                <FontAwesomeIcon icon={faXmark} className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSaveEdit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-ink mb-1">Product Name</label>
                                <input type="text" required value={editingProduct.name} onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })} className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-1">Brand</label>
                                <input type="text" required value={editingProduct.brand} onChange={(e) => setEditingProduct({ ...editingProduct, brand: e.target.value })} className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50" />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm font-bold text-ink mb-1">Price (₦)</label>
                                    <input type="number" required value={editingProduct.rawPrice || 0} onChange={(e) => setEditingProduct({ ...editingProduct, rawPrice: Number(e.target.value) })} className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-ink mb-1">Stock Quantity</label>
                                    <input type="number" required value={editingProduct.stock ?? 10} onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })} className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-1">Image URL</label>
                                <input type="text" required value={editingProduct.image} onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })} className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-1">Description</label>
                                <textarea required rows={3} value={editingProduct.description} onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })} className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-ink mb-1">Ingredients</label>
                                <input type="text" required value={editingProduct.ingredients} onChange={(e) => setEditingProduct({ ...editingProduct, ingredients: e.target.value })} className="w-full p-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-emerald bg-stone-50" />
                            </div>

                            <button type="submit" className="w-full bg-emerald text-white font-bold py-3.5 rounded-xl hover:bg-emerald-600 transition-colors shadow-lg flex items-center justify-center gap-2">
                                <FontAwesomeIcon icon={faCheck} /> Save Changes
                            </button>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}