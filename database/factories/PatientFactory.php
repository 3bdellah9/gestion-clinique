<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Patient>
 */
class PatientFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nom' => $this->faker->lastName(),
            'prenom' => $this->faker->firstName(),
            'date_naissance' => $this->faker->date('Y-m-d', '-18 years'), // Marda kbar mn 18 ans
            'telephone' => $this->faker->phoneNumber(),
            'num_assurance' => $this->faker->unique()->bothify('??-#####'), // Matalan: CN-12345
        ];
    }
}
