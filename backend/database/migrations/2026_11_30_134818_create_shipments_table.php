<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('shipments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('carrier_id')->constrained();
            $table->string('reference')->unique(); // platform reference e.g. SHN-000001
            $table->string('tracking_number')->nullable();
            $table->string('carrier_reference')->nullable();
            $table->string('recipient_name');
            $table->string('recipient_phone');
            $table->string('recipient_city');
            $table->string('recipient_address');
            $table->decimal('weight_kg', 8, 2);
            $table->string('description')->nullable();
            $table->string('status')->default('created');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('shipments');
    }
};
