<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'mission_id',
        'sender_id',
        'contenu_original',
        'contenu_filtre',
        'flagged',
        'score_detection',
        'regles_declenchees',
    ];

    protected $casts = [
        'flagged' => 'boolean',
        'regles_declenchees' => 'array',
        'created_at' => 'datetime',
    ];

    // On cache le contenu original pour ne jamais l'exposer
    protected $hidden = [
        'contenu_original',
    ];

    public function mission()
    {
        return $this->belongsTo(Mission::class);
    }
}
