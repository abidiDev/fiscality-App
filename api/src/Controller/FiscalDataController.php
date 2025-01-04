<?php

namespace App\Controller;

use App\Service\Graph3Service; // Import pour Graph3Service
use App\Service\Graph2Service; // Import pour Graph2Service
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use OpenApi\Annotations as OA;

class FiscalDataController
{
    private Graph3Service $graph3Service; // Dépendance pour Graph3
    private Graph2Service $graph2Service; // Dépendance pour Graph2

    public function __construct(Graph3Service $graph3Service, Graph2Service $graph2Service)
    {
        $this->graph3Service = $graph3Service;
        $this->graph2Service = $graph2Service;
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
     *     summary="Graphe 2: Récupération des données fiscales détaillées par département",
     *     @OA\Parameter(
     *        name="department",
     *        in="query",
     *        description="Département à récupérer (ex, SEINE-MARITIME)",
     *        required=true,
     *        @OA\Schema(type="string")
     *     ),
     * 
     *    @OA\Parameter(
     *        name="taxType",
     *        in="query",
     *        description="Type de taxe (ex, th, fb, cfe)",
     *        required=true,
     *        @OA\Schema(type="string")
     *     ),
     * 
     *     @OA\Parameter(
     *        name="year",
     *        in="query",
     *        description="Année (ex, 2020)",
     *        required=true,
     *        @OA\Schema(type="integer"))
     *    ),
     *     @OA\Response(
     *         response=200,
     *         description="Graphe2: Données fiscales détaillées par département",
     *        @OA\JsonContent(
     *            type="array",
     *            @OA\Items(
     *                @OA\Property(property="commune", type="string"),
     *                @OA\Property(property="rate", type="number"),
     *                @OA\Property(property="vol", type="number"),
     * 
     *            )
     *        )
     *    )
     * )
     * @Route("/api/fiscal-data/graph2", name="graph2", methods={"GET"})
     */

    // Endpoint pour Graph 2 - Récupération des données fiscales détaillées par département
    #[Route('/api/fiscal-data/graph2', name: 'get_fiscal_data_graph2', methods: ['GET'])]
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
}
