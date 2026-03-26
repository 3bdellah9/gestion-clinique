<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Medecin>
 */
class MedecinFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
    'nom' => $this->faker->name('male'|'female'),
    'specialite_id' => \App\Models\Specialite::all()->random()->id,
    'telephone' => $this->faker->phoneNumber(),
    'email' => $this->faker->unique()->safeEmail(),
    'user_id' => \App\Models\User::factory()->create(['role' => 'medecin'])->id,
];
    }
}
