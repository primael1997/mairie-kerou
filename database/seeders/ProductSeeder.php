<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Support\Str;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'title' => 'Le coton',
                'slug' => 'le_coton',
                'content' => 'Une courte description du produit : son origine, sa production et ses usages',
                'photo' => '/front/images/produits/coton.jpeg',
            ],
            [
                'title' => 'Le karité',
                'slug' => 'le_karité',
                'content' => 'Une courte description du produit : son origine, sa production et ses usages',
                'photo' => '/front/images/produits/karite.jpeg',
            ],
            [
                'title' => 'Le néré',
                'slug' => 'le_nere',
                'content' => 'Une courte description du produit : son origine, sa production et ses usages',
                'photo' => '/front/images/produits/nere.jpeg',
            ],

        ];

        foreach ($products as $product) {
            Product::updateOrCreate(
                ['title' => $product['title']],
                $product,
            );
        }
    }
}
