<?php

namespace App\Carriers;

final class CarrierShipmentResult
{
    public function __construct(
        public readonly string $trackingNumber,
        public readonly string $carrierReference,
    ) {}
}
