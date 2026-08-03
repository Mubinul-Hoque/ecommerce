<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function search(Request $request)
    {
        $q = $request->get('q', '');
        $products = Product::with(['category', 'brand'])
            ->where('is_active', 1)
            ->where(function ($query) use ($q) {
                $query->where('name', 'like', "%{$q}%")
                      ->orWhere('short_description', 'like', "%{$q}%")
                      ->orWhere('sku', 'like', "%{$q}%");
            })
            ->limit(20)
            ->get();

        return response()->json([
            'success' => true,
            'query'   => $q,
            'data'    => $products,
            'total'   => $products->count(),
        ]);
    }

    public function suggestions(Request $request)
    {
        $q = $request->get('q', '');
        $results = Product::where('is_active', 1)
            ->where('name', 'like', "%{$q}%")
            ->select('id', 'name', 'slug', 'main_image', 'price')
            ->limit(8)
            ->get();

        return response()->json(['success' => true, 'data' => $results]);
    }
}
