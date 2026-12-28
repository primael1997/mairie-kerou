<div class="main-sidebar sidebar-style-2">
    <aside id="sidebar-wrapper">
        <div class="sidebar-brand">
            <a href="{{route('admin.dashboard')}}">Mairie Kérou</a>
        </div>
        <div class="sidebar-brand sidebar-brand-sm">
            <a href="{{route('admin.dashboard')}}">St</a>
        </div>
        <ul class="sidebar-menu">
            <li class="menu-header">Tableau de board</li>
            <li class="{{ setActive(['admin.dashboard']) }}">
                <a class="nav-link" href="{{route('admin.dashboard')}}"><i class="fas fa-fire"></i>
                    <span>Tableau de board</span>
                </a>
            </li>

            <li class="menu-header">Menu</li>

            <li class="dropdown {{ setActive([
                'admin.category-actualites.*',
                'admin.category-documents.*',
                'admin.actualites.*',
                'admin.documents.*',
                ])
            }}">
                <a href="#" class="nav-link has-dropdown">
                    <i class="fas fa-user"></i>
                    <span>Publications</span>
                </a>
                <ul class="dropdown-menu">
                    <li class="{{setActive(['admin.category-actualites.*'])}}"><a class="nav-link" href="{{route('admin.category-actualites.index')}}">Catégorie Actualités</a></li>
                    <li class="{{setActive(['admin.category-documents.*'])}}"><a class="nav-link" href="{{route('admin.category-documents.index')}}">Catégorie Documents</a></li>
                    <li class="{{setActive(['admin.actualites.*'])}}"><a class="nav-link" href="{{route('admin.actualites.index')}}">Actualités</a></li>
                    <li class="{{setActive(['admin.documents.*'])}}"><a class="nav-link" href="{{route('admin.documents.index')}}">Documents</a></li>
                </ul>
            </li>

            <li class="dropdown {{ setActive([
                'admin.municipalites.*',
                'admin.mot-du-maire.*',
                ])
            }}">
                <a href="#" class="nav-link has-dropdown">
                    <i class="fas fa-user"></i>
                    <span>La Mairie</span>
                </a>
                <ul class="dropdown-menu">
                    <li class="{{ setActive(['admin.municipalites.*'])}}"><a class="nav-link" href="{{route('admin.municipalites.index')}}">Les Elus</a></li>
                    <li class="{{ setActive(['admin.mot-du-maire.*'])}}"><a class="nav-link" href="{{route('admin.mot-du-maire.create')}}">Mot du Maire</a></li>
                    <li class=""><a class="nav-link" href="index-0.html">Cabinet du Maire</a></li>
                    <li class=""><a class="nav-link" href="index-0.html">Secretariat Executif</a></li>
                    <li class=""><a class="nav-link" href="index-0.html">Organigramme</a></li>
                    <li class=""><a class="nav-link" href="index-0.html">Ancien Maire</a></li>
                </ul>
            </li>

            <li class="dropdown ">
                <a href="#" class="nav-link has-dropdown">
                    <i class="fas fa-user"></i>
                    <span>Kérou</span>
                </a>
                <ul class="dropdown-menu">
                    <li class=""><a class="nav-link" href="index-0.html">Projets</a></li>
                    <li class=""><a class="nav-link" href="index-0.html">Produits du terroir</a></li>
                    <li class=""><a class="nav-link" href="index-0.html">Partenaire</a></li>
                </ul>
            </li>

            <li class="dropdown ">
                <a href="#" class="nav-link has-dropdown">
                    <i class="fas fa-user"></i>
                    <span>Nos Services</span>
                </a>
                <ul class="dropdown-menu">
                    <li class=""><a class="nav-link" href="index-0.html">Catégorie Services</a></li>
                    <li class=""><a class="nav-link" href="index-0.html">Les Services</a></li>
                </ul>
            </li>

            <li class="">
                <a class="nav-link" href="blank.html"><i class="fas fa-fire"></i>
                    <span>Gestion des Mails</span>
                </a>
            </li>

            <li class="">
                <a class="nav-link" href="blank.html"><i class="fas fa-fire"></i>
                    <span>Gestion des Utilisateurs</span>
                </a>
            </li>

            <li class="">
                <a class="nav-link" href="blank.html"><i class="fas fa-fire"></i>
                    <span>Paramètres</span>
                </a>
            </li>
        </ul>

        {{-- <div class="mt-4 mb-4 p-3 hide-sidebar-mini">
            <a href="https://getstisla.com/docs" class="btn btn-primary btn-lg btn-block btn-icon-split">
                <i class="fas fa-rocket"></i> Documentation
            </a>
        </div> --}}
    </aside>
</div>
