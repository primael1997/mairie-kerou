<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]
            ->forgetCachedPermissions();

        // 1. Liste des permissions
        $permissions = [
            // Tableau de bord
            'dashboard.view',

            // Catégories
            'categories.view',
            'categories.create',
            'categories.update',
            'categories.delete',

            // Produits
            'posts.view',
            'posts.create',
            'posts.update',
            'posts.delete',

            // Membres
            'membres.view',
            'membres.create',
            'membres.update',
            'membres.delete',

            // organess
            'organes.view',
            'organes.create',
            'organes.update',
            'organes.delete',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate([
                'name' => $permission,
                'guard_name' => 'web',
            ]);
        }

        // 2. Création des rôles
        $admin = Role::firstOrCreate([
            'name' => 'Administrateur',
            'guard_name' => 'web',
        ]);

        $editeur = Role::firstOrCreate([
            'name' => 'Editeur',
            'guard_name' => 'web',
        ]);

        // 3. Attribution des permissions

        // ADMINISTRATEUR
        $admin->syncPermissions([
            'dashboard.view',
            'categories.view',
            'categories.create',
            'categories.update',
            'categories.delete',
            'posts.view',
            'posts.create',
            'posts.update',
            'posts.delete',
            'membres.view',
            'membres.create',
            'membres.update',
            'membres.delete',
            'organes.view',
            'organes.create',
            'organes.update',
            'organes.delete',
        ]);

        // Editeur
        $editeur->syncPermissions([
            'dashboard.view',
            'posts.view',
            'posts.create',
            'posts.update',
        ]);


        app()[\Spatie\Permission\PermissionRegistrar::class]
            ->forgetCachedPermissions();

        $this->command->info('Rôles et permissions créés avec succès !');
    }
}
