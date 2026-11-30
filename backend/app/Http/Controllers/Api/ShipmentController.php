<?php

namespace App\Http\Controllers\Api;

use App\Carriers\CarrierException;
use App\Carriers\CarrierRegistry;
use App\Http\Controllers\Controller;
use App\Models\Carrier;
use App\Models\Shipment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/** Merchant-facing. Each merchant only sees their own shipments. */
class ShipmentController extends Controller
{
    public function index(Request $request)
    {
        return $request->user()->shipments()->latest('id')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'recipient_name' => 'required|string|max:120',
            'recipient_phone' => 'required|string|max:30',
            'recipient_city' => 'required|string|max:80',
            'recipient_address' => 'required|string|max:255',
            'weight_kg' => 'required|numeric|min:0.01|max:1000',
            'description' => 'nullable|string|max:190',
        ]);

        $carrier = Carrier::ready();
        if (! $carrier) {
            return response()->json(['message' => 'No shipping carrier is connected yet.'], 409);
        }

        try {
            $shipment = DB::transaction(function () use ($request, $carrier, $data) {
                $shipment = $request->user()->shipments()->create($data + [
                    'carrier_id' => $carrier->id,
                    'status' => 'created',
                    'reference' => 'TMP-'.bin2hex(random_bytes(6)),
                ]);
                $shipment->reference = 'SHN-'.str_pad((string) $shipment->id, 6, '0', STR_PAD_LEFT);

                $result = CarrierRegistry::make($carrier->driver)
                    ->createShipment($carrier->credentials ?? [], $shipment);
                $shipment->tracking_number = $result->trackingNumber;
                $shipment->carrier_reference = $result->carrierReference;
                $shipment->save();

                return $shipment;
            });
        } catch (CarrierException $e) {
            return response()->json(['message' => 'The carrier could not create the shipment: '.$e->getMessage()], 502);
        }

        return response()->json($shipment, 201);
    }

    public function show(Request $request, Shipment $shipment)
    {
        $this->authorizeOwner($request, $shipment);

        return $shipment->load('carrier:id,name');
    }

    public function label(Request $request, Shipment $shipment)
    {
        $this->authorizeOwner($request, $shipment);
        $shipment->load('carrier', 'user.profile');

        $carrierLabel = CarrierRegistry::make($shipment->carrier->driver)
            ->fetchLabel($shipment->carrier->credentials ?? [], $shipment->carrier_reference);
        if ($carrierLabel !== null) {
            return response($carrierLabel, 200, ['Content-Type' => 'application/pdf']);
        }

        return response()->view('label', ['s' => $shipment])->header('Content-Type', 'text/html; charset=utf-8');
    }

    private function authorizeOwner(Request $request, Shipment $shipment): void
    {
        abort_unless($shipment->user_id === $request->user()->id, 404);
    }
}
