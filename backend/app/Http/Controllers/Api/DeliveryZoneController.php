<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DeliveryZone;
use Illuminate\Http\Request;

class DeliveryZoneController extends Controller
{
    /**
     * Return all active delivery zones for use in the checkout district picker.
     * Public endpoint — no auth required.
     */
    public function index()
    {
        $zones = DeliveryZone::where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get(['id', 'zone_name', 'districts', 'charge', 'estimated_days']);

        return response()->json(['success' => true, 'data' => $zones]);
    }

    /**
     * Look up the charge for a specific district name.
     * GET /api/delivery-zones/rate?district=Dhaka
     */
    public function rate(Request $request)
    {
        $district = trim($request->get('district', ''));

        if (!$district) {
            return response()->json(['success' => false, 'message' => 'District is required'], 422);
        }

        $zones = DeliveryZone::where('is_active', true)->get();

        foreach ($zones as $zone) {
            $districts = array_map('strtolower', $zone->districts ?? []);
            if (in_array(strtolower($district), $districts)) {
                return response()->json([
                    'success'        => true,
                    'district'       => $district,
                    'zone_name'      => $zone->zone_name,
                    'charge'         => $zone->charge,
                    'estimated_days' => $zone->estimated_days,
                ]);
            }
        }

        // If district not found in any zone, return the most expensive zone charge as fallback
        $fallback = DeliveryZone::where('is_active', true)->orderBy('charge', 'desc')->first();
        return response()->json([
            'success'        => true,
            'district'       => $district,
            'zone_name'      => $fallback?->zone_name ?? 'Standard',
            'charge'         => $fallback?->charge ?? 120,
            'estimated_days' => $fallback?->estimated_days ?? 3,
            'fallback'       => true,
        ]);
    }
}
