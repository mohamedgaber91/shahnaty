<?php

namespace App\Carriers;

use App\Models\Shipment;

/**
 * MOCK. No network calls. Stands in for the real carrier until the owner
 * chooses one and provides API credentials.
 * Connection test passes only when credentials['api_key'] starts with "sandbox_".
 */
class MockCarrierAdapter implements CarrierAdapter
{
    public function testConnection(array $credentials): bool
    {
        return str_starts_with((string) ($credentials['api_key'] ?? ''), 'sandbox_');
    }

    public function createShipment(array $credentials, Shipment $shipment): CarrierShipmentResult
    {
        if (! $this->testConnection($credentials)) {
            throw new CarrierException('Carrier rejected the credentials.');
        }

        return new CarrierShipmentResult(
            trackingNumber: 'MOCK'.str_pad((string) $shipment->id, 8, '0', STR_PAD_LEFT),
            carrierReference: 'mock-'.bin2hex(random_bytes(4)),
        );
    }

    public function fetchLabel(array $credentials, string $carrierReference): ?string
    {
        return null; // the mock has no carrier label, the platform label is used
    }
}
