<?php

namespace App\Enums;

enum OrderStatus: string
{
    case PENDING_PAYMENT = 'pending_payment';
    case CONFIRMED       = 'confirmed';
    case PROCESSING      = 'processing';
    case SHIPPED         = 'shipped';
    case DELIVERED       = 'delivered';
    case COMPLETED       = 'completed';
    case CANCELLED       = 'cancelled';
    case REFUND_REQUESTED = 'refund_requested';
    case REFUNDED        = 'refunded';

    public function label(): string
    {
        return match($this) {
            self::PENDING_PAYMENT  => 'Pending Payment',
            self::CONFIRMED        => 'Confirmed',
            self::PROCESSING       => 'Processing',
            self::SHIPPED          => 'Shipped',
            self::DELIVERED        => 'Delivered',
            self::COMPLETED        => 'Completed',
            self::CANCELLED        => 'Cancelled',
            self::REFUND_REQUESTED => 'Refund Requested',
            self::REFUNDED         => 'Refunded',
        };
    }

    public function color(): string
    {
        return match($this) {
            self::PENDING_PAYMENT  => 'yellow',
            self::CONFIRMED        => 'blue',
            self::PROCESSING       => 'indigo',
            self::SHIPPED          => 'purple',
            self::DELIVERED        => 'teal',
            self::COMPLETED        => 'green',
            self::CANCELLED        => 'red',
            self::REFUND_REQUESTED => 'orange',
            self::REFUNDED         => 'gray',
        };
    }

    /** Returns allowed next statuses for admin transitions */
    public function allowedTransitions(): array
    {
        return match($this) {
            self::PENDING_PAYMENT  => [self::CONFIRMED, self::CANCELLED],
            self::CONFIRMED        => [self::PROCESSING, self::CANCELLED],
            self::PROCESSING       => [self::SHIPPED, self::CANCELLED],
            self::SHIPPED          => [self::DELIVERED],
            self::DELIVERED        => [self::COMPLETED, self::REFUND_REQUESTED],
            self::COMPLETED        => [self::REFUND_REQUESTED],
            self::REFUND_REQUESTED => [self::REFUNDED, self::COMPLETED],
            self::CANCELLED, self::REFUNDED => [],
        };
    }

    public function canBeCancelledByCustomer(): bool
    {
        return in_array($this, [self::PENDING_PAYMENT, self::CONFIRMED]);
    }
}
