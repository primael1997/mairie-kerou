@extends('admin.layout.app')
@section('content')
    <section class="section">
        <div class="section-header">
            <h1>Mot du Maire</h1>
            <div class="section-header-breadcrumb">
                <div class="breadcrumb-item active"><a href="#">Tableau de board</a></div>
                <div class="breadcrumb-item">Ajouter le Maire</div>
            </div>
        </div>

        <div class="section-body">
            <h2 class="section-title">Le messagee du Maire</h2>
            <p class="section-lead">Remplir les informations</p>

            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h4>Le Maire et son Message</h4>
                        </div>
                        <div class="card-body">
                            <form action="{{ route('admin.mot-du-maire.update',$message->id) }}" method="POST"
                                enctype="multipart/form-data">
                                @csrf
                                @method('PUT')

                                <div class="row mb-4">
                                    <div class="col-md-6">
                                        <div class="form-group row align-items-center">
                                            <label class="col-form-label col-12 col-md-3">Nom :</label>
                                            <div class="col-12 col-md-9">
                                                <input type="text" class="form-control" name="nom" value="{{$message->nom}}">
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-md-6">
                                        <div class="form-group row align-items-center">
                                            <label class="col-form-label col-12 col-md-3">Prénom :</label>
                                            <div class="col-12 col-md-9">
                                                <input type="text" class="form-control" name="prenom" value="{{$message->prenom}}">
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="row mb-4">
                                    <div class="col-md-6">
                                        <div class="form-group row mb-4">
                                            <label class="col-form-label col-12 col-md-3 col-lg-3">Email :</label>
                                            <div class="col-sm-12 col-md-9">
                                                <input type="email" class="form-control" name="email" value="{{$message->email}}">
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-md-6">
                                        <div class="form-group row mb-4">
                                            <label class="col-form-label col-12 col-md-3 col-lg-3">Téléphone :</label>
                                            <div class="col-sm-12 col-md-9">
                                                <input type="text" class="form-control" name="phone" value="{{$message->phone}}">
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="row mb-4">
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
                                    <label class="col-form-label col-12 col-md-2 col-lg-2">Contenue :</label>
                                    <div class="col-sm-12 col-md-10">
                                        <textarea class="summernote" name="message">{{$message->message}}</textarea>
                                    </div>
                                </div>

                                <div class="form-group row mb-4">
                                    <label class="col-form-label text-md-right col-12 col-md-3 col-lg-3"></label>
                                    <div class="col-sm-12 col-md-7">
                                        <button type="submit" class="btn btn-primary">Modifier</button>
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
