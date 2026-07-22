<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class GenerateVoucherRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'id' => ['required', 'string', 'max:255'],
            'flightNumber' => ['required', 'string', 'max:255'],
            'date' => ['required', 'string', 'date_format:Y-m-d'],
            'aircraft' => ['required', 'string', Rule::in(['ATR', 'Airbus 320', 'Boeing 737 Max'])],
        ];
    }

    /**
     * Custom validation error messages.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Crew name is required.',
            'id.required' => 'Crew ID is required.',
            'flightNumber.required' => 'Flight number is required.',
            'date.required' => 'Flight date is required.',
            'aircraft.required' => 'Aircraft type is required.',
            'aircraft.in' => 'Selected aircraft type is invalid. Allowed: ATR, Airbus 320, Boeing 737 Max.',
        ];
    }
}
