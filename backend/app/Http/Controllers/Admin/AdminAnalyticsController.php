<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminAnalyticsController extends Controller
{
    public function revenue()
    {
        $monthly = Order::where('payment_status', 'Paid')
            ->selectRaw("DATE_FORMAT(created_at, '%Y-%m') as month, SUM(grand_total) as total, COUNT(*) as count")
            ->groupBy('month')
            ->orderBy('month', 'desc')
            ->limit(12)
            ->get();
        return response()->json(['success' => true, 'data' => $monthly]);
    }

    public function orders()
    {
        $statusBreakdown = Order::selectRaw("order_status, COUNT(*) as count")->groupBy('order_status')->get();
        return response()->json(['success' => true, 'data' => $statusBreakdown]);
    }

    public function topProducts()
    {
        $top = Product::withCount(['reviews'])
            ->orderBy('stock_sold', 'desc')
            ->limit(10)
            ->get(['id', 'name', 'sku', 'stock_sold', 'rating', 'price']);
        return response()->json(['success' => true, 'data' => $top]);
    }

    public function customers()
    {
        $total    = User::count();
        $active   = User::where('status', 'active')->count();
        $newToday = User::whereDate('created_at', today())->count();
        return response()->json(['success' => true, 'data' => ['total' => $total, 'active' => $active, 'new_today' => $newToday]]);
    }

    public function funnel()
    {
        return response()->json(['success' => true, 'data' => ['visits' => 1000, 'added_to_cart' => 350, 'checkout_started' => 120, 'orders_placed' => 88]]);
    }

    public function searchQueries()
    {
        return response()->json(['success' => true, 'data' => []]);
    }
}
