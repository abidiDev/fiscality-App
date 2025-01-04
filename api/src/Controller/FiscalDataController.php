<?php

namespace App\Controller;

use App\Service\Graph3Service; // Importez la nouvelle classe
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class FiscalDataController
{
    private Graph3Service $graph3Service; // Changez ici

    public function __construct(Graph3Service $graph3Service) // Changez ici
    {
        $this->graph3Service = $graph3Service; // Changez ici
    }

    #[Route('/api/fiscal-data/{taxType}/{year}', name: 'get_fiscal_data', methods: ['GET'])]
    public function getTaxByRegion(string $taxType, int $year): JsonResponse
    {
        try {
            // Vérifiez si l'année est valide
            if ($year < 2012 || $year > 2023) {
                return new JsonResponse([
                    'error' => 'Year should be between 2012 and 2023'
                ], JsonResponse::HTTP_BAD_REQUEST);
            }

            // Appel du nouveau service
            $data = $this->graph3Service->getTaxByRegion($taxType, $year);

            return new JsonResponse($data, JsonResponse::HTTP_OK);
        } catch (\InvalidArgumentException $e) {
            return new JsonResponse([
                'error' => $e->getMessage()
            ], JsonResponse::HTTP_BAD_REQUEST);
        }
    }
}
