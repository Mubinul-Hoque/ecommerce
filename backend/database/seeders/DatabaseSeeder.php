<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database with rich demo data.
     */
    public function run(): void
    {
        // Disable Foreign Key Constraints for Clean Reseed
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');

        // Clear existing records
        DB::table('model_has_permissions')->truncate();
        DB::table('model_has_roles')->truncate();
        DB::table('role_has_permissions')->truncate();
        DB::table('permissions')->truncate();
        DB::table('roles')->truncate();
        DB::table('users')->truncate();
        DB::table('personal_access_tokens')->truncate();
        DB::table('user_addresses')->truncate();
        DB::table('categories')->truncate();
        DB::table('brands')->truncate();
        DB::table('products')->truncate();
        DB::table('product_images')->truncate();
        DB::table('product_variants')->truncate();
        DB::table('coupons')->truncate();
        DB::table('orders')->truncate();
        DB::table('order_items')->truncate();
        DB::table('inventory_logs')->truncate();
        DB::table('reviews')->truncate();
        DB::table('wishlists')->truncate();
        DB::table('cms_pages')->truncate();
        DB::table('audit_logs')->truncate();
        DB::table('delivery_zones')->truncate();

        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        // 1. Seed Roles
        $roles = [
            ['id' => 1, 'name' => 'Super Admin', 'guard_name' => 'web'],
            ['id' => 2, 'name' => 'Store Manager', 'guard_name' => 'web'],
            ['id' => 3, 'name' => 'Inventory Staff', 'guard_name' => 'web'],
            ['id' => 4, 'name' => 'Support Staff', 'guard_name' => 'web'],
            ['id' => 5, 'name' => 'Customer', 'guard_name' => 'web'],
        ];
        DB::table('roles')->insert($roles);

        // 2. Seed Admin & Customer Users
        $users = [
            [
                'id' => 1,
                'name' => 'Tanvir Hasan (Admin)',
                'email' => 'admin@shoukheen.com.bd',
                'phone' => '01700000000',
                'password' => Hash::make('password123'),
                'status' => 'active',
                'created_at' => now(),
            ],
            [
                'id' => 2,
                'name' => 'Nusrat Jahan (Manager)',
                'email' => 'manager@shoukheen.com.bd',
                'phone' => '01800000000',
                'password' => Hash::make('password123'),
                'status' => 'active',
                'created_at' => now(),
            ],
            [
                'id' => 3,
                'name' => 'Mahmudur Rahman (Customer)',
                'email' => 'customer@example.com',
                'phone' => '01900000000',
                'password' => Hash::make('password123'),
                'status' => 'active',
                'created_at' => now(),
            ],
            [
                'id' => 4,
                'name' => 'Tanvir Hasan (Admin)',
                'email' => 'admin@shopure.com.bd',
                'phone' => '01700000001',
                'password' => Hash::make('password123'),
                'status' => 'active',
                'created_at' => now(),
            ],
            [
                'id' => 5,
                'name' => 'Nusrat Jahan (Manager)',
                'email' => 'manager@shopure.com.bd',
                'phone' => '01800000001',
                'password' => Hash::make('password123'),
                'status' => 'active',
                'created_at' => now(),
            ],
        ];
        DB::table('users')->insert($users);

        // Assign Spatie Roles to Users
        DB::table('model_has_roles')->insert([
            ['role_id' => 1, 'model_type' => 'App\Models\User', 'model_id' => 1],
            ['role_id' => 2, 'model_type' => 'App\Models\User', 'model_id' => 2],
            ['role_id' => 5, 'model_type' => 'App\Models\User', 'model_id' => 3],
            ['role_id' => 1, 'model_type' => 'App\Models\User', 'model_id' => 4],
            ['role_id' => 2, 'model_type' => 'App\Models\User', 'model_id' => 5],
        ]);

        // 3. Seed User Address Book
        DB::table('user_addresses')->insert([
            [
                'user_id' => 3,
                'title' => 'Home Address',
                'recipient_name' => 'Mahmudur Rahman',
                'phone' => '01900000000',
                'address_line' => 'House 14, Road 11, Block D, Banani',
                'city' => 'Dhaka',
                'district' => 'Dhaka Metro',
                'postal_code' => '1213',
                'is_default' => 1,
                'created_at' => now(),
            ],
            [
                'user_id' => 3,
                'title' => 'Office Address',
                'recipient_name' => 'Mahmudur Rahman',
                'phone' => '01900000000',
                'address_line' => 'Level 8, Shoukheen Tower, Tejgaon I/A',
                'city' => 'Dhaka',
                'district' => 'Dhaka Metro',
                'postal_code' => '1208',
                'is_default' => 0,
                'created_at' => now(),
            ],
        ]);

        // 4. Seed Categories & Subcategories
        $categories = [
            ['id' => 1, 'parent_id' => null, 'name' => 'Electronics & Gadgets', 'slug' => 'electronics-gadgets', 'image' => 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80', 'description' => 'Next-gen smartwatches, earbuds & fast chargers.'],
            ['id' => 2, 'parent_id' => null, 'name' => 'Traditional Arts & Crafts', 'slug' => 'traditional-arts-crafts', 'image' => 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80', 'description' => 'Hand-painted terracotta, pottery & Nakshi Kantha.'],
            ['id' => 3, 'parent_id' => null, 'name' => 'Bags & Leather Heritage', 'slug' => 'bags-leather-heritage', 'image' => 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80', 'description' => 'Genuine leather messenger bags & artisan totes.'],
            ['id' => 4, 'parent_id' => 1, 'name' => 'Wireless Audio & Headphones', 'slug' => 'wireless-audio', 'image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80', 'description' => 'Noise cancellation Bluetooth earbuds.'],
            ['id' => 5, 'parent_id' => 2, 'name' => 'Handcrafted Terracotta & Ceramics', 'slug' => 'terracotta-ceramics', 'image' => 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80', 'description' => 'Master artisan hand-loomed pottery.'],
            ['id' => 6, 'parent_id' => null, 'name' => 'Home & Living Decor', 'slug' => 'home-living-decor', 'image' => 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=600&q=80', 'description' => 'Hand-carved brass lamps & artisanal home accents.'],
            ['id' => 7, 'parent_id' => null, 'name' => 'Fashion & Accessories', 'slug' => 'fashion-accessories', 'image' => 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=600&q=80', 'description' => 'Hand-loomed Jamdani silk scarves & heritage jewelry.'],
        ];
        DB::table('categories')->insert($categories);

        // 5. Seed Brands
        $brands = [
            ['id' => 1, 'name' => 'Shoukheen Artisans', 'slug' => 'shoukheen-artisans', 'logo' => 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=200&q=80', 'is_featured' => 1],
            ['id' => 2, 'name' => 'Aarong Heritage', 'slug' => 'aarong-heritage', 'logo' => 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=200&q=80', 'is_featured' => 1],
            ['id' => 3, 'name' => 'SonicPro Audio', 'slug' => 'sonicpro-audio', 'logo' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=200&q=80', 'is_featured' => 1],
            ['id' => 4, 'name' => 'Loom & Clay BD', 'slug' => 'loom-clay-bd', 'logo' => 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=200&q=80', 'is_featured' => 1],
            ['id' => 5, 'name' => 'Dacca Leather Crafts', 'slug' => 'dacca-leather-crafts', 'logo' => 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=200&q=80', 'is_featured' => 1],
        ];
        DB::table('brands')->insert($brands);

        // 6. Seed Demo Products
        $products = [
            [
                'id' => 1,
                'category_id' => 5,
                'brand_id' => 1,
                'name' => 'Traditional Hand-Painted Terracotta Vase',
                'slug' => 'traditional-hand-painted-terracotta-vase',
                'sku' => 'SKU-SHK-101',
                'price' => 38.00,
                'discount_price' => 26.50,
                'stock_quantity' => 35,
                'stock_threshold' => 5,
                'short_description' => 'Authentic terracotta pottery hand-painted by Bangladeshi master artisans.',
                'full_description' => 'Exquisite terracotta vase crafted with eco-friendly clay, featuring intricate traditional folk motifs.',
                'main_image' => 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80',
                'rating' => 4.9,
                'review_count' => 38,
                'stock_sold' => 42,
                'is_featured' => 1,
                'created_at' => now(),
            ],
            [
                'id' => 2,
                'category_id' => 4,
                'brand_id' => 3,
                'name' => 'Shoukheen SonicPro ANC Wireless Earbuds',
                'slug' => 'shoukheen-sonicpro-anc-wireless-earbuds',
                'sku' => 'SKU-SHK-102',
                'price' => 49.00,
                'discount_price' => 34.50,
                'stock_quantity' => 50,
                'stock_threshold' => 10,
                'short_description' => 'Active Noise Cancellation earbuds with 32-hour battery life & Hi-Fi audio.',
                'full_description' => 'Experience crystal-clear audio playback with 40dB active noise cancellation and IPX5 water resistance.',
                'main_image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
                'rating' => 4.8,
                'review_count' => 64,
                'stock_sold' => 88,
                'is_featured' => 1,
                'created_at' => now(),
            ],
            [
                'id' => 3,
                'category_id' => 3,
                'brand_id' => 5,
                'name' => 'Artisan Genuine Leather Heritage Messenger Bag',
                'slug' => 'artisan-genuine-leather-heritage-messenger-bag',
                'sku' => 'SKU-SHK-103',
                'price' => 95.00,
                'discount_price' => 79.00,
                'stock_quantity' => 20,
                'stock_threshold' => 5,
                'short_description' => 'Handcrafted 100% full-grain leather messenger bag with laptop compartment.',
                'full_description' => 'Premium Bangladeshi cowhide leather bag featuring padded 15-inch laptop sleeve and antique brass buckles.',
                'main_image' => 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
                'rating' => 5.0,
                'review_count' => 22,
                'stock_sold' => 19,
                'is_featured' => 1,
                'created_at' => now(),
            ],
            [
                'id' => 4,
                'category_id' => 6,
                'brand_id' => 4,
                'name' => 'Bespoke Antique Brass Carved Table Lamp',
                'slug' => 'bespoke-antique-brass-carved-table-lamp',
                'sku' => 'SKU-SHK-104',
                'price' => 65.00,
                'discount_price' => 52.00,
                'stock_quantity' => 15,
                'stock_threshold' => 3,
                'short_description' => 'Hand-engraved brass table lamp with ambient warm LED filament bulb.',
                'full_description' => 'Crafted by heritage metalworkers in Dhamrai, featuring delicate filigree etchings and warm glow ambience.',
                'main_image' => 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=600&q=80',
                'rating' => 4.7,
                'review_count' => 19,
                'stock_sold' => 25,
                'is_featured' => 1,
                'created_at' => now(),
            ],
            [
                'id' => 5,
                'category_id' => 7,
                'brand_id' => 2,
                'name' => 'Hand-Loomed Pure Jamdani Silk Scarf',
                'slug' => 'hand-loomed-pure-jamdani-silk-scarf',
                'sku' => 'SKU-SHK-105',
                'price' => 55.00,
                'discount_price' => 42.00,
                'stock_quantity' => 28,
                'stock_threshold' => 5,
                'short_description' => 'UNESCO Heritage certified hand-loomed Jamdani silk scarf with golden threads.',
                'full_description' => 'Woven by Sonargaon weavers using traditional pit looms with 100% fine Mulberry silk and zari embroidery.',
                'main_image' => 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=600&q=80',
                'rating' => 4.9,
                'review_count' => 45,
                'stock_sold' => 60,
                'is_featured' => 1,
                'created_at' => now(),
            ],
            [
                'id' => 6,
                'category_id' => 5,
                'brand_id' => 1,
                'name' => 'Hand-Painted Clay Terracotta Royal Tea Set',
                'slug' => 'hand-painted-clay-terracotta-royal-tea-set',
                'sku' => 'SKU-SHK-106',
                'price' => 42.00,
                'discount_price' => 29.50,
                'stock_quantity' => 18,
                'stock_threshold' => 4,
                'short_description' => 'Eco-friendly 6-piece clay teapot & kulhad cup set with non-toxic glaze.',
                'full_description' => 'Traditional clay tea set keeping tea piping hot while enhancing natural aroma and earthy flavors.',
                'main_image' => 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80',
                'rating' => 4.8,
                'review_count' => 31,
                'stock_sold' => 37,
                'is_featured' => 1,
                'created_at' => now(),
            ],
            [
                'id' => 7,
                'category_id' => 1,
                'brand_id' => 3,
                'name' => 'Shoukheen SmartWatch Horizon Pro',
                'slug' => 'shoukheen-smartwatch-horizon-pro',
                'sku' => 'SKU-SHK-107',
                'price' => 89.00,
                'discount_price' => 69.00,
                'stock_quantity' => 40,
                'stock_threshold' => 8,
                'short_description' => '1.43-inch AMOLED smartwatch with SpO2, Heart Rate & Bluetooth calling.',
                'full_description' => 'Sleek zinc-alloy casing with IP68 dust & water proofing and 100+ fitness tracking modes.',
                'main_image' => 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80',
                'rating' => 4.9,
                'review_count' => 52,
                'stock_sold' => 74,
                'is_featured' => 1,
                'created_at' => now(),
            ],
            [
                'id' => 8,
                'category_id' => 3,
                'brand_id' => 5,
                'name' => 'Handcrafted Executive Leather Travel Wallet',
                'slug' => 'handcrafted-executive-leather-travel-wallet',
                'sku' => 'SKU-SHK-108',
                'price' => 35.00,
                'discount_price' => 25.00,
                'stock_quantity' => 45,
                'stock_threshold' => 10,
                'short_description' => 'RFID-blocking genuine leather bi-fold passport & card travel wallet.',
                'full_description' => 'Hand-stitched full grain leather organizer with dedicated passport slot, currency divider, and 8 card slots.',
                'main_image' => 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
                'rating' => 4.9,
                'review_count' => 29,
                'stock_sold' => 50,
                'is_featured' => 1,
                'created_at' => now(),
            ],
        ];
        DB::table('products')->insert($products);

        // 7. Seed Product Images Gallery
        $productImages = [
            ['product_id' => 1, 'image_url' => 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80', 'is_primary' => 1, 'sort_order' => 1],
            ['product_id' => 1, 'image_url' => 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80', 'is_primary' => 0, 'sort_order' => 2],
            ['product_id' => 2, 'image_url' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80', 'is_primary' => 1, 'sort_order' => 1],
            ['product_id' => 2, 'image_url' => 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80', 'is_primary' => 0, 'sort_order' => 2],
            ['product_id' => 3, 'image_url' => 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80', 'is_primary' => 1, 'sort_order' => 1],
            ['product_id' => 4, 'image_url' => 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80', 'is_primary' => 1, 'sort_order' => 1],
            ['product_id' => 5, 'image_url' => 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80', 'is_primary' => 1, 'sort_order' => 1],
            ['product_id' => 6, 'image_url' => 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80', 'is_primary' => 1, 'sort_order' => 1],
            ['product_id' => 7, 'image_url' => 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80', 'is_primary' => 1, 'sort_order' => 1],
            ['product_id' => 8, 'image_url' => 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80', 'is_primary' => 1, 'sort_order' => 1],
        ];
        DB::table('product_images')->insert($productImages);

        // 8. Seed Product Variants
        DB::table('product_variants')->insert([
            ['product_id' => 2, 'color' => 'Matte Black', 'size' => 'Standard', 'sku' => 'SKU-SHK-102-BLK', 'price' => 34.50, 'stock_quantity' => 30],
            ['product_id' => 2, 'color' => 'Pearl White', 'size' => 'Standard', 'sku' => 'SKU-SHK-102-WHT', 'price' => 34.50, 'stock_quantity' => 20],
            ['product_id' => 3, 'color' => 'Vintage Brown', 'size' => 'Standard', 'sku' => 'SKU-SHK-103-BRN', 'price' => 79.00, 'stock_quantity' => 20],
            ['product_id' => 7, 'color' => 'Space Gray', 'size' => '44mm', 'sku' => 'SKU-SHK-107-GRY', 'price' => 69.00, 'stock_quantity' => 25],
            ['product_id' => 7, 'color' => 'Rose Gold', 'size' => '40mm', 'sku' => 'SKU-SHK-107-RGD', 'price' => 69.00, 'stock_quantity' => 15],
        ]);

        // 9. Seed Promo Coupons
        DB::table('coupons')->insert([
            ['code' => 'SHOUKHEEN10', 'discount_type' => 'percentage', 'discount_value' => 10.00, 'min_order_amount' => 30.00, 'usage_limit' => 500, 'used_count' => 142, 'expires_at' => '2026-12-31 23:59:59', 'is_active' => 1],
            ['code' => 'SAVE20', 'discount_type' => 'percentage', 'discount_value' => 20.00, 'min_order_amount' => 60.00, 'usage_limit' => 200, 'used_count' => 89, 'expires_at' => '2026-12-31 23:59:59', 'is_active' => 1],
            ['code' => 'EIDSPECIAL', 'discount_type' => 'fixed_amount', 'discount_value' => 15.00, 'min_order_amount' => 50.00, 'usage_limit' => 100, 'used_count' => 45, 'expires_at' => '2026-12-31 23:59:59', 'is_active' => 1],
        ]);

        // 10. Seed Demo Orders & Order Items
        $orders = [
            [
                'id' => 1,
                'order_number' => 'SHK-582910',
                'user_id' => 3,
                'guest_email' => null,
                'coupon_code' => 'SHOUKHEEN10',
                'subtotal' => 34.50,
                'discount_amount' => 3.45,
                'tax_amount' => 1.73,
                'shipping_cost' => 60.00,
                'grand_total' => 92.78,
                'payment_gateway' => 'bKash',
                'payment_status' => 'Paid',
                'order_status' => 'New',
                'shipping_recipient' => 'Tanvir Hasan',
                'shipping_phone' => '01700000000',
                'shipping_address' => 'House 14, Road 11, Block D, Banani',
                'shipping_city' => 'Dhaka',
                'courier_name' => 'Steadfast Express',
                'tracking_number' => 'STD-9810293',
                'created_at' => now()->subMinutes(10),
            ],
            [
                'id' => 2,
                'order_number' => 'SHK-481920',
                'user_id' => 3,
                'guest_email' => null,
                'coupon_code' => null,
                'subtotal' => 79.00,
                'discount_amount' => 0.00,
                'tax_amount' => 3.95,
                'shipping_cost' => 60.00,
                'grand_total' => 142.95,
                'payment_gateway' => 'SSLCommerz',
                'payment_status' => 'Paid',
                'order_status' => 'Processing',
                'shipping_recipient' => 'Nusrat Jahan',
                'shipping_phone' => '01800000000',
                'shipping_address' => 'GEC Circle, Nasirabad',
                'shipping_city' => 'Chittagong',
                'courier_name' => 'Pathao Courier',
                'tracking_number' => 'PTH-4819204',
                'created_at' => now()->subMinutes(45),
            ],
            [
                'id' => 3,
                'order_number' => 'SHK-392019',
                'user_id' => 3,
                'guest_email' => null,
                'coupon_code' => 'SAVE20',
                'subtotal' => 69.00,
                'discount_amount' => 13.80,
                'tax_amount' => 2.76,
                'shipping_cost' => 120.00,
                'grand_total' => 177.96,
                'payment_gateway' => 'Nagad',
                'payment_status' => 'Paid',
                'order_status' => 'Shipped',
                'shipping_recipient' => 'Mahmudur Rahman',
                'shipping_phone' => '01900000000',
                'shipping_address' => 'Zindabazar Point',
                'shipping_city' => 'Sylhet',
                'courier_name' => 'Paperfly Express',
                'tracking_number' => 'PFL-3920191',
                'created_at' => now()->subHours(2),
            ],
            [
                'id' => 4,
                'order_number' => 'SHK-281902',
                'user_id' => 3,
                'guest_email' => null,
                'coupon_code' => null,
                'subtotal' => 29.50,
                'discount_amount' => 0.00,
                'tax_amount' => 1.48,
                'shipping_cost' => 120.00,
                'grand_total' => 150.98,
                'payment_gateway' => 'COD',
                'payment_status' => 'Paid',
                'order_status' => 'Delivered',
                'shipping_recipient' => 'Sultana Razia',
                'shipping_phone' => '01633333333',
                'shipping_address' => 'Shaheb Bazar',
                'shipping_city' => 'Rajshahi',
                'courier_name' => 'REDX Courier',
                'tracking_number' => 'RDX-2819029',
                'created_at' => now()->subHours(5),
            ],
            [
                'id' => 5,
                'order_number' => 'SHK-192038',
                'user_id' => 3,
                'guest_email' => null,
                'coupon_code' => null,
                'subtotal' => 52.00,
                'discount_amount' => 0.00,
                'tax_amount' => 2.60,
                'shipping_cost' => 60.00,
                'grand_total' => 114.60,
                'payment_gateway' => 'bKash',
                'payment_status' => 'Paid',
                'order_status' => 'Return Request',
                'shipping_recipient' => 'Ariful Islam',
                'shipping_phone' => '01544444444',
                'shipping_address' => 'Agrabad C/A',
                'shipping_city' => 'Chittagong',
                'courier_name' => 'Steadfast Express',
                'tracking_number' => 'STD-1920385',
                'created_at' => now()->subDays(1),
            ],
            [
                'id' => 6,
                'order_number' => 'SHK-102938',
                'user_id' => 3,
                'guest_email' => null,
                'coupon_code' => null,
                'subtotal' => 42.00,
                'discount_amount' => 0.00,
                'tax_amount' => 2.10,
                'shipping_cost' => 60.00,
                'grand_total' => 104.10,
                'payment_gateway' => 'SSLCommerz',
                'payment_status' => 'Failed',
                'order_status' => 'Cancelled',
                'shipping_recipient' => 'Farhana Yasmin',
                'shipping_phone' => '01355555555',
                'shipping_address' => 'Dhanmondi 27',
                'shipping_city' => 'Dhaka',
                'courier_name' => null,
                'tracking_number' => null,
                'created_at' => now()->subDays(2),
            ],
            [
                'id' => 7,
                'order_number' => 'SHK-992014',
                'user_id' => 3,
                'guest_email' => null,
                'coupon_code' => 'EIDSPECIAL',
                'subtotal' => 69.00,
                'discount_amount' => 15.00,
                'tax_amount' => 2.70,
                'shipping_cost' => 60.00,
                'grand_total' => 116.70,
                'payment_gateway' => 'bKash',
                'payment_status' => 'Refunded',
                'order_status' => 'Refunded',
                'shipping_recipient' => 'Mahmudur Rahman',
                'shipping_phone' => '01900000000',
                'shipping_address' => 'Mirpur DOHS',
                'shipping_city' => 'Dhaka',
                'courier_name' => null,
                'tracking_number' => null,
                'created_at' => now()->subDays(3),
            ],
        ];
        DB::table('orders')->insert($orders);

        // Order Items
        DB::table('order_items')->insert([
            ['order_id' => 1, 'product_id' => 2, 'variant_id' => 1, 'product_name' => 'Shoukheen SonicPro ANC Wireless Earbuds', 'sku' => 'SKU-SHK-102-BLK', 'unit_price' => 34.50, 'quantity' => 1, 'subtotal' => 34.50],
            ['order_id' => 2, 'product_id' => 3, 'variant_id' => 3, 'product_name' => 'Artisan Genuine Leather Heritage Messenger Bag', 'sku' => 'SKU-SHK-103-BRN', 'unit_price' => 79.00, 'quantity' => 1, 'subtotal' => 79.00],
            ['order_id' => 3, 'product_id' => 7, 'variant_id' => 4, 'product_name' => 'Shoukheen SmartWatch Horizon Pro', 'sku' => 'SKU-SHK-107-GRY', 'unit_price' => 69.00, 'quantity' => 1, 'subtotal' => 69.00],
            ['order_id' => 4, 'product_id' => 6, 'variant_id' => null, 'product_name' => 'Hand-Painted Clay Terracotta Royal Tea Set', 'sku' => 'SKU-SHK-106', 'unit_price' => 29.50, 'quantity' => 1, 'subtotal' => 29.50],
            ['order_id' => 5, 'product_id' => 4, 'variant_id' => null, 'product_name' => 'Bespoke Antique Brass Carved Table Lamp', 'sku' => 'SKU-SHK-104', 'unit_price' => 52.00, 'quantity' => 1, 'subtotal' => 52.00],
            ['order_id' => 6, 'product_id' => 5, 'variant_id' => null, 'product_name' => 'Hand-Loomed Pure Jamdani Silk Scarf', 'sku' => 'SKU-SHK-105', 'unit_price' => 42.00, 'quantity' => 1, 'subtotal' => 42.00],
            ['order_id' => 7, 'product_id' => 7, 'variant_id' => 4, 'product_name' => 'Shoukheen SmartWatch Horizon Pro', 'sku' => 'SKU-SHK-107-GRY', 'unit_price' => 69.00, 'quantity' => 1, 'subtotal' => 69.00],
        ]);

        // 11. Seed Product Reviews
        $reviews = [
            ['product_id' => 1, 'user_id' => 3, 'rating' => 5, 'comment' => 'Exceptional handcrafted quality! Fits perfectly in my living room decor.', 'is_approved' => 1, 'created_at' => now()->subDays(2)],
            ['product_id' => 2, 'user_id' => 3, 'rating' => 5, 'comment' => 'Active noise cancellation is amazing. Crisp treble and deep bass!', 'is_approved' => 1, 'created_at' => now()->subDays(4)],
            ['product_id' => 3, 'user_id' => 3, 'rating' => 5, 'comment' => 'Full grain Bangladeshi leather at its finest. Highly durable stitching.', 'is_approved' => 1, 'created_at' => now()->subDays(5)],
            ['product_id' => 5, 'user_id' => 3, 'rating' => 5, 'comment' => 'Gorgeous Jamdani weave, lightweight and elegant for special occasions.', 'is_approved' => 1, 'created_at' => now()->subDays(6)],
            ['product_id' => 7, 'user_id' => 3, 'rating' => 5, 'comment' => 'AMOLED screen is vibrant and battery lasts 5 days easily.', 'is_approved' => 1, 'created_at' => now()->subDays(8)],
        ];
        DB::table('reviews')->insert($reviews);

        // 12. Seed CMS Pages
        DB::table('cms_pages')->insert([
            ['title' => 'About Us', 'slug' => 'about', 'content' => 'Shoukheen connects master artisans with buyers nationwide.', 'created_at' => now()],
            ['title' => 'Privacy Policy', 'slug' => 'privacy-policy', 'content' => 'Your personal data is encrypted and protected.', 'created_at' => now()],
            ['title' => 'Terms & Conditions', 'slug' => 'terms-conditions', 'content' => 'Terms of service and user agreements for Shoukheen marketplace.', 'created_at' => now()],
        ]);

        // 13. Seed Security Audit Logs
        DB::table('audit_logs')->insert([
            'user_id' => 1,
            'user_email' => 'admin@shoukheen.com.bd',
            'action' => 'Seeded Database Demo Records',
            'ip_address' => '127.0.0.1',
            'status' => 'Success',
            'created_at' => now(),
        ]);

        // 14. Seed Delivery Zones
        DB::table('delivery_zones')->insert([
            [
                'zone_name'      => 'Inside Dhaka City',
                'districts'      => json_encode([
                    'Dhaka', 'Dhaka Metro', 'Dhaka North', 'Dhaka South',
                    'Mirpur', 'Gulshan', 'Banani', 'Dhanmondi', 'Uttara',
                    'Badda', 'Mohammadpur', 'Rampura', 'Tejgaon',
                ]),
                'charge'         => 60.00,
                'estimated_days' => 1,
                'is_active'      => true,
                'sort_order'     => 1,
                'created_at'     => now(),
                'updated_at'     => now(),
            ],
            [
                'zone_name'      => 'Outside Dhaka (Chittagong)',
                'districts'      => json_encode([
                    'Chittagong', 'Cox\'s Bazar', 'Rangamati', 'Bandarban',
                    'Khagrachhari', 'Feni', 'Lakshmipur', 'Noakhali',
                    'Comilla', 'Chandpur', 'Brahmanbaria',
                ]),
                'charge'         => 120.00,
                'estimated_days' => 3,
                'is_active'      => true,
                'sort_order'     => 2,
                'created_at'     => now(),
                'updated_at'     => now(),
            ],
            [
                'zone_name'      => 'Outside Dhaka (Sylhet Division)',
                'districts'      => json_encode([
                    'Sylhet', 'Moulvibazar', 'Habiganj', 'Sunamganj',
                ]),
                'charge'         => 120.00,
                'estimated_days' => 3,
                'is_active'      => true,
                'sort_order'     => 3,
                'created_at'     => now(),
                'updated_at'     => now(),
            ],
            [
                'zone_name'      => 'Outside Dhaka (Rajshahi Division)',
                'districts'      => json_encode([
                    'Rajshahi', 'Bogura', 'Chapainawabganj', 'Naogaon',
                    'Pabna', 'Sirajganj', 'Natore', 'Joypurhat',
                ]),
                'charge'         => 120.00,
                'estimated_days' => 3,
                'is_active'      => true,
                'sort_order'     => 4,
                'created_at'     => now(),
                'updated_at'     => now(),
            ],
            [
                'zone_name'      => 'Outside Dhaka (Khulna Division)',
                'districts'      => json_encode([
                    'Khulna', 'Bagerhat', 'Satkhira', 'Jessore',
                    'Jhenaidah', 'Magura', 'Narail', 'Kushtia',
                    'Chuadanga', 'Meherpur',
                ]),
                'charge'         => 120.00,
                'estimated_days' => 3,
                'is_active'      => true,
                'sort_order'     => 5,
                'created_at'     => now(),
                'updated_at'     => now(),
            ],
            [
                'zone_name'      => 'Outside Dhaka (Barisal Division)',
                'districts'      => json_encode([
                    'Barisal', 'Bhola', 'Patuakhali', 'Pirojpur',
                    'Jhalokati', 'Barguna',
                ]),
                'charge'         => 120.00,
                'estimated_days' => 3,
                'is_active'      => true,
                'sort_order'     => 6,
                'created_at'     => now(),
                'updated_at'     => now(),
            ],
            [
                'zone_name'      => 'Outside Dhaka (Rangpur Division)',
                'districts'      => json_encode([
                    'Rangpur', 'Dinajpur', 'Gaibandha', 'Kurigram',
                    'Lalmonirhat', 'Nilphamari', 'Panchagarh', 'Thakurgaon',
                ]),
                'charge'         => 120.00,
                'estimated_days' => 3,
                'is_active'      => true,
                'sort_order'     => 7,
                'created_at'     => now(),
                'updated_at'     => now(),
            ],
            [
                'zone_name'      => 'Outside Dhaka (Mymensingh Division)',
                'districts'      => json_encode([
                    'Mymensingh', 'Jamalpur', 'Netrokona', 'Sherpur',
                ]),
                'charge'         => 120.00,
                'estimated_days' => 2,
                'is_active'      => true,
                'sort_order'     => 8,
                'created_at'     => now(),
                'updated_at'     => now(),
            ],
            [
                'zone_name'      => 'Outside Dhaka (Dhaka Division Districts)',
                'districts'      => json_encode([
                    'Gazipur', 'Narayanganj', 'Narsingdi', 'Manikganj',
                    'Munshiganj', 'Kishoreganj', 'Tangail', 'Rajbari',
                    'Faridpur', 'Madaripur', 'Gopalganj', 'Shariatpur',
                ]),
                'charge'         => 120.00,
                'estimated_days' => 2,
                'is_active'      => true,
                'sort_order'     => 9,
                'created_at'     => now(),
                'updated_at'     => now(),
            ],
        ]);
    }
}
