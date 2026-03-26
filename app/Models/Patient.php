<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Patient extends Model
{
    use HasFactory;
    protected $fillable = [
        'nom',
        'prenom',
        'date_naissance',
        'telephone',
        'num_assurance',
    ];
    public function rendezvouses(): HasMany
{
    return $this->hasMany(RendezVous::class);
    
}
}
