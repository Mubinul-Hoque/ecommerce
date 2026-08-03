<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Order extends Model {
    protected $fillable = [
        'order_number','user_id','guest_email','coupon_code','subtotal',
        'discount_amount','tax_amount','shipping_cost','grand_total',
        'payment_gateway','payment_status','order_status',
        'shipping_recipient','shipping_phone','shipping_address',
        'shipping_city','courier_name','tracking_number',
    ];
    public function user()  { return $this->belongsTo(User::class); }
    public function items() { return $this->hasMany(OrderItem::class); }
}
