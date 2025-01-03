<?php

namespace App\Entity;

use App\Repository\FiscalDataRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: FiscalDataRepository::class)]
class FiscalData
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    private ?string $regionCode = null;

    #[ORM\Column(length: 255)]
    private ?string $regionName = null;

    #[ORM\Column(length: 255)]
    private ?string $deptCode = null;

    #[ORM\Column(length: 255)]
    private ?string $deptName = null;

    #[ORM\Column(length: 255)]
    private ?string $comCode = null;

    #[ORM\Column(length: 255)]
    private ?string $comName = null;

    #[ORM\Column(type: 'float')]
    private ?float $fnbTaux = null;

    #[ORM\Column(type: 'float')]
    private ?float $fnbMontant = null;

    #[ORM\Column(type: 'float')]
    private ?float $fbTaux = null;

    #[ORM\Column(type: 'float')]
    private ?float $fbMontant = null;

    #[ORM\Column(type: 'float')]
    private ?float $thTaux = null;

    #[ORM\Column(type: 'float')]
    private ?float $thMontant = null;

    #[ORM\Column(type: 'float')]
    private ?float $cfeBase = null;

    #[ORM\Column(type: 'float')]
    private ?float $cfeTaux = null;

    #[ORM\Column(type: 'float')]
    private ?float $cfeMontant = null;

    #[ORM\Column(type: 'integer')]
    private ?int $cfeArticles = null;

    #[ORM\Column(type: 'integer')]
    private ?int $year = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getRegionCode(): ?string
    {
        return $this->regionCode;
    }

    public function setRegionCode(string $regionCode): self
    {
        $this->regionCode = $regionCode;
        return $this;
    }

    public function getRegionName(): ?string
    {
        return $this->regionName;
    }

    public function setRegionName(string $regionName): self
    {
        $this->regionName = $regionName;
        return $this;
    }

    public function getDeptCode(): ?string
    {
        return $this->deptCode;
    }

    public function setDeptCode(string $deptCode): self
    {
        $this->deptCode = $deptCode;
        return $this;
    }

    public function getDeptName(): ?string
    {
        return $this->deptName;
    }

    public function setDeptName(string $deptName): self
    {
        $this->deptName = $deptName;
        return $this;
    }

    public function getComCode(): ?string
    {
        return $this->comCode;
    }

    public function setComCode(string $comCode): self
    {
        $this->comCode = $comCode;
        return $this;
    }

    public function getComName(): ?string
    {
        return $this->comName;
    }

    public function setComName(string $comName): self
    {
        $this->comName = $comName;
        return $this;
    }

    public function getFnbTaux(): ?float
    {
        return $this->fnbTaux;
    }

    public function setFnbTaux(float $fnbTaux): self
    {
        $this->fnbTaux = $fnbTaux;
        return $this;
    }

    public function getFnbMontant(): ?float
    {
        return $this->fnbMontant;
    }

    public function setFnbMontant(float $fnbMontant): self
    {
        $this->fnbMontant = $fnbMontant;
        return $this;
    }

    public function getFbTaux(): ?float
    {
        return $this->fbTaux;
    }

    public function setFbTaux(float $fbTaux): self
    {
        $this->fbTaux = $fbTaux;
        return $this;
    }

    public function getFbMontant(): ?float
    {
        return $this->fbMontant;
    }

    public function setFbMontant(float $fbMontant): self
    {
        $this->fbMontant = $fbMontant;
        return $this;
    }

    public function getThTaux(): ?float
    {
        return $this->thTaux;
    }

    public function setThTaux(float $thTaux): self
    {
        $this->thTaux = $thTaux;
        return $this;
    }

    public function getThMontant(): ?float
    {
        return $this->thMontant;
    }

    public function setThMontant(float $thMontant): self
    {
        $this->thMontant = $thMontant;
        return $this;
    }

    public function getCfeBase(): ?float
    {
        return $this->cfeBase;
    }

    public function setCfeBase(float $cfeBase): self
    {
        $this->cfeBase = $cfeBase;
        return $this;
    }

    public function getCfeTaux(): ?float
    {
        return $this->cfeTaux;
    }

    public function setCfeTaux(float $cfeTaux): self
    {
        $this->cfeTaux = $cfeTaux;
        return $this;
    }

    public function getCfeMontant(): ?float
    {
        return $this->cfeMontant;
    }

    public function setCfeMontant(float $cfeMontant): self
    {
        $this->cfeMontant = $cfeMontant;
        return $this;
    }

    public function getCfeArticles(): ?int
    {
        return $this->cfeArticles;
    }

    public function setCfeArticles(int $cfeArticles): self
    {
        $this->cfeArticles = $cfeArticles;
        return $this;
    }

    public function getYear(): ?int
    {
        return $this->year;
    }

    public function setYear(int $year): self
    {
        $this->year = $year;
        return $this;
    }
}
