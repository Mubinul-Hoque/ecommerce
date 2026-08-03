<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
class PaymentController extends Controller {
    public function initiate(\Illuminate\Http\Request $r) { return response()->json(['success' => true, 'redirect_url' => '#']); }
    public function status(\Illuminate\Http\Request $r, $payment) { return response()->json(['success' => true, 'status' => 'pending']); }
    public function sslcommerzSuccess(\Illuminate\Http\Request $r) { return redirect(config('app.url') . '/payment/success'); }
    public function sslcommerzFail(\Illuminate\Http\Request $r) { return redirect(config('app.url') . '/payment/failed'); }
    public function sslcommerzCancel(\Illuminate\Http\Request $r) { return redirect(config('app.url') . '/payment/cancel'); }
    public function sslcommerzIpn(\Illuminate\Http\Request $r) { return response()->json(['success' => true]); }
    public function bkashCallback(\Illuminate\Http\Request $r) { return response()->json(['success' => true]); }
    public function nagadCallback(\Illuminate\Http\Request $r) { return response()->json(['success' => true]); }
}
