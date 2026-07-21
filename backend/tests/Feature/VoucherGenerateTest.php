<?php

namespace Tests\Feature;

use App\Models\Voucher;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class VoucherGenerateTest extends TestCase
{
    use RefreshDatabase;

    public function test_successfully_generates_vouchers_and_persists_to_database(): void
    {
        $payload = [
            'name' => 'Sarah',
            'id' => '98123',
            'flightNumber' => 'ID102',
            'date' => '2025-07-12',
            'aircraft' => 'Airbus 320',
        ];

        $response = $this->postJson('/api/generate', $payload);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'success',
                'seats',
            ])
            ->assertJson([
                'success' => true,
            ]);

        $responseData = $response->json();
        $this->assertCount(3, $responseData['seats']);
        $this->assertCount(3, array_unique($responseData['seats']));

        $this->assertDatabaseHas('vouchers', [
            'crew_name' => 'Sarah',
            'crew_id' => '98123',
            'flight_number' => 'ID102',
            'flight_date' => '2025-07-12',
            'aircraft_type' => 'Airbus 320',
            'seat1' => $responseData['seats'][0],
            'seat2' => $responseData['seats'][1],
            'seat3' => $responseData['seats'][2],
        ]);
    }

    public function test_prevents_duplicate_voucher_generation_for_same_flight_and_date(): void
    {
        Voucher::create([
            'crew_name' => 'John',
            'crew_id' => '001',
            'flight_number' => 'GA102',
            'flight_date' => '2025-07-12',
            'aircraft_type' => 'ATR',
            'seat1' => '1A',
            'seat2' => '1C',
            'seat3' => '1D',
        ]);

        $payload = [
            'name' => 'Sarah',
            'id' => '98123',
            'flightNumber' => 'GA102',
            'date' => '2025-07-12',
            'aircraft' => 'ATR',
        ];

        $response = $this->postJson('/api/generate', $payload);

        $response->assertStatus(422)
            ->assertJson([
                'message' => 'Vouchers have already been generated for this flight and date.',
            ]);
    }

    public function test_validates_required_fields_and_aircraft_type(): void
    {
        $response = $this->postJson('/api/generate', [
            'aircraft' => 'Invalid Aircraft',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'id', 'flightNumber', 'date', 'aircraft']);
    }

    public function test_atr_aircraft_seat_constraints(): void
    {
        $payload = [
            'name' => 'Alex',
            'id' => '777',
            'flightNumber' => 'ATR99',
            'date' => '2025-08-01',
            'aircraft' => 'ATR',
        ];

        $response = $this->postJson('/api/generate', $payload);

        $response->assertStatus(201);

        $seats = $response->json('seats');
        $validLetters = ['A', 'C', 'D', 'F'];

        foreach ($seats as $seat) {
            $row = (int) substr($seat, 0, -1);
            $letter = substr($seat, -1);

            $this->assertGreaterThanOrEqual(1, $row);
            $this->assertLessThanOrEqual(18, $row);
            $this->assertContains($letter, $validLetters);
            $this->assertNotEquals('B', $letter);
            $this->assertNotEquals('E', $letter);
        }
    }
}
