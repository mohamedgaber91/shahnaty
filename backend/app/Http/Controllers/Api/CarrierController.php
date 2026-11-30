<?php

namespace App\Http\Controllers\Api;

use App\Carriers\CarrierRegistry;
use App\Http\Controllers\Controller;
use App\Models\Carrier;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/** Admin only. Phase 1 has exactly one carrier record. */
class CarrierController extends Controller
{
    public function show()
    {
        return ['carrier' => $this->present(Carrier::first()), 'drivers' => array_keys(CarrierRegistry::DRIVERS)];
    }

    public function save(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:120',
            'driver' => ['required', Rule::in(array_keys(CarrierRegistry::DRIVERS))],
            'api_key' => 'required|string|max:255',
        ]);

        $carrier = Carrier::first() ?? new Carrier();
        $carrier->fill([
            'name' => $data['name'],
            'driver' => $data['driver'],
            'credentials' => ['api_key' => $data['api_key']],
            'is_active' => false,      // must pass a connection test again after any change
            'last_test_ok' => false,
            'last_tested_at' => null,
        ])->save();

        return ['carrier' => $this->present($carrier)];
    }

    public function test()
    {
        $carrier = Carrier::firstOrFail();
        $ok = CarrierRegistry::make($carrier->driver)->testConnection($carrier->credentials ?? []);
        $carrier->update([
            'last_tested_at' => now(),
            'last_test_ok' => $ok,
            'is_active' => $ok,
        ]);

        return response()->json(['ok' => $ok, 'carrier' => $this->present($carrier)], $ok ? 200 : 422);
    }

    private function present(?Carrier $c): ?array
    {
        return $c ? [
            'id' => $c->id,
            'name' => $c->name,
            'driver' => $c->driver,
            'is_active' => $c->is_active,
            'last_test_ok' => $c->last_test_ok,
            'last_tested_at' => $c->last_tested_at,
            'has_credentials' => ! empty($c->credentials),
        ] : null;
    }
}
