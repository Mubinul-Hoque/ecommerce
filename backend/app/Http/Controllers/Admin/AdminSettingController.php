<?php
namespace App\Http\Controllers\Admin;
use App\Http\Controllers\Controller;
class AdminSettingController extends Controller {
    public function index()  { return response()->json(['success' => true, 'data' => []]); }
    public function update(\Illuminate\Http\Request $r) { return response()->json(['success' => true, 'message' => 'Settings updated']); }
}
