"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FolderTree,
  Plus,
  Edit2,
  Trash2,
  Tag,
  Layers,
  Award,
  Search,
  CheckCircle,
  X,
  Image as ImageIcon,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { CATEGORIES, BRANDS, Category, Brand } from "@/lib/mockData";

export default function AdminCategoryManagementPage() {
  const [activeTab, setActiveTab] = useState<"categories" | "subcategories" | "brands" | "tags">("categories");

  // Category State
  const [categoriesList, setCategoriesList] = useState<Category[]>(CATEGORIES);
  // Brand State
  const [brandsList, setBrandsList] = useState<Brand[]>(BRANDS);
  // Tags State
  const [tagsList, setTagsList] = useState([
    { id: 1, name: "Featured", slug: "featured", color: "bg-[#eaf5ef] text-[#2d7a4c]" },
    { id: 2, name: "Trending", slug: "trending", color: "bg-[#2d7a4c] text-white" },
    { id: 3, name: "New Arrival", slug: "new-arrival", color: "bg-amber-50 text-amber-600" },
    { id: 4, name: "Best Seller", slug: "best-seller", color: "bg-purple-50 text-purple-600" },
    { id: 5, name: "Artisan Made", slug: "artisan-made", color: "bg-rose-50 text-rose-500" },
    { id: 6, name: "Eco Friendly", slug: "eco-friendly", color: "bg-emerald-50 text-emerald-600" },
  ]);

  // Modal Controls
  const [modalType, setModalType] = useState<"category" | "subcategory" | "brand" | "tag" | null>(null);
  const [nameInput, setNameInput] = useState("");
  const [slugInput, setSlugInput] = useState("");
  const [imageInput, setImageInput] = useState("");
  const [parentCatInput, setParentCatInput] = useState("gadgets");
  const [toastMessage, setToastMessage] = useState("");

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  // Add Category Handler
  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const newCat: Category = {
      id: Date.now(),
      slug: slugInput || nameInput.toLowerCase().replace(/\s+/g, "-"),
      name: nameInput,
      itemCount: 0,
      iconName: "Sparkles",
      gradient: "from-[#2d7a4c] to-[#143e25]",
      image: imageInput || "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
      subcategories: ["General"],
    };
    setCategoriesList([...categoriesList, newCat]);
    showNotification(`New category "${nameInput}" created!`);
    resetForm();
  };

  // Add Subcategory Handler
  const handleAddSubcategory = (e: React.FormEvent) => {
    e.preventDefault();
    setCategoriesList((prev) =>
      prev.map((cat) => {
        if (cat.slug === parentCatInput) {
          return {
            ...cat,
            subcategories: cat.subcategories ? [...cat.subcategories, nameInput] : [nameInput],
          };
        }
        return cat;
      })
    );
    showNotification(`Subcategory "${nameInput}" added under ${parentCatInput}!`);
    resetForm();
  };

  // Add Brand Handler
  const handleAddBrand = (e: React.FormEvent) => {
    e.preventDefault();
    const newBrand: Brand = {
      id: Date.now(),
      slug: slugInput || nameInput.toLowerCase().replace(/\s+/g, "-"),
      name: nameInput,
      itemCount: 0,
      logoText: nameInput.toUpperCase(),
      logo: imageInput || "https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?auto=format&fit=crop&w=600&q=80",
      category: parentCatInput,
    };
    setBrandsList([...brandsList, newBrand]);
    showNotification(`New brand "${nameInput}" added!`);
    resetForm();
  };

  // Add Tag Handler
  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    setTagsList([
      ...tagsList,
      {
        id: Date.now(),
        name: nameInput,
        slug: slugInput || nameInput.toLowerCase().replace(/\s+/g, "-"),
        color: "bg-[#eaf5ef] text-[#2d7a4c]",
      },
    ]);
    showNotification(`New tag "#${nameInput}" created!`);
    resetForm();
  };

  const resetForm = () => {
    setNameInput("");
    setSlugInput("");
    setImageInput("");
    setModalType(null);
  };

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
            <span className="text-gray-900 font-bold">Category Management</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <FolderTree className="w-7 h-7 text-[#2d7a4c]" /> Category, Subcategory, Brand & Tag Manager
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Organize store hierarchy, create subcategories, partner brands, and promo tags.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setModalType(activeTab === "categories" ? "category" : activeTab === "subcategories" ? "subcategory" : activeTab === "brands" ? "brand" : "tag")}
                className="px-5 py-2.5 rounded-2xl bg-[#2d7a4c] hover:bg-[#23633d] text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add {activeTab === "categories" ? "Category" : activeTab === "subcategories" ? "Subcategory" : activeTab === "brands" ? "Brand" : "Tag"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Admin Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        {toastMessage && (
          <div className="p-3.5 rounded-2xl bg-[#eaf5ef] border border-[#d2e8db] text-[#2d7a4c] text-xs font-bold flex items-center gap-2 shadow-xs">
            <CheckCircle className="w-4 h-4 shrink-0" /> {toastMessage}
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-gray-200 overflow-x-auto pb-2">
          {[
            { id: "categories", label: `Categories (${categoriesList.length})`, icon: FolderTree },
            { id: "subcategories", label: "Subcategories Hierarchy", icon: Layers },
            { id: "brands", label: `Brands (${brandsList.length})`, icon: Award },
            { id: "tags", label: `Product Tags (${tagsList.length})`, icon: Tag },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeTab === tab.id
                    ? "bg-[#2d7a4c] text-white shadow-xs"
                    : "bg-white text-gray-700 hover:bg-[#eaf5ef] hover:text-[#2d7a4c] border border-gray-200"
                }`}
              >
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Categories */}
        {activeTab === "categories" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoriesList.map((cat) => (
              <div key={cat.id} className="bg-white rounded-3xl border border-gray-100 p-5 space-y-4 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/90 text-[#2d7a4c] font-black text-[10px] uppercase shadow-xs">
                      {cat.itemCount} Products
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-gray-900">{cat.name}</h3>
                    <p className="text-[11px] text-gray-400 font-mono">Slug: /{cat.slug}</p>
                  </div>

                  <div className="space-y-1 pt-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Subcategories:</span>
                    <div className="flex flex-wrap gap-1">
                      {cat.subcategories?.map((sub, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-[#f4f6f5] text-gray-700 text-[10px] font-bold">
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <Link href={`/categories/${cat.slug}`} className="text-xs font-bold text-[#2d7a4c] hover:underline flex items-center gap-1">
                    View Catalog →
                  </Link>
                  <button
                    onClick={() => {
                      setCategoriesList(categoriesList.filter((c) => c.id !== cat.id));
                      showNotification(`Category "${cat.name}" deleted.`);
                    }}
                    className="p-2 text-gray-400 hover:text-red-600 rounded-xl hover:bg-red-50 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Subcategories Hierarchy */}
        {activeTab === "subcategories" && (
          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-6 shadow-xs">
            <h2 className="text-base font-extrabold text-gray-900 border-b border-gray-100 pb-3">
              Subcategory Mapping Hierarchy
            </h2>

            <div className="divide-y divide-gray-100">
              {categoriesList.map((cat) => (
                <div key={cat.id} className="py-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FolderTree className="w-5 h-5 text-[#2d7a4c]" />
                      <h3 className="text-sm font-black text-gray-900">{cat.name}</h3>
                      <span className="text-xs text-gray-400 font-mono">({cat.subcategories?.length || 0} subcategories)</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pl-7">
                    {cat.subcategories?.map((sub, idx) => (
                      <div key={idx} className="px-3 py-1.5 rounded-xl bg-[#eaf5ef] text-[#2d7a4c] text-xs font-extrabold border border-[#d2e8db] flex items-center gap-2">
                        <span>{sub}</span>
                        <button
                          onClick={() => {
                            setCategoriesList(
                              categoriesList.map((c) =>
                                c.id === cat.id
                                  ? { ...c, subcategories: c.subcategories?.filter((s) => s !== sub) }
                                  : c
                              )
                            );
                            showNotification(`Removed "${sub}" from ${cat.name}`);
                          }}
                          className="hover:text-red-600"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Brands */}
        {activeTab === "brands" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {brandsList.map((brand) => (
              <div key={brand.id} className="bg-white rounded-3xl border border-gray-100 p-5 space-y-3 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between">
                <div className="flex items-center gap-3">
                  <img src={brand.logo} alt={brand.name} className="w-12 h-12 rounded-xl object-cover border border-gray-100 shrink-0" />
                  <div>
                    <h3 className="text-sm font-extrabold text-gray-900">{brand.name}</h3>
                    <span className="text-[10px] text-[#2d7a4c] font-bold capitalize">{brand.category}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                  <span className="text-gray-400 font-semibold">{brand.itemCount} Items Listed</span>
                  <button
                    onClick={() => {
                      setBrandsList(brandsList.filter((b) => b.id !== brand.id));
                      showNotification(`Brand "${brand.name}" removed.`);
                    }}
                    className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Tags */}
        {activeTab === "tags" && (
          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-4 shadow-xs">
            <h2 className="text-base font-extrabold text-gray-900 border-b border-gray-100 pb-3">
              Store Product Tags
            </h2>

            <div className="flex flex-wrap gap-3">
              {tagsList.map((tag) => (
                <div key={tag.id} className={`px-4 py-2 rounded-2xl text-xs font-black flex items-center gap-2 shadow-xs ${tag.color}`}>
                  <span>#{tag.name}</span>
                  <button
                    onClick={() => {
                      setTagsList(tagsList.filter((t) => t.id !== tag.id));
                      showNotification(`Tag #${tag.name} deleted.`);
                    }}
                    className="hover:opacity-75"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Creation Modal */}
      {modalType && (
        <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-2xl relative border border-gray-100">
            <button onClick={resetForm} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900">
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-lg font-extrabold text-gray-900 border-b border-gray-100 pb-3">
              Add New {modalType === "category" ? "Category" : modalType === "subcategory" ? "Subcategory" : modalType === "brand" ? "Brand" : "Tag"}
            </h2>

            <form
              onSubmit={
                modalType === "category"
                  ? handleAddCategory
                  : modalType === "subcategory"
                  ? handleAddSubcategory
                  : modalType === "brand"
                  ? handleAddBrand
                  : handleAddTag
              }
              className="space-y-4 text-xs font-medium"
            >
              {modalType === "subcategory" && (
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Parent Category *</label>
                  <select
                    value={parentCatInput}
                    onChange={(e) => setParentCatInput(e.target.value)}
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 font-bold rounded-xl px-3.5 py-2.5"
                  >
                    {categoriesList.map((c) => (
                      <option key={c.slug} value={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-gray-700 font-bold mb-1">Name *</label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="e.g. Wireless Audio or Artisan Crafts"
                  className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                />
              </div>

              {modalType !== "subcategory" && modalType !== "tag" && (
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Image / Logo URL</label>
                  <input
                    type="url"
                    value={imageInput}
                    onChange={(e) => setImageInput(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-[#f4f6f5] border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5"
                  />
                </div>
              )}

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2 rounded-full border border-gray-300 bg-white text-gray-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#2d7a4c] hover:bg-[#23633d] text-white font-bold shadow-md"
                >
                  Save & Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}    </div>
  );
}
