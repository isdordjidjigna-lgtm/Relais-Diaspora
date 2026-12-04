<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Dispute extends Model
{
    protected $fillable = [
        'payment_id',
        'ouvert_par',
        'motif',
        'statut',
        'decision',
        'decide_par',
        'decide_at',
    ];

    protected $casts = [
        'decide_at' => 'datetime',
    ];

    public function payment()
    {
        return $this->belongsTo(Payment::class);
    }
}
