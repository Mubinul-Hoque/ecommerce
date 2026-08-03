<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Wishlist;
use App\Models\Product;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    public function index(Request $request)
    {
        $items = Wishlist::with('product.category', 'product.brand')
            ->where('user_id', $request->user()->id)
            ->get();

        return response()->json(['success' => true, 'data' => $items]);
    }

    public function toggle(Request $request)
    {
        $request->validate(['product_id' => 'required|exists:products,id']);
        $userId    = $request->user()->id;
        $productId = $request->product_id;

        $existing = Wishlist::where('user_id', $userId)->where('product_id', $productId)->first();
        if ($existing) {
            $existing->delete();
            return response()->json(['success' => true, 'wishlisted' => false, 'message' => 'Removed from wishlist']);
        }

        Wishlist::create(['user_id' => $userId, 'product_id' => $productId]);
        return response()->json(['success' => true, 'wishlisted' => true, 'message' => 'Added to wishlist']);
    }

    public function remove(Request $request, $item)
    {
        Wishlist::where('user_id', $request->user()->id)->where('id', $item)->delete();
        return response()->json(['success' => true, 'message' => 'Removed from wishlist']);
    }
}
