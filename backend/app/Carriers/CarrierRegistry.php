<?php

namespace App\Carriers;

class CarrierRegistry
{
    /** driver key => adapter class. Add a real carrier here when it is built. */
    public const DRIVERS = [
        'mock' => MockCarrierAdapter::class,
    ];

    public static function make(string $driver): CarrierAdapter
    {
        $class = self::DRIVERS[$driver] ?? throw new CarrierException("Unknown carrier driver [$driver].");

        return new $class();
    }
}
