<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\Request;

class AdminReviewController extends Controller
{
    public function index(Request $request)
    {
        $reviews = Review::with(['user:id,name', 'product:id,name,slug'])
            ->when($request->approved, fn($q) => $q->where('is_approved', $request->approved))
            ->latest()
            ->paginate(20);
        return response()->json(['success' => true, 'data' => $reviews]);
    }

    public function approve(Review $review)
    {
        $review->update(['is_approved' => 1]);
        return response()->json(['success' => true, 'message' => 'Review approved']);
    }

    public function reject(Review $review)
    {
        $review->update(['is_approved' => 0]);
        return response()->json(['success' => true, 'message' => 'Review rejected']);
    }

    public function destroy(Review $review)
    {
        $review->delete();
        return response()->json(['success' => true, 'message' => 'Review deleted']);
    }
}
