<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminCategoryController extends Controller
{
    public function index()
    {
        return response()->json(['success' => true, 'data' => Category::withCount('products')->get()]);
    }

    public function store(Request $request)
    {
        $data = $request->validate(['name' => 'required|string|max:100', 'parent_id' => 'nullable|exists:categories,id', 'image' => 'nullable|string', 'description' => 'nullable|string']);
        $data['slug'] = Str::slug($data['name']);
        $cat = Category::create($data);
        return response()->json(['success' => true, 'data' => $cat], 201);
    }

    public function show(Category $category)
    {
        return response()->json(['success' => true, 'data' => $category->load('children', 'products')]);
    }

    public function update(Request $request, Category $category)
    {
        $data = $request->validate(['name' => 'sometimes|string', 'is_active' => 'boolean']);
        $category->update($data);
        return response()->json(['success' => true, 'data' => $category->fresh()]);
    }

    public function destroy(Category $category)
    {
        $category->delete();
        return response()->json(['success' => true, 'message' => 'Category deleted']);
    }

    public function reorder(Request $request)
    {
        return response()->json(['success' => true, 'message' => 'Reordered']);
    }

    public function tree()
    {
        $categories = Category::whereNull('parent_id')->with('children')->get();
        return response()->json(['success' => true, 'data' => $categories]);
    }

    public function products(Request $request, $slug)
    {
        $cat = Category::where('slug', $slug)->firstOrFail();
        return response()->json(['success' => true, 'data' => $cat->products()->paginate(12)]);
    }
}
