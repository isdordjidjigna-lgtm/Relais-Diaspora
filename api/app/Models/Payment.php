<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    protected $fillable = [
        'mission_id',
        'montant',
        'devise',
        'statut',
        'idempotency_key',
        'psp_ref',
        'psp_statut',
        'confirme_client_at',
        'confirme_intervenant_at',
        'cloture_at',
        'litige_ouvert_at',
        'litige_motif',
    ];

    protected $casts = [
        'confirme_client_at' => 'datetime',
        'confirme_intervenant_at' => 'datetime',
        'cloture_at' => 'datetime',
        'litige_ouvert_at' => 'datetime',
    ];

    public function mission()
    {
        return $this->belongsTo(Mission::class);
    }

    public function ledger()
    {
        return $this->hasMany(PaymentLedger::class);
    }

    public function dispute()
    {
        return $this->hasOne(Dispute::class);
    }
}
