<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'category_id', 'brand_id', 'name', 'slug', 'sku', 'price',
        'discount_price', 'stock_quantity', 'stock_threshold',
        'short_description', 'full_description', 'main_image',
        'rating', 'review_count', 'stock_sold', 'is_featured', 'is_active',
        'seo_title', 'seo_description',
    ];

    public function category() { return $this->belongsTo(Category::class); }
    public function brand()    { return $this->belongsTo(Brand::class); }
    public function images()   { return $this->hasMany(ProductImage::class); }
    public function variants() { return $this->hasMany(ProductVariant::class); }
    public function reviews()  { return $this->hasMany(Review::class); }
}
