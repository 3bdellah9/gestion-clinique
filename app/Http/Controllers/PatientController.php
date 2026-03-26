<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PatientController extends Controller
{
    public function create()
{
    if (!in_array(auth()->user()->role, ['admin', 'accueil'])) {
        abort(403, 'Action non autorisée. Seul le personnel de l\'accueil peut ajouter des patients.');
    }

    return Inertia::render('Patients/Create');
}

    public function index()
{
    $patients = Patient::latest()->get();
    return Inertia::render('Patients/Index', [
        'patients' => $patients
    ]);
}
    public function store(Request $request)
    {
        if (!in_array(auth()->user()->role, ['admin', 'accueil'])) {
        abort(403);
    }
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'date_naissance' => 'required|date',
            'telephone' => 'required|string|max:20',
            'num_assurance' => 'nullable|string|max:50',
        ]);

        Patient::create($validated);

        return redirect()->route('dashboard')->with('message', 'Patient ajouté avec succès !');
    }
    public function edit(Patient $patient)
{
    return Inertia::render('Patients/Edit', [
        'patient' => $patient
    ]);
}

public function update(Request $request, Patient $patient)
{
    $validated = $request->validate([
        'nom' => 'required|string|max:255',
        'prenom' => 'required|string|max:255',
        'date_naissance' => 'required|date',
        'telephone' => 'required|string|max:20',
        'num_assurance' => 'nullable|string|max:50',
    ]);

    $patient->update($validated);

    return redirect()->route('patients.index')->with('message', 'Patient mis à jour !');
}
public function show($id)
{
    $patient = Patient::with('rendezvouses')->findOrFail($id);
    
    return Inertia::render('Patients/Show', [
        'patient' => $patient
    ]);
}

public function destroy(Patient $patient)
{
    $patient->delete();
    return redirect()->route('patients.index')->with('message', 'Patient supprimé !');
}
}
