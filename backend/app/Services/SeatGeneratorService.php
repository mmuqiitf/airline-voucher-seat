<?php

namespace App\Services;

use InvalidArgumentException;

class SeatGeneratorService
{
    /**
     * Aircraft configuration maps.
     *
     * @var array<string, array{rows: int, seats: array<int, string>}>
     */
    protected array $aircraftLayouts = [
        'ATR' => [
            'rows' => 18,
            'seats' => ['A', 'C', 'D', 'F'],
        ],
        'Airbus 320' => [
            'rows' => 32,
            'seats' => ['A', 'B', 'C', 'D', 'E', 'F'],
        ],
        'Boeing 737 Max' => [
            'rows' => 32,
            'seats' => ['A', 'B', 'C', 'D', 'E', 'F'],
        ],
    ];

    /**
     * Generate n random unique seat numbers for the given aircraft type.
     *
     * @return array<int, string>
     *
     * @throws InvalidArgumentException
     */
    public function generateSeats(string $aircraftType, int $count = 3): array
    {
        if (! isset($this->aircraftLayouts[$aircraftType])) {
            throw new InvalidArgumentException("Unsupported aircraft type: {$aircraftType}");
        }

        $layout = $this->aircraftLayouts[$aircraftType];
        $allSeats = [];

        for ($row = 1; $row <= $layout['rows']; $row++) {
            foreach ($layout['seats'] as $seatLetter) {
                $allSeats[] = "{$row}{$seatLetter}";
            }
        }

        if (count($allSeats) < $count) {
            throw new InvalidArgumentException("Requested seat count ({$count}) exceeds aircraft capacity.");
        }

        shuffle($allSeats);

        return array_slice($allSeats, 0, $count);
    }
}
