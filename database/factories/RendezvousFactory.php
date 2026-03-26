<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Rendezvous>
 */
class RendezvousFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            //
            'patient_id' => \App\Models\Patient::all()->random()->id,
    'medecin_id' => \App\Models\Medecin::all()->random()->id,
    'date_rdv' => $this->faker->dateTimeBetween('-1 month', '+1 month'),
    'statut' => $this->faker->randomElement(['en attente', 'confirmé']),
        ];
    }
}
