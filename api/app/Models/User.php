<?php

namespace App\Models;

// On importe le trait HasApiTokens pour que l'utilisateur puisse générer des tokens Sanctum
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    // HasApiTokens : permet de créer et valider les tokens
    // HasFactory : permet de créer des faux utilisateurs pour les tests
    // Notifiable : permet d'envoyer des notifications
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * Les attributs qui peuvent être remplis en masse.
     * C'est la sécurité de base pour éviter les injections de champs.
     */
    protected $fillable = [
        'name',
        'display_name',
        'email',
        'phone',
        'password',
        'role',
        'statut_validation',
    ];

    /**
     * Les attributs cachés lors de la sérialisation en JSON.
     * TRÈS IMPORTANT (CDC) : on ne veut jamais exposer le mot de passe,
     * l'email ou le téléphone en clair dans les réponses de l'API.
     */
    protected $hidden = [
        'password',
        'remember_token',
        'email',
        'phone',
    ];

    /**
     * Les attributs qui doivent être castés (convertis) automatiquement.
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    /**
     * Relation : Un utilisateur peut être un intervenant.
     * (Uniquement si son rôle est 'intervenant').
     */
    public function intervenant()
    {
        return $this->hasOne(Intervenant::class);
    }

    /**
     * Relation : Un utilisateur peut publier plusieurs demandes.
     */
    public function requests()
    {
        return $this->hasMany(Request::class, 'client_id');
    }
}
