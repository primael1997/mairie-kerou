<?php

namespace App\Traits;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

trait ImageUploadTrait
{
    /**
     * Upload d'une image simple.
     */

    public function uploadImage(Request $request, string $inputName, string $folder): ?string
    {
        if (!$request->hasFile($inputName)) {
            return null;
        }

        $image = $request->file($inputName);

        $folder = $this->normalizeImageFolder($folder);

        $imageName = 'media_' . Str::uuid() . '.' . $image->extension();

        $path = Storage::disk('front_images')->putFileAs(
            $folder,
            $image,
            $imageName
        );

        return $path
            ? '/' . ltrim(Storage::disk('front_images')->url($path), '/')
            : null;
    }

    /**
     * Upload de plusieurs images.
     */
    public function uploadMultiImage(Request $request, string $inputName, string $folder): array
    {
        $imagePaths[] = Storage::disk('front_images')->url($path);

        if (!$request->hasFile($inputName)) {
            return $imagePaths;
        }

        $folder = $this->normalizeImageFolder($folder);

        foreach ($request->file($inputName) as $image) {

            $imageName = 'media_' . Str::uuid() . '.' . $image->extension();

            $path = Storage::disk('front_images')->putFileAs(
                $folder,
                $image,
                $imageName
            );

            if ($path) {
                $imagePaths[] = $path;
            }
        }

        return $imagePaths;
    }

    /**
     * Remplacement d'une image existante.
     */
    public function updateImage(Request $request,string $inputName,string $folder,?string $oldPath = null): ?string
    {

        if (!$request->hasFile($inputName)) {
            return $oldPath;
        }

        // On enregistre d'abord la nouvelle image.
        $newPath = $this->uploadImage($request, $inputName, $folder);

        // On supprime l'ancienne uniquement si l'upload a réussi.
        if ($newPath && $oldPath) {
            $this->deleteImage($oldPath);
        }

        return $newPath ?? $oldPath;
    }

    /**
     * Suppression d'une image.
     */
    public function deleteImage(?string $path): void
    {
        if (!$path) {
            return;
        }

        $relativePath = $this->extractStoragePath($path, 'front_images');

        Storage::disk('front_images')->delete($relativePath);
    }

    /**
     * Sécurisation du nom du dossier.
     */
    protected function normalizeImageFolder(string $folder): string
    {
        $folder = trim(str_replace('\\', '/', $folder), '/');

        if (
            $folder === '' ||
            in_array('..', explode('/', $folder), true)
        ) {
            throw new \InvalidArgumentException('Dossier d’image invalide.');
        }

        return $folder;
    }


    /**
     * Upload d'un document.
     */
    public function uploadDocument(Request $request,string $inputName,string $folder): ?string
    {

        if (!$request->hasFile($inputName)) {
            return null;
        }

        $file = $request->file($inputName);

        $folder = $this->normalizeImageFolder($folder);

        $fileName = 'document_' . Str::uuid() . '.' . $file->extension();

        $path = Storage::disk('front_documents')->putFileAs(
            $folder,
            $file,
            $fileName
        );

        return $path
            ? '/' . ltrim(Storage::disk('front_images')->url($path), '/')
            : null;
    }

    /**
     * Remplacement d'un document existant.
     */
    public function updateDocument(Request $request,string $inputName,string $folder,?string $oldPath = null): ?string
    {

        if (!$request->hasFile($inputName)) {
            return $oldPath;
        }

        $newPath = $this->uploadDocument($request, $inputName, $folder);

        if ($newPath && $oldPath) {
            Storage::disk('front_documents')->delete($oldPath);
        }

        return $newPath ?? $oldPath;
    }

    public function deleteDocument(?string $path): void
    {
        if ($path) {
            Storage::disk('front_documents')->delete($path);
        }

        $relativePath = $this->extractStoragePath($path, 'front_documents');

        Storage::disk('front_documents')->delete($relativePath);
    }

    protected function extractStoragePath(string $url, string $disk): string
    {
        $baseUrl = Storage::disk($disk)->url('/');

        $url = ltrim(
            str_replace($baseUrl, '', $url),
        );

        return $url;
    }

}
