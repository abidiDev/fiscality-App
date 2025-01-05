<?php

namespace App\Controller;

use App\Service\Graph3Service; // Import pour Graph3Service
use App\Service\Graph2Service; // Import pour Graph2Service
use App\Service\Graph1Service; // Import pour Graph2Service
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use OpenApi\Annotations as OA;



/**
 * @OA\Tag(name="Fiscal Data")
 */
class FiscalDataController
{
    private Graph3Service $graph3Service; // Dépendance pour Graph3
    private Graph2Service $graph2Service; // Dépendance pour Graph2
    private Graph1Service $graph1Service; // Dépendance pour Graph1

    public function __construct(Graph3Service $graph3Service, Graph2Service $graph2Service, Graph1Service $graph1Service)
    {
        $this->graph3Service = $graph3Service;
        $this->graph2Service = $graph2Service;
        $this->graph1Service = $graph1Service;
    }

    // Endpoint pour Graph 3 - Récupération des données fiscales agrégées par région
    #[Route('/api/fiscal-data/graph3/{taxType}/{year}', name: 'get_fiscal_data_graph3', methods: ['GET'])]
    public function getTaxByRegion(string $taxType, int $year): JsonResponse
    {
        try {
            // Vérifiez si l'année est valide
            if ($year < 2012 || $year > 2023) {
                return new JsonResponse([
                    'error' => 'Year should be between 2012 and 2023'
                ], JsonResponse::HTTP_BAD_REQUEST);
            }

            // Appel du service Graph3
            $data = $this->graph3Service->getTaxByRegion($taxType, $year);

            return new JsonResponse($data, JsonResponse::HTTP_OK);
        } catch (\InvalidArgumentException $e) {
            return new JsonResponse([
                'error' => $e->getMessage()
            ], JsonResponse::HTTP_BAD_REQUEST);
        }
    }


    /**
     * @OA\Get(
     *     path="/api/fiscal-data/graph2",
     *     summary="Obtenir les données fiscales pour le graphique 2",
     *     tags={"Fiscal Data"},
     *     @OA\Parameter(
     *         name="department",
     *         in="query",
     *         description="Nom du département (e.g., SEINE-MARITIME)",
     *         required=true,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Parameter(
     *         name="taxType",
     *         in="query",
     *         description="Type de taxe (e.g., th, fb, cfe, fnb)",
     *         required=true,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Parameter(
     *         name="year",
     *         in="query",
     *         description="Année (entre 2013 et 2022)",
     *         required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Retourne les données fiscales",
     *         @OA\JsonContent(
     *             type="array",
     *             @OA\Items(
     *                 @OA\Property(property="commune", type="string"),
     *                 @OA\Property(property="rate", type="number"),
     *                 @OA\Property(property="vol", type="number")
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Paramètres invalides"
     *     ),
     *     @OA\Response(
     *         response=500,
     *         description="Erreur serveur"
     *     )
     * )
     * @Route("/api/fiscal-data/graph2", name="graph2", methods={"GET"})
     */
    public function graph2(Request $request): JsonResponse
    {
        $department = $request->query->get('department');
        $taxType = $request->query->get('taxType');
        $year = (int) $request->query->get('year');

        // Vérifiez si tous les paramètres requis sont présents
        if (!$department || !$taxType || !$year) {
            return new JsonResponse([
                'error' => 'Paramètres manquants, veuillez fournir department, taxType et year'
            ], JsonResponse::HTTP_BAD_REQUEST);
        }

        try {
            // Appel du service Graph2
            $data = $this->graph2Service->getGraph2($department, $taxType, $year);

            return new JsonResponse($data, JsonResponse::HTTP_OK);
        } catch (\InvalidArgumentException $e) {
            return new JsonResponse([
                'error' => $e->getMessage()
            ], JsonResponse::HTTP_BAD_REQUEST);
        } catch (\Exception $e) {
            return new JsonResponse([
                'error' => 'Erreur dans le serveur'
            ], JsonResponse::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

        #[Route('/api/graph1', name: 'api_graph1', methods: ['GET'])]
        public function getChartData(
            Request $request,
            Graph1Service $chartService,

        ): JsonResponse {
            $taxType = strtolower($request->query->get('taxType', ''));
            $startYear = (int) $request->query->get('startYear');
            $endYear   = (int) $request->query->get('endYear');


            $allowedTypes = ['cfe', 'fnb', 'fb', 'th'];
            if (!in_array($taxType, $allowedTypes, true)) {
                return $this->json(
                    [
                        'error' => "The type should be one of: " . implode(', ', $allowedTypes)
                    ],
                    405
                );
            }

            // Vérifier le range pour l'année
            if ($startYear < 2012 || $startYear > 2022 || $endYear < 2012 || $endYear > 2022) {
                return $this->json(
                    [
                        'error' => "La date de début et la date de fin doivent être comprises entre 2012 et 2022"
                    ],
                    405
                );
            }

            // Vérifier si startYear <= endYear
            if ($startYear > $endYear) {
                return $this->json(
                    [
                        'error' => "L'année de début ne peut pas être supérieure à l'année de fin"
                    ],
                    405
                );
            }

            // Appeler le service
            $data = $chartService->getTaxEvolution($taxType, $startYear, $endYear);
            return $this->json($data, 200);
}
}
