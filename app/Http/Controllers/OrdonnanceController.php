<?php

namespace App\Http\Controllers;

use App\Models\Ordonnance;
use App\Models\Consultation;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrdonnanceController extends Controller
{
    public function index()
    {
        return Inertia::render('Ordonnances/Index', [
            'ordonnances' => Ordonnance::with('consultation.rendezvous.patient')->latest()->get(),
            'consultations' => Consultation::with('rendezvous.patient')->latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'consultation_id' => 'required|exists:consultations,id',
            'medicaments' => 'required|string', 
            'instructions' => 'nullable|string', 
        ]);

        Ordonnance::create($validated);
        return redirect()->back()->with('message', 'Ordonnance générée !');
    }
}