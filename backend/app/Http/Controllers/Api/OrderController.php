<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $orders = Order::where('user_id', $request->user()->id)
            ->with('items')
            ->latest()
            ->paginate(10);

        return response()->json(['success' => true, 'data' => $orders]);
    }

    public function show(Request $request, Order $order)
    {
        if ($order->user_id !== $request->user()->id) {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 403);
        }
        return response()->json(['success' => true, 'data' => $order->load('items')]);
    }

    public function cancel(Request $request, Order $order)
    {
        if ($order->user_id !== $request->user()->id) {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 403);
        }
        if (!in_array($order->order_status, ['Pending', 'Processing'])) {
            return response()->json(['success' => false, 'message' => 'Order cannot be cancelled at this stage'], 422);
        }
        $order->update(['order_status' => 'Cancelled']);
        return response()->json(['success' => true, 'message' => 'Order cancelled successfully']);
    }

    public function requestRefund(Request $request, Order $order)
    {
        $order->update(['order_status' => 'Refund Requested']);
        return response()->json(['success' => true, 'message' => 'Refund request submitted']);
    }
}
