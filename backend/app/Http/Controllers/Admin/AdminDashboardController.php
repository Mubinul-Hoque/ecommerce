<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class AdminDashboardController extends Controller
{
    public function index()
    {
        return response()->json(['success' => true, 'message' => 'Shoukheen Admin Dashboard']);
    }

    public function stats()
    {
        $totalOrders    = Order::count();
        $totalRevenue   = Order::where('payment_status', 'Paid')->sum('grand_total');
        $totalProducts  = Product::where('is_active', 1)->count();
        $totalCustomers = User::count();

        $recentOrders = Order::with('user:id,name,email')
            ->latest()
            ->limit(10)
            ->get();

        $lowStockProducts = Product::where('is_active', 1)
            ->whereColumn('stock_quantity', '<=', 'stock_threshold')
            ->limit(10)
            ->get(['id', 'name', 'sku', 'stock_quantity', 'stock_threshold', 'main_image']);

        return response()->json([
            'success' => true,
            'data'    => [
                'total_orders'     => $totalOrders,
                'total_revenue'    => round($totalRevenue, 2),
                'total_products'   => $totalProducts,
                'total_customers'  => $totalCustomers,
                'recent_orders'    => $recentOrders,
                'low_stock'        => $lowStockProducts,
            ],
        ]);
    }
}
