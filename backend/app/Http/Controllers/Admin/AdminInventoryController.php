<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;

class AdminInventoryController extends Controller
{
    public function index()
    {
        $products = Product::where('is_active', 1)->select('id', 'name', 'sku', 'stock_quantity', 'stock_threshold', 'stock_sold')->get();
        return response()->json(['success' => true, 'data' => $products]);
    }

    public function update(Request $request, $variant)
    {
        $request->validate(['stock_quantity' => 'required|integer|min:0']);
        Product::where('id', $variant)->update(['stock_quantity' => $request->stock_quantity]);
        return response()->json(['success' => true, 'message' => 'Stock updated']);
    }

    public function movements()
    {
        $logs = \Illuminate\Support\Facades\DB::table('inventory_logs')->latest('id')->limit(50)->get();
        return response()->json(['success' => true, 'data' => $logs]);
    }

    public function lowStock()
    {
        $products = Product::where('is_active', 1)->whereColumn('stock_quantity', '<=', 'stock_threshold')->get();
        return response()->json(['success' => true, 'data' => $products]);
    }
}
