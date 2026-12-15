<?php

namespace App\Services;

class DetectionService
{
    public function analyze(string $texte): array
    {
        $texteFiltre = $texte;
        $score = 0;
        $regles = [];

        // 1. Détection des emails
        if (preg_match('/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/', $texte, $matches)) {
            $score += 0.9;
            $regles[] = 'email_detected';
            $texteFiltre = preg_replace('/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/', '[EMAIL MASQUÉ]', $texteFiltre);
        }

        // 2. Détection des numéros de téléphone (tous formats)
        if (preg_match('/(?:\+?[\d\s\.\-]{8,15})/', $texte, $matches)) {
            $chiffres = preg_replace('/\D/', '', $matches[0]);
            if (strlen($chiffres) >= 8 && strlen($chiffres) <= 15) {
                $score += 0.8;
                $regles[] = 'phone_detected';
                $texteFiltre = preg_replace('/(?:\+?[\d\s\.\-]{8,15})/', '[NUMÉRO MASQUÉ]', $texteFiltre);
            }
        }

        // 3. Détection des mots-clés suspects (réseaux sociaux, contournement)
        $motsSuspects = [
            'whatsapp', 'facebook', 'instagram', 'telegram', 'snapchat', 'tiktok', 'linkedin',
            'numéro', 'telephone', 'appelle-moi', 'appelle moi', 'contacte-moi', 'contacte moi',
            'hors de l\'appli', 'hors de l\'application', 'email', 'mail', 'adresse mail',
            'pseudo', 'compte', 'responsable', 'ton numéro', 'mon numéro', 'donne-moi',
            'écris-moi', 'envoie-moi', 'retrouve-moi', 'trouve-moi',
        ];
        
        foreach ($motsSuspects as $mot) {
            if (stripos($texte, $mot) !== false) {
                $score += 0.5;
                $regles[] = 'keyword_' . $mot;
            }
        }

        // 4. Normalisation du score (max 1.0)
        $score = min(1.0, $score);

        return [
            'contenu_filtre' => $texteFiltre,
            'score_detection' => $score,
            'flagged' => $score >= 0.5,
            'regles_declenchees' => $regles,
        ];
    }
}