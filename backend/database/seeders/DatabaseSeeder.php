<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /** Local demo accounts only. Change or remove before any real deployment. */
    public function run(): void
    {
        User::updateOrCreate(['email' => 'admin@shahnaty.test'], [
            'name' => 'Admin', 'password' => 'password', 'role' => 'admin',
        ]);
    }
}
