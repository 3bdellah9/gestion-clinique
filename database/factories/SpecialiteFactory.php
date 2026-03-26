<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Specialite>
 */
class SpecialiteFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $specialites = [
        'Généraliste', 'Cardiologue', 'Pédiatre', 'Gynécologue', 
        'Ophtalmologue', 'Dermatologue', 'Psychiatre', 'Radiologue',
        'Orthopédiste', 'Neurologue', 'Gastrologue', 'Urologue'
    ];
        return [
            //
            'nom' => $this->faker->unique()->randomElement($specialites),
        ];
    }
}
