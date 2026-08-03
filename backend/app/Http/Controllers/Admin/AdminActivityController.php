<?php
namespace App\Http\Controllers\Admin;
use App\Http\Controllers\Controller;
class AdminActivityController extends Controller {
    public function index() {
        $logs = \Illuminate\Support\Facades\DB::table('audit_logs')->latest('id')->limit(50)->get();
        return response()->json(['success' => true, 'data' => $logs]);
    }
}
