const projects = {
  horizon: {
    title: 'Consulter les documents d’un processus dans Horizon',
    context: 'Horizon · Alternance chez HIFI FILTER',
    period: 'Septembre 2026',
    role: 'Développement du composant et participation à son intégration',
    status: 'Intégré · suivi après déploiement',
    intro: 'J’ai développé un composant qui affiche les documents d’un processus interne directement dans son formulaire de validation.',
    need: 'Au moment de valider une étape, l’utilisateur doit pouvoir retrouver les fichiers associés au processus, selon ses droits d’accès.',
    contribution: [
      'Relier la liste des fichiers au processus en cours et afficher le nom et la description de chaque document.',
      'Déclencher la récupération du fichier lorsque l’utilisateur choisit de le télécharger.',
      'Prévoir les traductions, le cas où aucun document n’est disponible et la gestion des erreurs pour garder le formulaire utilisable.',
      'Vérifier le fonctionnement et participer à l’intégration dans les formulaires et au suivi du déploiement.'
    ],
    result: 'L’utilisateur peut voir les documents liés à l’étape en cours et télécharger le fichier voulu depuis le formulaire.',
    evidence: 'Choisissez une étape pour afficher ses documents ou voir le cas où la liste est vide. Le téléchargement contient un exemple fictif.',
    demo: initDocumentDemo,
    technologies: ['TypeScript', 'React', 'Fluent UI', 'Power Apps / PCF', 'Dataverse'],
    learning: 'Développement d’interface, intégration dans une application existante, gestion d’erreurs et prise en compte des retours de revue.'
  },
  dynamicchart: {
    title: 'Filtrer les données d’une fiche produit dans Hello Product',
    context: 'Hello Product · Alternance chez HIFI FILTER',
    period: 'Octobre 2026',
    role: 'Adaptation et intégration d’un composant existant',
    status: 'Travail d’intégration terminé',
    intro: 'J’ai adapté un composant de graphiques interactifs pour présenter les consommations et les demandes de prix dans une fiche produit.',
    need: 'Depuis la fiche d’un produit, les équipes ont besoin d’explorer ses consommations et ses demandes de prix en ajustant les filtres.',
    contribution: [
      'Adapter le composant existant pour l’intégrer dans la fiche et le relier au produit consulté.',
      'Améliorer la présentation et le comportement des filtres.',
      'Vérifier les calculs et le filtrage avec des tests automatisés.',
      'Intégrer les retours de la revue de code et documenter la configuration.'
    ],
    result: 'Le graphique s’adapte au produit consulté et aux filtres sélectionnés.',
    evidence: 'Changez l’indicateur affiché pour comparer les deux séries de valeurs fictives.',
    demo: initChartDemo,
    technologies: ['TypeScript', 'React', 'Dataverse', 'Power Apps / PCF', 'Tests automatisés'],
    learning: 'Reprise de code existant, affichage de données, ergonomie, tests et documentation.'
  },
  datacuddle: {
    title: 'Automatiser les tests sur Dataverse avec DataCuddle',
    context: 'DataCuddle · Stage de S4 et alternance chez HIFI FILTER',
    period: 'Avril–juin 2026, puis septembre–octobre 2026',
    role: 'Évolution du moteur de workflows et des vérifications automatisées',
    status: 'Scénarios pytest et vérifications à délai configurable',
    intro: 'DataCuddle est un outil Python interne qui permet de lire, modifier et vérifier des données dans Dataverse. Pendant mon stage, j’ai travaillé sur son moteur de workflows et sur les scénarios de test.',
    need: 'L’équipe voulait automatiser des scénarios qui préparent des données, déclenchent un traitement et vérifient son résultat. À mesure que les scénarios se complexifiaient, il fallait pouvoir ajouter des conditions, répéter des étapes et comprendre ce qui avait échoué.',
    contribution: [
      'Ajouter une action conditionnelle au moteur JSON et faire remonter l’échec d’une sous-étape au scénario.',
      'Contribuer aux fonctions de traitement des données, aux boucles sur des listes et aux traces d’exécution.',
      'Écrire des scénarios Python avec pytest qui utilisent les opérations de DataCuddle pour préparer et vérifier les données.',
      'En alternance, remplacer l’attente fixe par des vérifications répétées à intervalle configurable, jusqu’au résultat attendu ou au délai maximal.'
    ],
    choice: 'Une partie de la logique ajoutée aux workflows JSON existait déjà en Python. Après discussion avec l’équipe, nous avons choisi d’écrire les nouveaux scénarios de test en Python avec pytest, en réutilisant les opérations de DataCuddle.',
    result: 'Un scénario peut préparer ses données et vérifier le résultat d’un traitement. Pour un résultat différé, le test s’arrête dès que le résultat attendu apparaît et signale clairement un échec si le délai est dépassé.',
    evidence: 'Lancez l’une des deux simulations pour voir la vérification s’arrêter à l’obtention du résultat ou à l’expiration du délai.',
    demo: initPollingDemo,
    technologies: ['Python', 'pytest', 'JSON', 'Dataverse', 'Azure DevOps'],
    learning: 'Conception de scénarios de test, gestion des délais et maintenance d’un moteur de workflows.'
  },
  glisspro: {
    title: 'Développer une boutique de skis avec GlissPro',
    context: 'GlissPro · Projet universitaire',
    period: 'Janvier–avril 2025',
    team: '4 personnes',
    role: 'Panier, contrôle des quantités et base de données',
    choice: 'Une seule requête SQL récupère le stock disponible et la quantité déjà au panier. Le contrôle utilise ainsi la quantité totale demandée, y compris les ajouts précédents.',
    intro: 'En équipe de quatre, nous avons conçu une boutique de skis avec un catalogue, des comptes utilisateurs et un panier.',
    need: 'Le panier doit prendre en compte le stock disponible et les quantités déjà ajoutées pour ce client.',
    contribution: [
      'Modifier le traitement Flask de l’ajout au panier pour valider la quantité saisie et vérifier le stock.',
      'Regrouper la lecture du stock et de la quantité déjà au panier dans une requête SQL.',
      'Intervenir sur le modèle de la page du panier et contribuer au schéma SQL pour les comptes utilisateurs.'
    ],
    result: 'Lors de l’ajout au panier, l’application met à jour la quantité quand le stock le permet et affiche un message quand il est insuffisant.',
    evidence: 'Testez le contrôle de stock avec une quantité de skis au choix. L’article et le stock de départ sont fictifs.',
    demo: initCartDemo,
    technologies: ['Python', 'Flask', 'SQL', 'HTML / Jinja'],
    learning: 'Développement côté serveur, validation de formulaire, requêtes relationnelles et travail en équipe.'
  }
};

function initDocumentDemo(container) {
  const contents = 'Document fictif pour la démonstration Horizon.\n\nExemple de validation : vérifier les informations du dossier, puis confirmer l’étape.\n';
  const downloadUrl = `data:text/plain;charset=utf-8,${encodeURIComponent(contents)}`;
  container.innerHTML = `
    <label for="document-step">Étape du processus</label>
    <select id="document-step" aria-controls="document-demo-list">
      <option value="validation">Validation du dossier</option>
      <option value="archive">Archivage</option>
    </select>
    <p role="status" class="demo-status"></p>
    <ul class="demo-list" id="document-demo-list">
      <li><a href="${downloadUrl}" download="guide-de-validation-demo.txt">Télécharger le guide fictif (.txt)</a></li>
    </ul>`;
  const step = container.querySelector('#document-step');
  const documents = container.querySelector('#document-demo-list');
  const status = container.querySelector('[role="status"]');
  function showDocuments() {
    documents.hidden = step.value !== 'validation';
    status.textContent = documents.hidden ? 'Aucun document pour cette étape.' : 'Un document pour cette étape.';
  }
  step.addEventListener('change', showDocuments);
  showDocuments();
}

function initChartDemo(container) {
  const months = ['Janvier', 'Février', 'Mars', 'Avril'];
  const series = {
    consumption: [21, 33, 28, 42],
    requests: [14, 19, 13, 30]
  };
  container.innerHTML = `
    <label for="chart-metric">Indicateur</label>
    <select id="chart-metric" aria-controls="chart-demo-bars">
      <option value="consumption">Consommations</option>
      <option value="requests">Demandes de prix</option>
    </select>
    <table class="demo-chart" id="chart-demo-bars">
      <caption class="sr-only"></caption>
      <thead><tr><th scope="col">Mois</th><th scope="col">Volume</th></tr></thead>
      <tbody></tbody>
    </table>`;
  const metric = container.querySelector('#chart-metric');
  const caption = container.querySelector('caption');
  const rows = container.querySelector('tbody');
  function showMetric() {
    caption.textContent = `${metric.selectedOptions[0].textContent} · données fictives`;
    rows.innerHTML = series[metric.value].map((value, index) => `
      <tr>
        <th scope="row">${months[index]}</th>
        <td><span class="demo-bar" aria-hidden="true" style="--volume: ${value * 2}%"></span>${value}</td>
      </tr>`).join('');
  }
  metric.addEventListener('change', showMetric);
  showMetric();
}

function initPollingDemo(container) {
  container.innerHTML = `
    <label for="polling-scenario">Scénario</label>
    <select id="polling-scenario">
      <option value="available">Résultat disponible au troisième contrôle</option>
      <option value="timeout">Délai dépassé</option>
    </select>
    <button class="demo-run" type="button">Lancer les contrôles</button>
    <p class="demo-status" role="status"></p>
    <ol class="demo-list"></ol>`;
  const scenario = container.querySelector('#polling-scenario');
  const run = container.querySelector('button');
  const status = container.querySelector('[role="status"]');
  const timeline = container.querySelector('ol');
  let timer;
  run.addEventListener('click', () => {
    if (run.getAttribute('aria-disabled') === 'true') return;
    const resultStep = scenario.value === 'available' ? 3 : Infinity;
    const maxChecks = 4;
    let checks = 0;
    timeline.replaceChildren();
    status.textContent = 'Vérifications en cours…';
    run.setAttribute('aria-disabled', 'true');
    scenario.disabled = true;

    function checkResult() {
      checks += 1;
      const available = checks === resultStep;
      const entry = document.createElement('li');
      entry.textContent = available ? 'Résultat disponible' : 'Résultat en attente';
      timeline.append(entry);

      if (available || checks === maxChecks) {
        status.textContent = available ? `Résultat trouvé après ${checks} contrôles.` : `Délai maximal atteint après ${checks} contrôles.`;
        run.removeAttribute('aria-disabled');
        scenario.disabled = false;
        return;
      }
      timer = setTimeout(checkResult, 450);
    }

    checkResult();
  });
  return () => clearTimeout(timer);
}

function initCartDemo(container) {
  container.innerHTML = `
    <dl class="demo-cart-data">
      <div><dt>Article</dt><dd>Ski de piste</dd></div>
      <div><dt>Stock restant</dt><dd class="cart-stock">3</dd></div>
      <div><dt>Au panier</dt><dd class="cart-quantity">0</dd></div>
    </dl>
    <form class="demo-cart-form">
      <label for="cart-demo-quantity">Quantité à ajouter</label>
      <input id="cart-demo-quantity" type="number" min="1" step="1" value="1" required>
      <button type="submit">Ajouter au panier</button>
    </form>
    <p class="demo-status" role="status"></p>`;
  const form = container.querySelector('form');
  const quantity = container.querySelector('input');
  const stockCount = container.querySelector('.cart-stock');
  const cartCount = container.querySelector('.cart-quantity');
  const status = container.querySelector('[role="status"]');
  const totalStock = 3;
  let inCart = 0;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const toAdd = quantity.valueAsNumber;
    const remaining = totalStock - inCart;
    if (toAdd > remaining) {
      status.textContent = `Stock insuffisant. Quantité disponible : ${remaining}.`;
      return;
    }
    inCart += toAdd;
    stockCount.textContent = totalStock - inCart;
    cartCount.textContent = inCart;
    status.textContent = `Panier mis à jour. Quantité au panier : ${inCart}.`;
  });
}

const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const dialog = document.querySelector('#project-dialog');
const dialogContent = document.querySelector('#dialog-content');
let projectTrigger = null;
let stopDemo = null;

function openProject(key, trigger) {
  const project = projects[key];
  if (!project) return;
  projectTrigger = trigger;
  dialogContent.innerHTML = `
    <p class="dialog-kicker">${escapeHTML(project.context)}</p>
    <h2 id="dialog-title">${escapeHTML(project.title)}</h2>
    <p class="dialog-intro">${escapeHTML(project.intro)}</p>
    <dl class="dialog-facts"><div><dt>Période</dt><dd>${escapeHTML(project.period)}</dd></div><div><dt>Ma contribution</dt><dd>${escapeHTML(project.role)}</dd></div><div><dt>${project.team ? 'Équipe' : 'Avancement'}</dt><dd>${escapeHTML(project.team ?? project.status)}</dd></div></dl>
    <section class="dialog-section"><h3>Le besoin</h3><p>${escapeHTML(project.need)}</p></section>
    <section class="dialog-section"><h3>Ce que j’ai réalisé</h3><ul>${project.contribution.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul></section>
    ${project.choice ? `<section class="dialog-section dialog-choice"><h3>Le choix technique</h3><p>${escapeHTML(project.choice)}</p></section>` : ''}
    <section class="dialog-section"><h3>Le résultat</h3><p>${escapeHTML(project.result)}</p></section>
    <section class="dialog-evidence"><h3>Démonstration illustrative</h3><p>${escapeHTML(project.evidence)}</p><div class="project-demo"></div></section>
    <section class="dialog-technologies"><p>TECHNOLOGIES MOBILISÉES</p><div class="project-tags">${project.technologies.map(item => `<span>${escapeHTML(item)}</span>`).join('')}</div></section>
    <p class="dialog-footer"><strong>Compétences mises en pratique</strong> · ${escapeHTML(project.learning)}</p>`;
  stopDemo = project.demo(dialogContent.querySelector('.project-demo'));
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => openProject(button.dataset.project, button)));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
});
dialog.addEventListener('close', () => {
  stopDemo?.();
  stopDemo = null;
  document.body.style.overflow = '';
  projectTrigger?.focus({ preventScroll: true });
});

const menuButton = document.querySelector('.menu-toggle');
function closeMenu() {
  document.body.classList.remove('menu-is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-is-open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!document.querySelector('.site-header').contains(event.target)) closeMenu();
});

const navLinks = [...document.querySelectorAll('.main-nav a')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-20% 0px -55% 0px', threshold: 0 });
document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));

function initializeContactForm() {
  const form = document.querySelector('#contact-form');
  const address = form.dataset.endpoint.trim();
  if (!address) return;

  let endpoint;
  try {
    endpoint = new URL(address, document.baseURI);
  } catch {
    return;
  }
  const localPreview = endpoint.origin === window.location.origin && ['localhost', '127.0.0.1', '[::1]'].includes(endpoint.hostname);
  if (endpoint.protocol !== 'https:' && !(endpoint.protocol === 'http:' && localPreview)) return;
  const formSubmit = endpoint.origin === 'https://formsubmit.co' && /^\/ajax\/[^/]+$/.test(endpoint.pathname);

  const status = document.querySelector('#contact-feedback');
  const submitButton = form.querySelector('button[type="submit"]');
  const fields = form.querySelectorAll('input, textarea');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitButton.disabled) return;

    const data = new FormData(form);
    const name = data.get('name').trim();
    const message = data.get('message').trim();
    if (!name || message.length < 10) {
      status.textContent = 'Indiquez votre nom et écrivez un message d’au moins dix caractères.';
      form.elements.namedItem(name ? 'message' : 'name').focus();
      return;
    }
    data.set('name', name);
    data.set('message', message);

    submitButton.disabled = true;
    fields.forEach(field => { field.readOnly = true; });
    status.textContent = 'Envoi en cours…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), formSubmit ? 60000 : 12000);
    try {
      const headers = { Accept: 'application/json' };
      let body = data;
      if (formSubmit) {
        headers['Content-Type'] = 'application/json';
        body = JSON.stringify({
          ...Object.fromEntries(data),
          _subject: 'Nouveau message depuis le portfolio',
          _url: 'https://gabinmrl.github.io/portfolio-gabin-morel/'
        });
      }
      const response = await fetch(endpoint, {
        method: 'POST',
        headers,
        body,
        redirect: 'error',
        signal: controller.signal
      });
      const result = response.ok ? await response.json() : null;
      const submitted = formSubmit
        ? result?.success === true || result?.success === 'true'
        : result?.ok === true;
      if (!submitted) throw new Error('Contact submission was not acknowledged');
      form.reset();
      status.textContent = 'Merci, votre message a été transmis.';
    } catch {
      status.textContent = formSubmit && controller.signal.aborted
        ? 'Le service tarde à répondre. Votre message a peut-être déjà été transmis. Votre texte est conservé.'
        : 'L’envoi n’a pas pu être confirmé. Votre texte est conservé.';
    } finally {
      clearTimeout(timeout);
      submitButton.disabled = false;
      fields.forEach(field => { field.readOnly = false; });
    }
  });
  document.querySelector('#contact-unavailable').hidden = true;
  form.hidden = false;
}

initializeContactForm();
