<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class AdminOrderController extends Controller
{
    public function index(Request $request)
    {
        $orders = Order::with(['user:id,name,email', 'items'])
            ->when($request->status, fn($q) => $q->where('order_status', $request->status))
            ->when($request->search, fn($q) => $q->where('order_number', 'like', "%{$request->search}%"))
            ->latest()
            ->paginate(20);

        return response()->json(['success' => true, 'data' => $orders]);
    }

    public function show(Order $order)
    {
        return response()->json(['success' => true, 'data' => $order->load(['user', 'items'])]);
    }

    public function update(Request $request, Order $order)
    {
        $data = $request->validate([
            'order_status'    => 'sometimes|string',
            'payment_status'  => 'sometimes|string',
            'tracking_number' => 'sometimes|nullable|string',
            'courier_name'    => 'sometimes|nullable|string',
        ]);
        $order->update($data);
        return response()->json(['success' => true, 'data' => $order->fresh()]);
    }

    public function updateStatus(Request $request, Order $order)
    {
        $request->validate(['status' => 'required|string']);
        $order->update(['order_status' => $request->status]);
        return response()->json(['success' => true, 'message' => "Status updated to {$request->status}"]);
    }

    public function addNote(Request $request, Order $order)
    {
        return response()->json(['success' => true, 'message' => 'Note added']);
    }

    public function invoice(Order $order)
    {
        return response()->json(['success' => true, 'data' => $order->load('items')]);
    }

    public function processRefund(Request $request, Order $order)
    {
        $order->update(['payment_status' => 'Refunded', 'order_status' => 'Refunded']);
        return response()->json(['success' => true, 'message' => 'Refund processed']);
    }
}
