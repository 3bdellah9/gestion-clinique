<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Produit extends Model
{
    use HasFactory;

    protected $fillable = [
        'nom', 
        'categorie', 
        'description', 
        'quantite', 
        'prix_achat', 
        'prix_unitaire', 
        'seuil_alerte'
    ];
}
