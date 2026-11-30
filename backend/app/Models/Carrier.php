<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Carrier extends Model
{
    protected $guarded = [];
    protected $hidden = ['credentials'];

    protected function casts(): array
    {
        return [
            'credentials' => 'encrypted:array',
            'is_active' => 'boolean',
            'last_test_ok' => 'boolean',
            'last_tested_at' => 'datetime',
        ];
    }

    /** The single carrier used in Phase 1, if it is ready to take shipments. */
    public static function ready(): ?self
    {
        return static::where('is_active', true)->where('last_test_ok', true)->first();
    }
}
