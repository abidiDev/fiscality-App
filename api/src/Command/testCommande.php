<?php

namespace App\Command;

use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;

class testCommande extends Command
{
    protected static $defaultName = 'app:test-commande';

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $output->writeln('Test command executed.');
        return Command::SUCCESS;
    }
}
