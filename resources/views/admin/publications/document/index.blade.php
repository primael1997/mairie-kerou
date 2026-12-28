@extends('admin.layout.app')

@section('content')
    <section class="section">
        <div class="section-header">
            <h1>Documents</h1>
            <div class="section-header-breadcrumb">
                <div class="breadcrumb-item active"><a href="{{route('admin.dashboard')}}">Tableau de board</a></div>
                <div class="breadcrumb-item"><a href="#">Document</a></div>
            </div>
        </div>

        <div class="section-body">
            <h2 class="section-title">Documents</h2>
            <p class="section-lead">
                La liste des Documents
            </p>

            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h4>Tout les Documents</h4>
                            <div class="card-header-action">
                                <a href="{{route('admin.documents.create')}}" class="btn btn-primary"><i class="fas fa-plus"></i> Ajouter</a>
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
                                    @foreach ($documents as $key=>$document)
                                        <tr>
                                            <td class="text-center">{{++$key}}</td>
                                            <td><i class="fas fa-file"></i></td>
                                            <td>{{$document->titre}}</td>
                                            {{-- <td><span class="badge badge-primary">{{$document->category->name}}</span></td> --}}
                                            <td>
                                                <div class="buttons">
                                                    {{-- <a href="#" class="btn btn-icon btn-success"><i class="fas fa-eye"></i></a> --}}
                                                    <a href="{{route('admin.documents.edit', $document->id)}}" class="btn btn-icon btn-primary"><i class="far fa-edit"></i></a>
                                                    <a href="{{route('admin.documents.destroy',$document->id)}}" class="btn btn-icon btn-danger delete-item"><i class="fas fa-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                    @endforeach
                                </tbody>
                            </table>
                        </div>
                        @if($documents->hasPages())
                        <div class="mt-4">
                                {!! $documents->withQueryString()->links('pagination::bootstrap-5') !!}
                            </div>
                        @endif
                    </div>
                </div>

            </div>
        </div>
    </section>

@endsection

