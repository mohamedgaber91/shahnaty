<?php

namespace Tests\Feature;

use App\Models\Carrier;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class Phase1Test extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        return User::create(['name' => 'A', 'email' => 'a@x.test', 'password' => 'password', 'role' => 'admin']);
    }

    private function merchant(string $email = 'm@x.test'): User
    {
        $u = User::create(['name' => 'M', 'email' => $email, 'password' => 'password']);
        $u->profile()->create(['store_name' => 'Shop', 'phone' => '+96550000000']);

        return $u;
    }

    private function readyCarrier(): void
    {
        Carrier::create(['name' => 'Mock', 'driver' => 'mock', 'credentials' => ['api_key' => 'sandbox_1'],
            'is_active' => true, 'last_test_ok' => true]);
    }

    private array $shipment = [
        'recipient_name' => 'Ali', 'recipient_phone' => '+96555555555', 'recipient_city' => 'Kuwait City',
        'recipient_address' => 'Block 1, Street 2', 'weight_kg' => 1.5,
    ];

    public function test_merchant_can_register_login_and_get_profile(): void
    {
        $this->postJson('/api/register', [
            'name' => 'Sara', 'email' => 's@x.test', 'password' => 'secret123',
            'store_name' => 'Sara Store', 'phone' => '+96511111111',
        ])->assertCreated()->assertJsonPath('user.profile.store_name', 'Sara Store')->assertJsonStructure(['token']);

        $this->postJson('/api/login', ['email' => 's@x.test', 'password' => 'secret123'])
            ->assertOk()->assertJsonPath('user.role', 'merchant');
        $this->postJson('/api/login', ['email' => 's@x.test', 'password' => 'wrong'])->assertStatus(422);
    }

    public function test_registration_validates_and_rejects_duplicates(): void
    {
        $this->postJson('/api/register', ['email' => 'bad'])->assertStatus(422);
        $this->merchant('dup@x.test');
        $this->postJson('/api/register', [
            'name' => 'X', 'email' => 'dup@x.test', 'password' => 'secret123', 'store_name' => 'S', 'phone' => '1',
        ])->assertStatus(422);
    }

    public function test_merchant_can_update_store_profile(): void
    {
        Sanctum::actingAs($this->merchant());
        $this->putJson('/api/profile', ['store_name' => 'New', 'phone' => '1', 'city' => 'Kuwait'])
            ->assertOk()->assertJsonPath('profile.city', 'Kuwait');
    }

    public function test_only_admin_can_manage_carrier(): void
    {
        Sanctum::actingAs($this->merchant());
        $this->getJson('/api/admin/carrier')->assertForbidden();
        $this->putJson('/api/admin/carrier', ['name' => 'C', 'driver' => 'mock', 'api_key' => 'sandbox_x'])->assertForbidden();
        $this->getJson('/api/admin/carrier')->assertForbidden();
    }

    public function test_admin_registers_carrier_and_connection_test(): void
    {
        Sanctum::actingAs($this->admin());
        $this->putJson('/api/admin/carrier', ['name' => 'Mock Express', 'driver' => 'mock', 'api_key' => 'bad'])
            ->assertOk()->assertJsonPath('carrier.is_active', false);
        $this->postJson('/api/admin/carrier/test')->assertStatus(422)->assertJsonPath('ok', false);

        $this->putJson('/api/admin/carrier', ['name' => 'Mock Express', 'driver' => 'mock', 'api_key' => 'sandbox_abc']);
        $this->postJson('/api/admin/carrier/test')->assertOk()->assertJsonPath('carrier.is_active', true);

        // credentials are never returned
        $this->getJson('/api/admin/carrier')->assertJsonMissingPath('carrier.credentials');
        $this->assertSame(1, Carrier::count());
    }

    public function test_unknown_driver_is_rejected(): void
    {
        Sanctum::actingAs($this->admin());
        $this->putJson('/api/admin/carrier', ['name' => 'C', 'driver' => 'dhl', 'api_key' => 'x'])->assertStatus(422);
    }

    public function test_cannot_ship_without_a_connected_carrier(): void
    {
        Sanctum::actingAs($this->merchant());
        $this->postJson('/api/shipments', $this->shipment)->assertStatus(409);
    }

    public function test_merchant_creates_manual_shipment_and_gets_label(): void
    {
        $this->readyCarrier();
        Sanctum::actingAs($this->merchant());

        $res = $this->postJson('/api/shipments', $this->shipment)->assertCreated();
        $res->assertJsonPath('status', 'created');
        $this->assertStringStartsWith('MOCK', $res->json('tracking_number'));
        $this->assertSame('SHN-'.str_pad((string) $res->json('id'), 6, '0', STR_PAD_LEFT), $res->json('reference'));

        $label = $this->get('/api/shipments/'.$res->json('id').'/label')->assertOk();
        $label->assertSee($res->json('tracking_number'))->assertSee('Ali')->assertSee('Shop');
    }

    public function test_shipment_validation(): void
    {
        $this->readyCarrier();
        Sanctum::actingAs($this->merchant());
        $this->postJson('/api/shipments', ['recipient_name' => 'x'])->assertStatus(422);
        $this->postJson('/api/shipments', ['weight_kg' => 0] + $this->shipment)->assertStatus(422);
    }

    public function test_merchants_cannot_see_each_others_shipments(): void
    {
        $this->readyCarrier();
        Sanctum::actingAs($this->merchant('a@x.test'));
        $id = $this->postJson('/api/shipments', $this->shipment)->json('id');

        Sanctum::actingAs($this->merchant('b@x.test'));
        $this->getJson("/api/shipments/$id")->assertNotFound();
        $this->get("/api/shipments/$id/label")->assertNotFound();
        $this->getJson('/api/shipments')->assertOk()->assertJsonCount(0);
    }

    public function test_changing_carrier_credentials_requires_new_test(): void
    {
        $this->readyCarrier();
        Sanctum::actingAs($this->admin());
        $this->putJson('/api/admin/carrier', ['name' => 'Mock', 'driver' => 'mock', 'api_key' => 'sandbox_new']);
        Sanctum::actingAs($this->merchant());
        $this->postJson('/api/shipments', $this->shipment)->assertStatus(409);
    }

    public function test_endpoints_require_auth(): void
    {
        $this->getJson('/api/shipments')->assertUnauthorized();
    }
}
