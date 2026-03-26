<?php

namespace App\Http\Controllers;

use App\Models\Produit;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProduitController extends Controller
{
    public function index()
    {
        if (!in_array(auth()->user()->role, ['admin','direction'])) {
        abort(403, 'Accès réservé au service direction.');
    }

    return Inertia::render('Produits/Index', [
        'produits' => \App\Models\Produit::latest()->get()
    ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'categorie' => 'required|string',
            'quantite' => 'required|integer|min:0',
            'prix_achat' => 'nullable|numeric|min:0',
            'prix_unitaire' => 'nullable|numeric|min:0',
            'seuil_alerte' => 'nullable|integer|min:0',
            'description' => 'nullable|string',
        ]);

        Produit::create($validated);

        return redirect()->route('produits.index')->with('success', 'Produit ajouté au stock !');
    }
    public function update(Request $request, $id)
{
    $validated = $request->validate([
        'nom' => 'required|string|max:255',
        'categorie' => 'required|string',
        'quantite' => 'required|integer|min:0',
        'prix_achat' => 'nullable|numeric|min:0',
        'prix_unitaire' => 'nullable|numeric|min:0',
        'seuil_alerte' => 'nullable|integer|min:0',
        'description' => 'nullable|string',
    ]);

    $produit = Produit::findOrFail($id);
    $produit->update($validated);

    return redirect()->route('produits.index')->with('success', 'Produit mis à jour !');
}
    public function destroy($id)
    {
        Produit::findOrFail($id)->delete();
        return redirect()->route('produits.index');
    }
}
