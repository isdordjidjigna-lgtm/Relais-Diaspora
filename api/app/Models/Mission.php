<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Mission extends Model
{
    protected $fillable = [
        'request_id',
        'offer_id',
        'client_id',
        'intervenant_id',
        'statut',
        'code_remise_hash',
        'code_remise_expires_at',
        'code_remise_utilise_at',
    ];

    protected $casts = [
        'code_remise_expires_at' => 'datetime',
        'code_remise_utilise_at' => 'datetime',
    ];

    // Relation : Une mission appartient à une demande
    public function request()
    {
        return $this->belongsTo(Request::class);
    }

    // Relation : Une mission appartient à un intervenant
    public function intervenant()
    {
        return $this->belongsTo(Intervenant::class);
    }

    // Relation : Une mission a plusieurs étapes
    public function steps()
    {
        return $this->hasMany(MissionStep::class);
    }
}
