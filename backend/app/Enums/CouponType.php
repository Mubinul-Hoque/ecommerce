<?php

namespace App\Enums;

enum CouponType: string
{
    case PERCENTAGE = 'percentage';
    case FIXED      = 'fixed';
    case FREE_SHIPPING = 'free_shipping';

    public function label(): string
    {
        return match($this) {
            self::PERCENTAGE    => 'Percentage Discount',
            self::FIXED         => 'Fixed Amount Discount',
            self::FREE_SHIPPING => 'Free Shipping',
        };
    }
}
