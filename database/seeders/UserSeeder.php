<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Administrateur
        $admin = User::updateOrCreate(
            ['login' => 'admin'],
            [
                'name' => 'Administrateur',
                'email' => 'admin@stock.local',
                'password' => Hash::make('Admin@123456'),
            ]
        );

        $admin->syncRoles(['Administrateur']);

        // Régisseur
        $editeur = User::updateOrCreate(
            ['login' => 'editeur'],
            [
                'name' => 'Régisseur',
                'email' => 'regisseur@stock.local',
                'password' => Hash::make('Regisseur@123456'),
            ]
        );

        $editeur->syncRoles(['Editeur']);

        $this->command->info('Les utilisateurs et leurs rôles ont été créés avec succès.');
    }
}
