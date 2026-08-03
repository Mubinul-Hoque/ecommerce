<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DeliveryZone extends Model
{
    protected $fillable = [
        'zone_name',
        'districts',
        'charge',
        'estimated_days',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'districts'      => 'array',   // Stored as JSON, auto-decoded to PHP array
        'charge'         => 'float',
        'estimated_days' => 'integer',
        'is_active'      => 'boolean',
        'sort_order'     => 'integer',
    ];
}
