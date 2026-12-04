<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MissionStep extends Model
{
    // On désactive les timestamps automatiques car ce journal est immuable
    public $timestamps = false;

    // Les champs qu'on peut remplir
    protected $fillable = [
        'mission_id',
        'libelle',
        'description',
        'preuve_path',
        'preuve_mime',
        'preuve_taille',
        'created_by',
    ];

    // On dit à Laravel que 'created_at' est une date
    protected $casts = [
        'created_at' => 'datetime',
    ];

    // Relation : Une étape appartient à une mission
    public function mission()
    {
        return $this->belongsTo(Mission::class);
    }
}
