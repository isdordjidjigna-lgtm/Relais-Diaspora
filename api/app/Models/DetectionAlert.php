<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DetectionAlert extends Model
{
    // On désactive les timestamps (created_at est géré par la BDD)
    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'mission_id',
        'message_id',
        'type',
        'gravite',
        'statut',
        'traitee_par',
        'traitee_at',
    ];

    protected $casts = [
        'traitee_at' => 'datetime',
        'created_at' => 'datetime',
    ];

    // Relation : Une alerte appartient à un utilisateur
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relation : Une alerte est liée à une mission
    public function mission()
    {
        return $this->belongsTo(Mission::class);
    }

    // Relation : Une alerte est liée à un message
    public function message()
    {
        return $this->belongsTo(Message::class);
    }
}
