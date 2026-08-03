<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('delivery_zones', function (Blueprint $table) {
            $table->id();
            $table->string('zone_name', 100);            // e.g. "Inside Dhaka City"
            $table->text('districts');                   // JSON array of district names
            $table->decimal('charge', 10, 2)->default(0.00); // Delivery charge in BDT
            $table->unsignedSmallInteger('estimated_days')->default(1); // e.g. 1-2 days
            $table->boolean('is_active')->default(true);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('delivery_zones');
    }
};
