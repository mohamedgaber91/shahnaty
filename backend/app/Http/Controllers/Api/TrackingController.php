<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Shipment;

/** Public tracking lookup. Exposes status only, never recipient contact details. */
class TrackingController extends Controller
{
    public function show(string $trackingNumber)
    {
        $shipment = Shipment::where('tracking_number', $trackingNumber)->first();

        if (! $shipment) {
            return response()->json(['message' => 'Shipment not found.'], 404);
        }

        return [
            'tracking_number' => $shipment->tracking_number,
            'status' => $shipment->status,
            'recipient_city' => $shipment->recipient_city,
            'created_at' => $shipment->created_at,
            'updated_at' => $shipment->updated_at,
        ];
    }
}
