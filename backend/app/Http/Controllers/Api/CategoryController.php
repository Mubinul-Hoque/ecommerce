<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CategoryController extends Controller
{
    public function index()
    {
        $categories = DB::table('categories')
            ->whereNull('parent_id')
            ->where('is_active', 1)
            ->get();

        return response()->json(['success' => true, 'data' => $categories]);
    }

    public function show($slug)
    {
        $category = DB::table('categories')->where('slug', $slug)->first();
        if (!$category) {
            return response()->json(['success' => false, 'message' => 'Category not found'], 404);
        }
        return response()->json(['success' => true, 'data' => $category]);
    }
}
