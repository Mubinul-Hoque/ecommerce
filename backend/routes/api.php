<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// ── Controllers ─────────────────────────────────────────────────────────────
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\BrandController;
use App\Http\Controllers\Api\SearchController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\WishlistController;
use App\Http\Controllers\Api\CheckoutController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\AddressController;
use App\Http\Controllers\Api\NotificationController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\DeliveryZoneController;
use App\Http\Controllers\Admin\AdminProductController;
use App\Http\Controllers\Admin\AdminCategoryController;
use App\Http\Controllers\Admin\AdminOrderController;
use App\Http\Controllers\Admin\AdminUserController;
use App\Http\Controllers\Admin\AdminCouponController;
use App\Http\Controllers\Admin\AdminReviewController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminInventoryController;
use App\Http\Controllers\Admin\AdminSettingController;
use App\Http\Controllers\Admin\AdminBannerController;
use App\Http\Controllers\Admin\AdminAnalyticsController;

use App\Http\Controllers\Api\HealthController;

/*
|--------------------------------------------------------------------------
| Public Routes (no auth required)
|--------------------------------------------------------------------------
*/

Route::get('health', [HealthController::class, 'check']);

// Auth
Route::prefix('auth')->group(function () {
    Route::post('register',         [AuthController::class, 'register']);
    Route::post('login',            [AuthController::class, 'login']);
    Route::post('forgot-password',  [AuthController::class, 'forgotPassword']);
    Route::post('reset-password',   [AuthController::class, 'resetPassword']);
    Route::get('verify-email/{id}/{hash}', [AuthController::class, 'verifyEmail'])
         ->name('verification.verify');
});

// Products (public browse)
Route::prefix('products')->group(function () {
    Route::get('/',                 [ProductController::class, 'index']);
    Route::get('/featured',         [ProductController::class, 'featured']);
    Route::get('/new-arrivals',     [ProductController::class, 'newArrivals']);
    Route::get('/best-sellers',     [ProductController::class, 'bestSellers']);
    Route::get('/{slug}',           [ProductController::class, 'show']);
    Route::get('/{slug}/related',   [ProductController::class, 'related']);
    Route::get('/{slug}/reviews',   [ReviewController::class, 'index']);
});

// Categories (public)
Route::prefix('categories')->group(function () {
    Route::get('/',                 [CategoryController::class, 'index']);
    Route::get('/tree',             [CategoryController::class, 'tree']);
    Route::get('/{slug}',           [CategoryController::class, 'show']);
    Route::get('/{slug}/products',  [CategoryController::class, 'products']);
});

// Brands (public)
Route::get('brands',                [BrandController::class, 'index']);
Route::get('brands/{slug}',         [BrandController::class, 'show']);

// Delivery Zones (public — used by checkout district picker)
Route::get('delivery-zones',            [DeliveryZoneController::class, 'index']);
Route::get('delivery-zones/rate',       [DeliveryZoneController::class, 'rate']);

// Search
Route::get('search',                [SearchController::class, 'search']);
Route::get('search/suggestions',    [SearchController::class, 'suggestions']);

// Payment Webhooks / Callbacks (must be public, before auth middleware)
Route::prefix('payments')->group(function () {
    Route::post('sslcommerz/success',   [PaymentController::class, 'sslcommerzSuccess']);
    Route::post('sslcommerz/fail',      [PaymentController::class, 'sslcommerzFail']);
    Route::post('sslcommerz/cancel',    [PaymentController::class, 'sslcommerzCancel']);
    Route::post('sslcommerz/ipn',       [PaymentController::class, 'sslcommerzIpn']);
    Route::post('bkash/callback',       [PaymentController::class, 'bkashCallback']);
    Route::post('nagad/callback',       [PaymentController::class, 'nagadCallback']);
    Route::get('nagad/callback',        [PaymentController::class, 'nagadCallback']);
});

/*
|--------------------------------------------------------------------------
| Authenticated Customer Routes
|--------------------------------------------------------------------------
*/
Route::middleware(['auth:sanctum', 'verified'])->group(function () {

    // Current user
    Route::prefix('user')->group(function () {
        Route::get('/',             [UserController::class, 'profile']);
        Route::put('/',             [UserController::class, 'updateProfile']);
        Route::put('password',      [UserController::class, 'changePassword']);
        Route::delete('/',          [UserController::class, 'deleteAccount']);
    });

    // Auth actions
    Route::post('auth/logout',      [AuthController::class, 'logout']);
    Route::post('auth/resend-verification', [AuthController::class, 'resendVerification']);

    // Addresses
    Route::apiResource('addresses', AddressController::class);
    Route::patch('addresses/{address}/default', [AddressController::class, 'setDefault']);

    // Cart
    Route::prefix('cart')->group(function () {
        Route::get('/',             [CartController::class, 'index']);
        Route::post('/items',       [CartController::class, 'addItem']);
        Route::put('/items/{item}', [CartController::class, 'updateItem']);
        Route::delete('/items/{item}', [CartController::class, 'removeItem']);
        Route::delete('/',          [CartController::class, 'clear']);
        Route::post('/coupon',      [CartController::class, 'applyCoupon']);
        Route::delete('/coupon',    [CartController::class, 'removeCoupon']);
        Route::post('/sync',        [CartController::class, 'syncGuestCart']); // guest → auth merge
    });

    // Wishlist
    Route::prefix('wishlist')->group(function () {
        Route::get('/',             [WishlistController::class, 'index']);
        Route::post('/toggle',      [WishlistController::class, 'toggle']);
        Route::delete('/{item}',    [WishlistController::class, 'remove']);
    });

    // Checkout
    Route::prefix('checkout')->group(function () {
        Route::get('/summary',      [CheckoutController::class, 'summary']);
        Route::post('/validate',    [CheckoutController::class, 'validate']);
        Route::post('/place-order', [CheckoutController::class, 'placeOrder']);
        Route::get('/shipping-rates', [CheckoutController::class, 'shippingRates']);
    });

    // Orders (customer view)
    Route::prefix('orders')->group(function () {
        Route::get('/',             [OrderController::class, 'index']);
        Route::get('/{order}',      [OrderController::class, 'show']);
        Route::post('/{order}/cancel', [OrderController::class, 'cancel']);
        Route::post('/{order}/refund', [OrderController::class, 'requestRefund']);
    });

    // Payments (customer: initiate)
    Route::prefix('payments')->group(function () {
        Route::post('/initiate',    [PaymentController::class, 'initiate']);
        Route::get('/{payment}/status', [PaymentController::class, 'status']);
    });

    // Reviews
    Route::post('reviews',                      [ReviewController::class, 'store']);
    Route::put('reviews/{review}',              [ReviewController::class, 'update']);
    Route::delete('reviews/{review}',           [ReviewController::class, 'destroy']);
    Route::post('reviews/{review}/helpful',     [ReviewController::class, 'markHelpful']);

    // Notifications
    Route::prefix('notifications')->group(function () {
        Route::get('/',             [NotificationController::class, 'index']);
        Route::patch('/{id}/read',  [NotificationController::class, 'markRead']);
        Route::post('/read-all',    [NotificationController::class, 'markAllRead']);
        Route::delete('/{id}',      [NotificationController::class, 'destroy']);
    });
});

/*
|--------------------------------------------------------------------------
| Admin Routes (role: admin, manager, super_admin)
|--------------------------------------------------------------------------
*/
Route::prefix('admin')
    ->middleware(['auth:sanctum', 'role:Super Admin|Store Manager|Inventory Staff|Support Staff'])
    ->group(function () {

    // Dashboard
    Route::get('dashboard',         [AdminDashboardController::class, 'index']);
    Route::get('dashboard/stats',   [AdminDashboardController::class, 'stats']);

    // Analytics
    Route::prefix('analytics')->group(function () {
        Route::get('revenue',       [AdminAnalyticsController::class, 'revenue']);
        Route::get('orders',        [AdminAnalyticsController::class, 'orders']);
        Route::get('products',      [AdminAnalyticsController::class, 'topProducts']);
        Route::get('customers',     [AdminAnalyticsController::class, 'customers']);
        Route::get('funnel',        [AdminAnalyticsController::class, 'funnel']);
        Route::get('search',        [AdminAnalyticsController::class, 'searchQueries']);
    });

    // Products
    Route::apiResource('products',  AdminProductController::class);
    Route::post('products/{product}/images',        [AdminProductController::class, 'uploadImages']);
    Route::delete('products/{product}/images/{media}', [AdminProductController::class, 'deleteImage']);
    Route::post('products/import',                  [AdminProductController::class, 'import']);
    Route::get('products/export',                   [AdminProductController::class, 'export']);

    // Categories
    Route::apiResource('categories', AdminCategoryController::class);
    Route::patch('categories/reorder', [AdminCategoryController::class, 'reorder']);

    // Brands
    Route::apiResource('brands',    \App\Http\Controllers\Admin\AdminBrandController::class);

    // Orders
    Route::apiResource('orders',    AdminOrderController::class)->only(['index', 'show', 'update']);
    Route::patch('orders/{order}/status',   [AdminOrderController::class, 'updateStatus']);
    Route::post('orders/{order}/notes',     [AdminOrderController::class, 'addNote']);
    Route::get('orders/{order}/invoice',    [AdminOrderController::class, 'invoice']);
    Route::post('orders/{order}/refund',    [AdminOrderController::class, 'processRefund']);

    // Customers
    Route::get('customers',         [AdminUserController::class, 'index']);
    Route::get('customers/{user}',  [AdminUserController::class, 'show']);
    Route::patch('customers/{user}/ban', [AdminUserController::class, 'ban']);
    Route::patch('customers/{user}/unban', [AdminUserController::class, 'unban']);

    // Coupons
    Route::apiResource('coupons',   AdminCouponController::class);
    Route::get('coupons/{coupon}/usages', [AdminCouponController::class, 'usages']);

    // Reviews
    Route::get('reviews',           [AdminReviewController::class, 'index']);
    Route::patch('reviews/{review}/approve', [AdminReviewController::class, 'approve']);
    Route::patch('reviews/{review}/reject',  [AdminReviewController::class, 'reject']);
    Route::delete('reviews/{review}',        [AdminReviewController::class, 'destroy']);

    // Inventory
    Route::get('inventory',         [AdminInventoryController::class, 'index']);
    Route::patch('inventory/{variant}', [AdminInventoryController::class, 'update']);
    Route::get('inventory/movements',   [AdminInventoryController::class, 'movements']);
    Route::get('inventory/low-stock',   [AdminInventoryController::class, 'lowStock']);

    // Settings
    Route::get('settings',          [AdminSettingController::class, 'index']);
    Route::put('settings',          [AdminSettingController::class, 'update']);

    // Banners / CMS
    Route::apiResource('banners',   AdminBannerController::class);

    // Delivery Zones (admin CRUD + quick charge update)
    Route::apiResource('delivery-zones', \App\Http\Controllers\Admin\AdminDeliveryZoneController::class);
    Route::patch('delivery-zones/{deliveryZone}/charge', [\App\Http\Controllers\Admin\AdminDeliveryZoneController::class, 'updateCharge']);

    // Activity Log
    Route::get('activity-log',      [\App\Http\Controllers\Admin\AdminActivityController::class, 'index']);
});

/*
|--------------------------------------------------------------------------
| Super Admin Only Routes
|--------------------------------------------------------------------------
*/
Route::prefix('admin')
    ->middleware(['auth:sanctum', 'role:super_admin'])
    ->group(function () {
    Route::get('users',             [AdminUserController::class, 'admins']);
    Route::post('users',            [AdminUserController::class, 'createAdmin']);
    Route::put('users/{user}/role', [AdminUserController::class, 'updateRole']);
});
