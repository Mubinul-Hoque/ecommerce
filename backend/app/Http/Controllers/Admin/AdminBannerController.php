<?php
namespace App\Http\Controllers\Admin;
use App\Http\Controllers\Controller;
class AdminBannerController extends Controller {
    public function index()  { return response()->json(['success' => true, 'data' => []]); }
    public function store(\Illuminate\Http\Request $r)  { return response()->json(['success' => true, 'message' => 'Banner created'], 201); }
    public function show($id) { return response()->json(['success' => true, 'data' => []]); }
    public function update(\Illuminate\Http\Request $r, $id) { return response()->json(['success' => true, 'message' => 'Banner updated']); }
    public function destroy($id) { return response()->json(['success' => true, 'message' => 'Banner deleted']); }
}
