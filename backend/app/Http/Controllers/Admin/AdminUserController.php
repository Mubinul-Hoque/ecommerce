<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class AdminUserController extends Controller
{
    public function index(Request $request)
    {
        $users = User::withCount('orders')
            ->when($request->search, fn($q) => $q->where('name', 'like', "%{$request->search}%")->orWhere('email', 'like', "%{$request->search}%"))
            ->latest()
            ->paginate(20);
        return response()->json(['success' => true, 'data' => $users]);
    }

    public function show(User $user)
    {
        return response()->json(['success' => true, 'data' => $user->load('orders')]);
    }

    public function ban(User $user)
    {
        $user->update(['status' => 'suspended']);
        return response()->json(['success' => true, 'message' => 'User banned']);
    }

    public function unban(User $user)
    {
        $user->update(['status' => 'active']);
        return response()->json(['success' => true, 'message' => 'User unbanned']);
    }

    public function admins()
    {
        $admins = User::role(['Super Admin', 'Store Manager', 'Inventory Staff'])->get();
        return response()->json(['success' => true, 'data' => $admins]);
    }

    public function createAdmin(Request $request)
    {
        $data = $request->validate(['name' => 'required', 'email' => 'required|email|unique:users', 'password' => 'required|min:8', 'role' => 'required|string']);
        $user = User::create(['name' => $data['name'], 'email' => $data['email'], 'password' => bcrypt($data['password']), 'status' => 'active']);
        $user->assignRole($data['role']);
        return response()->json(['success' => true, 'data' => $user], 201);
    }

    public function updateRole(Request $request, User $user)
    {
        $request->validate(['role' => 'required|string']);
        $user->syncRoles([$request->role]);
        return response()->json(['success' => true, 'message' => 'Role updated']);
    }
}
