<?php

namespace Tests\Feature;

use App\Models\Carrier;
use App\Models\ContactMessage;
use App\Models\Shipment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PublicPagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_contact_form_stores_message(): void
    {
        $this->postJson('/api/contact', [
            'name' => 'Sara', 'contact' => 'sara@x.test', 'topic' => 'merchant',
            'message' => 'I would like to know more about carriers.',
        ])->assertCreated();

        $this->assertSame(1, ContactMessage::count());
    }

    public function test_contact_form_validates_input(): void
    {
        $this->postJson('/api/contact', ['name' => 'x'])->assertStatus(422);
        $this->postJson('/api/contact', ['name' => 'x', 'contact' => 'y', 'message' => 'short'])->assertStatus(422);
    }

    public function test_tracking_exposes_status_but_not_recipient_details(): void
    {
        $user = User::create(['name' => 'M', 'email' => 'm@x.test', 'password' => 'password']);
        $carrier = Carrier::create(['name' => 'Mock', 'driver' => 'mock', 'credentials' => ['api_key' => 'sandbox_1'],
            'is_active' => true, 'last_test_ok' => true]);
        Shipment::create([
            'user_id' => $user->id, 'carrier_id' => $carrier->id, 'reference' => 'SHN-000001',
            'tracking_number' => 'MOCK123', 'recipient_name' => 'Secret Name', 'recipient_phone' => '+96550000000',
            'recipient_city' => 'Kuwait City', 'recipient_address' => 'Secret street', 'weight_kg' => 1, 'status' => 'in_transit',
        ]);

        $res = $this->getJson('/api/track/MOCK123')->assertOk()->assertJsonPath('status', 'in_transit');
        $this->assertStringNotContainsString('Secret', $res->getContent());
        $this->getJson('/api/track/NOPE')->assertNotFound();
    }
}
