<?php

namespace App\Service;

use Doctrine\ORM\EntityManagerInterface;

class Graph1Service
{
    private EntityManagerInterface $entityManager;

    public function __construct(EntityManagerInterface $entityManager)
    {
        $this->entityManager = $entityManager;
    }

    /**
     * @param string $taxType Le type de taxe : 'cfe', 'fnb', 'fb', 'th'.
     * @param int $startYear L'année de début.
     * @param int $endYear L'année de fin.
     * @return array Un tableau des données formatées pour le graphe.
     */
    public function getTaxEvolution(string $taxType, int $startYear, int $endYear): array
    {
        // Liste des types de taxes valides
        $validTaxTypes = ['fnb', 'fb', 'th', 'cfe'];

        if (!in_array($taxType, $validTaxTypes, true)) {
            throw new \InvalidArgumentException("Invalid tax type: $taxType");
        }

        // Récupérer les données pour chaque région et année
        $query = $this->entityManager->createQuery(
            'SELECT f.regionName AS region,
                    f.year AS year,
                    SUM(f.'.$taxType.'Taux) AS totalRegionTaux,
                    COUNT(f.'.$taxType.'Taux) AS countTaux
             FROM App\Entity\FiscalData f
             WHERE f.year BETWEEN :startYear AND :endYear
             GROUP BY f.regionName, f.year
             ORDER BY f.regionName, f.year'
        )
        ->setParameter('startYear', $startYear)
        ->setParameter('endYear', $endYear);

        $results = $query->getResult();

        // Transformer les résultats en structure formatée pour le graphe
        $dataByRegion = [];
        foreach ($results as $result) {
            $region = $result['region'];
            $year = $result['year'];
            $totalRegionTaux = $result['totalRegionTaux'];
            $countTaux = $result['countTaux'];

            // Calcul du taux moyen pour l'année et la région
            $avgRate = $countTaux > 0 ? $totalRegionTaux / $countTaux : 0.0;

            // Arrondir le taux moyen à 2 décimales
            $avgRate = round($avgRate, 2);

            // Ajouter les données pour chaque région et chaque année
            if (!isset($dataByRegion[$region])) {
                $dataByRegion[$region] = [];
            }

            $dataByRegion[$region][] = [
                'year' => $year,
                'rate' => $avgRate,
            ];
        }

        // Structurer les données pour la sortie finale
        $chartData = [];
        foreach ($dataByRegion as $regionName => $values) {
            $chartData[] = [
                'region' => $regionName,
                'values' => $values,
            ];
        }

        return $chartData;
    }
}
