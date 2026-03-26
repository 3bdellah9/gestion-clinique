<?php

namespace App\Http\Controllers;

use App\Models\Facture;
use App\Models\Consultation;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class FactureController extends Controller
{
    public function index()
    {
        return Inertia::render('Factures/Index', [
            'factures' => Facture::with('consultation.rendezvous.patient')->latest()->get(),
            'consultations' => Consultation::with('rendezvous.patient')->whereDoesntHave('facture')->get()
        ]);
    }

    public function store(Request $request)
    {
        $consultation = Consultation::findOrFail($request->consultation_id);

        Facture::create([
            'consultation_id' => $consultation->id,
            'numero_facture' => 'FAC-' . strtoupper(Str::random(6)),
            'montant_total' => $consultation->prix,
            'statut_paiement' => 'en attente',
        ]);

        return redirect()->back()->with('message', 'Facture générée !');
    }

    public function update(Request $request, Facture $facture)
    {
        $facture->update(['statut_paiement' => 'payé']);
        return redirect()->back()->with('message', 'Paiement confirmé !');
    }
}
