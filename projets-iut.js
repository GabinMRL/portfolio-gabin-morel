Object.assign(projects, {
  goldencoast: {
    title: 'Golden Coast — Gérer les emplacements d’un festival',
    context: 'IUT · Projet universitaire en équipe',
    period: 'Année universitaire 2025–2026',
    role: 'Carte, traductions, API et base de données',
    choice: 'Une modification du modèle de données des emplacements touche aussi les services et les prestataires. J’ai adapté les contrôleurs et les routes dans le même changement, puis complété Swagger pour expliquer les données attendues.',
    team: '5 personnes',
    evidence: 'Les liens GitHub permettent de retrouver les contributions dans le dépôt de l’équipe.',
    intro: 'Nous avons développé une application pour organiser un festival, visualiser le site et gérer les emplacements, prestataires et services.',
    need: 'La carte doit aider à situer les emplacements et afficher les informations utiles à leur gestion. Les routes de l’API doivent suivre les évolutions de la base.',
    contribution: [
      'Faire évoluer les fenêtres d’information de la carte et le formulaire des emplacements, avec des libellés en français et en anglais.',
      'Adapter les modèles, les contrôleurs et les routes des emplacements, prestataires et services après une modification du schéma SQL.',
      'Compléter la documentation Swagger des routes de programmation, de scènes, de services et d’avis.'
    ],
    result: 'La carte permet de consulter les emplacements. La documentation précise comment utiliser les routes mises à jour.',
    screenshot: {
      src: 'images/golden-coast-emplacement.webp',
      alt: 'Fenêtre d’un emplacement attribué avec sa surface, ses prises et son accès à l’eau sur la carte Golden Coast',
      caption: 'Emplacement attribué. Capture de la SAÉ lancée localement avec les données de démonstration du projet.',
      width: 1363,
      height: 936
    },
    demo: container => showAcademicEvidence(container, 'goldencoast'),
    links: [
      { label: 'Dépôt de l’équipe', url: 'https://github.com/EthanRTZ/SAE_S3' },
      { label: 'Ma contribution à la carte', url: 'https://github.com/EthanRTZ/SAE_S3/commit/81a5fd2f892c72efa39b36ae69fc13aa1aa15a33' },
      { label: 'Mes modifications de la base et de l’API', url: 'https://github.com/EthanRTZ/SAE_S3/commit/6262a510d361d12ef81d705a049c00d5cdaf4cb3' },
      { label: 'Ma contribution à la documentation Swagger', url: 'https://github.com/EthanRTZ/SAE_S3/commit/d6fe85693a3cbacfee17be6abf205472ccd6d7aa' }
    ],
    technologies: ['Vue 3', 'Node.js', 'Express', 'PostgreSQL', 'Swagger'],
    learning: 'Faire évoluer une interface, une API et une base relationnelle au sein d’un projet d’équipe.'
  },
  puissancex: {
    title: 'Puissance X — Programmer un adversaire',
    context: 'IUT · Projet universitaire en équipe',
    period: 'Mai–juin 2025',
    role: 'Version JavaFX et algorithme du robot',
    choice: 'Le robot traite d’abord les coups décisifs, gagner immédiatement ou bloquer une victoire adverse. Dans les autres cas, minimax explore les réponses possibles à une profondeur fixée à quatre.',
    team: '5 personnes',
    evidence: 'Les liens GitHub permettent de retrouver les contributions dans le dépôt de l’équipe.',
    intro: 'Puissance X est un jeu d’alignement jouable en console et avec une interface JavaFX. Le joueur peut affronter un robot.',
    need: 'Le robot doit choisir un coup valide, repérer une victoire immédiate et éviter de laisser l’adversaire gagner au prochain tour.',
    contribution: [
      'Participer à l’intégration de la version graphique.',
      'Faire évoluer le robot pour qu’il privilégie un coup gagnant et bloque une menace immédiate. Pour les autres situations, il utilise minimax pour explorer les suites de coups possibles.'
    ],
    result: 'Le robot évalue les positions du plateau et choisit un coup selon les réponses possibles de son adversaire.',
    screenshot: {
      src: 'images/puissance-x-console.webp',
      width: 640,
      height: 644,
      alt: 'Plateau Puissance X en console avec un message après la saisie de la lettre A',
      caption: 'Dans la version console, une saisie invalide déclenche un message et le jeu redemande une colonne.'
    },
    demo: container => showAcademicEvidence(container, 'puissancex'),
    links: [
      { label: 'Dépôt de l’équipe', url: 'https://github.com/EthanRTZ/SAE_2.126' },
      { label: 'Ma contribution à l’algorithme du robot', url: 'https://github.com/EthanRTZ/SAE_2.126/commit/d84a3ca4b5a6ea7017873584bde64f22a1891da0' }
    ],
    technologies: ['Java', 'JavaFX', 'Boardifier'],
    learning: 'Séparer la logique du jeu de l’affichage et expliquer la stratégie d’un algorithme de décision.'
  },
});

function showAcademicEvidence(container, key) {
  const project = projects[key];
  container.closest('.dialog-evidence').querySelector('h3').textContent = 'Code et contributions';

  if (project.screenshot) {
    const figure = document.createElement('figure');
    figure.className = 'project-screenshot';
    if (project.screenshot.width > project.screenshot.height) {
      figure.classList.add('project-screenshot-wide');
    }
    const image = document.createElement('img');
    image.src = project.screenshot.src;
    image.alt = project.screenshot.alt;
    image.width = project.screenshot.width;
    image.height = project.screenshot.height;
    image.decoding = 'async';
    const caption = document.createElement('figcaption');
    caption.textContent = project.screenshot.caption;
    figure.append(image, caption);
    container.append(figure);
  }

  const links = document.createElement('ul');
  links.className = 'project-links';
  for (const link of project.links) {
    const item = document.createElement('li');
    const anchor = document.createElement('a');
    anchor.href = link.url;
    anchor.textContent = link.label;
    item.append(anchor);
    links.append(item);
  }
  container.append(links);
}

document.querySelector('[data-project="glisspro"]').insertAdjacentHTML('beforebegin',
  '<a class="text-link" href="https://github.com/EthanRTZ/SAE_204-5/commit/319c0e031c99011a13b1f622da1d72c26a5e8ccc">Ma contribution au panier</a>');
