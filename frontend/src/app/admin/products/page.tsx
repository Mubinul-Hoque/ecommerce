"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Package,
  Plus,
  Edit2,
  Trash2,
  Image as ImageIcon,
  Search,
  Check,
  X,
  Tag,
  Globe,
  Sliders,
  AlertTriangle,
  ArrowLeft,
  Eye,
  CheckCircle,
} from "lucide-react";
import { PRODUCTS, Product } from "@/lib/mockData";

export default function AdminProductManagementPage() {
  const [productList, setProductList] = useState<Product[]>(PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Modal State: "add" | "edit" | null
  const [modalMode, setModalMode] = useState<"add" | "edit" | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    category: "gadgets",
    subcategory: "Wireless Audio",
    brand: "Shoukheen Tech",
    price: 2999,
    originalPrice: 3999,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    ],
    color: "Black",
    size: "Standard",
    stockSold: 12,
    totalStock: 50,
    inStock: true,
    shortDesc: "High quality authentic product with premium finish and official warranty.",
    fullDesc: "Engineered with modern specifications and Bangladeshi artisan craftsmanship.",
    sku: "SKU-SHK-999",
    tags: ["New", "Trending", "Premium"],
    metaTitle: "Buy Authentic Product Online - Shoukheen",
    metaDesc: "Shop authentic premium products with 100% money back guarantee and express delivery in Bangladesh.",
    metaKeywords: "Shoukheen, crafts, gadgets, bangladesh, online shop",
  });

  const [toastMessage, setToastMessage] = useState("");

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      slug: "",
      category: "gadgets",
      subcategory: "Wireless Audio",
      brand: "Shoukheen Tech",
      price: 2999,
      originalPrice: 3999,
      image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
      images: [
        "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
      ],
      color: "Black",
      size: "Standard",
      stockSold: 0,
      totalStock: 50,
      inStock: true,
      shortDesc: "Authentic premium product with official warranty.",
      fullDesc: "Engineered with top tier Bangladeshi craftsmanship.",
      sku: `SKU-SHK-${Math.floor(100 + Math.random() * 900)}`,
      tags: ["New", "Premium"],
      metaTitle: "Buy Online - Shoukheen",
      metaDesc: "Shop authentic products with fast delivery in BD.",
      metaKeywords: "Shoukheen, bd, online shopping",
    });
    setModalMode("add");
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      slug: product.slug,
      category: product.category || product.category_name || "General",
      subcategory: product.subcategory || "General",
      brand: product.brand || product.brand_name || "Artisan BD",
      price: product.price,
      originalPrice: product.originalPrice || Math.round(product.price * 1.3),
      image: product.image || product.main_image || "",
      images: Array.isArray(product.images)
        ? (product.images as string[])
        : [product.image || product.main_image || ""],
      color: product.color || "Black",
      size: product.size || "Standard",
      stockSold: product.stockSold || 15,
      totalStock: product.totalStock || 40,
      inStock: product.inStock ?? true,
      shortDesc: product.shortDesc || product.short_description || "",
      fullDesc: product.fullDesc || product.full_description || product.shortDesc || "",
      sku: product.sku || `SKU-SHK-${product.id}`,
      tags: ["Featured", "In Stock"],
      metaTitle: `${product.name} - Shoukheen BD`,
      metaDesc: product.shortDesc || product.short_description || "",
      metaKeywords: `${product.category || product.category_name || "General"}, ${product.brand || product.brand_name || "Artisan BD"}, buy online`,
    });
    setModalMode("edit");
  };

  const handleDeleteProduct = (id: number) => {
    if (confirm("Are you sure you want to delete this product from catalog?")) {
      setProductList((prev) => prev.filter((p) => p.id !== id));
      showNotification("Product deleted from catalog successfully.");
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === "add") {
      const newProd: Product = {
        id: Date.now(),
        slug: formData.slug || formData.name.toLowerCase().replace(/\s+/g, "-"),
        name: formData.name,
        category: formData.category,
        subcategory: formData.subcategory,
        brand: formData.brand,
        price: formData.price,
        originalPrice: formData.originalPrice,
        rating: 4.8,
        reviewCount: 1,
        image: formData.image,
        images: formData.images,
        color: formData.color,
        size: formData.size,
        stockSold: formData.stockSold,
        totalStock: formData.totalStock,
        inStock: formData.inStock,
        shortDesc: formData.shortDesc,
        fullDesc: formData.fullDesc,
        sku: formData.sku,
      };
      setProductList([newProd, ...productList]);
      showNotification("New product added to catalog successfully!");
    } else if (modalMode === "edit" && editingProduct) {
      setProductList((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                name: formData.name,
                category: formData.category,
                subcategory: formData.subcategory,
                brand: formData.brand,
                price: formData.price,
                originalPrice: formData.originalPrice,
                image: formData.image,
                images: formData.images,
                color: formData.color,
                size: formData.size,
                totalStock: formData.totalStock,
                inStock: formData.inStock,
                shortDesc: formData.shortDesc,
                fullDesc: formData.fullDesc,
                sku: formData.sku,
              }
            : p
        )
      );
      showNotification("Product details updated successfully!");
    }
    setModalMode(null);
  };

  const filteredProducts = productList.filter((prod) => {
    const prodCat = prod.category || prod.category_name || "";
    const prodBrand = prod.brand || prod.brand_name || "";
    const matchesCategory = categoryFilter === "all" || prodCat === categoryFilter;
    const matchesSearch =
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prodCat.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prodBrand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-[#f8faf9]">
      {/* Header Banner */}
      <div className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <Link href="/" className="hover:text-[#2d7a4c]">Home</Link>
            <span>/</span>
            <Link href="/admin/dashboard" className="hover:text-[#2d7a4c]">Admin</Link>
            <span>/</span>
            <span className="text-gray-900 font-bold">Product Management</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <Package className="w-7 h-7 text-[#2d7a4c]" /> Catalog & Inventory Manager
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Add, edit, delete products, manage multi-image galleries, variants, SEO metadata, and stock levels.
              </p>
            </div>

            <button
              onClick={handleOpenAdd}
              className="px-5 py-3 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add New Product
            </button>
          </div>
        </div>
      </div>

      {/* Main Admin Product Catalog Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {toastMessage && (
          <div className="p-3.5 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold flex items-center gap-2 shadow-xs">
            <CheckCircle className="w-4 h-4 shrink-0" /> {toastMessage}
          </div>
        )}

        {/* Toolbar Controls */}
        <div className="bg-white p-4 rounded-3xl border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
          <div className="relative flex-1 w-full max-w-md">
            <input
              type="text"
              placeholder="Search product title, category, brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#f4f6f5] border border-gray-200 text-xs font-bold rounded-xl pl-9 pr-4 py-2.5 text-gray-900 focus:outline-none focus:border-[#2d7a4c]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
            <span>Filter Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-[#f4f6f5] border border-gray-200 text-gray-900 text-xs font-bold rounded-xl px-3 py-2 focus:outline-none focus:border-[#2d7a4c]"
            >
              <option value="all">All Categories</option>
              <option value="gadgets">Electronic Gadgets</option>
              <option value="crafts">Arts & Crafts</option>
              <option value="jewelry">Jewelry & Ornaments</option>
              <option value="bags">Bags & Leather</option>
              <option value="decor">Home Decor</option>
              <option value="gifts">Traditional Gifts</option>
            </select>
          </div>
        </div>

        {/* Product Table */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f8faf9] text-gray-400 font-black uppercase tracking-wider text-[10px] border-b border-gray-100">
                <tr>
                  <th className="py-3.5 px-4">Product Info</th>
                  <th className="py-3.5 px-4">Category & Brand</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Stock Status</th>
                  <th className="py-3.5 px-4">Variants</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {filteredProducts.map((product) => {
                  const stockLeft = (product.totalStock || 35) - (product.stockSold || 28);
                  return (
                    <tr key={product.id} className="hover:bg-gray-50/80 transition-colors">
                      {/* Product Thumbnail & Name */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img src={product.image} alt={product.name} className="w-12 h-12 rounded-xl object-cover border border-gray-100 shrink-0" />
                          <div>
                            <Link href={`/products/${product.slug}`}>
                              <h4 className="font-extrabold text-gray-900 hover:text-[#2d7a4c] line-clamp-1">{product.name}</h4>
                            </Link>
                            <span className="text-[10px] font-mono text-gray-400">SKU: {product.sku || `SKU-SHK-${product.id}`}</span>
                          </div>
                        </div>
                      </td>

                      {/* Category & Brand */}
                      <td className="py-3.5 px-4 space-y-0.5">
                        <span className="font-bold text-gray-900 capitalize block">{product.category}</span>
                        <span className="text-[10px] text-gray-400">{product.brand || "Artisan Partner"}</span>
                      </td>

                      {/* Price */}
                      <td className="py-3.5 px-4 font-black text-[#2d7a4c]">
                        ${(product.price / 100).toFixed(2)}
                      </td>

                      {/* Stock Status */}
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                          stockLeft <= 5
                            ? "bg-amber-50 text-amber-600 border border-amber-200"
                            : "bg-[#eaf5ef] text-[#2d7a4c]"
                        }`}>
                          {stockLeft <= 5 ? `Low Stock (${stockLeft})` : `In Stock (${stockLeft})`}
                        </span>
                      </td>

                      {/* Variants */}
                      <td className="py-3.5 px-4 text-gray-600">
                        <span>Color: <strong>{product.color || "Black"}</strong></span> • <span>Size: <strong>{product.size || "Standard"}</strong></span>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                        <button
                          onClick={() => handleOpenEdit(product)}
                          className="p-2 rounded-xl border border-gray-200 bg-white text-gray-700 hover:text-[#2d7a4c] hover:border-[#2d7a4c] transition-all"
                          title="Edit Product"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="p-2 rounded-xl border border-gray-200 bg-white text-gray-400 hover:text-rose-600 hover:border-rose-200 transition-all"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add / Edit Product Modal */}
      {modalMode && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => setModalMode(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-900"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-extrabold text-gray-900 border-b border-gray-100 pb-3">
              {modalMode === "add" ? "Add New Product to Catalog" : `Edit Product: ${editingProduct?.name}`}
            </h2>

            <form onSubmit={handleSaveProduct} className="space-y-6 text-xs font-medium">
              {/* Basic Information */}
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">1. Basic Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-gray-700 font-bold mb-1">Product Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 font-bold rounded-xl px-3.5 py-2.5"
                    >
                      <option value="gadgets">Electronic Gadgets</option>
                      <option value="crafts">Arts & Crafts</option>
                      <option value="jewelry">Jewelry & Ornaments</option>
                      <option value="bags">Bags & Leather</option>
                      <option value="decor">Home Decor</option>
                      <option value="gifts">Traditional Gifts</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Subcategory</label>
                    <input
                      type="text"
                      value={formData.subcategory}
                      onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Brand Name</label>
                    <input
                      type="text"
                      value={formData.brand}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-1">SKU *</label>
                    <input
                      type="text"
                      required
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 font-bold rounded-xl px-3.5 py-2.5"
                    />
                  </div>
                </div>
              </div>

              {/* Pricing & Stock Management */}
              <div className="space-y-3 pt-4 border-t border-gray-100">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">2. Pricing & Stock Management</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Price (Cents) *</label>
                    <input
                      type="number"
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value, 10) })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                    />
                    <span className="text-[10px] text-gray-400 mt-0.5 block">Display: ${(formData.price / 100).toFixed(2)}</span>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Total Stock Quantity *</label>
                    <input
                      type="number"
                      required
                      value={formData.totalStock}
                      onChange={(e) => setFormData({ ...formData, totalStock: parseInt(e.target.value, 10) })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                    />
                  </div>

                  <div className="flex items-center pt-5">
                    <label className="flex items-center gap-2 font-bold text-gray-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.inStock}
                        onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                        className="accent-[#2d7a4c] rounded w-4 h-4"
                      />
                      <span>In Stock Active</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Product Gallery & Multiple Images */}
              <div className="space-y-3 pt-4 border-t border-gray-100">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">3. Gallery & Image URLs</h3>
                <div className="space-y-2">
                  <label className="block text-gray-700 font-bold">Primary Image URL *</label>
                  <input
                    type="url"
                    required
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                  />
                </div>
              </div>

              {/* Product Variants (Color & Size) */}
              <div className="space-y-3 pt-4 border-t border-gray-100">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">4. Variants & Options</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Color Variant</label>
                    <input
                      type="text"
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      placeholder="e.g. Black, Gold, Terracotta"
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Size Variant</label>
                    <input
                      type="text"
                      value={formData.size}
                      onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                      placeholder="e.g. Standard, S, M, L"
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                    />
                  </div>
                </div>
              </div>

              {/* SEO Fields */}
              <div className="space-y-3 pt-4 border-t border-gray-100">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">5. SEO Fields & Metadata</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Meta Title</label>
                    <input
                      type="text"
                      value={formData.metaTitle}
                      onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Meta Description</label>
                    <textarea
                      rows={2}
                      value={formData.metaDesc}
                      onChange={(e) => setFormData({ ...formData, metaDesc: e.target.value })}
                      className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl p-3"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="px-6 py-2.5 rounded-full border border-gray-300 bg-white text-gray-700 font-bold text-xs hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md"
                >
                  {modalMode === "add" ? "Save & Create Product" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}    </div>
  );
}
