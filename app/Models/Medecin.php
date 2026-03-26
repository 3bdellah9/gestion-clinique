<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Medecin extends Model
{
    use HasFactory;

    protected $fillable = [
        'nom', 
        'specialite', 
        'telephone', 
        'email', 
        'user_id'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function rendezvouses(): HasMany
    {
        return $this->hasMany(RendezVous::class);
    }
    public function specialite() 
    {
        return $this->belongsTo(Specialite::class, 'specialite_id');
    }
}