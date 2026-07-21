<?php

namespace Tests\Feature;

use App\Models\Voucher;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class VoucherCheckTest extends TestCase
{
    use RefreshDatabase;

    public function test_check_returns_false_when_no_voucher_exists_for_flight_and_date(): void
    {
        $response = $this->postJson('/api/check', [
            'flightNumber' => 'GA102',
            'date' => '2025-07-12',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'exists' => false,
            ]);
    }

    public function test_check_returns_true_when_voucher_exists_for_flight_and_date(): void
    {
        Voucher::create([
            'crew_name' => 'Sarah',
            'crew_id' => '98123',
            'flight_number' => 'GA102',
            'flight_date' => '2025-07-12',
            'aircraft_type' => 'Airbus 320',
            'seat1' => '3B',
            'seat2' => '7C',
            'seat3' => '14D',
        ]);

        $response = $this->postJson('/api/check', [
            'flightNumber' => 'GA102',
            'date' => '2025-07-12',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'exists' => true,
            ]);
    }

    public function test_check_validates_required_fields(): void
    {
        $response = $this->postJson('/api/check', []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['flightNumber', 'date']);
    }
}
