<?php

namespace App\Carriers;

use App\Models\Shipment;

/**
 * Contract every carrier integration implements.
 * Phase 1 ships one implementation: MockCarrierAdapter (sandbox).
 */
interface CarrierAdapter
{
    /** Check that the credentials work against the carrier (sandbox or live). */
    public function testConnection(array $credentials): bool;

    /** Register a shipment with the carrier and return its identifiers. */
    public function createShipment(array $credentials, Shipment $shipment): CarrierShipmentResult;

    /** Carrier-issued label bytes (PDF), or null to use the platform-generated label. */
    public function fetchLabel(array $credentials, string $carrierReference): ?string;
}
