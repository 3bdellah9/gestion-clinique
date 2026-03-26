<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Facture extends Model
{
    protected $fillable = ['consultation_id', 'numero_facture', 'montant_total', 'statut_paiement'];

    public function consultation() {
        return $this->belongsTo(Consultation::class);
    }
}
