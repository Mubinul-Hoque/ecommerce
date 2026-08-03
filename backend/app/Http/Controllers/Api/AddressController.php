<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
class AddressController extends Controller {
    public function index(\Illuminate\Http\Request $r) { return response()->json(['success' => true, 'data' => \Illuminate\Support\Facades\DB::table('user_addresses')->where('user_id', $r->user()->id)->get()]); }
    public function store(\Illuminate\Http\Request $r) { $d = $r->validate(['title' => 'string', 'recipient_name' => 'required|string', 'phone' => 'required|string', 'address_line' => 'required|string', 'city' => 'required|string', 'district' => 'required|string']); $d['user_id'] = $r->user()->id; $d['created_at'] = now(); $id = \Illuminate\Support\Facades\DB::table('user_addresses')->insertGetId($d); return response()->json(['success' => true, 'data' => \Illuminate\Support\Facades\DB::table('user_addresses')->find($id)], 201); }
    public function show($id) { return response()->json(['success' => true, 'data' => \Illuminate\Support\Facades\DB::table('user_addresses')->find($id)]); }
    public function update(\Illuminate\Http\Request $r, $id) { \Illuminate\Support\Facades\DB::table('user_addresses')->where('id', $id)->update($r->only(['title','recipient_name','phone','address_line','city','district','postal_code'])); return response()->json(['success' => true]); }
    public function destroy(\Illuminate\Http\Request $r, $id) { \Illuminate\Support\Facades\DB::table('user_addresses')->where('id', $id)->where('user_id', $r->user()->id)->delete(); return response()->json(['success' => true]); }
    public function setDefault(\Illuminate\Http\Request $r, $address) { \Illuminate\Support\Facades\DB::table('user_addresses')->where('user_id', $r->user()->id)->update(['is_default' => 0]); \Illuminate\Support\Facades\DB::table('user_addresses')->where('id', $address)->update(['is_default' => 1]); return response()->json(['success' => true]); }
}
