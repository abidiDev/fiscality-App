<?php

namespace App\Service;

use Doctrine\ORM\EntityManagerInterface;

class Graph3Service
{
    private EntityManagerInterface $entityManager;

    public function __construct(EntityManagerInterface $entityManager)
    {
        $this->entityManager = $entityManager;
    }

    public function getTaxByRegion(string $taxType, int $year): array
    {
        // Liste des types de taxes valides
        $validTaxTypes = ['fnb', 'fb', 'th', 'cfe'];

        if (!in_array($taxType, $validTaxTypes, true)) {
            throw new \InvalidArgumentException("Invalid tax type: $taxType");
        }

        // Étape 1 : Obtenez la somme totale des taux de toutes les communes
        $totalTauxQuery = $this->entityManager->createQuery(
            'SELECT SUM(f.'.$taxType.'Taux) AS totalTaux
             FROM App\Entity\FiscalData f
             WHERE f.year = :year'
        )->setParameter('year', $year);

        $totalTaux = $totalTauxQuery->getSingleScalarResult();

        if ($totalTaux == 0) {
            throw new \InvalidArgumentException("Total tax rate for year $year is zero, cannot calculate percentages.");
        }

        // Étape 2 : Obtenez les taux par région
        $query = $this->entityManager->createQuery(
            'SELECT f.regionName AS region, 
                    SUM(f.'.$taxType.'Taux) AS totalRegionTaux
             FROM App\Entity\FiscalData f
             WHERE f.year = :year
             GROUP BY f.regionName'
        )->setParameter('year', $year);

        $results = $query->getResult();

        // Étape 3 : Calculer le pourcentage pour chaque région
        $normalizedResults = [];
        foreach ($results as $result) {
            $region = $result['region'];
            $totalRegionTaux = $result['totalRegionTaux'];

            // Calcul du pourcentage
            $ratePercentage = ($totalRegionTaux / $totalTaux) * 100;

            $normalizedResults[] = [
                'region' => $region,
                'rate' => round($ratePercentage, 2), // Arrondir à 2 décimales
            ];
        }

        return $normalizedResults;
    }
}
