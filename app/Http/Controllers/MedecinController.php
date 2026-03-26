<?php

namespace App\Http\Controllers;

use App\Models\Medecin;
use App\Models\Specialite;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MedecinController extends Controller
{
    public function index()
    {
        // 1. Check role (S-7e7t had l-ligne)
        if (!in_array(auth()->user()->role, ['admin', 'medecin'])) {
            abort(403, 'Action non autorisée.');
        }

        return Inertia::render('Medecins/Index', [
            // 2. "with('specialite')" bach n-jbdou smit l-specialite m3a l-medecin
            'medecins' => Medecin::with('specialite')->latest()->get(),
            // 3. DAROURI t-sift hadi bach t-khdem l-page Index
            'specialites' => Specialite::all() 
        ]);
    }

    public function store(Request $request)
    {
        if (auth()->user()->role !== 'admin') {
            abort(403);
        }

        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'specialite_id' => 'required|exists:specialites,id', // Se77e7t hadi
            'telephone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255', 
        ]);
        
        Medecin::create($validated);

        return redirect()->back()->with('message', 'Médecin ajouté avec succès !');
    }
}