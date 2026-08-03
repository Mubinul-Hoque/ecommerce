<?php

namespace App\Enums;

enum PaymentStatus: string
{
    case PENDING    = 'pending';
    case PROCESSING = 'processing';
    case PAID       = 'paid';
    case FAILED     = 'failed';
    case CANCELLED  = 'cancelled';
    case REFUNDED   = 'refunded';
    case PARTIAL_REFUND = 'partial_refund';

    public function label(): string
    {
        return match($this) {
            self::PENDING        => 'Pending',
            self::PROCESSING     => 'Processing',
            self::PAID           => 'Paid',
            self::FAILED         => 'Failed',
            self::CANCELLED      => 'Cancelled',
            self::REFUNDED       => 'Refunded',
            self::PARTIAL_REFUND => 'Partially Refunded',
        };
    }

    public function isSuccessful(): bool
    {
        return $this === self::PAID;
    }

    public function isFinal(): bool
    {
        return in_array($this, [self::PAID, self::FAILED, self::CANCELLED, self::REFUNDED]);
    }
}
