<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
class CartController extends Controller {
    public function index(Request $r)    { return response()->json(['success' => true, 'data' => []]); }
    public function addItem(Request $r)  { return response()->json(['success' => true, 'message' => 'Item added']); }
    public function updateItem(Request $r, $item) { return response()->json(['success' => true, 'message' => 'Item updated']); }
    public function removeItem(Request $r, $item) { return response()->json(['success' => true, 'message' => 'Item removed']); }
    public function clear(Request $r)   { return response()->json(['success' => true, 'message' => 'Cart cleared']); }
    public function applyCoupon(Request $r) {
        $r->validate(['code' => 'required|string']);
        $coupon = \App\Models\Coupon::where('code', $r->code)->where('is_active', 1)->first();
        if (!$coupon) return response()->json(['success' => false, 'message' => 'Invalid coupon code'], 422);
        return response()->json(['success' => true, 'discount_type' => $coupon->discount_type, 'discount_value' => $coupon->discount_value]);
    }
    public function removeCoupon(Request $r) { return response()->json(['success' => true, 'message' => 'Coupon removed']); }
    public function syncGuestCart(Request $r) { return response()->json(['success' => true, 'message' => 'Cart synced']); }
}
