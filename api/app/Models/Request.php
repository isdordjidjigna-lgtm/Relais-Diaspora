<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Request extends Model
{
    protected $fillable = [
        'client_id',
        'type',
        'statut',
        'titre',
        'description',
        'payload',
        'adresse_masquee',
        'attribuee_at',
    ];

    // Casting du JSONB en tableau PHP
    protected $casts = [
        'payload' => 'array',
        'attribuee_at' => 'datetime',
    ];

    // Relation : Une demande appartient à un client
    public function client()
    {
        return $this->belongsTo(User::class, 'client_id');
    }

    // Relation : Une demande peut recevoir plusieurs offres
    public function offers()
    {
        return $this->hasMany(Offer::class, 'request_id');
    }
}
