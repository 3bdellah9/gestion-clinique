<?php

namespace App\Http\Controllers;

use App\Models\Consultation;
use App\Models\RendezVous;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ConsultationController extends Controller
{
    public function index()
    {
        return Inertia::render('Consultations/Index', [
            'consultations' => Consultation::with('rendezvous.patient', 'rendezvous.medecin')->latest()->get(),
            'pending_rdv' => RendezVous::with('patient', 'medecin')->where('statut', 'confirmé')->get()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'rendez_vous_id' => 'required|exists:rendez_vouses,id',
            'notes_medicales' => 'required|string',
            'prix' => 'required|numeric',
        ]);

        Consultation::create($validated);
        $rdv = RendezVous::find($request->rendez_vous_id);
        $rdv->update(['statut' => 'terminé']);

        return redirect()->back()->with('message', 'Consultation enregistrée !');
    }
}