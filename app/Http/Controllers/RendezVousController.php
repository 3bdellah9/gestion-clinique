<?php

namespace App\Http\Controllers;

use App\Models\RendezVous;
use App\Models\Patient;
use App\Models\Medecin;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RendezVousController extends Controller
{
    public function index()
    {
        if (!in_array(auth()->user()->role, ['admin', 'accueil'])) {
        abort(403, 'Action non autorisée. Seul le personnel de l\'accueil peut ajouter des patients.');
    }
        return Inertia::render('RendezVous/Index', [
            // "with" bach n-jibo smiyat d-l-mrid o t-tebib f-deqqa wa7da
            'appointments' => RendezVous::with(['patient', 'medecin.specialite'])->latest()->get(),
            'patients' => Patient::all(['id', 'nom', 'prenom']),
            'medecins' => Medecin::with('specialite:id,nom')->get(['id', 'nom', 'specialite_id']),
        ]);
    }

    public function store(Request $request)
    {
        if (!in_array(auth()->user()->role, ['admin', 'accueil'])) {
        abort(403);
    }
        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'medecin_id' => 'required|exists:medecins,id',
            'date_rdv' => 'required|date',
            'motif' => 'nullable|string',
            'statut' => 'required|in:en attente,confirmé,annulé,terminé',
        ]);

        RendezVous::create($validated);

        return redirect()->back()->with('message', 'Rendez-vous ajouté !');
    }
    public function updateStatus(Request $request, $id)
{
    $request->validate([
        'statut' => 'required|in:en attente,confirmé,annulé'
    ]);

    $rendezvou = \App\Models\RendezVous::findOrFail($id);

    $rendezvou->statut = $request->statut;
    $rendezvou->save();

    return back();
}
}