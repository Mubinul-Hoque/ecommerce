<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BrandController extends Controller
{
    public function index()
    {
        $brands = DB::table('brands')->where('is_active', 1)->get();
        return response()->json(['success' => true, 'data' => $brands]);
    }

    public function show($slug)
    {
        $brand = DB::table('brands')->where('slug', $slug)->first();
        if (!$brand) {
            return response()->json(['success' => false, 'message' => 'Brand not found'], 404);
        }
        return response()->json(['success' => true, 'data' => $brand]);
    }
}
