<?php

namespace Database\Seeders;

use App\Models\Intervenant;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Remplit la base de données avec des données de démonstration.
     */
    public function run(): void
    {
        // 1. Créer un client
        $client = User::create([
            'name' => 'Akouvi',
            'display_name' => 'Akouvi',
            'email' => 'akouvi@example.com',
            'phone' => '90123456',
            'password' => Hash::make('password123'),
            'role' => 'client',
            'statut_validation' => 'valide',
        ]);

        // 2. Créer un intervenant validé
        $intervenantUser = User::create([
            'name' => 'Koffi',
            'display_name' => 'Koffi',
            'email' => 'koffi@example.com',
            'phone' => '90123457',
            'password' => Hash::make('password'),
            'role' => 'intervenant',
            'statut_validation' => 'valide',
        ]);

        // Créer son profil intervenant
        Intervenant::create([
            'user_id' => $intervenantUser->id,
            'type_intervenant' => 'livreur',
            'zone_geographique' => 'Lome',
        ]);

        // 3. Créer un responsable
        User::create([
            'name' => 'Responsable',
            'display_name' => 'Responsable',
            'email' => 'responsable@example.com',
            'phone' => '90123458',
            'password' => Hash::make('password'),
            'role' => 'responsable',
            'statut_validation' => 'valide',
        ]);
    }
}
