<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class ProductVariant extends Model {
    public $timestamps = false;
    protected $fillable = ['product_id','color','size','sku','price','stock_quantity'];
    public function product() { return $this->belongsTo(Product::class); }
}
