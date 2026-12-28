@extends('admin.layout.app')

@section('content')
    <section class="section">
        <div class="section-header">
            <h1>Categories Documents</h1>
            <div class="section-header-breadcrumb">
                <div class="breadcrumb-item active"><a href="{{route('admin.dashboard')}}">Tableau de board</a></div>
                <div class="breadcrumb-item"><a href="#">Catégories Documents</a></div>
            </div>
        </div>

        <div class="section-body">
            <h2 class="section-title">Catégories Documents</h2>
            <p class="section-lead">
                La liste des Categories Documents
            </p>

            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h4>Toutes les Catégories</h4>
                            <div class="card-header-action">
                                <button type="button" data-toggle="modal" data-target="#addCategoryDocumentForm" class="btn btn-primary"><i class="fas fa-plus"></i> Ajouter</button>
                            </div>
                        </div>

                        <div class="card-body">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th class="text-center">
                                            #
                                        </th>
                                        <th>Nom</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach ($categories as $key=>$category)
                                        <tr>
                                            <td class="text-center">{{++$key}}</td>
                                            <td>{{$category->name}}</td>
                                            <td>
                                                <div class="buttons">
                                                    <button
                                                        type="button"
                                                        data-toggle="modal"
                                                        data-target="#editCategoryDocumentForm-{{$category->id}}" href="#"
                                                        class="btn btn-icon btn-primary"><i class="far fa-edit"></i>
                                                    </button>
                                                    <a href="{{route('admin.category-documents.destroy',$category->id)}}" class="btn btn-icon btn-danger delete-item"><i class="fas fa-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                    @endforeach
                                </tbody>
                            </table>
                        </div>
                        @if($categories->hasPages())
                        <div class="mt-4">
                                {!! $categories->withQueryString()->links('pagination::bootstrap-5') !!}
                            </div>
                        @endif
                    </div>
                </div>
            </div>
        </div>
    </section>

    @include('admin.publications.category-document.add-category-document-form')

    @foreach ($categories as $category)
        @include('admin.publications.category-document.edit-category-document-form')
    @endforeach

@endsection

