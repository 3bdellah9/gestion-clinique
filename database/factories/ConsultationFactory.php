<?php

namespace Database\Factories;

use App\Models\Rendezvous; // <--- T-AKKED MN HADI! (Mach Database\Factories)
use App\Models\Consultation;
use Illuminate\Database\Eloquent\Factories\Factory;

class ConsultationFactory extends Factory
{
    protected $model = Consultation::class;

    public function definition(): array
    {
        // Kan-jbdou Rendezvous li deja f db
        $rdv = Rendezvous::inRandomOrder()->first();

        // Ila malqach rdv f db (khawya), i-creery wa7ed jdid
        if (!$rdv) {
            $rdv = Rendezvous::factory()->create();
        }

        return [
            'rendez_vous_id' => $rdv->id,
            'notes_medicales' => $this->faker->sentence(10),
            'prix' => $this->faker->randomElement([200, 300, 500]),
            'created_at' => $this->faker->dateTimeBetween('-6 months', 'now'),
        ];
    }
}