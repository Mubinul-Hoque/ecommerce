<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Review;
use App\Models\Product;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function index($slug)
    {
        $product = Product::where('slug', $slug)->firstOrFail();
        $reviews = Review::with('user:id,name,avatar')
            ->where('product_id', $product->id)
            ->where('is_approved', 1)
            ->latest()
            ->paginate(10);

        return response()->json(['success' => true, 'data' => $reviews]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'product_id' => 'required|exists:products,id',
            'rating'     => 'required|integer|min:1|max:5',
            'comment'    => 'nullable|string|max:2000',
        ]);

        $review = Review::updateOrCreate(
            ['product_id' => $data['product_id'], 'user_id' => $request->user()->id],
            ['rating' => $data['rating'], 'comment' => $data['comment'] ?? null, 'is_approved' => 0]
        );

        return response()->json(['success' => true, 'message' => 'Review submitted for approval', 'data' => $review], 201);
    }

    public function update(Request $request, Review $review)
    {
        $this->authorize('update', $review);
        $data = $request->validate(['rating' => 'sometimes|integer|min:1|max:5', 'comment' => 'nullable|string']);
        $review->update($data);
        return response()->json(['success' => true, 'data' => $review]);
    }

    public function destroy(Review $review)
    {
        $this->authorize('delete', $review);
        $review->delete();
        return response()->json(['success' => true, 'message' => 'Review deleted']);
    }

    public function markHelpful(Review $review)
    {
        return response()->json(['success' => true, 'message' => 'Marked as helpful']);
    }
}
