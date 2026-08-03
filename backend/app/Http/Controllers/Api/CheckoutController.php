<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Coupon;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CheckoutController extends Controller {
    public function summary(Request $r) { return response()->json(['success' => true, 'data' => []]); }
    public function validate(Request $r) { return response()->json(['success' => true, 'valid' => true]); }

    public function placeOrder(Request $r) {
        $data = $r->validate([
            'items'              => 'required|array',
            'shipping_recipient' => 'required|string',
            'shipping_phone'     => 'required|string',
            'shipping_address'   => 'required|string',
            'shipping_city'      => 'required|string',
            'grand_total'        => 'required|numeric',
            'payment_gateway'    => 'required|string',
        ]);

        $order = Order::create([
            'order_number'       => 'SHK-' . strtoupper(Str::random(6)),
            'user_id'            => $r->user()->id,
            'subtotal'           => $data['grand_total'],
            'grand_total'        => $data['grand_total'],
            'payment_gateway'    => $data['payment_gateway'],
            'payment_status'     => 'Pending',
            'order_status'       => 'Pending',
            'shipping_recipient' => $data['shipping_recipient'],
            'shipping_phone'     => $data['shipping_phone'],
            'shipping_address'   => $data['shipping_address'],
            'shipping_city'      => $data['shipping_city'],
        ]);

        return response()->json(['success' => true, 'order_number' => $order->order_number, 'data' => $order], 201);
    }

    public function shippingRates() {
        return response()->json(['success' => true, 'data' => [
            ['id' => 'standard', 'label' => 'Standard Delivery (3-5 days)', 'cost' => 5.00],
            ['id' => 'express',  'label' => 'Express Delivery (1-2 days)',  'cost' => 10.00],
        ]]);
    }
}
