<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use App\Enums\Fonction;

class MembreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'nom' => ['required', 'string', 'max:100'],
            'prenom' => ['required', 'string', 'max:100'],
            'fonction' => ['required', Rule::enum(Fonction::class)],
            'ordre' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'niveau' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'poste' => ['nullable', 'string', 'max:255'],
            'supprimer_photo' => ['nullable', 'boolean'],
        ];
    }
}
