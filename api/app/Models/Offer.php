<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Offer extends Model
{
    // Les champs qu'on peut remplir lors de la création
    protected $fillable = [
        'request_id',
        'intervenant_id',
        'prix',
        'delai',
        'statut',
        'message',
    ];

    // On s'assure que 'delai' est traité comme une date
    protected $casts = [
        'delai' => 'datetime',
    ];

    // Relation : Une offre appartient à une demande
    public function request()
    {
        return $this->belongsTo(Request::class);
    }

    // Relation : Une offre appartient à un intervenant
    public function intervenant()
    {
        return $this->belongsTo(Intervenant::class);
    }
}
