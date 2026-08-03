<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminBrandController extends Controller
{
    public function index()
    {
        return response()->json(['success' => true, 'data' => Brand::withCount('products')->get()]);
    }

    public function store(Request $request)
    {
        $data = $request->validate(['name' => 'required|string|max:100', 'logo' => 'nullable|string', 'website' => 'nullable|url', 'is_featured' => 'boolean']);
        $data['slug'] = Str::slug($data['name']);
        $brand = Brand::create($data);
        return response()->json(['success' => true, 'data' => $brand], 201);
    }

    public function show(Brand $brand)
    {
        return response()->json(['success' => true, 'data' => $brand->load('products')]);
    }

    public function update(Request $request, Brand $brand)
    {
        $data = $request->validate(['name' => 'sometimes|string', 'is_active' => 'boolean', 'is_featured' => 'boolean']);
        $brand->update($data);
        return response()->json(['success' => true, 'data' => $brand->fresh()]);
    }

    public function destroy(Brand $brand)
    {
        $brand->delete();
        return response()->json(['success' => true, 'message' => 'Brand deleted']);
    }
}
