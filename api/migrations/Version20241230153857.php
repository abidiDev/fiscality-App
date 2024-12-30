<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20241230153857 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE SEQUENCE fiscal_data_id_seq INCREMENT BY 1 MINVALUE 1 START 1');
        $this->addSql('CREATE TABLE fiscal_data (id INT NOT NULL, region_code VARCHAR(255) NOT NULL, region_name VARCHAR(255) NOT NULL, dept_code VARCHAR(255) NOT NULL, dept_name VARCHAR(255) NOT NULL, com_code VARCHAR(255) NOT NULL, com_name VARCHAR(255) NOT NULL, fnb_taux DOUBLE PRECISION NOT NULL, fnb_montant DOUBLE PRECISION NOT NULL, fb_taux DOUBLE PRECISION NOT NULL, fb_montant DOUBLE PRECISION NOT NULL, th_taux DOUBLE PRECISION NOT NULL, th_montant DOUBLE PRECISION NOT NULL, cfe_base DOUBLE PRECISION NOT NULL, cfe_taux DOUBLE PRECISION NOT NULL, cfe_montant DOUBLE PRECISION NOT NULL, cfe_articles INT NOT NULL, year INT NOT NULL, PRIMARY KEY(id))');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE SCHEMA public');
        $this->addSql('DROP SEQUENCE fiscal_data_id_seq CASCADE');
        $this->addSql('DROP TABLE fiscal_data');
    }
}
