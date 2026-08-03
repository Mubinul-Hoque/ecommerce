<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    /**
     * Get paginated products list with category and brand filters.
     */
    public function index(Request $request)
    {
        $query = DB::table('products')
            ->leftJoin('categories', 'products.category_id', '=', 'categories.id')
            ->leftJoin('brands', 'products.brand_id', '=', 'brands.id')
            ->select(
                'products.*',
                'categories.name as category_name',
                'categories.slug as category_slug',
                'brands.name as brand_name'
            )
            ->where('products.is_active', 1);

        if ($request->has('category') && $request->category !== 'all') {
            $query->where('categories.slug', $request->category);
        }

        if ($request->has('search') && !empty($request->search)) {
            $search = '%' . $request->search . '%';
            $query->where('products.name', 'like', $search);
        }

        $products = $query->paginate(12);

        return response()->json([
            'success' => true,
            'data' => $products->items(),
            'total' => $products->total(),
            'current_page' => $products->currentPage(),
            'last_page' => $products->lastPage(),
        ]);
    }

    /**
     * Get single product details by slug.
     */
    public function show($slug)
    {
        $product = DB::table('products')
            ->leftJoin('categories', 'products.category_id', '=', 'categories.id')
            ->leftJoin('brands', 'products.brand_id', '=', 'brands.id')
            ->select(
                'products.*',
                'categories.name as category_name',
                'categories.slug as category_slug',
                'brands.name as brand_name'
            )
            ->where('products.slug', $slug)
            ->first();

        if (!$product) {
            return response()->json(['success' => false, 'message' => 'Product not found'], 404);
        }

        $images = DB::table('product_images')->where('product_id', $product->id)->pluck('image_url');
        $variants = DB::table('product_variants')->where('product_id', $product->id)->get();

        return response()->json([
            'success' => true,
            'data' => array_merge((array)$product, [
                'images' => $images,
                'variants' => $variants,
            ]),
        ]);
    }

    public function featured()
    {
        $products = DB::table('products')->where('is_featured', 1)->get();
        return response()->json(['success' => true, 'data' => $products]);
    }

    public function newArrivals()
    {
        $products = DB::table('products')->orderBy('id', 'desc')->take(8)->get();
        return response()->json(['success' => true, 'data' => $products]);
    }

    public function bestSellers()
    {
        $products = DB::table('products')->orderBy('stock_sold', 'desc')->take(8)->get();
        return response()->json(['success' => true, 'data' => $products]);
    }

    public function related($slug)
    {
        $products = DB::table('products')->take(4)->get();
        return response()->json(['success' => true, 'data' => $products]);
    }
}
