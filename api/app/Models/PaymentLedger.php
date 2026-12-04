<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PaymentLedger extends Model
{
    // On force le nom de la table (car la migration utilise le singulier)
    protected $table = 'payment_ledger';

    // Journal immuable : pas de updated_at
    public $timestamps = false;

    protected $fillable = [
        'payment_id',
        'type_ecriture',
        'montant',
        'sens',
        'reference',
        'metadonnees',
    ];

    protected $casts = [
        'metadonnees' => 'array',
        'created_at' => 'datetime',
    ];

    public function payment()
    {
        return $this->belongsTo(Payment::class);
    }
}
