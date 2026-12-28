<div class="modal fade" tabindex="-1" role="dialog" id="editCategoryActualityForm-{{$category->id}}">
    <div class="modal-dialog" role="document">
        <div class="modal-content">
            <form action="{{route('admin.category-actualites.update',$category->id)}}" method="POST">
                @csrf
                @method('PUT')
                <div class="modal-header">
                    <h5 class="modal-title">Modifier une Catégorie pour Actualité</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label>Nom de la Catégorie</label>
                        <input type="text" class="form-control" name="name" value="{{$category->name}}">
                    </div>
                </div>
                <div class="modal-footer bg-whitesmoke br">
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">Fermer</button>
                    <button type="submit" class="btn btn-primary">Modifier</button>
                </div>
            </form>
        </div>
    </div>
</div>
