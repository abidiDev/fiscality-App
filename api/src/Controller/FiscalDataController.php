<?php

namespace App\Controller;

use App\Service\Graph2Service;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;



class FiscalDataController
{

    private Graph2Service $graph2Service;

    public function __construct(Graph2Service $graph2Service){
        $this->graph2Service = $graph2Service;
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