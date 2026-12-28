<?php

use App\Http\Controllers\Admin\ActualityController as AdminActualityController;
use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\CategoryActualityController;
use App\Http\Controllers\Admin\CategoryDocumentController;
use App\Http\Controllers\Admin\DocumentController as AdminDocumentController;
use App\Http\Controllers\Admin\ElusController;
use App\Http\Controllers\Admin\MotDuMaireController;
use App\Http\Controllers\Front\ActualityController;
use App\Http\Controllers\Front\ContactController;
use App\Http\Controllers\Front\DocumentController;
use App\Http\Controllers\Front\HomeController;
use App\Http\Controllers\Front\KerouController;
use App\Http\Controllers\Front\MairieController;
use App\Http\Controllers\Front\MunicipaliteController;
use App\Http\Controllers\Front\ProductController;
use App\Http\Controllers\Front\ProjetController;
use App\Http\Controllers\Front\ServiceController;
use App\Http\Controllers\Front\GalleryController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/kerou/presentation', [KerouController::class, 'presentation'])->name('presentation');
Route::get('/kerou/projets', [ProjetController::class, 'index']);
Route::get('/kerou/projets/{projet}', [ProjetController::class, 'show'])->whereNumber('projet');
Route::get('/kerou/produits-du-terroir', [ProductController::class, 'index'])->name('produit.index');
Route::get('/kerou/produits-du-terroir/{product:slug}', [ProductController::class, 'show']);
Route::get('/kerou/partenaires', [KerouController::class, 'partenaires'])->name('partenaires');

Route::get('/mairie/mot-du-maire', [MairieController::class, 'maire'])->name('maire');
Route::get('/mairie/municipalites', MunicipaliteController::class);
Route::get('/mairie/secretariat-executif', [MairieController::class, 'secretariatExecutif'])->name('executif');
Route::get('/mairie/organigramme', [MairieController::class, 'organigramme'])->name('organigramme');
Route::get('/mairie/ancien-maire', [MairieController::class, 'ancienMaire'])->name('ancien.maire');

Route::get('/publications/actualites', [ActualityController::class, 'index']);
Route::get('/publications/actualites/{actuality:slug}', [ActualityController::class, 'show']);
Route::get('/publications/galeries', [GalleryController::class, 'index']);

Route::get('/publications/documents', [DocumentController::class, 'index'])->defaults('category', 'planification');
Route::get('/publications/communiques', [DocumentController::class, 'index'])->defaults('category', 'communique');

Route::get('/opportunites/offres-emploi', [DocumentController::class, 'index'])->defaults('category', 'emploi');
Route::get('/opportunites/marches-publics', [DocumentController::class, 'index'])->defaults('category', 'marche');

Route::get('/services', [ServiceController::class, 'index'])->name('services');
Route::get('/services/{category:slug}', [ServiceController::class, 'show']);

Route::get('/contact', [ContactController::class, 'show']);
Route::post('/contact', [ContactController::class, 'store'])->middleware('throttle:messages');
Route::post('/contact/suivi', [ContactController::class, 'suivi'])->middleware('throttle:suivi');



Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {

    Route::get('/dashboard', [AdminController::class, 'index'])
        ->middleware('permission:dashboard.view')
        ->name('dashboard');

    Route::resource('/publications/category-actualites', CategoryActualityController::class);

    Route::resource('/publications/category-documents', CategoryDocumentController::class);

    Route::resource('/publications/actualites', AdminActualityController::class);

    Route::resource('/publications/documents', AdminDocumentController::class);

    Route::resource('/mairie/municipalites', ElusController::class);

    Route::resource('/mairie/mot-du-maire', MotDuMaireController::class);

});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
