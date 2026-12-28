@extends('admin.layout.app')

@section('content')
    <section class="section">
        <div class="section-header">
            <h1>Actualités</h1>
            <div class="section-header-breadcrumb">
                <div class="breadcrumb-item active"><a href="{{route('admin.dashboard')}}">Tableau de board</a></div>
                <div class="breadcrumb-item"><a href="#">Actualités</a></div>
            </div>
        </div>

        <div class="section-body">
            <h2 class="section-title">Actualités</h2>
            <p class="section-lead">
                La liste des Actualités
            </p>

            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h4>Toutes les Actualités</h4>
                            <div class="card-header-action">
                                <a href="{{route('admin.actualites.create')}}" class="btn btn-primary"><i class="fas fa-plus"></i> Ajouter</a>
                            </div>
                        </div>

                        <div class="card-body">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th class="text-center">
                                            #
                                        </th>
                                        <th>Image</th>
                                        <th>Titre</th>
                                        <th>Catégorie</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach ($posts as $key=>$post)
                                        <tr>
                                            <td class="text-center">{{++$key}}</td>
                                            <td>
                                                <img src="{{$post->photo}}" alt="">
                                            </td>
                                            <td>{{$post->title}}</td>
                                            <td><span class="badge badge-primary">{{$post->category->name}}</span></td>
                                            <td>
                                                <div class="buttons">
                                                    {{-- <a href="#" class="btn btn-icon btn-success"><i class="fas fa-eye"></i></a> --}}
                                                    <a href="{{route('admin.actualites.edit', $post->id)}}" class="btn btn-icon btn-primary"><i class="far fa-edit"></i></a>
                                                    <a href="{{route('admin.actualites.destroy',$post->id)}}" class="btn btn-icon btn-danger delete-item"><i class="fas fa-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                    @endforeach
                                </tbody>
                            </table>
                        </div>
                        @if($posts->hasPages())
                        <div class="mt-4">
                                {!! $posts->withQueryString()->links('pagination::bootstrap-5') !!}
                            </div>
                        @endif
                    </div>
                </div>
            </div>
        </div>
    </section>

@endsection

