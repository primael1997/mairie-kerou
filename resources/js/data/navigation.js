export const navigation = [
  {
    label: 'Kérou',
    children: [
      { label: 'Historique & Présentation', href: '/kerou/presentation' },
      { label: 'Projets', href: '/kerou/projets' },
      { label: 'Produits du terroir', href: '/kerou/produits-du-terroir' },
      { label: 'Nos partenaires', href: '/kerou/partenaires' },
    ],
  },
  {
    label: 'La Mairie',
    children: [
      { label: 'Mot & cabinet du maire', href: '/mairie/mot-du-maire' },
      { label: 'Municipalités', href: '/mairie/municipalites' },
      { label: 'Secretariat Executif', href: '/mairie/secretariat-executif' },
      { label: 'Organigramme', href: '/mairie/organigramme' },
      { label: 'Ancien Maire', href: '/mairie/ancien-maire' },
    ],
  },
  {
    label: 'Nos Services' , href: '/services'
  },
  {
    label: 'Publications',
    children: [
      { label: 'Actualités', href: '/publications/actualites' },
      { label: 'Documents', href: '/publications/documents' },
      { label: 'Communiqués', href: '/publications/communiques' },
      { label: 'Galerie photo', href: '/publications/galeries' },
    ],
  },
  {
    label: 'Opportunités',
    children: [
      { label: "Offres d'emploi", href: '/opportunites/offres-emploi' },
      { label: 'Marchés publics', href: '/opportunites/marches-publics' },
    ],
  },
  { label: 'Espace Citoyen', href: '/contact', cta: true },
];
