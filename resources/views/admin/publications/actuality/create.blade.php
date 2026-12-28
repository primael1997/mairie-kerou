@extends('admin.layout.app')
@section('content')
    <section class="section">
        <div class="section-header">
            <h1>Actualités</h1>
            <div class="section-header-breadcrumb">
                <div class="breadcrumb-item active"><a href="#">Tableau de board</a></div>
                <div class="breadcrumb-item"><a href="{{route('admin.actualites.index')}}">Actualités</a></div>
                <div class="breadcrumb-item">Ajouter une actualités</div>
            </div>
        </div>

        <div class="section-body">
            <h2 class="section-title">Actualités</h2>
            <p class="section-lead">Ajouter une actualités</p>

            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h4>Actualités</h4>
                        </div>
                        <div class="card-body">
                            <form action="{{route('admin.actualites.store')}}" method="POST" enctype="multipart/form-data">
                                @csrf
                                <div class="form-group row mb-4">
                                    <label class="col-form-label text-md-right col-12 col-md-3 col-lg-3">Titre</label>
                                    <div class="col-sm-12 col-md-9">
                                        <input type="text" class="form-control" name="title">
                                    </div>
                                </div>
                                <div class="form-group row mb-4">
                                    <label class="col-form-label text-md-right col-12 col-md-3 col-lg-3">Categorie</label>
                                    <div class="col-sm-12 col-md-9">
                                        <select class="form-control selectric" name="actuality_category_id">
                                            @foreach ($categories as $category)
                                                <option value="{{$category->id}}">{{$category->name}}</option>
                                            @endforeach
                                        </select>
                                    </div>
                                </div>
                                <div class="form-group row mb-4">
                                    <label class="col-form-label text-md-right col-12 col-md-3 col-lg-3">Contenue</label>
                                    <div class="col-sm-12 col-md-9">
                                        <textarea class="summernote" name="content"></textarea>
                                    </div>
                                </div>
                                <div class="form-group row mb-4">
                                    <label class="col-form-label text-md-right col-12 col-md-3 col-lg-3">Date</label>
                                    <div class="col-sm-12 col-md-9">
                                        <input type="date" class="form-control" name="date">
                                    </div>
                                </div>
                                <div class="form-group row mb-4">
                                    <label class="col-form-label text-md-right col-12 col-md-3 col-lg-3">Image</label>
                                    <div class="col-sm-12 col-md-9">
                                        <input type="file" class="form-control" name="photo">
                                    </div>
                                </div>
                                <div class="form-group row mb-4">
                                    <label class="col-form-label text-md-right col-12 col-md-3 col-lg-3"></label>
                                    <div class="col-sm-12 col-md-7">
                                        <button class="btn btn-primary">Publier</button>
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
