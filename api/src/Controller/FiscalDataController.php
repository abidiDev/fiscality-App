<?php

namespace App\Controller;

use App\Service\graph2Service;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;



class FiscalDataController
{
    public function __construct(private graph2Service $graph2Service){

    }


    //Test Route
    #[Route('/api/test', name: 'test', methods: ['GET'])]
    public function test(): JsonResponse
    {
        return new JsonResponse(['message' => 'Test route works!'], 200);
    }


    //Endpoint for Graph 2, returns the data(department, tax, year) for the graph
    #[Route('/api/fiscal-data/graph2', name: 'graph2', methods: ['GET'])]
    public function graph2(Request $request): JsonResponse
    {

        $department = $request->query->get('department');
        $taxType = $request->query->get('taxType');
        $year = (int) $request->query->get('year');

        if(!$department ||  !$taxType || !$year){
            return new JsonResponse(['error' => 'Paramètres manquants, veuillez fournir department, taxType et year'], 400);
        }

        
        try{
            $data = $this->graph2Service->getGraph2($department, $taxType, $year);
            return new JsonResponse($data, 200);
        } catch (\InvalidArgumentException $e){
            return new JsonResponse(['error' => $e->getMessage()], 400);
        }catch (\Exception $e){
            return new JsonResponse(['error' => 'Erreur dans le serveur'], 500);
        }

    }

}