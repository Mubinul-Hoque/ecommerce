<?php

namespace App\Enums;

enum PaymentGateway: string
{
    case SSLCOMMERZ = 'sslcommerz';
    case BKASH      = 'bkash';
    case NAGAD      = 'nagad';
    case COD        = 'cod'; // Cash on Delivery

    public function label(): string
    {
        return match($this) {
            self::SSLCOMMERZ => 'SSLCommerz',
            self::BKASH      => 'bKash',
            self::NAGAD      => 'Nagad',
            self::COD        => 'Cash on Delivery',
        };
    }

    public function logo(): string
    {
        return match($this) {
            self::SSLCOMMERZ => 'sslcommerz.png',
            self::BKASH      => 'bkash.png',
            self::NAGAD      => 'nagad.png',
            self::COD        => 'cod.png',
        };
    }
}
