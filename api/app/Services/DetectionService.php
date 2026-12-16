<?php

namespace App\Services;

class DetectionService
{
    /**
     * Analyse un texte pour détecter des coordonnées (téléphone, email).
     * Retourne un tableau avec le texte filtré, le score et les alertes.
     */
    public function analyze(string $texte): array
    {
        $texteFiltre = $texte;
        $score = 0;
        $regles = [];

        // 1. Détection des numéros de téléphone (format simple)
        // Ex: 90 12 34 56, 90123456, +228 90 12 34 56
        if (preg_match('/(?:\+?[\d\s\.\-]{8,15})/', $texte, $matches)) {
            $score += 0.8;
            $regles[] = 'phone_detected';
            $texteFiltre = preg_replace('/(?:\+?[\d\s\.\-]{8,15})/', '[NUMÉRO MASQUÉ]', $texteFiltre);
        }

        // 2. Détection des emails
        if (preg_match('/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/', $texte, $matches)) {
            $score += 0.9;
            $regles[] = 'email_detected';
            $texteFiltre = preg_replace('/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/', '[EMAIL MASQUÉ]', $texteFiltre);
        }

        // 3. Détection des mots-clés suspects (WhatsApp, numéro, etc.)
        $motsSuspects = ['whatsapp', 'numéro', 'telephone', 'appelle-moi', 'hors de l\'appli'];
        foreach ($motsSuspects as $mot) {
            if (stripos($texte, $mot) !== false) {
                $score += 0.3;
                $regles[] = 'keyword_' . $mot;
            }
        }

        // 4. Normalisation du score (max 1.0)
        $score = min(1.0, $score);

        return [
            'contenu_filtre' => $texteFiltre,
            'score_detection' => $score,
            'flagged' => $score >= 0.5, // Si le score est élevé, on bloque
            'regles_declenchees' => $regles,
        ];
    }
}
