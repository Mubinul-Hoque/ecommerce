<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DeliveryZone;
use Illuminate\Http\Request;

class AdminDeliveryZoneController extends Controller
{
    /**
     * List all delivery zones (admin view with full details).
     */
    public function index()
    {
        $zones = DeliveryZone::orderBy('sort_order')->orderBy('id')->get();
        return response()->json(['success' => true, 'data' => $zones]);
    }

    /**
     * Create a new delivery zone.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'zone_name'      => 'required|string|max:100',
            'districts'      => 'required|array|min:1',
            'districts.*'    => 'required|string|max:100',
            'charge'         => 'required|numeric|min:0',
            'estimated_days' => 'sometimes|integer|min:1|max:30',
            'sort_order'     => 'sometimes|integer|min:0',
            'is_active'      => 'sometimes|boolean',
        ]);

        $zone = DeliveryZone::create($data);

        return response()->json([
            'success' => true,
            'message' => "Delivery zone \"{$zone->zone_name}\" created successfully.",
            'data'    => $zone,
        ], 201);
    }

    /**
     * Get a single delivery zone.
     */
    public function show(DeliveryZone $deliveryZone)
    {
        return response()->json(['success' => true, 'data' => $deliveryZone]);
    }

    /**
     * Update an existing delivery zone (charge, districts, name, status).
     */
    public function update(Request $request, DeliveryZone $deliveryZone)
    {
        $data = $request->validate([
            'zone_name'      => 'sometimes|string|max:100',
            'districts'      => 'sometimes|array|min:1',
            'districts.*'    => 'required_with:districts|string|max:100',
            'charge'         => 'sometimes|numeric|min:0',
            'estimated_days' => 'sometimes|integer|min:1|max:30',
            'sort_order'     => 'sometimes|integer|min:0',
            'is_active'      => 'sometimes|boolean',
        ]);

        $deliveryZone->update($data);

        return response()->json([
            'success' => true,
            'message' => "Delivery zone \"{$deliveryZone->zone_name}\" updated successfully.",
            'data'    => $deliveryZone->fresh(),
        ]);
    }

    /**
     * Delete a delivery zone.
     */
    public function destroy(DeliveryZone $deliveryZone)
    {
        $name = $deliveryZone->zone_name;
        $deliveryZone->delete();
        return response()->json([
            'success' => true,
            'message' => "Delivery zone \"{$name}\" deleted successfully.",
        ]);
    }

    /**
     * Quick update just the charge amount for a zone.
     */
    public function updateCharge(Request $request, DeliveryZone $deliveryZone)
    {
        $request->validate(['charge' => 'required|numeric|min:0']);
        $deliveryZone->update(['charge' => $request->charge]);
        return response()->json([
            'success' => true,
            'message' => "Charge updated to ৳{$request->charge} for \"{$deliveryZone->zone_name}\".",
            'data'    => $deliveryZone->fresh(),
        ]);
    }
}
