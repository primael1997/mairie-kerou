@extends('admin.layout.app')
@section('content')
    <section class="section">
        <div class="section-header">
            <h1>Elus Municipaux</h1>
            <div class="section-header-breadcrumb">
                <div class="breadcrumb-item active"><a href="#">Tableau de board</a></div>
                <div class="breadcrumb-item"><a href="{{ route('admin.actualites.index') }}">Elus Municipaux</a></div>
                <div class="breadcrumb-item">Ajouter un élus</div>
            </div>
        </div>

        <div class="section-body">
            <h2 class="section-title">Elus Municipaux</h2>
            <p class="section-lead">Ajouter un élu</p>

            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h4>Ajouter un Elus Municipal</h4>
                        </div>
                        <div class="card-body">
                            <form action="{{ route('admin.municipalites.store') }}" method="POST"
                                enctype="multipart/form-data">
                                @csrf

                                <div class="row mb-4">
                                    <div class="col-md-6">
                                        <div class="form-group row align-items-center">
                                            <label class="col-form-label col-12 col-md-3">Nom :</label>
                                            <div class="col-12 col-md-9">
                                                <input type="text" class="form-control" name="nom">
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-md-6">
                                        <div class="form-group row align-items-center">
                                            <label class="col-form-label col-12 col-md-3">Prénom :</label>
                                            <div class="col-12 col-md-9">
                                                <input type="text" class="form-control" name="prenom">
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="row mb-4">
                                    <div class="col-md-6">
                                        <div class="form-group row mb-4">
                                            <label class="col-form-label col-12 col-md-3 col-lg-3">Fonction :</label>
                                            <div class="col-sm-12 col-md-9">
                                                <select class="form-control selectric" name="fonction">
                                                    @foreach ($fonctions as $fonction)
                                                        <option value="{{ $fonction['value'] }}">{{ $fonction['label'] }}
                                                        </option>
                                                    @endforeach
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-md-6">
                                        <div class="form-group row mb-4">
                                            <label class="col-form-label col-12 col-md-3 col-lg-3">Niveau :</label>
                                            <div class="col-sm-12 col-md-9">
                                                <select class="form-control selectric" name="niveau">
                                                    <option value="1">1</option>
                                                    <option value="2">2</option>
                                                    <option value="3">3</option>
                                                    <option value="4">4</option>
                                                    <option value="5">5</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="row mb-4">
                                    <div class="col-md-6">
                                        <div class="form-group row mb-4">
                                            <label class="col-form-label col-12 col-md-3 col-lg-3">Ordre daffichage :</label>
                                            <div class="col-sm-12 col-md-9">
                                                <input type="number" class="form-control" name="ordre">
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="form-group row mb-4">
                                            <label class="col-form-label col-12 col-md-3 col-lg-3">Photo :</label>
                                            <div class="col-sm-12 col-md-9">
                                                <input type="file" class="form-control" name="photo">
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="form-group row mb-4">
                                    <label class="col-form-label col-12 col-md-2 col-lg-2">Poste :</label>
                                    <div class="col-sm-12 col-md-10">
                                        <input class="form-control" name="poste">
                                    </div>
                                </div>

                                <div class="form-group row mb-4">
                                    <label class="col-form-label text-md-right col-12 col-md-3 col-lg-3"></label>
                                    <div class="col-sm-12 col-md-7">
                                        <button type="submit" class="btn btn-primary">Ajouter</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
@endsection
