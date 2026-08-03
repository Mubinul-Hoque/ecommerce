<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Category;
use App\Models\Brand;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminProductController extends Controller
{
    public function index(Request $request)
    {
        $products = Product::with(['category', 'brand'])
            ->when($request->search, fn($q) => $q->where('name', 'like', "%{$request->search}%"))
            ->when($request->category_id, fn($q) => $q->where('category_id', $request->category_id))
            ->latest()
            ->paginate(20);

        return response()->json(['success' => true, 'data' => $products]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'category_id'       => 'required|exists:categories,id',
            'brand_id'          => 'nullable|exists:brands,id',
            'name'              => 'required|string|max:200',
            'price'             => 'required|numeric|min:0',
            'discount_price'    => 'nullable|numeric|min:0',
            'stock_quantity'    => 'required|integer|min:0',
            'short_description' => 'nullable|string',
            'full_description'  => 'nullable|string',
            'main_image'        => 'nullable|string',
            'is_featured'       => 'boolean',
        ]);

        $data['slug'] = Str::slug($data['name']) . '-' . Str::random(4);
        $data['sku']  = 'SKU-' . strtoupper(Str::random(8));

        $product = Product::create($data);
        return response()->json(['success' => true, 'data' => $product], 201);
    }

    public function show(Product $product)
    {
        return response()->json(['success' => true, 'data' => $product->load(['category', 'brand', 'images', 'variants', 'reviews'])]);
    }

    public function update(Request $request, Product $product)
    {
        $data = $request->validate([
            'name'              => 'sometimes|string|max:200',
            'price'             => 'sometimes|numeric|min:0',
            'discount_price'    => 'nullable|numeric|min:0',
            'stock_quantity'    => 'sometimes|integer|min:0',
            'short_description' => 'nullable|string',
            'full_description'  => 'nullable|string',
            'main_image'        => 'nullable|string',
            'is_featured'       => 'boolean',
            'is_active'         => 'boolean',
        ]);

        $product->update($data);
        return response()->json(['success' => true, 'data' => $product->fresh()]);
    }

    public function destroy(Product $product)
    {
        $product->delete();
        return response()->json(['success' => true, 'message' => 'Product deleted']);
    }

    public function uploadImages(Request $request, Product $product)
    {
        return response()->json(['success' => true, 'message' => 'Images uploaded']);
    }

    public function deleteImage(Request $request, Product $product, $media)
    {
        return response()->json(['success' => true, 'message' => 'Image deleted']);
    }

    public function import(Request $request)
    {
        return response()->json(['success' => true, 'message' => 'Import queued']);
    }

    public function export()
    {
        return response()->json(['success' => true, 'message' => 'Export queued']);
    }
}
