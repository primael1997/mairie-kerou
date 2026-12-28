@extends('admin.layout.app')

@section('content')
    <section class="section">
        <div class="section-header">
            <h1>Elus Municipaux</h1>
            <div class="section-header-breadcrumb">
                <div class="breadcrumb-item active"><a href="{{route('admin.dashboard')}}">Tableau de board</a></div>
                <div class="breadcrumb-item"><a href="#">Elus Municipaux</a></div>
            </div>
        </div>

        <div class="section-body">
            <h2 class="section-title">Elus Municipaux</h2>
            <p class="section-lead">
                La liste des Elus Municipaux
            </p>

            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h4>Tout les Elus</h4>
                            <div class="card-header-action">
                                <a href="{{route('admin.municipalites.create')}}" class="btn btn-primary"><i class="fas fa-plus"></i> Ajouter</a>
                            </div>
                        </div>

                        <div class="card-body">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th class="text-center">
                                            #
                                        </th>
                                        <th>Photo</th>
                                        <th>Nom</th>
                                        <th>Poste</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach ($membres as $key=>$membre)
                                        <tr>
                                            <td class="text-center">{{++$key}}</td>
                                            <td><img src="{{$membre->photo}}" alt=""></td>
                                            <td>{{$membre->nom}} {{$membre->prenom}}</td>
                                            <td><span>{{$membre->fonction}}</span></td>
                                            <td>
                                                <div class="buttons">
                                                    {{-- <a href="#" class="btn btn-icon btn-success"><i class="fas fa-eye"></i></a> --}}
                                                    <a href="{{route('admin.municipalites.edit', $membre->id)}}" class="btn btn-icon btn-primary"><i class="far fa-edit"></i></a>
                                                    <a href="{{route('admin.municipalites.destroy',$membre->id)}}" class="btn btn-icon btn-danger delete-item"><i class="fas fa-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                    @endforeach
                                </tbody>
                            </table>
                        </div>
                        @if($membres->hasPages())
                        <div class="mt-4">
                                {!! $membres->withQueryString()->links('pagination::bootstrap-5') !!}
                            </div>
                        @endif
                    </div>
                </div>

            </div>
        </div>
    </section>

@endsection

