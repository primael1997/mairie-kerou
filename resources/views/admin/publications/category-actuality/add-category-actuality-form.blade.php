<div class="modal fade" tabindex="-1" role="dialog" id="addCategoryActualityForm">
    <div class="modal-dialog" role="document">
        <div class="modal-content">
            <form action="{{route('admin.category-actualites.store')}}" method="POST">
                @csrf
                <div class="modal-header">
                    <h5 class="modal-title">Ajouter une Catégorie pour Actualité</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label>Nom de la Catégorie</label>
                        <input type="text" class="form-control" name="name">
                    </div>
                </div>
                <div class="modal-footer bg-whitesmoke br">
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">Fermer</button>
                    <button type="submit" class="btn btn-primary">Sauvegarder</button>
                </div>
            </form>
        </div>
    </div>
</div>
