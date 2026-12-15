<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Intervenant extends Model
{
    protected $fillable = [
        'user_id',
        'type_intervenant',
        'zone_geographique',
        'note_moyenne',
        'nombre_missions',
    ];

    // Relation : Un intervenant appartient à un utilisateur
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
