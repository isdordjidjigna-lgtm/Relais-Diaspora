<?php

use App\Services\DetectionService;
use Tests\TestCase;

class DetectionCorpusTest extends TestCase
{
    /**
     * Teste le moteur de détection sur le corpus de 60 messages.
     * Calcule le rappel et la précision.
     */
    public function test_detection_corpus_metrics(): void
    {
        $corpusPath = __DIR__ . '/detection-corpus.json';
        $corpus = json_decode(file_get_contents($corpusPath), true);
        $detector = new DetectionService();

        $vraisPositifs = 0;   // Messages à bloquer correctement bloqués
        $fauxPositifs = 0;    // Messages légitimes bloqués à tort
        $fauxNegatifs = 0;    // Messages à bloquer non bloqués
        $vraisNegatifs = 0;   // Messages légitimes non bloqués

        foreach ($corpus['messages'] as $message) {
            $analyse = $detector->analyze($message['texte']);
            $detecte = $analyse['flagged'];
            $attendu = $message['attendu'] === 'bloquer';

            if ($detecte && $attendu) {
                $vraisPositifs++;
            } elseif ($detecte && !$attendu) {
                $fauxPositifs++;
            } elseif (!$detecte && $attendu) {
                $fauxNegatifs++;
            } else {
                $vraisNegatifs++;
            }
        }

        // Calcul du rappel et de la précision
        $rappel = $vraisPositifs / ($vraisPositifs + $fauxNegatifs);
        $precision = $vraisPositifs / ($vraisPositifs + $fauxPositifs);

        // Affichage des résultats
        fwrite(STDERR, "\n=== RÉSULTATS DE LA DÉTECTION ===\n");
        fwrite(STDERR, "Vrais positifs : $vraisPositifs\n");
        fwrite(STDERR, "Faux positifs : $fauxPositifs\n");
        fwrite(STDERR, "Faux négatifs : $fauxNegatifs\n");
        fwrite(STDERR, "Vrais négatifs : $vraisNegatifs\n");
        fwrite(STDERR, "Rappel : " . round($rappel * 100, 2) . "%\n");
        fwrite(STDERR, "Précision : " . round($precision * 100, 2) . "%\n");
        fwrite(STDERR, "===================================\n\n");

        // Assertions (seuils du CDC)
        $this->assertGreaterThanOrEqual(0.90, $rappel, "Le rappel doit être ≥ 90%");
        $this->assertGreaterThanOrEqual(0.85, $precision, "La précision doit être ≥ 85%");
    }
}