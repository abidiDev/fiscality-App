<?php

namespace App\Service;

use Doctrine\DBAL\Connection;

class Graph2Service{
    
    public function __construct(private Connection $connection){

    }


    public function getGraph2(string $department,string $taxType, int $year): array 
    {
        $Tax_types = ['fnb', 'fb', 'th', 'cfe'];

        if(!in_array(strtolower($taxType), $Tax_types,true)){
            throw new \InvalidArgumentException(
                sprintf('Type de Taxe Invalide. Faut un de ces: %s', implode(', ', $Tax_types))
            );

        }

        if($year <2013 ||$year > 2022){
            throw new \InvalidArgumentException('Année doit être entre 2013 et 2022.');
        }

        $colMap = [
            'fnb' => ['rate' => 'fnb_taux', 'vol' => 'fnb_montant'],
            'fb' => ['rate' => 'fb_taux', 'vol' => 'fb_montant'],
            'th' => ['rate' => 'th_taux', 'vol' => 'th_montant'],
            'cfe' => ['rate' => 'cfe_taux', 'vol' => 'cfe_montant'],
        ];

        $rate = $colMap[$taxType]['rate'];
        $vol = $colMap[$taxType]['vol'];

        $query = $this->connection->createQueryBuilder();
        $query->select('com_name AS commune', $rate . ' AS rate', $vol . ' AS vol')
                ->from('fiscal_data')
                ->where('dept_name = :department')
                ->andWhere('year = :year')
                ->setParameter('department', $department)
                ->setParameter('year', $year);

        return $query->executeQuery()->fetchAllAssociative();

    }
}