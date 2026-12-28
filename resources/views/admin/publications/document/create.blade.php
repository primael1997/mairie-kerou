@extends('admin.layout.app')
@section('content')
    <section class="section">
        <div class="section-header">
            <h1>Documents</h1>
            <div class="section-header-breadcrumb">
                <div class="breadcrumb-item active"><a href="#">Tableau de board</a></div>
                <div class="breadcrumb-item"><a href="{{ route('admin.actualites.index') }}">Documents</a></div>
                <div class="breadcrumb-item">Ajouter un document</div>
            </div>
        </div>

        <div class="section-body">
            <h2 class="section-title">Documents</h2>
            <p class="section-lead">Ajouter un document</p>

            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h4>Document</h4>
                        </div>
                        <div class="card-body">
                            <form action="{{ route('admin.documents.store') }}" method="POST"
                                enctype="multipart/form-data">
                                @csrf

                                <div class="form-group row mb-4">
                                    <label class="col-form-label col-12 col-md-2 col-lg-2">Titre :</label>
                                    <div class="col-sm-12 col-md-10">
                                        <input type="text" class="form-control" name="titre">
                                    </div>
                                </div>

                                <div class="form-group row mb-4">
                                    <label class="col-form-label col-12 col-md-2 col-lg-2">Description :</label>
                                    <div class="col-sm-12 col-md-10">
                                        <textarea class="form-control" name="description" id="" cols="30" rows="10"></textarea>
                                    </div>
                                </div>

                                <div class="form-group row mb-4">
                                    <label class="col-form-label col-12 col-md-2 col-lg-2">Catégorie :</label>
                                    <div class="col-sm-12 col-md-10">
                                        <select class="form-control selectric" name="category_document_id">
                                            @foreach ($categories as $category)
                                                <option value="{{ $category->id }}">{{ $category->name }}</option>
                                            @endforeach
                                        </select>
                                    </div>
                                </div>

                                <div class="form-group row mb-4">
                                    <label class="col-form-label col-12 col-md-2 col-lg-2">Date de cloture :</label>
                                    <div class="col-sm-12 col-md-10">
                                        <input type="date" class="form-control" name="date_cloture">
                                    </div>
                                </div>

                                <div class="form-group row mb-4">
                                    <label class="col-form-label col-12 col-md-2 col-lg-2">Date de cloture :</label>
                                    <div class="col-sm-12 col-md-10">
                                        <input type="file" class="form-control" name="path">
                                    </div>
                                </div>
                                <div class="form-group row mb-4">
                                    <label class="col-form-label text-md-right col-12 col-md-3 col-lg-3"></label>
                                    <div class="col-sm-12 col-md-7">
                                        <button type="submit" class="btn btn-primary">Publier</button>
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
