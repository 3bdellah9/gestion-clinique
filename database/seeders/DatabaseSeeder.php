<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Specialite;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
{
    $roles = ['admin', 'accueil', 'medecin', 'infirmier', 'comptable', 'direction'];    
    foreach ($roles as $role) {
        \App\Models\User::factory()->create([
            'name' => ucfirst($role) . ' User',
            'email' => $role . '@gmail.com',
            'password' => bcrypt('password'), 
            'role' => $role]);}
    Specialite::factory()->count(10)->create();

    \App\Models\Patient::factory(50)->create();     
    \App\Models\Medecin::factory(10)->create();    
    \App\Models\Rendezvous::factory(30)->create(); 
    \App\Models\Consultation::factory(100)->create();
}}
