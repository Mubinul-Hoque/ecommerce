<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
class NotificationController extends Controller {
    public function index(\Illuminate\Http\Request $r) { return response()->json(['success' => true, 'data' => []]); }
    public function markRead(\Illuminate\Http\Request $r, $id) { return response()->json(['success' => true]); }
    public function markAllRead(\Illuminate\Http\Request $r) { return response()->json(['success' => true]); }
    public function destroy(\Illuminate\Http\Request $r, $id) { return response()->json(['success' => true]); }
}
