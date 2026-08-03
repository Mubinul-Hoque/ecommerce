<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Coupon;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminCouponController extends Controller
{
    public function index()
    {
        return response()->json(['success' => true, 'data' => Coupon::latest()->get()]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'code'             => 'required|string|unique:coupons,code',
            'discount_type'    => 'required|in:percentage,fixed',
            'discount_value'   => 'required|numeric|min:0',
            'min_order_amount' => 'nullable|numeric|min:0',
            'usage_limit'      => 'nullable|integer|min:1',
            'expires_at'       => 'nullable|date',
            'is_active'        => 'boolean',
        ]);
        $coupon = Coupon::create($data);
        return response()->json(['success' => true, 'data' => $coupon], 201);
    }

    public function show(Coupon $coupon)
    {
        return response()->json(['success' => true, 'data' => $coupon]);
    }

    public function update(Request $request, Coupon $coupon)
    {
        $data = $request->validate(['is_active' => 'boolean', 'expires_at' => 'nullable|date']);
        $coupon->update($data);
        return response()->json(['success' => true, 'data' => $coupon->fresh()]);
    }

    public function destroy(Coupon $coupon)
    {
        $coupon->delete();
        return response()->json(['success' => true, 'message' => 'Coupon deleted']);
    }

    public function usages(Coupon $coupon)
    {
        return response()->json(['success' => true, 'data' => ['coupon' => $coupon, 'used_count' => $coupon->used_count]]);
    }
}
