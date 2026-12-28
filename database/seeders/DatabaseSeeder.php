<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);
        $this->call(RolePermissionSeeder::class);
        $this->call(UserSeeder::class);
        $this->call(ServiceSeeder::class);
        $this->call(AncienMaireSeeder::class);
        $this->call(ActualitySeeder::class);
        $this->call(DocumentSeeder::class);
        $this->call(MunicipaliteSeeder::class);
        $this->call(GallerySeeder::class);
        $this->call(PartenaireSeeder::class);
        $this->call(ProductSeeder::class);
        $this->call(ProjetSeeder::class);
        $this->call(CabinetMembreSeeder::class);
        $this->call(MotDuMaireSeeder::class);
    }
}
