// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un fichier de composant .astro ?",
    "options": [
      "Un composant de classe JavaScript purement côté client",
      "Un fichier CSS traité par Tailwind",
      "Un composant qui combine dans un seul fichier un script frontmatter exécuté côté serveur et un modèle semblable au HTML",
      "Un fichier de configuration JSON pour le build"
    ],
    "correctIndex": 2,
    "explanation": "Un fichier .astro possède une clôture frontmatter optionnelle en haut et un modèle en dessous, et il est rendu en HTML sur le serveur.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Que fait la clôture frontmatter --- dans un fichier .astro ?",
    "options": [
      "Elle marque un bundle de script côté client",
      "Elle définit un bloc de propriétés personnalisées CSS",
      "Elle déclare un élément personnalisé de type web component",
      "Elle marque du TypeScript/JavaScript qui s'exécute uniquement sur le serveur et n'est pas envoyé au navigateur"
    ],
    "correctIndex": 3,
    "explanation": "Le code entre les deux clôtures --- s'exécute une fois pendant le build ou le traitement de la requête, de sorte que les variables calculées là se retrouvent dans le modèle, mais le code lui-même reste côté serveur.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Où les fichiers de composants .astro peuvent-ils vivre pour être réutilisés ?",
    "options": [
      "Généralement dans src/components/, importés et utilisés comme des balises HTML dans d'autres modèles",
      "Uniquement dans le dossier public/",
      "Uniquement dans node_modules",
      "Uniquement comme points d'entrée index"
    ],
    "correctIndex": 0,
    "explanation": "Astro n'impose aucun dossier, mais src/components/ est l'emplacement habituel et les composants sont importés par chemin.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "components",
      "project-structure"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Comment un composant .astro reçoit-il ses props ?",
    "options": [
      "Via un hook useProps de style React",
      "Via Astro.props, généralement déstructuré dans le frontmatter",
      "Via les props window.location",
      "Uniquement via des variables CSS"
    ],
    "correctIndex": 1,
    "explanation": "Astro.props est un objet d'attributs passés par le parent ; déstructurer const { title } = Astro.props est idiomatique.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Comment typer les props d'un composant .astro ?",
    "options": [
      "Ajouter un objet propTypes au modèle",
      "Annoter chaque attribut HTML",
      "Utiliser JSDoc sur la balise fermante",
      "Exporter une interface Props dans le frontmatter et déstructurer Astro.props"
    ],
    "correctIndex": 3,
    "explanation": "Exporter interface Props permet la vérification des types des props acceptées par le composant.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "components",
      "typescript"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Quel est le contenu par défaut d'un <slot /> lorsqu'aucun enfant n'est passé ?",
    "options": [
      "Une erreur est levée au moment du build",
      "Le mot slot est affiché",
      "Le contenu de secours écrit entre les balises du slot est rendu",
      "Rien ne peut jamais être rendu"
    ],
    "correctIndex": 2,
    "explanation": "Tout balisage à l'intérieur de <slot>...</slot> sert de contenu de secours affiché lorsque le parent ne passe aucun enfant.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Comment fonctionne un slot nommé dans Astro ?",
    "options": [
      "Le parent utilise un import nommé pour chaque slot",
      "L'enfant définit slot='name' sur un élément et le composant le rend à <slot name='name' />",
      "Le nom du slot doit correspondre à une classe CSS",
      "Les slots nommés exigent une hydratation côté client"
    ],
    "correctIndex": 1,
    "explanation": "Les slots nommés permettent à une mise en page de placer le contenu d'en-tête, de pied de page ou latéral dans des zones distinctes.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Comment un composant peut-il vérifier si un slot a été fourni ?",
    "options": [
      "Avec Astro.slots.has('name') dans le frontmatter",
      "Avec un sélecteur CSS :has sur slot",
      "Avec document.querySelector('slot')",
      "Les slots ne peuvent pas être détectés"
    ],
    "correctIndex": 0,
    "explanation": "Astro.slots.has() retourne un booléen afin que le composant puisse rendre conditionnellement des conteneurs.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Que deviennent par défaut les expressions {value} dans le balisage .astro ?",
    "options": [
      "La valeur est toujours rendue comme du HTML brut",
      "La valeur est envoyée au client pour hydratation",
      "La valeur est insérée dans le HTML et échappée afin d'éviter l'injection de balisage",
      "Les expressions ne fonctionnent qu'à l'intérieur des scripts"
    ],
    "correctIndex": 2,
    "explanation": "Astro échappe la sortie des expressions ; utilisez set:html explicitement lorsque du HTML brut est intentionnel.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Que fait la directive set:html ?",
    "options": [
      "Elle échappe les entités HTML dans une chaîne",
      "Elle charge un fichier de script externe",
      "Elle définit le jeu de caractères de la page",
      "Elle rend une chaîne comme du HTML brut à l'intérieur de l'élément, sans échappement"
    ],
    "correctIndex": 3,
    "explanation": "set:html désactive l'échappement, donc il ne doit être utilisé qu'avec du balisage de confiance en raison du risque XSS.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Que fait <Fragment> dans un modèle .astro ?",
    "options": [
      "Il regroupe plusieurs éléments sans ajouter d'élément conteneur à la sortie",
      "Il crée une frontière de shadow DOM",
      "Il télécharge un composant côté client",
      "Il répète ses enfants 100 fois"
    ],
    "correctIndex": 0,
    "explanation": "Fragment est utile dans les résultats de getStaticPaths et comme conteneur de slot ; il n'émet aucun nœud DOM propre.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "routing"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Quelle affirmation décrit correctement l'architecture islands d'Astro ?",
    "options": [
      "Chaque composant est un îlot client par défaut",
      "Les pages sont principalement du HTML statique et seuls les îlots interactifs envoient du JavaScript à hydrater",
      "Le JavaScript s'exécute uniquement sur le serveur",
      "Toute la page est une seule racine d'hydratation comme une SPA"
    ],
    "correctIndex": 1,
    "explanation": "Les îlots conservent la majeure partie de la page en HTML sans JS et n'hydratent que les composants interactifs marqués avec des directives client.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Pourquoi les composants .astro simples n'envoient-ils par défaut aucun JavaScript ?",
    "options": [
      "Parce qu'Astro interdit les scripts",
      "Parce qu'ils sont convertis en images",
      "Parce que le navigateur les désactive",
      "Parce qu'ils sont entièrement rendus sur le serveur en HTML simple, sans runtime client nécessaire"
    ],
    "correctIndex": 3,
    "explanation": "Sans directive client, aucun code de framework n'est envoyé, ce qui maintient faible le poids initial de la page.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "components",
      "islands-and-hydration"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Que faut-il faire avant d'utiliser un composant React avec une directive client dans Astro ?",
    "options": [
      "Le renommer en .astro",
      "L'ajouter au dossier public",
      "Installer le moteur de rendu de l'intégration React et l'ajouter à astro.config",
      "L'envelopper dans un Fragment"
    ],
    "correctIndex": 2,
    "explanation": "Les composants de framework nécessitent l'ajout de leur intégration, par exemple @astrojs/react, avant que les directives d'hydratation ne fonctionnent.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "configuration"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Quelles sont les exigences pour les props passées à un composant de framework hydraté ?",
    "options": [
      "Elles peuvent contenir des fonctions actives et des nœuds DOM",
      "Elles doivent être sérialisables, car elles sont intégrées dans le HTML de la page pour le client",
      "Elles doivent être des variables CSS",
      "Les fonctions sont appelées sur le serveur après l'hydratation"
    ],
    "correctIndex": 1,
    "explanation": "Les props des îlots franchissent la frontière serveur/client sous forme de données sérialisées, donc les fonctions et les instances de classe ne peuvent pas être passées.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Quel est l'objectif principal d'Astro ?",
    "options": [
      "Construire des sites axés sur le contenu qui envoient du HTML par défaut et du JavaScript seulement là où l'interactivité est nécessaire",
      "Construire des applications mobiles natives",
      "Exécuter une base de données dans le navigateur",
      "Remplacer le CSS pour tous les styles"
    ],
    "correctIndex": 0,
    "explanation": "Astro est un framework web optimisé pour les sites de contenu, les blogs, la documentation et les pages marketing qui ont besoin de peu ou pas de JS.",
    "docUrl": "https://docs.astro.build/en/concepts/why-astro/",
    "topics": [
      "islands-and-hydration",
      "project-structure"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Que fait client:load ?",
    "options": [
      "Hydrate seulement lorsque l'élément entre dans la vue au défilement",
      "Ignore entièrement le rendu côté serveur",
      "Hydrate le composant immédiatement au chargement de la page",
      "Diffère l'hydratation jusqu'à ce que le navigateur soit inactif"
    ],
    "correctIndex": 2,
    "explanation": "client:load est l'option eager, adaptée à un menu de navigation ou à une boîte de recherche nécessaire immédiatement.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Que fait client:idle ?",
    "options": [
      "Hydrate avant que le moindre HTML soit analysé",
      "N'hydrate jamais sans interaction",
      "Ne fonctionne que sur les réseaux mobiles",
      "Hydrate le composant après que le navigateur atteigne une période d'inactivité, suite au chargement de la page"
    ],
    "correctIndex": 3,
    "explanation": "client:idle utilise requestIdleCallback afin que les widgets non critiques ne concurrencent pas le premier affichage.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Que fait client:visible ?",
    "options": [
      "Hydrate le composant lorsqu'il entre dans le viewport au défilement",
      "Hydrate lorsque l'onglet devient visible",
      "Hydrate uniquement au survol",
      "Hydrate uniquement pour les utilisateurs de lecteurs d'écran"
    ],
    "correctIndex": 0,
    "explanation": "client:visible observe l'élément avec IntersectionObserver et l'hydrate dès qu'il approche de la vue.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Que requiert client:media ?",
    "options": [
      "Uniquement une largeur de viewport en pixels",
      "Une chaîne de requête média, et l'hydratation se produit lorsque la requête correspond",
      "Une invite d'autorisation utilisateur",
      "L'enregistrement d'un service worker"
    ],
    "correctIndex": 1,
    "explanation": "Par exemple client:media='(max-width: 600px)' hydrate un menu réservé au mobile uniquement sur les petits écrans.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "En quoi client:only diffère-t-il des autres directives client ?",
    "options": [
      "Il hydrate plus vite que client:load",
      "Il rend deux fois, sur le serveur et le client",
      "Il désactive l'accessibilité",
      "Il ignore le rendu côté serveur et rend le composant uniquement dans le navigateur, avec le nom du framework comme valeur"
    ],
    "correctIndex": 3,
    "explanation": "client:only='react' sert aux composants qui ne peuvent pas être rendus côté serveur ; le HTML arrive après l'exécution du JS client.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Pourquoi client:only est-il généralement évité pour le contenu important ?",
    "options": [
      "Parce qu'il requiert une base de données",
      "Parce qu'il casse le routage",
      "Parce que le contenu est absent du HTML initial, ce qui nuit au SEO et au premier affichage",
      "Parce qu'il ne fonctionne qu'en production"
    ],
    "correctIndex": 2,
    "explanation": "Ignorer le SSR signifie que les robots et le premier affichage ne voient rien avant l'exécution du JavaScript.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Peut-on appliquer client:load à un composant .astro simple ?",
    "options": [
      "Oui, il devient alors un composant React",
      "Non. Les directives client ne s'appliquent qu'aux composants de framework issus des intégrations UI",
      "Oui, Astro hydrate les modèles de la même façon",
      "Oui, s'il se trouve dans src/pages"
    ],
    "correctIndex": 1,
    "explanation": "L'hydratation nécessite un runtime de framework client ; les composants .astro sont déjà du HTML entièrement rendu.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "components"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une collection de contenu dans Astro ?",
    "options": [
      "Un ensemble typé d'entrées de contenu validées par un schéma, généralement des fichiers Markdown/MDX, interrogé avec getCollection",
      "Un dossier de fichiers CSS",
      "Une table de base de données gérée par Astro",
      "Une liste de points de terminaison API"
    ],
    "correctIndex": 0,
    "explanation": "Les collections de contenu organisent les entrées sous src/content/ (nouvelle API loader) derrière un schéma défini.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Où les schémas de collections de contenu sont-ils définis dans l'API Content Layer actuelle ?",
    "options": [
      "Uniquement dans astro.config.mjs",
      "Dans le frontmatter de chaque fichier Markdown",
      "Dans src/content.config.ts avec defineCollection, un loader et un schéma",
      "Dans public/content.json"
    ],
    "correctIndex": 2,
    "explanation": "src/content.config.ts exporte des collections construites avec defineCollection, un loader glob/file et un schéma Zod.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "configuration"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Que retourne getCollection('blog') ?",
    "options": [
      "Une seule chaîne HTML",
      "Un curseur de base de données",
      "Uniquement les slugs des entrées",
      "Une promesse pour un tableau d'entrées de la collection dont les données correspondent au schéma"
    ],
    "correctIndex": 3,
    "explanation": "getCollection récupère toutes les entrées d'une collection ; filtrez sur entry.data dans votre code.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Que fait getEntry(collection, id) ?",
    "options": [
      "Récupère une entrée d'une collection par son id",
      "Supprime une entrée du disque",
      "Crée un nouveau fichier Markdown",
      "Retourne toutes les entrées triées par date"
    ],
    "correctIndex": 0,
    "explanation": "getEntry est pratique sur une page de détail dynamique pour charger l'entrée exacte correspondant à Astro.params.slug.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "routing"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Comment rendre le corps d'une entrée de contenu Markdown/MDX dans Astro ?",
    "options": [
      "Importer le fichier .md comme chaîne et l'afficher",
      "Appeler render(entry) depuis astro:content et rendre son composant Content",
      "Utiliser innerHTML sur entry.body partout",
      "Astro ne peut pas rendre les corps d'entrées"
    ],
    "correctIndex": 1,
    "explanation": "const { Content } = await render(entry) donne un composant qui rend le balisage compilé.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Quelle valeur apporte le schéma Zod d'une collection de contenu ?",
    "options": [
      "Uniquement une validation de formulaires côté client",
      "Des migrations de base de données automatiques",
      "La génération de CSS",
      "Une validation à l'exécution et des types TypeScript pour le frontmatter/les données au moment du build, avec échec sur les entrées invalides"
    ],
    "correctIndex": 3,
    "explanation": "Les erreurs de schéma apparaissent pendant le build, donc un frontmatter malformé est détecté avant le déploiement.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Quel est l'avantage principal de MDX par rapport au Markdown simple dans Astro ?",
    "options": [
      "MDX se compile en applications natives",
      "MDX supprime pour toujours le besoin de frontmatter",
      "Les fichiers MDX peuvent importer et utiliser des composants .astro et de framework dans le contenu",
      "MDX ne fonctionne que sans étape de build"
    ],
    "correctIndex": 2,
    "explanation": "Avec l'intégration MDX, les fichiers de contenu peuvent incorporer des composants interactifs et des expressions de type JSX.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Qu'est-ce qui crée une route à /about dans un projet Astro par défaut ?",
    "options": [
      "Un dossier nommé about dans public/",
      "Un fichier src/pages/about.astro (ou about.md / about.mdx)",
      "Uniquement une entrée dans les redirections d'astro.config",
      "Un composant dans src/components"
    ],
    "correctIndex": 1,
    "explanation": "Le routage Astro est basé sur les fichiers : les fichiers sous src/pages correspondent à des chemins d'URL.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "À quoi correspond src/pages/index.astro ?",
    "options": [
      "Au chemin racine du site /",
      "Uniquement à la route /index, jamais à /",
      "/home",
      "Il n'est pas routable"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers index servent le chemin de leur répertoire, donc index.astro à la racine des pages est /.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Que faut-il à un fichier de route dynamique comme src/pages/blog/[slug].astro pour le SSG ?",
    "options": [
      "Exporter un gestionnaire API par défaut",
      "Ajouter trailingSlash dans le frontmatter",
      "Exporter getStaticPaths retournant les params (et éventuellement les props) pour chaque page générée",
      "L'enregistrer dans les routes d'astro.config"
    ],
    "correctIndex": 2,
    "explanation": "Sans getStaticPaths, la route dynamique ne peut pas savoir quels slugs pré-rendre.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Dans une page dynamique, comment lire le slug courant ?",
    "options": [
      "Uniquement via props.slug",
      "Via window.location.hash",
      "Via une variable CSS",
      "Via Astro.params.slug"
    ],
    "correctIndex": 3,
    "explanation": "Astro.params contient les paramètres de route de la requête entrante ou du chemin généré.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "À quoi correspond un paramètre rest [...slug] ?",
    "options": [
      "Zéro ou plusieurs segments de chemin restants, y compris des chemins imbriqués",
      "Exactement un segment, comme [slug]",
      "Uniquement des valeurs de chaîne de requête",
      "Un seul caractère"
    ],
    "correctIndex": 0,
    "explanation": "Les routes rest sont le filet de rattrapage du routage Astro et peuvent aussi correspondre à un reste vide.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Quelle route l'emporte lorsque plusieurs routes, statique et dynamique, pourraient correspondre ?",
    "options": [
      "La route dynamique l'emporte toujours",
      "La route statique a priorité sur la route dynamique",
      "Celle créée en premier par ordre alphabétique l'emporte arbitrairement",
      "Les deux se rendent et sont fusionnées"
    ],
    "correctIndex": 1,
    "explanation": "Astro donne la priorité aux segments statiques, puis aux segments dynamiques, puis aux paramètres rest.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Quand la récupération de données dans le frontmatter .astro a-t-elle lieu pour un site statique ?",
    "options": [
      "À chaque requête de visiteur",
      "Dans le navigateur après le chargement",
      "Uniquement lorsque l'utilisateur clique",
      "Au moment du build, et le résultat est intégré au HTML généré"
    ],
    "correctIndex": 3,
    "explanation": "La sortie statique exécute le frontmatter pendant astro build ; aucun code serveur par requête ne subsiste.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Que permet top-level await dans le frontmatter ?",
    "options": [
      "Des frontières suspense côté client",
      "Bloquer l'analyseur CSS",
      "Attendre directement fetch() ou d'autres promesses avant le rendu",
      "Le chargement paresseux de composants"
    ],
    "correctIndex": 2,
    "explanation": "Le frontmatter est du code de module serveur, donc await fetch(...) fonctionne au niveau supérieur.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un layout dans Astro ?",
    "options": [
      "Un fichier modèle de grille CSS",
      "Un composant .astro réutilisable qui enveloppe les pages et fournit une structure partagée telle que head, header et footer via un slot",
      "Un schéma de base de données",
      "Un composant de routeur côté client"
    ],
    "correctIndex": 1,
    "explanation": "Les layouts vivent par exemple dans src/layouts/ et les pages se rendent dans leur slot par défaut.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Comment une page utilise-t-elle un layout ?",
    "options": [
      "L'importer et envelopper le contenu de la page, généralement en passant des props comme title",
      "En ajoutant layout: uniquement à astro.config",
      "En le liant depuis une feuille de style",
      "En l'enregistrant comme service worker"
    ],
    "correctIndex": 0,
    "explanation": "Le contenu de la page devient les enfants du layout et apparaît à son slot.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Comment les styles dans une balise <style> .astro sont-ils scopés ?",
    "options": [
      "Ils s'appliquent globalement à tout le site",
      "Ils ne s'appliquent qu'au thème clair",
      "Ils sont scopés au HTML écrit dans ce même fichier de composant",
      "Ils sont envoyés aux journaux du serveur"
    ],
    "correctIndex": 2,
    "explanation": "Astro réécrit les sélecteurs avec une portée par composant, donc les styles du composant ne fuient pas à l'extérieur.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Comment écrire de vrais styles globaux dans Astro ?",
    "options": [
      "Ajouter !important partout",
      "Mettre les styles uniquement dans public/",
      "Les styles globaux sont impossibles",
      "Utiliser un bloc <style is:global> ou importer un fichier CSS global dans un layout/frontmatter"
    ],
    "correctIndex": 3,
    "explanation": "is:global (ou une feuille de style simplement importée) désactive le scoping pour des règles comme les resets et la typographie.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "À quoi sert class:list ?",
    "options": [
      "Inclure conditionnellement des classes issues de chaînes, de tableaux et d'objets dans un seul attribut",
      "Lister les fichiers CSS à importer",
      "Définir une collection de contenu",
      "Enregistrer des directives client"
    ],
    "correctIndex": 0,
    "explanation": "class:list={[ 'btn', { active: isActive }, extra ]} fusionne les listes de classes de manière déclarative.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Quel composant de astro:assets optimise une image locale ?",
    "options": [
      "La seule balise img avec loading=lazy",
      "Le composant Image, qui redimensionne et convertit l'image importée au moment du build",
      "Une règle CSS background-image",
      "L'élément Picture de React"
    ],
    "correctIndex": 1,
    "explanation": "Les images importées sous src/ obtiennent largeur/hauteur et formats optimisés via astro:assets.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Pourquoi préférer les images importées depuis src/ aux fichiers de public/ pour le composant Image ?",
    "options": [
      "Les images publiques ne peuvent pas être affichées",
      "Les images importées ne sont jamais optimisées",
      "Les fichiers publics exigent le SSR",
      "Seuls les assets importés sont traités et vérifiés avec des dimensions connues ; les fichiers de public/ sont servis tels quels"
    ],
    "correctIndex": 3,
    "explanation": "Astro ne peut déduire les dimensions et générer des variantes responsives que pour les assets qu'il traite au build.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Que faut-il configurer pour utiliser des images distantes avec le composant Image ?",
    "options": [
      "Rien, toute URL est optimisée librement",
      "Une entrée de base de données par image",
      "Le domaine/modèle d'image distante doit être autorisé dans la configuration images",
      "Client:visible sur l'image"
    ],
    "correctIndex": 2,
    "explanation": "Autoriser des motifs distants précis empêche l'optimisation d'URL externes arbitraires.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "configuration"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "À quoi sert le répertoire public/ ?",
    "options": [
      "Aux composants Astro traités",
      "Aux fichiers statiques copiés/servis tels quels à la racine du site, comme favicon.svg référencé sous /favicon.svg",
      "Aux actions serveur",
      "Au cache de sortie du build"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers de public/ ne sont ni regroupés ni hachés ; ils sont servis verbatim au chemin racine.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Quel dossier contient le code source de l'application, les pages, les composants et le contenu dans un projet par défaut ?",
    "options": [
      "src/, avec les routes sous src/pages/",
      "Uniquement public/",
      "dist/ (sortie du build)",
      "node_modules/"
    ],
    "correctIndex": 0,
    "explanation": "src/ est la racine source (configurable via srcDir) ; dist/ est généré et public/ contient des assets non traités.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "À quoi sert astro.config.mjs ?",
    "options": [
      "Stocker des secrets d'environnement",
      "Lister tous les articles de blog",
      "Le fichier de configuration principal créé avec defineConfig depuis astro/config",
      "Compiler le CSS"
    ],
    "correctIndex": 2,
    "explanation": "L'URL du site, les intégrations, le mode de sortie, les adaptateurs et les paramètres i18n y vivent.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Quels fichiers peuvent contenir des composants Astro et être importés comme des balises ?",
    "options": [
      "Uniquement les fichiers .html de public/",
      "Uniquement les fichiers JSON",
      "Uniquement les modules CSS",
      "Les fichiers .astro, et les composants de framework (.tsx/.vue/.svelte etc.) importés dedans"
    ],
    "correctIndex": 3,
    "explanation": "Les composants Astro sont des fichiers .astro ; les composants de framework y sont importés après l'enregistrement de leur intégration.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "project-structure"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Étant donné\n\n```\nconst title = 'Hello';\n```\n\net <h1>{title}</h1>, que rend-il ?",
    "options": [
      "<h1>Hello</h1>",
      "<h1>{title}</h1>",
      "Rien, le frontmatter ne peut pas contenir de chaînes",
      "Une erreur car les expressions nécessitent React"
    ],
    "correctIndex": 0,
    "explanation": "Les variables du frontmatter sont dans la portée des expressions du modèle situé sous la clôture.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Étant donné\n\n```\nconst items = ['a','b'];\n```\n\net {items.map(i => <li>{i}</li>)}, quelle est la sortie ?",
    "options": [
      "Le tableau affiché comme [object Object]",
      "Deux éléments li contenant a et b",
      "Un seul li contenant ab",
      "Une erreur : map n'est pas autorisé dans Astro"
    ],
    "correctIndex": 1,
    "explanation": "Les expressions peuvent exécuter n'importe quel JS, et .map est la manière standard de rendre des listes dans Astro.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Étant donné\n\n```\nconst show = false;\n```\n\net {show && <p>Hi</p>}, que rend-il ?",
    "options": [
      "<p>Hi</p>",
      "Le texte false affiché visiblement comme un paragraphe",
      "Un <p> avec une erreur",
      "Rien"
    ],
    "correctIndex": 3,
    "explanation": "false && x s'évalue à false, qu'Astro rend comme rien.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Étant donné <Card title='Docs' /> et le frontmatter const { title } = Astro.props, que vaut title dans Card ?",
    "options": [
      "undefined",
      "<Card>",
      "'Docs'",
      "Tout l'objet props sous forme de chaîne"
    ],
    "correctIndex": 2,
    "explanation": "Les attributs de la balise du composant deviennent des propriétés de Astro.props.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Étant donné interface Props { count?: number } et <Counter /> sans count, comment count peut-il valoir 5 par défaut ?",
    "options": [
      "Astro ajoute automatiquement count='5'",
      "Déstructurer avec une valeur par défaut : const { count = 5 } = Astro.props",
      "Définir une variable CSS --count",
      "Astro lève toujours une erreur pour les props optionnelles"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs par défaut de déstructuration sont la manière idiomatique de donner des valeurs de repli aux props.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "components",
      "typescript"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Layout contient <slot /> et la page écrit <Layout><p>Body</p></Layout>. Où apparaît Body ?",
    "options": [
      "Là où le layout place son slot par défaut",
      "Toujours en haut de <head>",
      "Uniquement dans un <footer>",
      "Il est jeté sauf s'il est nommé"
    ],
    "correctIndex": 0,
    "explanation": "Les enfants non nommés vont au slot par défaut, que le layout positionne dans son balisage.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Layout contient <slot name='header' /> et la page écrit <h1 slot='header'>T</h1> dans Layout. Que se passe-t-il ?",
    "options": [
      "Le h1 est dupliqué dans chaque slot",
      "Le contenu du slot nommé est ignoré",
      "Le h1 se rend à la position du slot header du layout",
      "Une erreur : l'attribut slot est réservé au HTML"
    ],
    "correctIndex": 2,
    "explanation": "Les éléments enfants portant un attribut slot remplissent les slots nommés correspondants dans le composant.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Un composant contient <slot>fallback text</slot> et est utilisé comme <Note /> sans enfants. Que rend-il ?",
    "options": [
      "Une sortie vide, le contenu de secours ne se rend jamais",
      "La balise littérale <slot>",
      "Une erreur au build",
      "fallback text"
    ],
    "correctIndex": 3,
    "explanation": "Le contenu de secours à l'intérieur des balises slot se rend lorsqu'aucun enfant n'est fourni.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Étant donné\n\n```\nconst html = '<b>bold</b>';\n```\n\net <div set:html={html} />, qu'est-ce qui est inséré ?",
    "options": [
      "Du HTML brut qui se rend en texte gras",
      "Le texte échappé &lt;b&gt;bold&lt;/b&gt;",
      "Le nom de variable html",
      "Rien, set:html est invalide"
    ],
    "correctIndex": 0,
    "explanation": "set:html désactive l'échappement, donc la chaîne est analysée comme du balisage.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Étant donné\n\n```\nconst html = '<b>bold</b>';\n```\n\net <div>{html}</div>, que voit le visiteur ?",
    "options": [
      "Un texte gras",
      "Le texte littéral <b>bold</b>",
      "Rien",
      "Une erreur de syntaxe"
    ],
    "correctIndex": 1,
    "explanation": "Les expressions simples sont échappées, donc les balises s'affichent comme du texte plutôt que comme du balisage.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Ajouter class:list={['card', { featured: true }, hidden && 'hidden']} avec hidden=false donne quelles classes ?",
    "options": [
      "card featured hidden",
      "hidden uniquement",
      "card true false",
      "card featured"
    ],
    "correctIndex": 3,
    "explanation": "Les objets incluent les clés ayant une valeur truthy ; false && 'hidden' ne contribue à rien.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Une page contient <style> h1 { color: red; } </style> dans son propre fichier .astro. Quels éléments h1 deviennent rouges ?",
    "options": [
      "Chaque h1 du site, y compris ceux des composants enfants",
      "Uniquement les h1 ajoutés par JavaScript",
      "Essentiellement ceux du propre modèle de ce composant, et non les h1 internes des composants enfants",
      "Aucun h1, Astro ignore les balises style"
    ],
    "correctIndex": 2,
    "explanation": "Les styles scopés sont réécrits par fichier de composant et s'appliquent au balisage originaire de ce fichier.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Pour styler un reset :root une seule fois pour tout le site, quelle approche est correcte dans Astro ?",
    "options": [
      "Ajouter le reset au style scopé de chaque composant",
      "Mettre les règles dans une feuille de style globale importée par le layout ou un bloc <style is:global>",
      "Définir is:global sur l'élément html",
      "Astro interdit le CSS global"
    ],
    "correctIndex": 1,
    "explanation": "Le CSS global doit sortir du scoping via is:global ou un fichier CSS importé normalement.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Étant donné <Counter client:load /> pour un compteur React au-dessus de la ligne de flottaison, quand devient-il interactif ?",
    "options": [
      "Immédiatement après le chargement de la page",
      "Uniquement après y avoir défilé",
      "Après que le navigateur est inactif, possiblement des minutes plus tard",
      "Jamais, client:load désactive le JS"
    ],
    "correctIndex": 0,
    "explanation": "client:load hydrate de manière eager au chargement, idéal pour les éléments interactifs above-the-fold.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Un carrousel de témoignages au milieu d'une longue page utilise client:visible. Quand son JS se charge-t-il ?",
    "options": [
      "Immédiatement au chargement de la page",
      "Uniquement au survol",
      "Lorsque le carrousel entre dans le viewport (ou s'en approche)",
      "Au moment du build"
    ],
    "correctIndex": 2,
    "explanation": "IntersectionObserver déclenche l'hydratation lorsque l'îlot approche du viewport.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Une barre d'outils réservée au bureau utilise client:media='(min-width: 1024px)'. Sur un téléphone, elle devrait :",
    "options": [
      "Hydrater immédiatement de toute façon",
      "Échouer au build",
      "Se rendre uniquement côté serveur avec JS forcé",
      "Ne pas hydrater avant que / sauf si la requête média correspond"
    ],
    "correctIndex": 3,
    "explanation": "L'hydratation conditionnée par média correspond ou reste dormante selon le viewport au chargement et au redimensionnement.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "<Widget client:only='react' /> dans une sortie SSR : quel HTML le serveur émet-il pour Widget ?",
    "options": [
      "Effectivement un espace réservé ; le composant se rend uniquement dans le navigateur",
      "Le HTML de Widget entièrement rendu côté serveur",
      "Le code source de Widget comme texte",
      "Une page d'erreur"
    ],
    "correctIndex": 0,
    "explanation": "client:only ignore le SSR, donc le premier affichage n'a aucun balisage Widget avant l'exécution du bundle client.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Passer une fonction onClick={fn} comme prop à un îlot React hydraté va :",
    "options": [
      "Fonctionner exactement comme les props dans une SPA pure",
      "Échouer ou être supprimée, car les props d'îlot doivent être sérialisables à travers la frontière",
      "Être exécutée sur le serveur à chaque clic",
      "Être convertie en nom de gestionnaire sous forme de chaîne"
    ],
    "correctIndex": 1,
    "explanation": "Les props sérialisées ne peuvent pas transporter de fonctions ; gérez plutôt l'interaction à l'intérieur de l'îlot.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Un fichier markdown avec frontmatter\n\n```\ntitle: Post\n```\n\nest ajouté à une collection de contenu de blog. Comment accéder à title ?",
    "options": [
      "Via Astro.props.title automatiquement",
      "Via entry.frontmatter.title dans la nouvelle API",
      "Via window.__title côté client",
      "Via entry.data.title après avoir récupéré l'entrée"
    ],
    "correctIndex": 3,
    "explanation": "Les schémas de collection typent entry.data à partir des champs du frontmatter.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Étant donné const posts = await getCollection('blog'); données récupérées au build. Filtrer les brouillons se fait par :",
    "options": [
      "Ajouter ?draft=false à l'URL",
      "Une option getCollection {published:true} intégrée",
      "posts.filter(p => !p.data.draft) dans le frontmatter ou getStaticPaths",
      "Un CSS display:none en production"
    ],
    "correctIndex": 2,
    "explanation": "getCollection retourne toutes les entrées ; filtrer sur les champs entry.data relève du code applicatif.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Dans une page de détail : const entry = await getEntry('blog', Astro.params.slug); const { Content } = await render(entry); Qu'est-ce qui rend le corps ?",
    "options": [
      "entry.body affiché directement comme un composant",
      "<Content />",
      "<slot />",
      "Astro.props.Content"
    ],
    "correctIndex": 1,
    "explanation": "render(entry) retourne Content (et les titres) ; son rendu produit le balisage compilé de l'entrée.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "getStaticPaths dans blog/[slug].astro retourne posts.map(p => ({ params: { slug: p.id }, props: { post: p } })). Sur la page :",
    "options": [
      "Astro.props.post donne l'entrée de ce chemin tandis qu'Astro.params.slug donne son slug",
      "props est fusionné dans Astro.params.slug",
      "Le résultat de getStaticPaths est ignoré à l'exécution",
      "Chaque chemin rend chaque article"
    ],
    "correctIndex": 0,
    "explanation": "Les params remplissent le motif de route ; les props sont transmis au composant de page.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Récupération d'un CMS dans le frontmatter : const res = await fetch(url); const data = await res.json(). Cela s'exécute :",
    "options": [
      "Dans le navigateur via un service worker",
      "Uniquement en mode dev",
      "Sur le serveur pendant le build (statique) ou la requête (SSR), et non dans le navigateur du visiteur",
      "Au moment où un lien est cliqué"
    ],
    "correctIndex": 2,
    "explanation": "Le code du frontmatter est du code serveur ; les visiteurs reçoivent du HTML intégré pour la sortie statique.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Quel chemin de fichier crée la route /blog/hello-world/ pour un slug d'article de blog hello-world ?",
    "options": [
      "src/pages/blog/hello-world.html.log",
      "src/components/[slug].astro",
      "public/blog/hello-world/index.html à la main uniquement",
      "src/pages/blog/[slug].astro avec getStaticPaths retournant ce slug"
    ],
    "correctIndex": 3,
    "explanation": "Les routes dynamiques génèrent une page par valeur de params retournée.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "src/pages/docs/[...slug].astro visitant /docs/a/b/c : Astro.params.slug est :",
    "options": [
      "'a/b/c'",
      "['a','b','c'] sous forme de tableau",
      "undefined",
      "Uniquement 'a', le reste est la chaîne de requête"
    ],
    "correctIndex": 0,
    "explanation": "Les paramètres rest joignent les segments restants en une seule chaîne de chemin dans Astro.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Importer un layout : import Layout from '../layouts/Base.astro'; puis <Layout title='Home'>...</Layout>. title est disponible dans Base sous la forme :",
    "options": [
      "Layout.title global",
      "Astro.props.title",
      "frontmatter.title de la page (portée partagée)",
      "Uniquement document.title"
    ],
    "correctIndex": 1,
    "explanation": "Chaque composant a sa propre portée de frontmatter ; les données passent par les props.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "astro-apis"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Une page .astro importe une feuille globale : import '../styles/global.css' dans le frontmatter. Effet :",
    "options": [
      "Elle devient un style scopé pour un élément",
      "Elle est copiée non traitée dans public/",
      "Elle ne se charge qu'après l'hydratation",
      "Le CSS est regroupé et inclus sur les pages utilisant cet import"
    ],
    "correctIndex": 3,
    "explanation": "Les imports CSS simples dans le frontmatter sont traités par Astro/Vite comme les autres assets.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "project-structure"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Utiliser <Image src={hero} alt='Team' /> où hero est importé depuis src/assets/hero.jpg, les props width/height sont :",
    "options": [
      "Requises, sinon le build échoue pour les images locales",
      "Prises du CSS",
      "Déduites automatiquement des métadonnées de l'image importée",
      "Définies par le navigateur uniquement à l'exécution"
    ],
    "correctIndex": 2,
    "explanation": "astro:assets connaît les dimensions des images locales et peut les déduire pour la stabilité de la mise en page.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "src/assets/logo.svg est référencé via un chemin de style public '/logo.svg' mais aussi copié dans public/. Résultat :",
    "options": [
      "Ils sont regroupés automatiquement avec un nom haché",
      "Les fichiers de public/ sont servis à la racine et non traités par astro:assets",
      "Ils doivent utiliser Image pour s'afficher du tout",
      "Ils apparaissent uniquement sous /public/logo.svg"
    ],
    "correctIndex": 1,
    "explanation": "public/ correspond verbatim à la racine web ; les assets de src/ bénéficient du traitement et du hachage.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "<Picture src={hero} formats={['avif','webp']} /> génère :",
    "options": [
      "Un élément picture avec plusieurs sources de format afin que les navigateurs choisissent une variante optimisée prise en charge",
      "Uniquement un repli JPEG, ignorant formats",
      "De purs dégradés CSS",
      "Un élément video"
    ],
    "correctIndex": 0,
    "explanation": "Picture étend Image avec plusieurs formats générés via des éléments srcset/source.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Dans le frontmatter : const links = await (await fetch(api)).json(); console.log(links.length). Dans un build statique, ce journal apparaît :",
    "options": [
      "Dans la console du navigateur de chaque visiteur",
      "Uniquement lorsqu'un lien est cliqué",
      "Dans le terminal du build pendant astro build",
      "Jamais, le frontmatter ne peut pas journaliser"
    ],
    "correctIndex": 2,
    "explanation": "Le frontmatter au build s'exécute dans Node pendant le build, donc les journaux vont à la sortie du build.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Quel import fournit les composants d'image optimisés ?",
    "options": [
      "import { Image } from 'astro:content'",
      "import Image from 'astro:components'",
      "import { img } from 'astro:images'",
      "import { Image } from 'astro:assets'"
    ],
    "correctIndex": 3,
    "explanation": "astro:assets exporte Image et Picture dans l'Astro actuel.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "astro-apis"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Dans un fichier .mdx, importer un compteur React et écrire <Counter client:load /> va :",
    "options": [
      "Rendre et hydrater l'îlot compteur dans le contenu MDX",
      "Échouer car MDX ne peut pas contenir de composants",
      "Supprimer silencieusement la directive client dans tous les cas",
      "Le convertir en texte simple"
    ],
    "correctIndex": 0,
    "explanation": "MDX avec l'intégration prend en charge les composants et les directives client comme les pages .astro.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Une page .md dans src/pages/guide.md est visitée à :",
    "options": [
      "Elle n'est pas routable ; seules les routes .astro le sont",
      "/guide, rendue avec la gestion Markdown par défaut / les conventions de layout",
      "/pages/guide",
      "Uniquement /guide.md littéralement"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers Markdown dans les pages deviennent des routes tout comme les pages .astro.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "routing"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Le frontmatter d'une page Markdown définit layout: ../../layouts/Blog.astro. Que se passe-t-il ?",
    "options": [
      "Le fichier de layout est supprimé",
      "Astro ignore toujours layout dans les pages Markdown",
      "La page devient un composant client",
      "Le contenu Markdown se rend dans le slot de ce layout"
    ],
    "correctIndex": 3,
    "explanation": "Les pages Markdown prennent en charge une propriété de frontmatter layout appliquée à leur sortie.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "export const prerender = false dans une page d'un site utilisant un adaptateur SSR signifie :",
    "options": [
      "La page est exclue du build",
      "Le JavaScript est désactivé sur la page",
      "Cette page est rendue sur le serveur par requête au lieu d'être pré-rendue au build",
      "La page se rend uniquement en dev"
    ],
    "correctIndex": 2,
    "explanation": "La désactivation du pré-rendu par route mélange des pages statiques et rendues côté serveur sous une sortie SSR.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Adaptateur SSR choisi dans la config : adapter: node({ mode: 'standalone' }). Que fournit-il ?",
    "options": [
      "Uniquement un téléversement CDN statique",
      "Un point d'entrée serveur Node qui sert l'application SSR construite",
      "Une connexion à une base de données",
      "Une hydratation client automatique pour les fichiers .astro"
    ],
    "correctIndex": 1,
    "explanation": "Les adaptateurs branchent le rendu serveur d'Astro sur un runtime tel que Node, Vercel ou Cloudflare.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "configuration"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Dans le middleware (src/middleware.ts), appeler next() après avoir défini Astro.locals.user fait quoi ?",
    "options": [
      "Continue vers la page/le point de terminaison, avec locals disponible pour ce gestionnaire",
      "Arrête la requête avec 500",
      "Redirige vers /user",
      "Écrit dans localStorage"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware enveloppe le traitement de la requête ; context.locals s'écoule vers la route correspondante.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Astro.cookies.set('session', token, { path: '/', httpOnly: true }) dans un frontmatter SSR :",
    "options": [
      "Écrit document.cookie dans le navigateur",
      "Stocke le jeton dans localStorage",
      "Définit un cookie sur la réponse que le JavaScript client ne peut pas lire lorsque httpOnly vaut true",
      "Ne fonctionne qu'en build statique par requête"
    ],
    "correctIndex": 2,
    "explanation": "Les cookies serveur sont définis via APIContext/Astro.cookies pendant le traitement de la requête.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Retourner Astro.redirect('/login') depuis le frontmatter d'une page protégée :",
    "options": [
      "Uniquement un push d'historique côté client",
      "Rend /login dans le slot de la page courante",
      "Lève une erreur sauf si la sortie est statique",
      "Envoie le visiteur vers /login avec une réponse de redirection"
    ],
    "correctIndex": 3,
    "explanation": "Astro.redirect produit une réponse de redirection utilisable dans les pages, les endpoints et les contextes middleware.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Dans un endpoint src/pages/api/time.ts exportant GET, une requête vers /api/time exécute le gestionnaire avec un contexte contenant :",
    "options": [
      "request, params, cookies, url et d'autres valeurs APIContext",
      "window et document",
      "Astro.props d'une page",
      "Uniquement le req Node brut, sans objet contexte"
    ],
    "correctIndex": 0,
    "explanation": "Les endpoints reçoivent un argument APIContext résumant la requête.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Un endpoint retourne new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } }). Le client reçoit :",
    "options": [
      "Un rendu HTML de data",
      "Un corps de réponse JSON avec ce type de contenu",
      "Un fichier .astro téléchargeable",
      "Rien, les endpoints doivent retourner du HTML"
    ],
    "correctIndex": 1,
    "explanation": "Les endpoints retournent des objets Response standards, permettant JSON, texte, fichiers et plus.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Un endpoint POST lit son corps JSON via await context.request.json(). Cela requiert :",
    "options": [
      "client:load sur l'endpoint",
      "Un formulaire avec method GET",
      "Mettre l'endpoint dans public/",
      "Un rendu serveur pour cet endpoint (sortie avec adaptateur), car les corps n'existent pas au build statique"
    ],
    "correctIndex": 3,
    "explanation": "Les corps de requête sont des données d'exécution, donc l'endpoint doit s'exécuter par requête.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Un endpoint dynamique src/pages/api/[id].ts traitant /api/42 obtient l'id via :",
    "options": [
      "Astro.props.id automatiquement dans les endpoints",
      "Uniquement la chaîne de requête ?id=42",
      "context.params.id (ou destructuré { params })",
      "request.slug"
    ],
    "correctIndex": 2,
    "explanation": "Les segments dynamiques d'endpoint remplissent params sur l'APIContext.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "La config site: 'https://example.com' sert principalement à :",
    "options": [
      "Le port du serveur dev",
      "Générer des URL absolues/canoniques correctes et des entrées de flux/sitemap",
      "Des chaînes de connexion à une base de données",
      "Choisir le framework CSS"
    ],
    "correctIndex": 1,
    "explanation": "L'option site ancre la génération d'URL absolues dans tout le build.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Définir base: '/docs' dans astro.config affecte :",
    "options": [
      "Le préfixe de chemin public sous lequel le site est servi, donc les URL d'assets/pages portent /docs",
      "La taille de police CSS de base",
      "Le nom de la première collection de contenu",
      "Uniquement le nom d'hôte du serveur dev"
    ],
    "correctIndex": 0,
    "explanation": "base correspond aux déploiements de sites projet sous un sous-chemin comme les dossiers projet GitHub Pages.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Une server action définie avec defineAction est normalement invoquée depuis un formulaire par :",
    "options": [
      "Un POST vers une URL /api/action inventée manuellement avec GET",
      "L'appeler depuis un web worker",
      "Utiliser l'action dans l'attribut action du formulaire dans une page .astro",
      "L'exporter depuis public/"
    ],
    "correctIndex": 2,
    "explanation": "Astro génère la plomberie d'endpoint ; le formulaire poste vers le gestionnaire de l'action.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Un schéma d'entrée defineAction z.object({ email: z.string().email() }) rejette un e-mail invalide en :",
    "options": [
      "Appelant quand même le gestionnaire avec email undefined",
      "Faisant planter tout le processus serveur",
      "Redirigeant toujours vers /404",
      "Retournant un résultat/une réponse d'erreur de validation avant l'exécution du gestionnaire avec une mauvaise entrée"
    ],
    "correctIndex": 3,
    "explanation": "Les schémas d'action valident l'entrée côté serveur avant l'exécution du gestionnaire.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Ajouter le composant ClientRouter (transitions de vue) dans le head d'un layout fait que les liens same-origin :",
    "options": [
      "Naviguent en échangeant le DOM avec une transition au lieu de rechargements complets de page",
      "Rechargent entièrement la page depuis le réseau à chaque clic",
      "S'ouvrent dans un nouvel onglet",
      "Exigent que chaque page soit une route SPA"
    ],
    "correctIndex": 0,
    "explanation": "Le routeur intercepte les navigations éligibles et anime entre les pages tout en préservant les éléments persistés.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Deux éléments partagent transition:name='hero' entre les pages. Pendant la navigation, Astro :",
    "options": [
      "Duplique les deux définitivement",
      "Anime/transforme le premier en le second comme une transition d'élément partagé",
      "Lève une erreur de nom en double",
      "Ne fonctionne que pour les images dans public/"
    ],
    "correctIndex": 1,
    "explanation": "Les noms de transition correspondants apparient les éléments entre l'ancien et le nouveau document.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Quel est l'objectif de transition:persist sur un élément ?",
    "options": [
      "Conserver l'élément (et son état/DOM) lors des navigations avec transitions de vue au lieu de le recréer",
      "Persister des données de formulaire dans une base de données",
      "Rendre l'élément en position sticky",
      "Forcer un rechargement complet de la page"
    ],
    "correctIndex": 0,
    "explanation": "Les éléments persistés survivent aux navigations ClientRouter, donc par exemple un lecteur audio en lecture continue de jouer.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Comment le routeur à transitions de vue d'Astro gère-t-il un navigateur non pris en charge ?",
    "options": [
      "Il fait planter la navigation",
      "Avec un comportement de repli tel qu'un simple échange sans animation sophistiquée selon l'option de fallback",
      "Il force le téléchargement de la page",
      "Il désactive tous les liens"
    ],
    "correctIndex": 1,
    "explanation": "ClientRouter prend en charge une option fallback afin que les navigateurs anciens naviguent encore, simplement sans transitions animées.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une server Action dans Astro ?",
    "options": [
      "Une fonction middleware",
      "Une animation CSS",
      "Un optimiseur d'assets statiques",
      "Une fonction serveur typée et validée par schéma, appelable depuis des formulaires ou du code client, générée avec defineAction"
    ],
    "correctIndex": 3,
    "explanation": "Les actions s'exécutent sur le serveur avec une entrée validée et retournent des données sérialisables ou des erreurs.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Où les server actions sont-elles définies dans un projet Astro typique ?",
    "options": [
      "Dans public/",
      "Uniquement dans astro.config",
      "Dans un module d'actions dédié tel que src/actions/index.ts, exporté comme un objet serveur",
      "Comme directives client"
    ],
    "correctIndex": 2,
    "explanation": "Les actions sont du code serveur TypeScript collecté depuis le fichier de définition des actions.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "project-structure"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Comment appeler une server action depuis du code frontend sans formulaire ?",
    "options": [
      "Uniquement via window.fetch vers une URL écrite à la main",
      "Importer les actions depuis astro:actions et attendre l'appel de l'action, en traitant son résultat data/error",
      "En dispatchant un CustomEvent",
      "Seuls les formulaires peuvent appeler des actions"
    ],
    "correctIndex": 1,
    "explanation": "L'assistant client généré poste vers l'endpoint de l'action et retourne des résultats analysés.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Que contrôle l'option accept de defineAction ?",
    "options": [
      "La façon dont l'entrée est analysée, par exemple données JSON contre données de formulaire",
      "Le framework CSS à utiliser",
      "Le nom de route de l'action dans les pages",
      "Le moment de l'hydratation client"
    ],
    "correctIndex": 0,
    "explanation": "accept: 'form' analyse un FormData contre le schéma ; la valeur par défaut attend des données de type JSON.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Quels types de valeurs un gestionnaire de server action peut-il retourner au client ?",
    "options": [
      "Des nœuds DOM et des fonctions actives",
      "Des instances de classe non sérialisables avec méthodes",
      "Des données sérialisables ; les erreurs doivent être levées comme ActionError pour un traitement structuré",
      "N'importe quoi, rien ne franchit jamais le réseau"
    ],
    "correctIndex": 2,
    "explanation": "Les résultats d'action traversent le HTTP, donc ils doivent se sérialiser comme les props d'îlot.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un endpoint dans Astro ?",
    "options": [
      "Un composant UI avec client:load",
      "Une classe utilitaire CSS",
      "Un plugin de build",
      "Un fichier sous src/pages qui exporte des gestionnaires de méthodes HTTP (GET, POST, ...) retournant une Response"
    ],
    "correctIndex": 3,
    "explanation": "Les endpoints alimentent les API, les flux et les webhooks depuis le répertoire des pages.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Pour quelles méthodes HTTP un endpoint peut-il exporter des gestionnaires ?",
    "options": [
      "Des méthodes courantes telles que GET, POST, PUT, PATCH, DELETE (et des chemins HEAD/OPTIONS via des gestionnaires)",
      "Uniquement GET",
      "Uniquement POST depuis des formulaires",
      "Les méthodes se choisissent dans astro.config"
    ],
    "correctIndex": 0,
    "explanation": "Exporter const POST = ... enregistre cette méthode pour la route.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Que signifie prerender pour un endpoint dans un site capable de SSR ?",
    "options": [
      "Les endpoints ne peuvent pas être pré-rendus",
      "prerender = true construit la réponse au build ; false (le défaut SSR avec un adaptateur) l'exécute par requête",
      "Les exports prerender sont réservés au client",
      "Cela sélectionne la méthode HTTP"
    ],
    "correctIndex": 1,
    "explanation": "Les endpoints statiques sont excellents pour les flux générés depuis du contenu au build.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Qu'exige output: 'server' dans la config Astro ?",
    "options": [
      "Une base de données",
      "L'hydratation client pour toutes les pages",
      "Uniquement un hébergement statique",
      "Un adaptateur pour le runtime cible, car les pages se rendent par requête"
    ],
    "correctIndex": 3,
    "explanation": "La sortie serveur nécessite un adaptateur tel que Node, Vercel ou Cloudflare pour exécuter les requêtes.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "configuration"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Quel est le mode de sortie par défaut dans Astro ?",
    "options": [
      "'server' avec rendu à la demande",
      "'spa' côté client uniquement",
      "'static' : les pages sont pré-rendues au build par défaut",
      "'hybrid' avec CSR forcé"
    ],
    "correctIndex": 2,
    "explanation": "Astro utilise par défaut la génération statique ; le SSR s'active par site ou par route.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Comment mélanger des pages statiques et des pages rendues côté serveur dans un même projet Astro ?",
    "options": [
      "Utiliser uniquement deux projets séparés",
      "Utiliser une sortie serveur avec un adaptateur et définir export const prerender = true sur les pages/endpoints devant être statiques",
      "Astro interdit le mélange",
      "Ajouter des directives statiques client"
    ],
    "correctIndex": 1,
    "explanation": "Les drapeaux prerender par route permettent à un site principalement statique de rendre côté serveur uniquement les routes dynamiques.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Qu'est-ce que le middleware dans Astro ?",
    "options": [
      "Du code serveur dans src/middleware.ts enveloppant les requêtes, capable de rediriger, réécrire ou enrichir le contexte avant l'exécution de la route",
      "Un composant d'ordre supérieur React",
      "Un préprocesseur CSS",
      "Un plugin de routeur côté client"
    ],
    "correctIndex": 0,
    "explanation": "defineMiddleware depuis astro:middleware s'exécute avant les pages et les endpoints sur le serveur.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "À quoi servent Astro.locals ?",
    "options": [
      "Persister des données dans localStorage",
      "Stocker des entrées de collection au build",
      "Passer des valeurs par requête du middleware aux pages/endpoints/actions via context.locals",
      "Des variables CSS globales"
    ],
    "correctIndex": 2,
    "explanation": "Les locals sont scopés à la requête et typables via une interface déclarée dans env.d.ts.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Que contient Astro.url dans une page ?",
    "options": [
      "Uniquement la chaîne de domaine",
      "Toujours l'URL de la page précédente",
      "Une référence CSS url()",
      "Un objet URL pour la requête courante/l'URL de la page"
    ],
    "correctIndex": 3,
    "explanation": "Astro.url expose pathname, les paramètres de recherche et l'origine au code serveur.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Comment lire un paramètre de requête dans un frontmatter SSR ?",
    "options": [
      "Via Astro.url.searchParams.get('q')",
      "Via window.location dans le frontmatter",
      "Via Astro.params.query",
      "Via un filtre de collection de contenu automatique"
    ],
    "correctIndex": 0,
    "explanation": "Les paramètres de recherche vivent sur l'objet URL pendant le traitement de la requête.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Que représente Astro.request sur le serveur ?",
    "options": [
      "Une promesse fetch côté client",
      "L'objet Request entrant, avec en-têtes, méthode et flux de corps",
      "Le cache fetch au build",
      "Un XMLHttpRequest DOM"
    ],
    "correctIndex": 1,
    "explanation": "Il reflète le Request standard web utilisé par les endpoints et les pages SSR.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Qu'est-ce qu'Astro.generator ?",
    "options": [
      "Un générateur de contenu aléatoire",
      "Le générateur d'images au build",
      "Une factory de server actions",
      "Une chaîne meta identifiant Astro comme générateur, par exemple pour <meta name='generator'>"
    ],
    "correctIndex": 3,
    "explanation": "Il permet aux modèles d'apposer des métadonnées de générateur sans coder en dur la chaîne de version.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Que retourne Astro.site ?",
    "options": [
      "L'IP du visiteur courant",
      "Une liste de toutes les routes",
      "L'URL de site configurée comme objet URL, si site est défini dans la config",
      "L'objet serveur de l'adaptateur"
    ],
    "correctIndex": 2,
    "explanation": "Les URL absolues basées sur le site sont construites à partir de cette valeur.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "configuration"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Comment la configuration trailingSlash affecte-t-elle les URL générées ?",
    "options": [
      "Elle supprime les espaces CSS",
      "Elle contrôle si les URL de pages se terminent par un slash, par exemple /about/ contre /about",
      "Elle trie les routes",
      "Elle modifie le moment de l'hydratation"
    ],
    "correctIndex": 1,
    "explanation": "'always', 'never' et 'ignore' sont les modes trailingSlash.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Que change build.format: 'directory' contre 'file' ?",
    "options": [
      "Si les pages sont émises comme dossier/index.html ou comme fichiers .html plats dans dist",
      "Le format de sortie CSS",
      "Le format d'image par défaut",
      "Les noms de méthodes d'endpoint"
    ],
    "correctIndex": 0,
    "explanation": "Cela façonne l'arbre de sortie statique pour différentes réécritures d'hébergement.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Qu'est-ce que l'option de config outDir ?",
    "options": [
      "Là où vivent les composants source",
      "Le dossier cache des images",
      "Le répertoire où astro build écrit la sortie générée, dist par défaut",
      "Le dossier des server actions"
    ],
    "correctIndex": 2,
    "explanation": "Changer outDir n'importe que pour des pipelines personnalisés ; il ne doit pas être l'arbre source.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "project-structure"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Comment se comportent les variables d'environnement préfixées PUBLIC_ ?",
    "options": [
      "Elles sont toujours secrètes",
      "Elles sont supprimées au build",
      "Elles ne fonctionnent qu'en CSS",
      "Elles sont exposées au code côté client via import.meta.env"
    ],
    "correctIndex": 3,
    "explanation": "Le préfixe PUBLIC_ marque les valeurs sûres à intégrer dans les bundles navigateur.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "data-fetching"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Comment les variables d'environnement non publiques sont-elles traitées ?",
    "options": [
      "Disponibles sur le serveur mais non envoyées au navigateur",
      "Aussi intégrées dans le JS client",
      "Affichées dans view-source par conception",
      "Stockées automatiquement dans localStorage"
    ],
    "correctIndex": 0,
    "explanation": "Les secrets doivent rester côté serveur ; seules les variables préfixées passent au client.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Que fait le tableau integrations dans astro.config ?",
    "options": [
      "Liste les devDependencies npm à installer",
      "Ajoute des intégrations officielles/communautaires telles que le support React, MDX, Tailwind ou le sitemap",
      "Définit les collections de contenu",
      "Stocke des clés API"
    ],
    "correctIndex": 1,
    "explanation": "Les intégrations étendent Astro avec des moteurs de rendu, des plugins et des fonctionnalités de build.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "À quoi sert l'option i18n dans astro.config ?",
    "options": [
      "Traduire la sortie du terminal de build",
      "La traduction automatique du contenu",
      "La localisation d'images",
      "Déclarer les locales et le comportement de routage pour les sites multilingues"
    ],
    "correctIndex": 3,
    "explanation": "defaultLocale, locales et les options de routage pilotent les routes préfixées par locale et les aides.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "configuration"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Avec prefixDefaultLocale: true, où la locale par défaut est-elle servie ?",
    "options": [
      "À la racine et aussi sous /en, avec des routes dupliquées",
      "Uniquement sur un sous-domaine",
      "Sous son préfixe de locale aussi, par exemple /en/about est la page about en anglais",
      "Nulle part ; la locale par défaut n'est pas servie"
    ],
    "correctIndex": 2,
    "explanation": "Préfixer la locale par défaut fait vivre chaque langue uniformément sous /<locale>/.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Quelle fonction utilitaire construit une URL localisée dans le routage i18n d'Astro ?",
    "options": [
      "Astro.cookies.getLocale()",
      "getRelativeLocaleUrl depuis astro:i18n",
      "window.__locale()",
      "useI18nRouter depuis react-router"
    ],
    "correctIndex": 1,
    "explanation": "La fonction utilitaire applique la stratégie de préfixe configurée pour une locale cible.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Que retourne Astro.currentLocale ?",
    "options": [
      "La locale de la page/requête courante dans un site configuré en i18n",
      "Toujours la langue système du visiteur",
      "La première locale de la config indépendamment de la route",
      "undefined dans tous les contextes par conception"
    ],
    "correctIndex": 0,
    "explanation": "Il reflète la locale correspondante de la route courante.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Comment fournir une page 404 personnalisée dans Astro ?",
    "options": [
      "En définissant errorPage dans la config uniquement",
      "Par un public/404.html traité par Astro",
      "En créant src/pages/404.astro",
      "Astro utilise toujours uniquement sa page intégrée"
    ],
    "correctIndex": 2,
    "explanation": "Une page 404.astro se rend pour les routes sans correspondance.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "À quoi sert une redirection déclarée dans redirects d'astro.config ?",
    "options": [
      "À l'état d'historique côté client",
      "Aux redirections de redimensionnement d'images",
      "Aux renommages d'entrées de collection",
      "À mapper un ancien chemin vers un nouveau avec un statut, géré par les règles de routage/hébergement"
    ],
    "correctIndex": 3,
    "explanation": "Les redirections de config maintiennent les anciens liens fonctionnels après une restructuration.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Quels fichiers Astro traite-t-il comme des assets statiques à ne pas traiter ?",
    "options": [
      "Tout ce qui est placé sous public/, servi/copié verbatim",
      "Tout ce qui est sous src/assets",
      "Uniquement les fichiers .txt partout",
      "Les fichiers avec is:inline"
    ],
    "correctIndex": 0,
    "explanation": "public/ contourne entièrement le pipeline d'assets.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "À quoi sert typiquement src/env.d.ts dans un projet Astro ?",
    "options": [
      "Stocker des secrets API",
      "Des déclarations de types telles qu'astro/client et des interfaces personnalisées Locals/import.meta.env",
      "Les données de collections de contenu",
      "La sortie CSS compilée"
    ],
    "correctIndex": 1,
    "explanation": "/// <reference types='astro/client' /> et les déclarations d'interface vivent ici.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Comment TypeScript est-il vérifié à travers les fichiers .astro ?",
    "options": [
      "Uniquement par Vite à l'exécution",
      "En inspectant manuellement les modèles",
      "tsc ne peut pas analyser .astro donc aucune vérification n'existe",
      "Avec astro check, en utilisant @astrojs/check et typescript comme devDependencies"
    ],
    "correctIndex": 3,
    "explanation": "astro check vérifie les types du frontmatter, des modèles et de la config en une seule commande.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Que fait le composant Image avec width/height pour les images distantes ?",
    "options": [
      "Toujours déduits parfaitement comme pour les imports locaux",
      "Ignorés complètement, les images ne peuvent pas se rendre",
      "Ils ne sont pas déduits ; vous devez fournir les dimensions (ou accepter le risque de mise en page) pour les sources distantes",
      "Définis depuis le texte alt"
    ],
    "correctIndex": 2,
    "explanation": "Seuls les assets locaux traités portent des métadonnées intégrées comme les dimensions intrinsèques.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Que contrôlent les props widths et sizes sur Image/Picture ?",
    "options": [
      "Uniquement la largeur CSS du conteneur",
      "Les variantes responsives : quelles largeurs générer et l'indice sizes pour la sélection srcset",
      "Le TTL du cache serveur",
      "La longueur du texte alt"
    ],
    "correctIndex": 1,
    "explanation": "Générer plusieurs largeurs permet aux navigateurs de choisir une image de taille appropriée.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Quel avantage d'un site statique Astro découle de la récupération de données au build ?",
    "options": [
      "Un service CDN rapide sans coût de serveur d'exécution pour ces pages",
      "Chaque visite frappe une origine API",
      "Une personnalisation par visiteur par défaut",
      "Un rendu côté client de toutes les données"
    ],
    "correctIndex": 0,
    "explanation": "Les pages sont intégrées une fois au build, donc l'hébergement se réduit à des fichiers statiques bon marché.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Où placeriez-vous un composant <ViewTransitions />/ClientRouter ?",
    "options": [
      "Dans chaque composant îlot",
      "Uniquement dans astro.config",
      "Dans le <head> du layout afin que chaque page utilisant le layout bénéficie des transitions",
      "Dans un fichier CSS"
    ],
    "correctIndex": 2,
    "explanation": "Le composant routeur doit être présent par page ; les layouts sont l'endroit unique naturel.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "layouts"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Quel est le nom moderne du composant routeur à transitions de vue d'Astro (Astro 5+) ?",
    "options": [
      "RouterView depuis astro:router",
      "TransitionLink depuis astro:links",
      "SPARouter dans astro:config",
      "ClientRouter depuis astro:transitions, remplaçant l'ancien nom ViewTransitions"
    ],
    "correctIndex": 3,
    "explanation": "Astro 5 a renommé ViewTransitions en ClientRouter tout en conservant le même ensemble de fonctionnalités.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Que se passe-t-il au clic sur un lien same-origin lorsque ClientRouter est actif ?",
    "options": [
      "Astro récupère la page suivante, échange le document et anime, au lieu d'un rechargement complet",
      "Le navigateur recharge toujours depuis le réseau",
      "La navigation est bloquée jusqu'à ce que le JS télécharge tout",
      "Seuls les changements de hash sont interceptés"
    ],
    "correctIndex": 0,
    "explanation": "La navigation côté client récupère le HTML et applique la transition au nouveau document.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Quel attribut exclut un lien individuel du routeur à transitions de vue ?",
    "options": [
      "client:reload",
      "data-astro-reload sur l'ancre",
      "rel='norouter'",
      "target='_self'"
    ],
    "correctIndex": 1,
    "explanation": "data-astro-reload force une navigation standard complète pour ce lien.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Que fait define:vars sur une balise script ou style ?",
    "options": [
      "Définit globalement des propriétés personnalisées CSS",
      "Crée une collection de contenu",
      "Charge une intégration de framework",
      "Il expose des variables du frontmatter à ce script/style inline en les sérialisant dedans"
    ],
    "correctIndex": 3,
    "explanation": "Pour les scripts inline, define:vars injecte les valeurs listées comme variables dans le navigateur.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "À quoi sert <script is:inline> ?",
    "options": [
      "À le regrouper avec tous les autres scripts",
      "À hydrater un îlot",
      "À émettre le script non traité/non regroupé, exactement tel qu'écrit",
      "À le scoper à un composant"
    ],
    "correctIndex": 2,
    "explanation": "is:inline sort du pipeline de traitement des scripts d'Astro (utile pour les extraits tiers).",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Par défaut, comment Astro traite-t-il un <script> dans un composant .astro ?",
    "options": [
      "Il est copié verbatim depuis public/",
      "Il le traite et le regroupe comme les autres assets, en dédupliquant les scripts répétés",
      "Il est exécuté sur le serveur",
      "Il est entièrement ignoré"
    ],
    "correctIndex": 1,
    "explanation": "Les scripts traités sont extraits, regroupés et dédupliqués entre les pages.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "configuration"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Que fait <style is:inline> ?",
    "options": [
      "Émet le style non traité et non scopé",
      "Le scope au composant",
      "Le minifie obligatoirement",
      "Le déplace dans un fichier CSS de public/"
    ],
    "correctIndex": 0,
    "explanation": "is:inline sur style ignore le scoping/le traitement, à l'instar des scripts.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Comment déployer un site Astro purement statique ?",
    "options": [
      "Vous devez toujours louer un serveur Node",
      "Les adaptateurs sont obligatoires pour le statique",
      "Lancer astro build et héberger la sortie dist/ sur n'importe quel hébergeur statique (ou GitHub Pages avec base définie)",
      "Le déploiement exige le SSR"
    ],
    "correctIndex": 2,
    "explanation": "La sortie statique est de simples fichiers HTML/CSS/JS partout où l'hébergement statique fonctionne.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Pour les sites projet GitHub Pages, quel réglage base est typique ?",
    "options": [
      "base: 'https://github.com/...'",
      "Aucune base ne fonctionne jamais sur les sites projet",
      "base doit être le port du serveur",
      "base correspondant au sous-chemin du dépôt, ou une base relative './' selon la configuration"
    ],
    "correctIndex": 3,
    "explanation": "Les assets doivent se résoudre sous /<repo>/, donc base aligne les URL émises avec le sous-chemin.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Que permet finalement un adaptateur SSR ?",
    "options": [
      "Exécuter le rendu serveur d'Astro dans un runtime/plateforme spécifique (Node, Vercel, Netlify, Cloudflare, etc.)",
      "Uniquement optimiser les images",
      "Générer des sitemaps",
      "Hydrater les composants .astro"
    ],
    "correctIndex": 0,
    "explanation": "Chaque adaptateur implémente le point d'entrée serveur pour sa plateforme.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Quelle affirmation sur le frontmatter au moment du build par rapport au moment de la requête est correcte ?",
    "options": [
      "Le frontmatter statique s'exécute dans le navigateur",
      "Les deux exécutent du code serveur ; les builds statiques l'exécutent une fois au build, le SSR l'exécute par requête",
      "Le frontmatter SSR ne s'exécute jamais sur un serveur",
      "Le frontmatter n'existe qu'en mode dev"
    ],
    "correctIndex": 1,
    "explanation": "Le moment diffère selon le mode de sortie, mais l'exécution est toujours côté serveur.",
    "docUrl": "https://docs.astro.build/en/concepts/why-astro/",
    "topics": [
      "data-fetching",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Avec const isAdmin = true dans le frontmatter et {isAdmin ? <p>Admin</p> : <p>Guest</p>}, le résultat est :",
    "options": [
      "<p>Guest</p>",
      "Les deux paragraphes",
      "Le code ternaire littéral",
      "<p>Admin</p>"
    ],
    "correctIndex": 3,
    "explanation": "Les expressions ternaires sont le modèle habituel de rendu conditionnel dans les templates Astro.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Avec const n = 3 et <p>{n + 1}</p>, qu'est-ce qui s'affiche ?",
    "options": [
      "n + 1 en texte",
      "3",
      "4",
      "Une erreur : les expressions ne peuvent pas faire de calculs"
    ],
    "correctIndex": 2,
    "explanation": "Toute expression JS peut être interpolée entre accolades.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Frontmatter : const { show = true } = Astro.props ; template {show && 'yes'}. Appelé avec <C show={false} />, le rendu est :",
    "options": [
      "yes",
      "Rien (false s'affiche en vide)",
      "Le texte false",
      "Une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Avec show=false, l'expression && court-circuite comme avant.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Un composant définit Props { items: string[] } et mappe items vers <li>. Appelé avec items={['x','y']}, le résultat contient :",
    "options": [
      "Deux éléments li, x et y",
      "Un seul li contenant 'x,y' joint de façon inattendue",
      "Une erreur de build car les tableaux ont besoin de clés dans les templates Astro",
      "Du texte JSON"
    ],
    "correctIndex": 0,
    "explanation": "Les templates Astro mappent volontiers les tableaux sans clés de style React.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "components",
      "typescript"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Layout : <aside><slot name='side' /></aside><main><slot /></main>. La page passe <p slot='side'>S</p><p>M</p>. Résultat :",
    "options": [
      "S et M sont tous deux dans main, l'attribut slot est ignoré",
      "Seul M se rend ; le contenu du slot nommé est abandonné",
      "S dans l'aside et M dans main",
      "S se rend deux fois"
    ],
    "correctIndex": 2,
    "explanation": "Les enfants nommés remplissent leurs slots nommés ; les enfants sans nom remplissent le slot par défaut.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Le composant vérifie Astro.slots.has('header') et ne rend un wrapper d'en-tête que si c'est vrai. Appelé sans slot header :",
    "options": [
      "Un en-tête vide se rend toujours",
      "Le build échoue",
      "L'en-tête de fallback du slot se rend à la place (si défini) quoi qu'il arrive",
      "Le wrapper est ignoré"
    ],
    "correctIndex": 3,
    "explanation": "has() permet au composant de bifurquer selon le contenu fourni ; combiné aux fallbacks, les deux modèles coexistent.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "components"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Avec <div class:list={['a', ['b', 'c'], { d: true, e: false }]} />, la classe finale est :",
    "options": [
      "a b c d",
      "a [b,c] {d:true}",
      "Seulement c",
      "a b c d e"
    ],
    "correctIndex": 0,
    "explanation": "Les tableaux imbriqués sont aplatis et les clés d'objet dont la valeur est truthy sont incluses par class:list.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "<style is:global> body { margin: 0; } </style> dans un layout : l'effet est :",
    "options": [
      "Il s'applique uniquement aux enfants du fragment de ce composant",
      "Le reset body s'applique à tout le site sur les pages utilisant ce layout",
      "Il est vérifié par TypeScript comme du TS",
      "Rien, is:global est invalide"
    ],
    "correctIndex": 1,
    "explanation": "is:global soustrait ces règles au scoping du composant.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "<style> .x :global(.y) { color: red; } </style> : la partie :global(.y) cible :",
    "options": [
      "Uniquement .y dans ce composant",
      "Rien, les styles ne peuvent pas cibler les enfants",
      "Uniquement l'élément html",
      "Tout élément .y, même provenant de composants enfants / du balisage sloté"
    ],
    "correctIndex": 3,
    "explanation": ":global() échappe au scoping d'Astro pour un sélecteur précis.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Une page de texte statique à 90 % avec un petit <SearchBox client:visible /> près du bas. Le payload JS initial est :",
    "options": [
      "Le bundle du framework pour toute la page",
      "Un bundle de SPA React pour toute la page",
      "Minimal : l'île de recherche ne s'hydrate que lorsqu'on fait défiler jusqu'à sa proximité",
      "Tout le code des composants dupliqué par île"
    ],
    "correctIndex": 2,
    "explanation": "Les îles, combinées à l'hydratation visible, gardent un JS initial proportionnel à l'interactivité.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Deux îles React indépendantes sur une même page ont chacune leur propre état. Elles :",
    "options": [
      "Partagent automatiquement un seul arbre React global",
      "Fonctionnent indépendamment ; l'état est par île sauf si vous le partagez via props/store externe",
      "Doivent être fusionnées en un seul composant pour fonctionner",
      "Se synchronisent via Astro.props"
    ],
    "correctIndex": 1,
    "explanation": "Chaque île est sa propre racine d'hydratation avec un état isolé.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Props pour une île : <Chart data={points} client:load /> où points est un tableau simple d'objets provenant du frontmatter. Cela fonctionne parce que :",
    "options": [
      "Les tableaux/objets simples sont sérialisables à travers la frontière de l'île",
      "Toute valeur JS, y compris des fonctions, fonctionne",
      "Astro clone en profondeur les instances de classes",
      "Les props sont lues depuis le DOM après le chargement"
    ],
    "correctIndex": 0,
    "explanation": "Les données sérialisables sont intégrées pour que le composant client les consomme.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "data-fetching"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Appeler <TodoList client:idle /> plutôt que client:load : la différence pratique est :",
    "options": [
      "idle ne s'hydrate jamais",
      "load ne rend que sur le serveur",
      "idle diffère l'hydratation jusqu'à ce que le navigateur soit inactif après le chargement, load hydrate immédiatement",
      "idle nécessite un défilement"
    ],
    "correctIndex": 2,
    "explanation": "Les deux rendent sur le serveur ; idle reporte simplement le coût JS.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "<Popup client:media='(prefers-reduced-motion: no-preference)' /> s'hydrate quand :",
    "options": [
      "Toujours, les media queries sont ignorées",
      "Uniquement après un clic",
      "Au moment du build",
      "La media query reduced-motion de l'utilisateur ne correspond pas à reduce, c'est-à-dire animations autorisées"
    ],
    "correctIndex": 3,
    "explanation": "Les directives media évaluent des media queries CSS arbitraires dans le navigateur.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Un compteur Svelte utilisé comme <Counter client:load /> ne s'hydrate pas. Étape probablement manquante :",
    "options": [
      "Installer et ajouter l'intégration Svelte (@astrojs/svelte) dans astro.config",
      "Le renommer en .astro",
      "L'ajouter dans public/",
      "L'envelopper dans un formulaire"
    ],
    "correctIndex": 0,
    "explanation": "Chaque framework nécessite l'enregistrement de son intégration de rendu.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "configuration"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Config de contenu : schéma z.object({ title: z.string(), draft: z.boolean().default(false) }). Une entrée sans draft obtient :",
    "options": [
      "Une erreur de validation au build",
      "draft = false, via la valeur par défaut Zod, et passe la validation",
      "draft = undefined, ce qui plante les filtres supposant un booléen",
      "L'entrée est silencieusement abandonnée"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs par défaut Zod s'appliquent pendant l'analyse du schéma de la collection.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Le frontmatter d'une entrée a rating: 'five' mais le schéma déclare rating: z.number(). Résultat du build :",
    "options": [
      "rating devient automatiquement 5",
      "L'entrée se rend avec rating converti silencieusement",
      "Seulement un avertissement dans la console du navigateur",
      "Erreur de validation nommant l'entrée et le champ ; le build échoue"
    ],
    "correctIndex": 3,
    "explanation": "Un schéma incohérent est une erreur au moment du build dans les collections de contenu.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "posts.filter(p => p.data.publishedAt > new Date()).sort(...) dans le frontmatter trie les entrées du blog par :",
    "options": [
      "Uniquement les dates de modification du système de fichiers",
      "Les ids d'entrée par ordre alphabétique quoi qu'il arrive",
      "Leurs champs de date publishedAt typés par le schéma, en ordre croissant/décroissant selon votre comparateur",
      "Rien, les dates ne peuvent pas être comparées"
    ],
    "correctIndex": 2,
    "explanation": "Les champs de données typés (les dates deviennent des objets Date) permettent un tri JS normal.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Glob loader : glob({ pattern: '**/*.md', base: './src/data/posts' }) charge les entrées depuis :",
    "options": [
      "Uniquement les fichiers commités dans git",
      "Les fichiers Markdown sous src/data/posts dans la collection",
      "Des globs d'URL distantes (c'est un autre besoin)",
      "Uniquement les fichiers CSS"
    ],
    "correctIndex": 1,
    "explanation": "Le glob loader lit les fichiers locaux correspondant au pattern sous base.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "En MDX : import Chart from '../components/Chart.jsx' ; puis <Chart client:visible data={[1,2]} /> dans le texte. Résultat :",
    "options": [
      "Une île graphique interactive intégrée au fil de l'article",
      "L'analyseur Markdown supprime les balises inconnues",
      "Chart doit passer sur une page .astro",
      "Les directives client sont invalides en MDX"
    ],
    "correctIndex": 0,
    "explanation": "MDX prend en charge les composants et les directives, tout comme les templates .astro.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Un fichier MDX utilise des expressions de style {frontmatter.title} ? L'approche moderne correcte est :",
    "options": [
      "Astro.props.frontmatter.title automatiquement dans .mdx",
      "window.frontmatter dans le navigateur",
      "Accéder aux valeurs du frontmatter via la chaîne props/layout de la page MDX",
      "MDX ne peut pas du tout référencer le frontmatter"
    ],
    "correctIndex": 2,
    "explanation": "Sur une page MDX, les champs du frontmatter sont disponibles comme props pour la chaîne page/layout.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "astro-apis"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Test de priorité de route : fichiers about.astro, [page].astro, [...rest].astro. La requête /about se résout vers :",
    "options": [
      "[...rest].astro",
      "[page].astro",
      "Ambigu ; Astro choisit rest",
      "about.astro (le statique gagne)"
    ],
    "correctIndex": 3,
    "explanation": "Les segments statiques priment sur les dynamiques, qui priment sur les paramètres rest.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "La requête /x/y/z avec [page].astro et [...rest].astro présents se résout vers :",
    "options": [
      "[...rest].astro avec Astro.params.rest = 'x/y/z'",
      "[page].astro avec page='x'",
      "404, rest ne peut pas correspondre aux barres obliques",
      "about.astro"
    ],
    "correctIndex": 0,
    "explanation": "Seule la route rest peut correspondre à plusieurs segments.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "export async function getStaticPaths() { const res = await fetch(cms); const posts = await res.json(); return posts.map(...)} dans un build statique exécute fetch :",
    "options": [
      "Par visiteur dans le navigateur",
      "Une seule fois au moment du build dans Node",
      "À chaque hydratation d'île",
      "Uniquement en dev"
    ],
    "correctIndex": 1,
    "explanation": "getStaticPaths est du code serveur exécuté au build pour la génération statique.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "routing"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "getStaticPaths renvoie [{ params: { slug: 'a' } }, { params: { slug: 'a' } }] en doublon. Résultat :",
    "options": [
      "Astro déduplique automatiquement, garanti en silence",
      "La deuxième entrée écrase les props de la première page",
      "Le build réussit toujours avec deux pages identiques liées",
      "Chemin généré en doublon ; les slugs dans getStaticPaths doivent être uniques"
    ],
    "correctIndex": 3,
    "explanation": "Les doublons sont une erreur du programmeur ; gardez des slugs uniques dans getStaticPaths.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Astro.params.slug sur une page générée /blog/hello provenant de getStaticPaths avec props { post } et params { slug: 'hello' } :",
    "options": [
      "Astro.params.slug === objet post",
      "undefined, params n'existent qu'en SSR",
      "Astro.params.slug === 'hello'",
      "Égal à l'URL complète"
    ],
    "correctIndex": 2,
    "explanation": "Les params sont disponibles aussi bien sur les pages générées en SSG que sur les pages SSR.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Import dans le frontmatter : import posts from '../data/posts.json' ; puis mapper posts. Dans un build statique :",
    "options": [
      "Récupéré à nouveau par visiteur depuis /data/posts.json",
      "Le JSON est regroupé au build et intégré aux pages générées",
      "Envoyé automatiquement comme fichier public séparé",
      "Invalide ; les imports JSON nécessitent fetch"
    ],
    "correctIndex": 1,
    "explanation": "Les imports locaux sont résolus par Vite/Astro au moment du build.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Le pattern Promise.all([fetch(a), fetch(b)]).then(...) dans le frontmatter sert à :",
    "options": [
      "Récupérer plusieurs ressources en parallèle plutôt qu'en séquentiel, puis rendre",
      "Créer des routes côté client",
      "Hydrater les îles en parallèle",
      "Valider les schémas de contenu"
    ],
    "correctIndex": 0,
    "explanation": "Les awaits parallèles réduisent la latence de build/requête pour des appels indépendants.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Une page statique récupère https://api.example.com/items au build ; l'API est en panne pendant le déploiement. Résultat :",
    "options": [
      "Les visiteurs voient maintenant une page d'erreur ; le build a réussi plus tôt",
      "Astro met l'API en cache indéfiniment par défaut",
      "Le build échoue (ou produit une erreur/le vide) et le déploiement n'expédie pas silencieusement de données périmées sauf gestion explicite",
      "La page se rend dans le navigateur à la place"
    ],
    "correctIndex": 2,
    "explanation": "La récupération statique couple la réussite du déploiement à la disponibilité de l'API sauf si vous gérez les échecs.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Dans le frontmatter SSR : if (!Astro.cookies.has('session')) return Astro.redirect('/login'); Les visiteurs déconnectés :",
    "options": [
      "Voient brièvement le contenu protégé",
      "Reçoivent un 404",
      "Ont un cookie créé automatiquement",
      "Sont redirigés vers /login avant le rendu"
    ],
    "correctIndex": 3,
    "explanation": "cookies.has + redirect est un pattern courant de porte d'authentification côté serveur.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Un middleware réécrit /old vers /new via context.rewrite('/new'). Le visiteur :",
    "options": [
      "Voit le contenu de /new à l'URL /old (réécriture, pas redirection)",
      "Est redirigé visiblement avec un 302 vers /new",
      "Obtient un 404",
      "Charge la page deux fois dans le navigateur"
    ],
    "correctIndex": 0,
    "explanation": "rewrite sert une autre route sous l'URL d'origine.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "context.locals.role défini dans un middleware est lu dans une page comme :",
    "options": [
      "props.role automatiquement",
      "Astro.locals.role dans le frontmatter de cette page",
      "localStorage.role",
      "Une variable CSS --role"
    ],
    "correctIndex": 1,
    "explanation": "Les locals circulent du middleware vers les gestionnaires de route pour la même requête.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Endpoint : export const POST = async ({ request }) => { const body = await request.json(); return Response.json({ ok: true, echo: body }) }. L'appeler avec du JSON renvoie :",
    "options": [
      "Une erreur HTML car POST nécessite un formulaire",
      "405 car les endpoints ne sont qu'en GET",
      "Une redirection vers /api",
      "Le même JSON renvoyé sous echo avec ok:true"
    ],
    "correctIndex": 3,
    "explanation": "Les endpoints acceptent des corps de requête et peuvent répondre avec Response.json().",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Le fichier endpoint api/feed.xml.ts exportant GET renvoyant une chaîne XML avec Content-Type application/rss+xml sert :",
    "options": [
      "Un composant de page nommé feed.xml",
      "Rien ; les points dans les routes sont interdits",
      "Un flux RSS à /api/feed.xml généré depuis les données serveur",
      "Uniquement en JS client"
    ],
    "correctIndex": 2,
    "explanation": "Les endpoints sont le moyen standard d'émettre des flux, des sitemaps et des webhooks.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Un endpoint statique (prerender = true) renvoyant du JSON depuis une collection :",
    "options": [
      "S'exécute à chaque requête sur un serveur",
      "Génère le fichier JSON au build dans dist à la route de l'endpoint",
      "Nécessite un adaptateur",
      "Ne peut pas accéder aux collections de contenu"
    ],
    "correctIndex": 1,
    "explanation": "Les endpoints pré-rendus se comportent comme des pages statiques pour les données du build.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Formulaire en .astro : <form method='POST' action={actions.subscribe}> avec un schéma email. À la soumission :",
    "options": [
      "Astro achemine le POST vers le gestionnaire d'action subscribe avec une entrée validée",
      "Le navigateur navigue vers une page /subscribe écrite à la main",
      "L'action s'exécute dans le navigateur",
      "Rien ne se passe sans frameworks JS"
    ],
    "correctIndex": 0,
    "explanation": "Les actions sont conçues pour des formulaires à amélioration progressive postant vers des endpoints générés.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Le gestionnaire d'action lève new ActionError({ code: 'UNAUTHORIZED', message: 'Log in' }). Un appelant de formulaire vérifiant result.error voit :",
    "options": [
      "Une page avec la stack trace brute",
      "Un succès silencieux",
      "Une erreur avec le code UNAUTHORIZED et ce message, pas un plantage 500 non géré",
      "L'exception avalée sans aucun signal"
    ],
    "correctIndex": 2,
    "explanation": "ActionError produit des erreurs structurées et traitables pour les clients.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Code client : const { data, error } = await actions.getPost({ id: 'x' }); Quand le gestionnaire réussit :",
    "options": [
      "data est la Response HTTP brute",
      "error contient le post",
      "Vous devez analyser le HTML manuellement",
      "data contient la valeur sérialisable renvoyée par le gestionnaire ; error est undefined"
    ],
    "correctIndex": 3,
    "explanation": "Le client des actions renvoie un objet résultat { data, error }.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "defineAction({ accept: 'form', input: schema, handler }) : l'analyse est choisie quand :",
    "options": [
      "L'appelant soumet du FormData depuis un <form>, donc les champs correspondent au schéma",
      "L'appel se fait depuis du JS avec des objets typés (JSON est le défaut là-bas)",
      "Endpoints GET",
      "Builds statiques"
    ],
    "correctIndex": 0,
    "explanation": "accept:'form' convertit les entrées FormData selon le schéma Zod.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "L'île de navigation d'en-tête utilise transition:persist et l'utilisateur clique un lien avec ClientRouter actif. La navigation :",
    "options": [
      "Est recréée et se ferme à chaque navigation",
      "Conserve son DOM/état (p. ex. menu ouvert) par-dessus l'échange de page",
      "Est retirée de la nouvelle page",
      "Force des rechargements complets"
    ],
    "correctIndex": 1,
    "explanation": "Les éléments persistés sont reportés pendant les navigations par transitions de vue.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Un lien avec data-astro-reload cliqué alors que ClientRouter est installé fait quoi ?",
    "options": [
      "S'anime comme tous les liens",
      "Ouvre un nouvel onglet",
      "Échoue à naviguer",
      "Une navigation normale pleine page, contournant le router"
    ],
    "correctIndex": 3,
    "explanation": "data-astro-reload soustrait cette ancre au routage côté client.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Les images sur /gallery et l'image correspondante sur /detail partagent transition:name='photo-1'. En naviguant :",
    "options": [
      "Les deux images disparaissent",
      "Une erreur de nom en doublon arrête le build",
      "La photo s'anime/se transforme de la position grille à la position détail",
      "Seul le texte peut transiter"
    ],
    "correctIndex": 2,
    "explanation": "Les transitions d'élément partagé associent des éléments de même nom entre documents.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "images-and-assets"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "i18n dans astro.config : { defaultLocale: 'en', locales: ['en','fr'], routing: { prefixDefaultLocale: false } }. La page d'accueil anglaise est à :",
    "options": [
      " /en/ et /fr/ tous deux préfixés",
      "/ tandis que la page d'accueil française est à /fr/",
      "/en est l'accueil, la racine renvoie 404",
      "Seul /fr existe"
    ],
    "correctIndex": 1,
    "explanation": "Sans préfixer la locale par défaut, elle est servie à la racine et les autres reçoivent des préfixes.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "configuration"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "getRelativeLocaleUrl('fr', 'about') avec prefixDefaultLocale false donne :",
    "options": [
      "/fr/about",
      "about (aucun préfixe jamais)",
      "/fr (locale seule, chemin abandonné)",
      "https://fr.example.com/about"
    ],
    "correctIndex": 0,
    "explanation": "L'assistant préfixe les locales non par défaut avec le chemin donné.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Une page à /fr/about diffère de /en/about surtout par :",
    "options": [
      "Astro traduit automatiquement tout le texte",
      "Des fichiers de composants différents sont obligatoires par locale",
      "Astro.currentLocale === 'fr' contre 'en', et le contenu/les chaînes que votre code sélectionne par locale",
      "Le CSS bascule automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "Astro route par locale ; le contenu traduit relève de votre responsabilité.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Config : site undefined, mais un composant construit la canonique à partir de Astro.url. L'intégration sitemap nécessite :",
    "options": [
      "Un adaptateur SSR",
      "Uniquement l'environnement BASE",
      "Rien ; elle devine les domaines",
      "Une URL de site configurée pour émettre des URL absolues"
    ],
    "correctIndex": 3,
    "explanation": "La génération d'URL absolues exige de connaître l'origine canonique.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "L'extension de config Vite dans astro.config (vite: { plugins: [...] }) sert à :",
    "options": [
      "Ajouter des plugins Vite tels que le plugin Vite de Tailwind au pipeline d'Astro",
      "Remplacer Astro entièrement",
      "Définir des schémas de contenu",
      "Enregistrer les routes manuellement"
    ],
    "correctIndex": 0,
    "explanation": "La clé vite fusionne une config Vite supplémentaire (plugins/options) dans le build d'Astro.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Avec <style> .btn { padding: 1rem; } </style> et <button class='btn'>Go</button> dans le même fichier, le bouton obtient :",
    "options": [
      "Aucun style car Astro supprime les balises style",
      "Le padding de la règle .btn scopée dans ce composant",
      "Le padding uniquement après hydratation",
      "Un reset global"
    ],
    "correctIndex": 1,
    "explanation": "Les styles scopés s'appliquent aux éléments provenant du même template de composant.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Avec\n\n```\nconst res = await fetch(url); const data = await res.json();\n```\n\ndata dans le template est :",
    "options": [
      "Une promesse en attente résolue automatiquement par le template",
      "Des données localStorage du navigateur",
      "Une chaîne HTML rendue",
      "Du JSON analysé issu du fetch serveur, disponible pour le rendu"
    ],
    "correctIndex": 3,
    "explanation": "Un fetch/json attendu dans le frontmatter rend des données simples disponibles aux expressions.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Avec une copie triée de getCollection : [...posts].sort((a,b)=>a.data.title.localeCompare(b.data.title)), le tableau posts d'origine :",
    "options": [
      "Est lui aussi trié sur place",
      "Devient vide",
      "Reste inchangé car le spread crée une copie avant le tri",
      "Est muté en chaînes"
    ],
    "correctIndex": 2,
    "explanation": "Copier-puis-trier évite de muter le tableau récupéré, utile en le réutilisant.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Quelle commande crée un nouveau projet Astro ?",
    "options": [
      "npm init vue",
      "npx vite create-app astro",
      "astro new-server",
      "npm create astro (ou pnpm create astro / yarn create astro)"
    ],
    "correctIndex": 3,
    "explanation": "L'échafaudeur create-astro (npm create astro@latest) met en place un projet de démarrage.",
    "docUrl": "https://docs.astro.build/en/install-and-setup/",
    "topics": [
      "project-structure",
      "configuration"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Quelle commande lance le serveur de développement ?",
    "options": [
      "astro build --serve",
      "astro publish",
      "astro dev (via npm run dev dans le starter)",
      "node src/pages/index.astro"
    ],
    "correctIndex": 2,
    "explanation": "astro dev démarre le serveur de développement local avec HMR.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration",
      "project-structure"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Quelle commande produit le build de production ?",
    "options": [
      "astro dev --prod",
      "astro build, écrivant la sortie dans dist/ par défaut",
      "astro export",
      "npm start construit toujours"
    ],
    "correctIndex": 1,
    "explanation": "astro build génère une sortie statique ou le bundle serveur selon la configuration.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Que fait astro preview ?",
    "options": [
      "Sert la sortie construite en local pour vérifier le bundle de production",
      "Lance le serveur dev avec HMR",
      "Téléverse vers l'hébergement",
      "Régénère uniquement les types"
    ],
    "correctIndex": 0,
    "explanation": "preview sert à vérifier dist/ avant le déploiement.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Qu'ajoute astro check par rapport à astro build ?",
    "options": [
      "Des passes d'optimisation d'images",
      "Le déploiement vers des adaptateurs",
      "La vérification de types des fichiers .astro, du frontmatter et du TS via @astrojs/check",
      "La traduction de contenu"
    ],
    "correctIndex": 2,
    "explanation": "Les builds transpilent sans vérification complète des types ; astro check ajoute la passe de types.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Comment les props des composants framework sont-elles typées lorsqu'on passe des données depuis .astro ?",
    "options": [
      "Astro infère toujours automatiquement les props enfants à partir de l'usage",
      "Les props doivent être déclarées dans astro.config",
      "Typage des props window",
      "Props TS normales sur le composant ; Astro.props côté .astro et le propre type Props du composant sont indépendants"
    ],
    "correctIndex": 3,
    "explanation": "Chaque composant déclare son propre contrat de props ; l'appelant doit le satisfaire.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Quel est le rôle de /// <reference types='astro/client' /> dans env.d.ts ?",
    "options": [
      "Il importe les types clients ambiants d'Astro pour les fichiers .astro et les assets comme les images et import.meta.env",
      "Il enregistre un service worker",
      "Il déclare des actions serveur",
      "Il importe le CSS global"
    ],
    "correctIndex": 0,
    "explanation": "La ligne de référence est le moyen standard d'obtenir les types Astro dans les éditeurs/tsc.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Quelle rigueur TypeScript s'applique aux types du frontmatter ?",
    "options": [
      "Le frontmatter est uniquement du JavaScript, les types sont supprimés silencieusement sans vérification",
      "Le frontmatter est du vrai TS : annotations, interfaces et génériques fonctionnent comme dans les modules .ts",
      "Seul JSDoc est autorisé",
      "Les types sont réservés au client"
    ],
    "correctIndex": 1,
    "explanation": "La clôture accepte la syntaxe TS et astro check la valide.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Quel est le comportement de port par défaut d'astro dev ?",
    "options": [
      "8080 toujours",
      "3000 toujours comme React",
      "Un port aléatoire à découvrir dans le fichier de config",
      "Il sert sur 4321 par défaut, en incrémentant si le port est occupé"
    ],
    "correctIndex": 3,
    "explanation": "4321 est le port dev conventionnel d'Astro.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Comment l'URL du site est-elle utilisée par l'intégration sitemap officielle ?",
    "options": [
      "Elle ne définit que <title>",
      "Elle nécessite le SSR",
      "Elle préfixe chaque route avec l'origine du site configurée pour former des entrées loc absolues",
      "Elle stocke les URL dans une base de données"
    ],
    "correctIndex": 2,
    "explanation": "Les sitemaps imposent des URL absolues, d'où l'option site.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Que vise généralement un comportement de build type compressHTML ?",
    "options": [
      "Traduire le contenu",
      "Réduire le HTML statique produit en supprimant les espaces insignifiants des pages générées",
      "Hydrater les îles plus vite",
      "Chiffrer les pages"
    ],
    "correctIndex": 1,
    "explanation": "Les options de compression échangent du CPU au build contre des fichiers plus petits ; le comportement exact dépend de la config.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Quel dossier est généré par astro build et ne doit pas être édité à la main ?",
    "options": [
      "dist/ (ou l'outDir configuré)",
      "src/pages",
      "public",
      "src/content"
    ],
    "correctIndex": 0,
    "explanation": "dist est la sortie du build ; la CI/l'hébergement la régénère.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "project-structure"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Quel est le rôle d'un adaptateur au moment du déploiement pour le SSR ?",
    "options": [
      "Il convertit .astro en React",
      "Il optimise uniquement les images",
      "Il empaquette le rendu serveur dans le format/point d'entrée exécutable de la plateforme cible",
      "Il remplace les collections de contenu"
    ],
    "correctIndex": 2,
    "explanation": "Les adaptateurs relient le runtime serveur d'Astro à Node, Vercel, Netlify, Cloudflare et similaires.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Quelle sortie convient à un blog ayant besoin d'un endpoint de recherche JSON en direct par requête ?",
    "options": [
      "Statique pur avec un fetch client vers un endpoint mort",
      "client:only sur chaque page",
      "Des scripts du dossier public",
      "Sortie serveur (ou statique + prerender=false sur le seul endpoint) avec un adaptateur"
    ],
    "correctIndex": 3,
    "explanation": "Les endpoints runtime nécessitent une exécution serveur ; le reste du blog peut rester statique.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Que fournissent conceptuellement les sessions (sessions serveur Astro) dans l'Astro actuel ?",
    "options": [
      "Un stockage de session côté serveur accessible via le contexte, distinct des cookies eux-mêmes",
      "La synchronisation localStorage client",
      "Des sessions de génération statique",
      "Des sessions de CDN d'images"
    ],
    "correctIndex": 0,
    "explanation": "Astro.sessions stocke des données serveur par visiteur, indexées par un cookie.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Pourquoi tenir les secrets hors des variables d'environnement PUBLIC_ ?",
    "options": [
      "Elles sont plus lentes",
      "Les valeurs PUBLIC_ sont intégrées aux bundles clients visibles par tous",
      "Elles cassent les builds",
      "Elles ne fonctionnent qu'en dev"
    ],
    "correctIndex": 1,
    "explanation": "Tout ce qui est expédié aux navigateurs est public par définition.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Comment un framework CSS comme Tailwind doit-il typiquement être intégré dans l'Astro moderne ?",
    "options": [
      "En copiant du CSS compilé dans src/pages",
      "Tailwind ne peut pas fonctionner avec du HTML statique",
      "Uniquement via client:load sur une balise style",
      "Via son plugin Vite (ou l'intégration officielle) configuré dans astro.config, avec des classes utilitaires dans les templates"
    ],
    "correctIndex": 3,
    "explanation": "Astro est agnostique aux frameworks pour le CSS ; la configuration Tailwind officielle se branche sur Vite/les intégrations.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "configuration"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Qu'en est-il de la prise en charge de l'imbrication CSS dans les styles de composants Astro ?",
    "options": [
      "L'imbrication nécessite toujours Sass",
      "Astro n'aplatit l'imbrication que manuellement",
      "L'imbrication CSS moderne fonctionne dans les blocs <style> scopés tels qu'écrits, compilée par le pipeline CSS",
      "Les règles imbriquées sont invalides"
    ],
    "correctIndex": 2,
    "explanation": "Astro fait passer le CSS des composants par son pipeline de styles qui gère l'imbrication selon la prise en charge moderne navigateur/build.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Quel est l'avantage d'une feuille de style globale par rapport à la répétition de resets scopés ?",
    "options": [
      "Elle garantit zéro CSS sur chaque page",
      "Un seul import dans un layout applique resets/typographie à chaque page de façon cohérente",
      "Elle s'hydrate plus vite",
      "Elle est requise pour le mode sombre"
    ],
    "correctIndex": 1,
    "explanation": "Le CSS global partagé évite la duplication et garde les styles de base uniformes.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Comment le mode sombre est-il typiquement implémenté avec les templates agnostiques d'Astro ?",
    "options": [
      "Avec des media queries CSS ou une classe/data-theme sur <html> basculée par un petit script en ligne, et un style via variables CSS",
      "Astro a une directive dark: intégrée pour les composants",
      "Le mode sombre nécessite le SSR par requête",
      "Seul Tailwind peut faire le mode sombre"
    ],
    "correctIndex": 0,
    "explanation": "Astro laisse le thème au CSS ; les layouts peignent les variables et un script peut basculer une classe.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Que signifie la discussion sur l'attribut defer / la stratégie de chargement pour les images dans Astro ?",
    "options": [
      "Toutes les images doivent être eager",
      "Astro interdit les images lazy",
      "Les images optimisées hors viewport bénéficient d'indices de chargement lazy tandis que les images hero doivent se charger en eager",
      "loading est une directive client"
    ],
    "correctIndex": 2,
    "explanation": "Les attributs de chargement natifs s'appliquent toujours aux balises img rendues par les composants Image.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Que cherchent à atteindre la priorité de récupération / les indices preload pour les images hero ?",
    "options": [
      "Retarder toutes les polices",
      "Désactiver l'optimisation d'images",
      "Rendre l'image uniquement sur le serveur",
      "Récupérer tôt l'image hero LCP sans bloquer CSS/JS"
    ],
    "correctIndex": 3,
    "explanation": "Les indices de ressources priorisent les images critiques découvertes tard dans le HTML.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Quelle fonctionnalité Astro génère des variantes d'images responsive à partir d'une source ?",
    "options": [
      "Image/Picture depuis astro:assets avec des widths générant plusieurs fichiers redimensionnés et un srcset",
      "Le redimensionnement manuel en arrière-plan CSS",
      "Des copies dans public en plusieurs tailles que vous maintenez",
      "Uniquement les SVG"
    ],
    "correctIndex": 0,
    "explanation": "astro:assets peut émettre automatiquement plusieurs largeurs/formats au build.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Comment les assets SVG de src/ se comportent-ils lorsqu'ils sont importés dans Astro ?",
    "options": [
      "Les SVG doivent toujours être convertis en PNG",
      "Les SVG importés peuvent être utilisés comme images/composants selon la forme d'import, et les SVG publics sont référencés directement",
      "astro:assets ne peut pas gérer les SVG",
      "Les SVG nécessitent des adaptateurs SSR"
    ],
    "correctIndex": 1,
    "explanation": "La gestion des SVG dépend de la forme d'import ; le traitement raster optimisé vise principalement les formats bitmap.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Quelle est la différence entre une page Markdown et une entrée de collection de contenu ?",
    "options": [
      "Ce sont des concepts identiques",
      "Les collections ne peuvent pas contenir de Markdown",
      "Les pages ne peuvent pas utiliser de layouts",
      "Les pages dans src/pages deviennent des routes directement ; les entrées de collection sont des données que vous interrogez et rendez dans vos propres routes/layouts"
    ],
    "correctIndex": 3,
    "explanation": "Les collections découplent le stockage de contenu du routage, en ajoutant schémas et interrogation.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx",
      "routing"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Pourquoi utiliser des collections de contenu plutôt que des fichiers Markdown libres dans src/pages pour un blog ?",
    "options": [
      "Les pages Markdown ne peuvent pas être stylées",
      "Les collections se rendent sans layouts",
      "Vous gagnez la validation par schéma, des données typées, l'interrogation et la séparation du contenu et des routes",
      "Les pages sont dépréciées pour les blogs"
    ],
    "correctIndex": 2,
    "explanation": "Les collections sont l'architecture de blog recommandée dès que le contenu dépasse les pages triviales.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Que fait l'option generateId du glob loader (conceptuellement) ?",
    "options": [
      "Elle génère des clés primaires de base de données",
      "Elle personnalise la dérivation des ids d'entrée à partir des chemins de fichiers",
      "Elle crée des slugs aléatoires au runtime",
      "Elle assigne des positions de collection par ordre alphabétique"
    ],
    "correctIndex": 1,
    "explanation": "Les ids d'entrée viennent par défaut des chemins relatifs ; generateId permet de les remodeler.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "À quoi sert un file loader ?",
    "options": [
      "Charger des fichiers de données structurées (JSON/YAML) comme une collection typée sans dossier de Markdown",
      "Charger des frameworks CSS",
      "Récupérer des API distantes par requête",
      "Hydrater des îles"
    ],
    "correctIndex": 0,
    "explanation": "Le file loader transforme des fichiers de données uniques en entrées validées par schéma.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Comment les titres Markdown sont-ils extraits d'une entrée rendue ?",
    "options": [
      "En analysant entry.body avec des regex dans les templates",
      "Les titres n'existent qu'en MDX",
      "render(entry) renvoie aussi les métadonnées des titres à côté de Content",
      "Astro ne peut pas fournir les titres"
    ],
    "correctIndex": 2,
    "explanation": "Le résultat de render inclut les titres pour les tables des matières.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Quel est le point d'extensibilité des plugins remark/rehype dans le Markdown d'Astro ?",
    "options": [
      "Les plugins s'exécutent dans le navigateur à chaque clic",
      "Les plugins remplacent les layouts",
      "Les plugins sont des directives client",
      "La config markdown rehypePlugins/remarkPlugins étend le traitement des arbres HTML Markdown/MDX"
    ],
    "correctIndex": 3,
    "explanation": "Astro expose des hooks unified/remark/rehype dans la configuration Markdown.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "configuration"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Quelle affirmation sur <Content /> issu de render(entry) en .astro est correcte ?",
    "options": [
      "Il rend le Markdown/MDX compilé, y compris les composants intégrés selon le type de fichier",
      "Il imprime la source Markdown brute en texte",
      "Il nécessite toujours une hydratation client",
      "Il ne fonctionne que pour .md, jamais .mdx"
    ],
    "correctIndex": 0,
    "explanation": "render() produit le composant adapté au type de fichier de l'entrée.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Quel est un usage réaliste d'un endpoint renvoyant text/plain ?",
    "options": [
      "Rendre des articles de blog",
      "Des contrôles d'état, des réponses type robots, des accusés de réception webhooks et des payloads en texte brut",
      "Hydrater des composants",
      "Styler des pages"
    ],
    "correctIndex": 1,
    "explanation": "Les endpoints sont des réponses au niveau protocole, pas seulement des API JSON.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "L'ordre de traitement des requêtes conceptuellement en SSR Astro est :",
    "options": [
      "Le JS du navigateur s'exécute en premier, le serveur ensuite",
      "Les fichiers statiques préemptent toujours le middleware",
      "Les adaptateurs traitent les requêtes avant le chargement de la config Astro",
      "Le middleware enveloppe le gestionnaire page/endpoint/action apparié, qui s'exécute avec APIContext/les globaux Astro"
    ],
    "correctIndex": 3,
    "explanation": "Le pipeline serveur est middleware -> gestionnaire de route.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une réécriture préserve qu'une redirection ne préserve pas ?",
    "options": [
      "Le statut HTTP 200 en en faisant une redirection",
      "Les chaînes de requête de façon unique",
      "L'URL d'origine dans la barre d'adresse",
      "Les cookies automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "Les réécritures servent un contenu différent sous la même URL ; les redirections changent l'URL.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Quand choisir Astro.redirect plutôt que les redirections de config ?",
    "options": [
      "Jamais, les redirections de config couvrent les cibles dynamiques",
      "Quand la cible dépend de données de requête telles que l'état d'authentification ou les cookies",
      "Uniquement pour les URL d'images",
      "Quand la cible est une collection de contenu"
    ],
    "correctIndex": 1,
    "explanation": "Les redirections au moment de la requête peuvent bifurquer sur cookies, en-têtes ou params ; les redirections de config sont des maps statiques.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Quelle est la bonne façon de lire un cookie côté serveur ?",
    "options": [
      "Astro.cookies.get('name')?.value dans du code serveur au moment de la requête",
      "document.cookie dans le frontmatter",
      "Astro.props.cookies",
      "localStorage en SSR"
    ],
    "correctIndex": 0,
    "explanation": "L'API Cookies lit les cookies de requête et peut définir des cookies de réponse.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Que fait Astro.cookies.delete ?",
    "options": [
      "Supprime des fichiers du disque",
      "Retire des entrées d'une collection",
      "Expire un cookie en le définissant avec une sémantique de suppression sur la réponse",
      "Vide localStorage"
    ],
    "correctIndex": 2,
    "explanation": "La suppression de cookie consiste à émettre un Set-Cookie expiré.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Dans un gestionnaire d'action, comment accéder aux cookies de requête ?",
    "options": [
      "Le global Astro.cookies fonctionne aussi dans les actions comme dans les pages",
      "window.document.cookie côté serveur",
      "props.cookies",
      "Via context.cookies depuis le second paramètre/contexte du gestionnaire"
    ],
    "correctIndex": 3,
    "explanation": "Les gestionnaires d'action reçoivent un contexte avec request, cookies, locals et plus.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Dans un middleware, définir un en-tête de réponse se fait en :",
    "options": [
      "Mutant/renvoyant la réponse de next() ou du contexte, p. ex. response.headers.set(...)",
      "Ajoutant une <meta> dans un layout uniquement",
      "Astro.props.headers",
      "Le CSS ne peut pas définir d'en-têtes"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware peut post-traiter la Response renvoyée par next().",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Qu'est-ce que onRequest dans un middleware ?",
    "options": [
      "Un hook du routeur client",
      "La fonction exportée que defineMiddleware enveloppe, invoquée pour chaque requête serveur correspondante",
      "Uniquement un hook de build",
      "Une pseudo-classe CSS"
    ],
    "correctIndex": 1,
    "explanation": "export const onRequest = defineMiddleware(...) est le point d'entrée.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Que signale généralement une config expérimentale ou avancée ?",
    "options": [
      "Des API stables uniquement",
      "Des avis de suppression d'éléments dépréciés",
      "Le stockage de secrets de production",
      "Des fonctionnalités susceptibles de changer entre versions mineures ; à utiliser à bon escient"
    ],
    "correctIndex": 3,
    "explanation": "Les drapeaux expérimentaux sont opt-in et instables par définition.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Quel est le rôle du nom de fichier src/content.config.ts dans les nouveaux projets par rapport à l'ancien content/config.ts ?",
    "options": [
      "Les deux sont le même fichier dupliqué",
      "content.config.ts est pour le CSS",
      "Les nouveaux projets Content Layer définissent les collections dans src/content.config.ts à la racine de src",
      "L'ancien chemin est src/pages/content.ts"
    ],
    "correctIndex": 2,
    "explanation": "Astro a déplacé la config des collections vers src/content.config.ts avec des loaders.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "project-structure"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Comment trier des entrées de collection typées par date décroissante ?",
    "options": [
      "Trier toujours par entry.id décroissant",
      "entries.sort((a,b) => b.data.date.getTime() - a.data.date.getTime()) en utilisant les dates du schéma",
      "La propriété CSS order change l'ordre du tableau",
      "getCollection a une option de tri intégrée"
    ],
    "correctIndex": 1,
    "explanation": "Les dates issues des schémas sont des objets Date triables avec des comparateurs.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Que permet getStaticPaths renvoyant des props par rapport à une récupération dans la page ?",
    "options": [
      "Les données récupérées une fois dans getStaticPaths sont passées par chemin à la page sans re-récupération par code de route",
      "Les props sont sérialisées vers le client définitivement",
      "Les params deviennent inutiles",
      "Le SSR devient requis"
    ],
    "correctIndex": 0,
    "explanation": "Le pattern props évite une logique de récupération dupliquée dans chaque page générée.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "routing"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Quel est le compromis SSG contre SSR pour un site de documentation avec une API de recherche dynamique occasionnelle ?",
    "options": [
      "Tout doit être en SSR",
      "Tout doit être statique",
      "Pré-rendre la documentation statiquement et ne rendre sur le serveur que l'endpoint de recherche pour la fraîcheur",
      "Les îles remplacent les endpoints SSR"
    ],
    "correctIndex": 2,
    "explanation": "Le rendu hybride par route adapte le coût au dynamisme.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Que implique une configuration type adapter: vercel() pour le déploiement ?",
    "options": [
      "Tout hôte statique fonctionne inchangé pour le SSR",
      "Aucune sortie de build n'est produite",
      "Les pages deviennent réservées au client",
      "Astro construit des fonctions/routes dans le format attendu par Vercel pour cet adaptateur"
    ],
    "correctIndex": 3,
    "explanation": "Les adaptateurs de plateforme façonnent la sortie selon les conventions de la plateforme.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Comment Astro.env / un schéma d'env typé aide-t-il (conceptuellement dans le code serveur) ?",
    "options": [
      "Les variables d'environnement déclarées obtiennent une validation et un accès typé sur le serveur au lieu d'une lecture libre des chaînes import.meta.env",
      "Il expose des secrets aux navigateurs",
      "Il remplace site d'astro.config",
      "Il stocke du contenu"
    ],
    "correctIndex": 0,
    "explanation": "Les schémas d'env typés valident la configuration runtime au démarrage du serveur.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Quelle est une raison réaliste de garder la plupart des pages statiques même dans un projet SSR ?",
    "options": [
      "Les pages statiques ne peuvent pas utiliser de composants",
      "Performance et coût : les pages statiques sont servies depuis le CDN sans invocations de fonctions",
      "Le SSR interdit les collections",
      "Les adaptateurs n'aiment pas les routes statiques"
    ],
    "correctIndex": 1,
    "explanation": "Les routes pré-rendues évitent le calcul par requête.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Quelle combinaison donne du zéro-JS pour une page avec une carte intégrée et un bouton compteur ?",
    "options": [
      "Toute la page en React client:only",
      "Chaque composant hydraté avec client:load",
      "Des actions serveur pour le seul incrément du compteur",
      "Page .astro statique plus le compteur comme île framework avec client:visible, carte en simple balisage iframe/embed"
    ],
    "correctIndex": 3,
    "explanation": "Seuls les éléments vraiment interactifs expédient du JS, selon leurs propres calendriers.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Que ne fait PAS le pattern de fallback <slot /> ?",
    "options": [
      "Il rend le fallback",
      "Il accepte des enfants",
      "Il ne récupère pas lui-même de données imbriquées ; il ne rend que le balisage fourni ou de fallback",
      "Il peut être vérifié conditionnellement"
    ],
    "correctIndex": 2,
    "explanation": "Les slots sont de la tuyauterie de présentation ; la logique de données reste dans le frontmatter/les props du composant.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Avec\n\n```\nconst user = { name: 'Ada' };\n```\n\n<p>{user.name}</p> rend :",
    "options": [
      "{user.name} littéralement",
      "Ada dans le paragraphe",
      "Une erreur : les objets ne peuvent pas être interpolés",
      "undefined car le frontmatter est réservé au serveur"
    ],
    "correctIndex": 1,
    "explanation": "L'accès aux propriétés imbriquées dans les expressions fonctionne comme en JS simple.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Template : {price.toFixed(2)} avec price = 12.5 rend :",
    "options": [
      "12.50",
      "12.5",
      "price.toFixed(2)",
      "Une erreur"
    ],
    "correctIndex": 0,
    "explanation": "Les appels de méthodes sont valides dans les expressions Astro.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "{items.length === 0 ? <p>Empty</p> : <ul>{items.map(...)}</ul>} avec items vide rend :",
    "options": [
      "Un ul vide",
      "Les deux branches",
      "<p>Empty</p>",
      "Le texte false"
    ],
    "correctIndex": 2,
    "explanation": "Le ternaire garde élégamment le rendu de l'état vide.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Frontmatter : const posts = await getCollection('blog', p => !p.data.draft); Cela utilise :",
    "options": [
      "Une clause SQL WHERE",
      "Un sélecteur CSS",
      "Le filtrage Astro.props",
      "La forme à prédicat de filtre de getCollection pour exclure les brouillons"
    ],
    "correctIndex": 3,
    "explanation": "getCollection accepte une fonction de filtre optionnelle sur les entrées.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Données d'entrée : { title: 'T', tags: ['a','b'] }. Filtrer p.data.tags.includes('a') conserve :",
    "options": [
      "Les entrées dont le tableau tags contient 'a'",
      "Uniquement les entrées intitulées a",
      "Les entrées avec 2 tags quoi qu'il arrive",
      "Rien, les tableaux ne sont pas dans les schémas"
    ],
    "correctIndex": 0,
    "explanation": "Les champs tableau issus des schémas prennent en charge les vérifications includes.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "getStaticPaths : return posts.map(post => ({ params: { slug: post.slug }, props: { post } })). La disponibilité du champ slug dépend de :",
    "options": [
      "props.slug est créé automatiquement",
      "L'identifiant stable que vos entrées exposent, couramment dérivé de entry.id par votre loader",
      "Astro exige une propriété .slug sur chaque entrée",
      "Les params doivent être des nombres"
    ],
    "correctIndex": 1,
    "explanation": "Utilisez l'identifiant stable que votre loader/vos entrées exposent, couramment des slugs dérivés de id.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "content-collections"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Code de page : const { post } = Astro.props; <h1>{post.data.title}</h1> après getStaticPaths avec props { post }.",
    "options": [
      "Affiche toujours undefined",
      "Affiche le premier post pour chaque page",
      "Lève : props interdits en SSG",
      "Affiche le titre du post propre à la page générée"
    ],
    "correctIndex": 3,
    "explanation": "Les props de getStaticPaths sont des données par page générée.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Frontmatter : const url = new URL(Astro.request.url); const q = url.searchParams.get('q') ?? '' en SSR. Pour /search?q=astro, q est :",
    "options": [
      "'/search'",
      "undefined car searchParams est réservé au client",
      "'astro'",
      "Le corps de requête complet"
    ],
    "correctIndex": 2,
    "explanation": "L'analyse d'URL de Astro.request.url donne les valeurs de requête sur le serveur.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Gestionnaire GET d'endpoint : return new Response('ok', { status: 201 }) Répond avec :",
    "options": [
      "Une redirection vers /ok",
      "Le corps ok et le statut 201",
      "Une page HTML",
      "Statut ignoré, toujours 200"
    ],
    "correctIndex": 1,
    "explanation": "Le constructeur Response contrôle le statut et le corps des endpoints.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Un endpoint utilise Astro.redirect('/new') dans GET pour l'ancien chemin /old.ts. Les requêtes à /old :",
    "options": [
      "Reçoivent une réponse de redirection vers /new",
      "Rendent new.astro en ligne sans statut",
      "404 car les endpoints ne peuvent pas rediriger",
      "Récupèrent new.astro en JSON"
    ],
    "correctIndex": 0,
    "explanation": "Les helpers de redirection fonctionnent aussi dans les contextes d'endpoint.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Middleware : if (context.url.pathname.startsWith('/admin') && !context.locals.user) return context.redirect('/login'); /admin anonyme :",
    "options": [
      "Rend admin avec un avertissement",
      "Renvoie 500",
      "Redirige vers /login avant le rendu de la page admin",
      "Est servi depuis public/"
    ],
    "correctIndex": 2,
    "explanation": "Les gardes middleware sont un pattern SSR standard.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Le middleware renvoie next() puis définit res.headers 'X-Frame-Options: DENY'. Résultat :",
    "options": [
      "L'en-tête n'apparaît que dans les outils dev en CSS",
      "Astro supprime les en-têtes personnalisés",
      "Il définit plutôt un cookie",
      "Les pages gagnent cet en-tête de sécurité sur les réponses passant par le middleware"
    ],
    "correctIndex": 3,
    "explanation": "Post-traiter la réponse de next() est le pattern d'en-tête.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Action : const logout = defineAction({ handler: async (_, ctx) => { ctx.cookies.delete('session', { path: '/' }); return { ok: true } } }); L'appeler :",
    "options": [
      "Supprime le cookie de session côté serveur et renvoie ok à l'appelant",
      "Vide le localStorage du navigateur",
      "Déconnecte du système d'exploitation",
      "Supprime un fichier"
    ],
    "correctIndex": 0,
    "explanation": "Le contexte du gestionnaire expose les cookies pour la gestion de session côté serveur.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Gestion du résultat d'action de formulaire dans le frontmatter de page après les actions Astro 5 : const result = await actions.preview({ id }); result.error undefined et result.data présent signifie :",
    "options": [
      "Du HTML a été renvoyé",
      "L'action a réussi avec ces données",
      "Le formulaire doit être resoumis",
      "Une exception sera levée plus tard"
    ],
    "correctIndex": 1,
    "explanation": "Les actions renvoient des résultats discriminés { data, error } aux appelants.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "La page A du ClientRouter a <div transition:persist>counter stays 3</div> ; elle navigue vers B qui n'a pas cet élément. L'état persisté :",
    "options": [
      "Lève une erreur d'hydratation",
      "Bloque la navigation définitivement",
      "Se duplique sur chaque page pour toujours",
      "Il ne se reporte pas ; sans élément persisté correspondant sur B, il y est absent"
    ],
    "correctIndex": 3,
    "explanation": "Persist reporte les éléments présents entre documents ; les absents disparaissent naturellement.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Deux pages ont chacune un titre transition:name='title'. La navigation anime :",
    "options": [
      "Les deux titres empilés",
      "Rien, les noms doivent être uniques statiquement à l'échelle du site",
      "L'ancien titre se transformant en le nouveau comme élément partagé",
      "Seules les images prennent en charge les noms"
    ],
    "correctIndex": 2,
    "explanation": "Les noms partagés associent des éléments entre documents séquentiels, pas simultanément.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Config locales ['en','fr','de'], defaultLocale 'fr', prefixDefaultLocale true. L'URL allemande about est :",
    "options": [
      "/about pour l'allemand",
      "/de/about (et le français est /fr/about)",
      "/fr/de/about",
      "https://de.about.example"
    ],
    "correctIndex": 1,
    "explanation": "Préfixer la locale par défaut donne à chaque locale son propre préfixe.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "configuration"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "getRelativeLocaleUrl('en', '/about') quand en est la valeur par défaut et prefixDefaultLocale false renvoie :",
    "options": [
      "'/about' sans préfixe de locale, car en est la locale par défaut non préfixée",
      "Toujours '/en/about'",
      "'en/about' relatif sans garantie de barre oblique",
      "Une URL absolue"
    ],
    "correctIndex": 0,
    "explanation": "Les URL de la locale par défaut omettent le préfixe quand prefixDefaultLocale est false.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Dans un composant : <a href={getRelativeLocaleUrl(Astro.currentLocale, 'contact')}> depuis /fr/team. La cible du lien est :",
    "options": [
      "Toujours la page contact anglaise",
      "Un chemin relatif 'contact' cassé",
      "La page contact dans le routage de la locale française actuelle",
      "La même page"
    ],
    "correctIndex": 2,
    "explanation": "L'assistant maintient la locale tout en changeant le segment de chemin.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Import d'image : import hero from '../assets/hero.png'; <Image src={hero} alt='' widths={[400,800]} sizes='100vw' /> génère :",
    "options": [
      "Un seul PNG à la taille d'origine quoi qu'il arrive",
      "Un arrière-plan CSS",
      "Une erreur : widths est réservé aux distantes",
      "Des variantes responsive aux largeurs 400 et 800 avec un indice sizes 100vw"
    ],
    "correctIndex": 3,
    "explanation": "widths/sizes pilotent la génération de srcset pour les images traitées.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "<Image src='/banner.jpg' /> pointant vers public/banner.jpg : le traitement astro:assets :",
    "options": [
      "Ne traite pas les fichiers publics ; les dimensions doivent être fournies / traitées comme un simple chemin d'asset servi",
      "L'optimise et le hache comme les imports src",
      "Fait toujours échouer le build",
      "Le convertit automatiquement en AVIF"
    ],
    "correctIndex": 0,
    "explanation": "Les assets publics contournent le traitement astro:assets.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Image distante src 'https://cdn.example.com/a.jpg' sans dimensions ni autorisation :",
    "options": [
      "Fonctionne toujours avec une taille inférée",
      "Peut échouer la validation/l'optimisation jusqu'à ce que le pattern soit autorisé et les dimensions gérées",
      "Est téléchargée automatiquement dans src",
      "Devient un fichier public"
    ],
    "correctIndex": 1,
    "explanation": "Les patterns distants et des dimensions explicites sont le contrat sûr pour les images distantes.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "configuration"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Style : <style define:vars={{ color }}> h1 { color: var(--c) } </style> conceptuellement :",
    "options": [
      "Les variables CSS ne peuvent pas du tout venir du frontmatter",
      "color devient une variable globale window",
      "Il crée une collection de contenu",
      "define:vars sert à exposer scripts/styles ; l'usage du scoping de style/vars doit suivre les règles de sérialisation define:vars d'Astro"
    ],
    "correctIndex": 3,
    "explanation": "define:vars sérialise les valeurs de frontmatter listées dans des contextes script/style en ligne.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Script en ligne : <script define:vars={{ apiUrl }}> fetch(apiUrl) </script> avec apiUrl issu du frontmatter. Dans le navigateur :",
    "options": [
      "apiUrl est undefined ; define:vars est réservé au CSS",
      "Le script est exécuté sur le serveur",
      "apiUrl est disponible comme variable JS injectée par Astro",
      "Astro le remplace par un import de module"
    ],
    "correctIndex": 2,
    "explanation": "define:vars injecte des valeurs sérialisables dans les scripts en ligne.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "data-fetching"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "<script is:inline src='https://cdn.example.com/lib.js'></script> va :",
    "options": [
      "Être regroupé dans le JS de la page",
      "Être produit tel quel sans regroupement/traitement Astro",
      "Être exécuté au moment du build",
      "Gagner une hydratation client:load"
    ],
    "correctIndex": 1,
    "explanation": "is:inline soustrait un script au traitement.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Des balises <script> traitées identiques répétées dans de nombreux composants .astro donnent :",
    "options": [
      "Une déduplication/regroupement Astro au lieu de N copies dans les pages produites",
      "N copies en ligne garanties",
      "Un échec du build",
      "Des scripts uniquement en dev"
    ],
    "correctIndex": 0,
    "explanation": "Les scripts traités sont extraits et partagés efficacement.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Un layout importe '../styles/global.css' et une page utilise ce layout. Les pages n'utilisant pas le layout :",
    "options": [
      "L'incluent quand même à tout le site",
      "Échouent au build",
      "N'incluent pas automatiquement cette feuille globale",
      "Obtiennent le CSS via public/"
    ],
    "correctIndex": 2,
    "explanation": "Les imports CSS suivent le graphe d'usage du composant importateur.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Un style scopé cible la classe .child-card d'un composant enfant définie dans le parent mais le balisage vit dans l'enfant. Résultat typique :",
    "options": [
      "Les styles du parent pénètrent toujours les frontières type shadow",
      "Astro erreur pour les sélecteurs inter-composants",
      "Le balisage enfant hérite de tout le CSS du parent",
      "Les styles scopés du parent n'atteignent pas l'intérieur du composant enfant ; stylez l'enfant lui-même ou utilisez :global/du contenu sloté provenant du parent"
    ],
    "correctIndex": 3,
    "explanation": "L'encapsulation des composants reflète la frontière de fichier des styles.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Le frontmatter peut importer des helpers TS : import { formatDate } from '../lib/date'; <time>{formatDate(d)}</time> fonctionne parce que :",
    "options": [
      "Le frontmatter est une portée de module TS avec des imports normaux",
      "Astro injecte les utilitaires globalement",
      "formatDate doit être une directive client",
      "Les imports d'helpers appartiennent à public/"
    ],
    "correctIndex": 0,
    "explanation": "Les utilitaires TS serveur sont de première classe dans le frontmatter.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Typage des props : interface Props { variant?: 'primary' | 'secondary' } et <Btn variant='primary' />. Une valeur variant invalide :",
    "options": [
      "Se convertit silencieusement en primary",
      "Est une erreur de type détectée par astro check / l'éditeur",
      "Devient quand même une classe CSS sans plainte dans les projets typés",
      "Lève une erreur au runtime dans le navigateur uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Les types de props en union littérale détectent statiquement les valeurs invalides.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "astro.config : export default defineConfig({ site: 'https://example.com', base: '/docs' }). Le loc du sitemap pour /about :",
    "options": [
      "https://example.com/about ignorant base à tort",
      "/docs/about seulement relatif (le sitemap exige l'absolu)",
      "undefined",
      "https://example.com/docs/about (site + base appliqués)"
    ],
    "correctIndex": 3,
    "explanation": "Les URL absolues du sitemap composent origine du site et chemin de base.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "trailingSlash: 'always', build.format: 'directory'. La route /about produit :",
    "options": [
      "dist/about.html uniquement",
      "dist/about/index.html servi uniquement à /about, jamais avec un slash final",
      "dist/about/index.html servi à /about/",
      "public/about/index.html"
    ],
    "correctIndex": 2,
    "explanation": "Le format répertoire plus slash toujours produit des pages d'index de dossier.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "PUBLIC_API_URL=https://api.example.com dans .env, le code d'une île cliente lit import.meta.env.PUBLIC_API_URL et obtient :",
    "options": [
      "undefined toujours par conception",
      "La valeur intégrée au bundle client",
      "Seul le serveur peut lire les vars préfixées",
      "Un fetch runtime vers la config Astro"
    ],
    "correctIndex": 1,
    "explanation": "Les variables d'env préfixées sont intégrées au navigateur au build.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "data-fetching"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "SECRET_KEY sans préfixe, lue dans le code client d'une île via import.meta.env.SECRET_KEY :",
    "options": [
      "undefined dans le bundle navigateur (non exposée)",
      "La valeur du secret, commodément",
      "Une page d'erreur serveur",
      "Stockée dans des cookies"
    ],
    "correctIndex": 0,
    "explanation": "Les variables non préfixées restent réservées au serveur.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Build statique avec base '/blog' et <a href='/about'>. Meilleure pratique pour les liens internes :",
    "options": [
      "Les URL avec slash cassent toujours sous une base dans toute configuration, codez en dur le domaine complet",
      "Astro réécrit automatiquement tous les href",
      "Utiliser des URL relatives/tenant compte de la base (p. ex. import.meta.env.BASE_URL ou des chemins relatifs) pour que les liens se résolvent sous /blog",
      "Utiliser client:load sur les liens"
    ],
    "correctIndex": 2,
    "explanation": "La construction d'URL tenant compte de la base évite les liens de sous-chemin cassés.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Déploiement : dist statique téléversée sur Netlify sans config d'adaptateur. Un fichier d'endpoint réservé au SSR est présent ?",
    "options": [
      "Les endpoints fonctionnent toujours partout",
      "Netlify détecte automatiquement les gestionnaires POST comme des fonctions sans adaptateur",
      "L'hébergement statique exécute les endpoints TS",
      "Il ne peut pas y servir de réponses dynamiques tant qu'un adaptateur/runtime n'est pas configuré ; les endpoints statiques pré-rendus se matérialisent toujours en fichiers"
    ],
    "correctIndex": 3,
    "explanation": "Le comportement runtime nécessite la tuyauterie adaptateur/plateforme correspondante.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "En choisissant l'adaptateur node standalone et en lançant la sortie du build : vous démarrez :",
    "options": [
      "Le point d'entrée du serveur Node généré qui sert pages/endpoints par requête",
      "Uniquement des fichiers statiques, aucun processus",
      "Un serveur dev Vite en production",
      "Un shell SPA navigateur"
    ],
    "correctIndex": 0,
    "explanation": "L'adaptateur Node standalone émet un processus serveur exécutable.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Une page définit export const prerender = true alors que la sortie du site est 'server'. Cette page :",
    "options": [
      "Se rend quand même par requête",
      "Est pré-rendue au build et servie statiquement par l'adaptateur/l'hôte",
      "Est exclue du routage",
      "Nécessite client:only"
    ],
    "correctIndex": 1,
    "explanation": "Le pré-rendu opt-in est le mécanisme de mixage dans les projets à sortie serveur.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Sessions : context.session?.get('user') renvoie :",
    "options": [
      "Une valeur localStorage",
      "Toujours un résultat d'analyseur de cookies",
      "Des données d'entrée de collection",
      "Des données de session serveur par visiteur associées au cookie de session"
    ],
    "correctIndex": 3,
    "explanation": "Les sessions serveur complètent les cookies par un stockage côté serveur.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Titres du rendu d'entrée de contenu : const { Content, headings } = await render(entry); headings servent à :",
    "options": [
      "Styler automatiquement les balises h",
      "Créer des routes par titre",
      "Construire une table des matières à partir des titres de l'entrée",
      "Remplacer l'analyse Markdown"
    ],
    "correctIndex": 2,
    "explanation": "render renvoie les métadonnées des titres pour générer une TOC.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Le contenu MDX inclut <InteractiveDemo client:load /> exporté depuis un fichier .tsx. Exigence au build :",
    "options": [
      "MDX ne peut pas intégrer de composants clients",
      "L'intégration framework du moteur de rendu de ce composant doit être installée/configurée",
      "Les directives client sont supprimées silencieusement en MDX",
      "Déplacer la démo dans public/"
    ],
    "correctIndex": 1,
    "explanation": "Les îles MDX suivent les mêmes exigences d'intégration que les îles .astro.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Le frontmatter d'une page Markdown pointe layout vers BlogLayout.astro ; la structure HTML rendue :",
    "options": [
      "La sortie Markdown dans le slot par défaut de BlogLayout avec le chrome du layout autour",
      "Layout ignoré sauf si Astro.props.layout est défini",
      "Le Markdown devient le fichier de layout",
      "Seules les balises head sont transférées"
    ],
    "correctIndex": 0,
    "explanation": "Le frontmatter layout enveloppe les pages Markdown dans le layout choisi.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Détail dynamique : getEntry('blog', Astro.params.slug) renvoie undefined pour un slug non pré-généré en SSG. Traitement :",
    "options": [
      "Astro renvoie automatiquement 404 avec votre page personnalisée pour les entrées undefined dans tous les cas",
      "render(undefined) réussit avec un contenu vide",
      "Renvoyer une réponse 404 / Astro.redirect ou rendre une UI introuvable en vérifiant undefined",
      "getEntry lève une erreur typée à attraper dans tous les cas"
    ],
    "correctIndex": 2,
    "explanation": "Des vérifications défensives d'undefined transforment les entrées absentes en une vraie gestion 404.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "routing"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "fetch dans le frontmatter sans await : const dataPromise = fetch(url); le template utilise {dataPromise} directement. Résultat probable :",
    "options": [
      "Attendu automatiquement par les templates Astro de façon transparente",
      "Résolu par le navigateur après hydratation",
      "Mis en cache automatiquement comme JSON statique",
      "Un objet Promise stringifié/une sortie sans signification — attendez-le d'abord"
    ],
    "correctIndex": 3,
    "explanation": "Les templates n'attendent pas automatiquement ; utilisez await au niveau supérieur dans le frontmatter.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Une deuxième page partage un composant Card importé depuis src/components et passe des titres différents. Chacune rend :",
    "options": [
      "Des instances indépendantes avec leurs propres props dans leurs propres pages",
      "Un seul Card global dont le titre change partout",
      "Le premier titre importé gagne pour toutes",
      "Les props fuient entre les pages au runtime"
    ],
    "correctIndex": 0,
    "explanation": "Les composants sont des templates instanciés par usage avec des props locales.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Un composant .astro importe une île React et passe un objet Date en prop. Le client reçoit :",
    "options": [
      "L'instance Date exacte avec ses méthodes",
      "Une forme sérialisée de date/chaîne selon les règles de sérialisation, pas un ensemble de méthodes Date vivant garanti",
      "Une erreur toujours, les dates sont interdites",
      "Une exécution serveur des méthodes Date à chaque clic"
    ],
    "correctIndex": 1,
    "explanation": "Les props d'île doivent être sérialisables ; les objets riches se dégradent en représentations sérialisables.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Hero riche en îles : <HeroDashboard client:load /> plus <Testimonials client:visible /> sous le pli. Le coût du chargement initial est dominé par :",
    "options": [
      "Les deux différés à égalité",
      "Aucun, les îles sont réservées au SSR",
      "Tous les composants de texte statique",
      "L'hydratation immédiate du tableau de bord hero, les témoignages différés jusqu'à visibilité"
    ],
    "correctIndex": 3,
    "explanation": "Le choix de directive par île contrôle quand chaque coût JS tombe.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Endpoint dans src/pages/api/search.ts avec prerender=false et une action serveur tous deux actifs. UI de recherche appelant l'action contre l'endpoint, choix :",
    "options": [
      "Les actions ne peuvent pas être appelées depuis du JS client",
      "Les endpoints ne peuvent pas valider l'entrée",
      "Les deux fonctionnent ; les actions donnent des résultats typés validés, les endpoints donnent un contrôle du protocole HTTP brut",
      "Les deux doivent être utilisés ensemble par requête"
    ],
    "correctIndex": 2,
    "explanation": "Choisissez les actions pour des appels typés type RPC, les endpoints pour du HTTP générique.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "endpoints"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "astro check est exécuté en CI sur un dépôt avec une erreur de type dans le frontmatter. Résultat CI attendu :",
    "options": [
      "Le build réussit et les avertissements de check se déploient quand même par défaut",
      "astro check sort avec un code non nul et la CI échoue avant le déploiement",
      "Vite corrige les types au runtime",
      "Seuls les éditeurs montrent l'erreur"
    ],
    "correctIndex": 1,
    "explanation": "La vérification de types est un garde-fou que vous branchez dans la CI pour attraper les erreurs de contrat.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Un site statique a besoin que /old-page serve le contenu de /new-page sans changer la barre d'URL. Mécanisme :",
    "options": [
      "Une réécriture (middleware/config/règle d'hôte) plutôt qu'une redirection",
      "Une intégration iframe client:only",
      "transition:persist",
      "Les props de getStaticPaths"
    ],
    "correctIndex": 0,
    "explanation": "Les réécritures mappent une URL sur la sortie d'une autre route de façon transparente.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Pourquoi est-il sans danger de rendre {userInput} dans un modèle lorsque userInput contient '<script>alert(1)</script>' ?",
    "options": [
      "Astro l'exécute dans un bac à sable",
      "Astro supprime tous les chevrons des modèles",
      "Les expressions interpolées sont échappées comme du texte, contrairement à set:html qui insère du HTML brut",
      "Le frontmatter assainit automatiquement les chaînes"
    ],
    "correctIndex": 2,
    "explanation": "Une expression ordinaire est insérée comme texte échappé, de sorte que les caractères de balisage sont affichés littéralement. Seules les directives comme set:html insèrent intentionnellement du HTML brut.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Pourquoi le balisage de liste rendu côté serveur dans .astro n'a-t-il généralement pas besoin d'une prop key sur chaque élément ?",
    "options": [
      "Astro compile le modèle en HTML sur le serveur plutôt que de rapprocher un DOM virtuel côté client, de sorte que les clés de liste de style React sont inutiles",
      "Astro ajoute secrètement des clés et signale les doublons",
      "Les clés ne sont nécessaires que pour plus de 100 éléments",
      "Chaque élément mappé doit être un web component"
    ],
    "correctIndex": 0,
    "explanation": "Le map s'exécute au moment du rendu et émet du HTML terminé. Les clés résolvent la réconciliation de listes côté client, qu'un rendu .astro ordinaire n'effectue pas.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Quel est le type d'une valeur lue depuis Astro.params pour un segment de route comme [id] ?",
    "options": [
      "Un nombre analysé automatiquement par Astro",
      "Un objet lorsque le segment est numérique",
      "Indéfini jusqu'à ce que le routeur le convertisse par cast",
      "Une chaîne, même lorsque le segment d'URL semble numérique, il faut donc la convertir explicitement pour faire de l'arithmétique"
    ],
    "correctIndex": 3,
    "explanation": "Les segments d'URL sont des chaînes. Astro.params.id pour /42 vaut '42', ce qui compte pour les comparaisons strictes et l'arithmétique.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Que se passe-t-il si le frontmatter .astro lève une erreur pendant le rendu d'une page ?",
    "options": [
      "Astro rend silencieusement la page sans cette variable",
      "Le rendu/build échoue avec l'erreur visible dans la superposition d'erreur du dev ou le journal de build au lieu de produire la page",
      "Astro réessaie le frontmatter sur le client",
      "Seuls les styles sont omis"
    ],
    "correctIndex": 1,
    "explanation": "Le frontmatter est du code serveur ordinaire qui doit se terminer avant le rendu du modèle. Une exception non interceptée avorte ce rendu ou ce build.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Quels dossiers ont un sens spécial pour Astro lui-même, par opposition aux simples conventions ?",
    "options": [
      "src/layouts/ et src/utils/",
      "src/pages/ (routage) et src/content/ (collections), tandis que src/components/ et src/layouts/ ne sont que des emplacements par convention",
      "public/ et src/styles/",
      "src/components/ et src/pages/ uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Astro traite pages et content spécialement. Les composants et les layouts peuvent vivre n'importe où tant qu'ils sont importables ; leurs dossiers standards sont des conventions de projet.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Comment les fichiers placés dans public/ sont-ils traités pendant le build ?",
    "options": [
      "Minifiés et dotés automatiquement de noms de fichiers hachés",
      "Importés comme modules JavaScript",
      "Convertis en composants .astro",
      "Copiés tels quels dans la sortie à la racine du site, sans traitement, hachage ni optimisation"
    ],
    "correctIndex": 3,
    "explanation": "Les fichiers de public/ contournent le pipeline de traitement et sont servis tels quels, ce qui convient pour robots.txt ou les favicons, mais n'offre aucune optimisation.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Quelle route src/pages/blog/index.astro crée-t-il ?",
    "options": [
      "/blog, l'index de la section blog",
      "/blog/index comme segment visible supplémentaire",
      "/index",
      "Aucune route tant qu'une redirection n'est pas ajoutée"
    ],
    "correctIndex": 0,
    "explanation": "Un fichier index représente son dossier contenant, donc blog/index.astro correspond à la route /blog.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Comment src/pages/post/[slug].astro et src/pages/post/[slug]/index.astro sont-ils liés ?",
    "options": [
      "Ils produisent des profondeurs d'URL différentes",
      "Seule la forme imbriquée est autorisée dans Astro",
      "Les deux définissent la même route /post/<slug>, choisissez donc une forme cohérente pour un projet",
      "La forme imbriquée crée une route enfant automatique"
    ],
    "correctIndex": 2,
    "explanation": "Un fichier nommé d'après le segment et le fichier index de ce segment résolvent la même URL. Utiliser les deux serait un doublon conflictuel.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Un layout peut-il importer et envelopper un autre layout dans Astro ?",
    "options": [
      "Non, un seul niveau de layout est permis",
      "Uniquement dans les pages Markdown",
      "Uniquement avec un flag de configuration spécial",
      "Oui, les layouts sont des composants ordinaires, donc la composition et l'imbrication de layouts fonctionne comme l'imbrication de n'importe quel composant"
    ],
    "correctIndex": 3,
    "explanation": "Un layout est un composant avec un frontmatter, des props et généralement un slot. Il peut importer un layout de base et placer son propre slot dans le slot de ce layout extérieur.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "src/layouts/ est-il requis par Astro pour que les layouts fonctionnent ?",
    "options": [
      "Oui, les layouts en dehors sont ignorés",
      "Non, c'est le dossier par convention, mais un layout situé n'importe où tant qu'il est importable fonctionne lorsque la page l'importe",
      "Oui pour les projets SSR uniquement",
      "Uniquement en Markdown"
    ],
    "correctIndex": 1,
    "explanation": "Astro résout les layouts par chemin d'import (ou par un chemin de layout dans le frontmatter Markdown), et non en scannant un dossier layouts imposé.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "layouts",
      "project-structure"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Que signifie le fait que des islands de frameworks différents puissent coexister sur une même page Astro ?",
    "options": [
      "Elles partagent un même arbre d'état React",
      "Elles doivent toutes être converties en composants .astro",
      "Chaque island s'hydrate indépendamment avec son propre runtime de framework, donc un widget React et un widget Vue peuvent coexister côte à côte",
      "Une seule island par page est hydratée"
    ],
    "correctIndex": 2,
    "explanation": "Les islands sont des régions interactives indépendantes avec un état isolé. Astro prend en charge le mélange d'intégrations de frameworks sur une même page.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Comment client:idle décide-t-il du moment de l'hydratation ?",
    "options": [
      "Il attend que le navigateur soit inactif (requestIdleCallback, avec un délai de secours) au lieu d'hydrater immédiatement au chargement",
      "Il hydrate uniquement lorsque l'élément entre dans le viewport",
      "Il n'hydrate jamais sans un clic",
      "Il hydrate avant même que le HTML ne soit analysé"
    ],
    "correctIndex": 0,
    "explanation": "client:idle reporte l'hydratation non critique aux périodes d'inactivité, réduisant la contention avec le rendu initial de la page.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Quelle directive client donne la priorité d'hydratation la plus précoce ?",
    "options": [
      "client:load, qui hydrate dès que la page est chargée",
      "client:visible",
      "client:idle",
      "client:media"
    ],
    "correctIndex": 0,
    "explanation": "client:load convient aux éléments interactifs au-dessus de la ligne de flottaison qui doivent fonctionner immédiatement ; idle et visible reportent délibérément l'hydratation.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Dans la Content Layer API, que fait un loader ?",
    "options": [
      "Surveiller le serveur de dev pour les changements de fichiers",
      "Rendre le Markdown en chaînes HTML",
      "Peupler le magasin de contenu depuis une source (fichiers, un glob ou une API distante), après quoi les entrées sont lues uniformément avec getCollection/getEntry",
      "Compiler les collections de contenu en composants React"
    ],
    "correctIndex": 2,
    "explanation": "Les loaders normalisent les sources dans le magasin. Le code de page interroge ensuite les entrées sans savoir si elles viennent du disque ou d'un CMS.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Que fournit reference() dans un schéma de contenu ?",
    "options": [
      "Un lien HTML brut inséré dans l'entrée",
      "Une relation typée vers une entrée d'une autre collection, validée par rapport aux ids de cette collection",
      "La suppression automatique de l'entrée référencée",
      "Une seconde copie du fichier référencé sur le disque"
    ],
    "correctIndex": 1,
    "explanation": "reference('author') type un champ comme pointant vers une entrée author, de sorte que getEntry peut la résoudre et que les fautes de frappe échouent à la validation.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Pourquoi un fichier .mdx peut-il intégrer <Counter client:load /> alors qu'une page .md ordinaire ne le peut pas ?",
    "options": [
      "Les fichiers Markdown ordinaires sont rendus uniquement côté serveur et ne peuvent pas résoudre les imports",
      "Astro interdit les composants dans tout le contenu Markdown",
      "MDX est traité avec le pipeline de page, les fichiers Markdown sont des images",
      "MDX prend en charge les imports ESM et les expressions JSX dans le contenu, alors que .md n'a ni prise en charge des composants ni des imports"
    ],
    "correctIndex": 3,
    "explanation": "MDX compile le contenu comme un module semblable à un composant, donc les imports et les directives client fonctionnent. Le contenu Markdown ne prend en charge que le balisage, le frontmatter et le layout.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Récupérer deux API indépendantes avec des awaits séquentiels séparés dans le frontmatter provoque quoi ?",
    "options": [
      "Les deux fetchs s'exécutent en parallèle automatiquement",
      "Astro rejette le build",
      "Une cascade de fetchs : la deuxième requête ne démarre qu'après la fin de la première, ajoutant les deux latences",
      "Le navigateur précharge la deuxième URL"
    ],
    "correctIndex": 2,
    "explanation": "Des fetchs indépendants peuvent démarrer ensemble avec Promise.all, de sorte que le temps d'attente total se rapproche de la requête la plus lente plutôt que de la somme des deux.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Avant d'appeler await res.json() sur un fetch au moment du build, quelle vérification donne des échecs plus clairs ?",
    "options": [
      "Supposer qu'un 404 renvoie quand même des données idéales",
      "Vérifier res.ok et lever une erreur descriptive lorsque le statut n'est pas un succès",
      "Tout envelopper dans set:html",
      "Supprimer l'await pour que les erreurs remontent en amont"
    ],
    "correctIndex": 1,
    "explanation": "fetch se résout même pour les erreurs HTTP. Vérifier res.ok transforme un problème de forme silencieux en une erreur de build ou d'exécution claire nommant l'URL ou le statut en échec.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "configuration"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Qu'est-ce qui est requis pour utiliser '<style lang=\"scss\">' dans un composant .astro ?",
    "options": [
      "Installer le package préprocesseur Sass correspondant pour que Vite puisse compiler les styles scopés",
      "Régler output sur server",
      "Seul le CSS pur est jamais autorisé",
      "Ajouter le style à public/"
    ],
    "correctIndex": 0,
    "explanation": "Astro traite les styles via Vite. La prise en charge Sass (ou Less/Stylus) exige l'installation de son package ; le CSS pur n'exige rien de plus.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Quelle est la différence entre '<style is:global>' et ':global(...)' dans un bloc de style scopé ?",
    "options": [
      "Ils sont identiques et interchangeables partout",
      ":global ne sert que pour les media queries",
      "is:global charge le CSS à distance",
      "is:global déscope tout le bloc, tandis que :global(...) ne déscope que le sélecteur enveloppé"
    ],
    "correctIndex": 3,
    "explanation": "is:global rend chaque règle de cette balise style globale. :global(selector) garde le reste scopé et n'expose que ce sélecteur.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Que permet la capacité par source média de Picture qu'un seul srcset d'Image ne peut pas facilement faire ?",
    "options": [
      "Servir des recadrages/directions artistiques différents selon les points de rupture en associant les sources aux media queries",
      "Supprimer le besoin du texte alternatif",
      "Faire en sorte que les images distantes n'aient besoin d'aucune dimension",
      "Transformer l'image en slot de composant"
    ],
    "correctIndex": 0,
    "explanation": "Chaque source Picture peut porter sa propre condition média et son propre recadrage, de sorte que mobile et bureau peuvent afficher un visuel cadré différemment, et pas seulement des versions redimensionnées.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Quelle contrainte s'applique aux valeurs transition:name sur une même page ?",
    "options": [
      "Les noms doivent être vides pour animer",
      "Chaque nom doit être unique sur la page, car des noms de view-transition en double se heurtent pendant la navigation",
      "Les noms doivent correspondre aux noms de fichiers",
      "Un seul nom de transition par site est autorisé"
    ],
    "correctIndex": 1,
    "explanation": "Le nom est l'identité partagée de l'élément entre les pages. Les doublons sur une même page rendent l'appariement ambigu et peuvent casser ou signaler des avertissements pendant les transitions.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Que fait le fallback de routage i18n (par exemple fallback: { fr: 'en' }) ?",
    "options": [
      "Traduit automatiquement le texte des pages",
      "Redirige chaque visiteur vers l'anglais",
      "Supprime le préfixe de la locale par défaut",
      "Sert la page de la locale de secours lorsque la version de la locale demandée est manquante, au lieu d'un 404"
    ],
    "correctIndex": 3,
    "explanation": "Le fallback mappe une locale vers le contenu d'une autre locale lorsque sa propre page n'existe pas, évitant les 404 pour les sites partiellement traduits.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Pourquoi une action avec accept: 'form' fonctionne-t-elle encore lorsque JavaScript est désactivé ?",
    "options": [
      "Elle se rend uniquement côté client",
      "Les formulaires ne peuvent pas être utilisés avec les actions",
      "Le formulaire envoie un POST à l'endpoint de l'action et Astro gère les données du formulaire, la validation et les redirections sans JavaScript côté client",
      "Le navigateur exécute le gestionnaire comme script en ligne"
    ],
    "correctIndex": 2,
    "explanation": "Les actions de formulaire sont compatibles avec l'amélioration progressive : le navigateur soumet normalement et le serveur valide et répond, avec ou sans JS.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Pourquoi lever ActionError avec un code plutôt qu'un Error ordinaire dans un gestionnaire d'action ?",
    "options": [
      "Les erreurs ordinaires sont converties en réponses vides réussies",
      "Astro rejette les erreurs ordinaires au moment du build",
      "ActionError renvoie un code typé et un message à l'appelant, alors qu'une erreur ordinaire inattendue remonte comme erreur serveur générique",
      "ActionError désactive la validation du schéma"
    ],
    "correctIndex": 2,
    "explanation": "Les codes ActionError comme UNAUTHORIZED ou BAD_REQUEST permettent aux appelants de réagir précisément, par exemple afficher « connectez-vous » pour un cas de type 401.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "En quoi un endpoint diffère-t-il d'une page .astro dans ce qu'il renvoie ?",
    "options": [
      "Un gestionnaire d'endpoint renvoie une Response (données, texte, JSON, XML) pour une requête, plutôt que de rendre un modèle de composant en HTML",
      "Les endpoints renvoient toujours des pages HTML",
      "Les endpoints ne peuvent pas être routés par chemin de fichier",
      "Les endpoints ne s'exécutent que dans le navigateur"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers sous src/pages qui exportent des gestionnaires HTTP sont des endpoints. Ils façonnent des réponses brutes pour les API, les flux et les téléchargements au lieu de rendre du balisage.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Comment un même endpoint peut-il servir à la fois les clients JSON et HTML ?",
    "options": [
      "En exportant deux fichiers avec la même route",
      "En inspectant les en-têtes de requête comme Accept dans le gestionnaire et en renvoyant la Response au format négocié correspondant",
      "En réglant output sur server pour toutes les pages",
      "Astro convertit automatiquement une Response dans les deux formats"
    ],
    "correctIndex": 1,
    "explanation": "Le gestionnaire reçoit la Request, il peut donc brancher sur des en-têtes comme Accept ou des paramètres de requête et renvoyer le corps et le Content-Type appropriés.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Que fait export const prerender = false sur une page dans un projet Astro sinon statique ?",
    "options": [
      "Il supprime la page du build",
      "Il rend la page uniquement côté client",
      "Il désactive la vérification TypeScript pour cette page",
      "Il fait entrer cette page dans le rendu serveur à la demande, ce qui exige un adaptateur pour la servir"
    ],
    "correctIndex": 3,
    "explanation": "prerender = false par page rend au moment de la requête. Un déploiement purement statique n'a pas de serveur pour l'exécuter, sauf si un adaptateur en fournit un.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Pourquoi deux visiteurs peuvent-ils recevoir un HTML différent de la même page SSR ?",
    "options": [
      "Les pages statiques sont aléatoires par visiteur",
      "Le frontmatter s'exécute par requête, il peut donc brancher sur les cookies, les en-têtes, l'utilisateur ou les données de requête de cette requête",
      "Les navigateurs réécrivent arbitrairement le HTML serveur",
      "Astro met en cache chaque réponse SSR globalement pour toujours"
    ],
    "correctIndex": 1,
    "explanation": "Les pages rendues côté serveur s'exécutent à chaque requête, laissant la personnalisation et les vérifications d'authentification changer la sortie par visiteur.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "data-fetching"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Après avoir modifié astro.config.mjs, que faut-il généralement faire pour qu'un serveur de dev en cours prenne en compte le changement ?",
    "options": [
      "Rien, la configuration est relue à chaque requête",
      "Seule la page modifiée doit être actualisée",
      "Le navigateur doit effacer tous les cookies",
      "Redémarrer le serveur de dev, car Astro charge sa configuration au démarrage"
    ],
    "correctIndex": 3,
    "explanation": "La configuration comme output, les intégrations, base et i18n est lue au démarrage du serveur, un redémarrage applique donc les nouveaux réglages.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Que contrôlent server.host et server.port dans astro.config ?",
    "options": [
      "La liaison d'hôte et le port du serveur de dev/preview, par exemple host: true pour l'exposer sur le réseau",
      "Le domaine du CDN de production",
      "La connexion à la base de données pour le SSR",
      "Uniquement le serveur TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Ces options configurent les serveurs locaux de dev et de preview. Un hôte précis ou host: true modifie si le serveur est joignable au-delà de localhost.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Que génère ou actualise astro sync ?",
    "options": [
      "Le dossier de sortie dist/",
      "Les dépendances de production dans package.json",
      "Les déclarations de types .astro générées (types et aides pour env/props), exécutées automatiquement par dev/build/check",
      "Une entrée de lockfile pour chaque intégration"
    ],
    "correctIndex": 2,
    "explanation": "astro sync met à jour les types générés comme ceux des collections de contenu pour que les éditeurs et astro check comprennent le projet. Il est normalement exécuté automatiquement.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Que devient un import uniquement de types comme import type { Post } from '../types' dans le frontmatter ?",
    "options": [
      "Il est expédié au navigateur comme module JSON",
      "Astro le rend comme un composant",
      "Il exécute le fichier importé au moment de la requête",
      "L'import est effacé au build car il ne porte que des types, sans produire de code d'exécution"
    ],
    "correctIndex": 3,
    "explanation": "Les imports uniquement de types existent pour le vérificateur et sont entièrement effacés par le compilateur, ils ne coûtent donc rien à l'exécution.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "De quel runtime un déploiement Astro purement statique a-t-il besoin ?",
    "options": [
      "Aucun au-delà d'un hôte de fichiers statiques servant dist/, car les pages et endpoints ont été rendus au moment du build",
      "Un processus serveur Node de longue durée",
      "Une fonction edge pour chaque requête",
      "Un pool de connexions à base de données configuré dans astro.config"
    ],
    "correctIndex": 0,
    "explanation": "La sortie statique est du HTML terminé et des assets. Tout hôte statique ou CDN peut la servir sans exécuter de code Astro par requête.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Pourquoi est-il sûr de mettre agressivement en cache les assets construits sous dist/_astro ?",
    "options": [
      "Astro ne les modifie jamais après le premier build",
      "Leurs noms de fichiers contiennent un hachage de contenu, donc un nouveau build produit de nouvelles URL lorsque le contenu change",
      "Ils ne sont servis que depuis la mémoire",
      "Les navigateurs ignorent le cache pour JavaScript par défaut"
    ],
    "correctIndex": 1,
    "explanation": "Les noms d'assets hachés permettent aux hôtes d'envoyer de longues durées de cache : le contenu modifié arrive sous une nouvelle URL tandis que les assets inchangés restent en cache.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Où les hooks React ont-ils leur place dans un projet Astro ?",
    "options": [
      "Dans le frontmatter .astro",
      "Dans une island de composant de framework, et non dans un composant .astro ordinaire, qui n'a pas de cycle de vie de composant côté client",
      "Dans un bloc <style is:global>",
      "Dans les intégrations de astro.config"
    ],
    "correctIndex": 1,
    "explanation": "Les composants .astro se rendent une fois côté serveur. Les hooks et l'état client vivent dans le composant de framework qui s'hydrate comme une island.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "islands-and-hydration"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Comment lire une valeur de cookie dans le frontmatter SSR avec l'API Astro.cookies ?",
    "options": [
      "Astro.cookies.get('theme')?.value renvoie la valeur de l'objet valeur du cookie, ou undefined lorsqu'il est absent",
      "document.cookie dans le frontmatter",
      "Astro.params.theme",
      "localStorage.getItem('theme') sur le serveur"
    ],
    "correctIndex": 0,
    "explanation": "Astro.cookies.get renvoie un objet cookie dont .value est la chaîne décodée. Côté serveur, il n'y a ni document ni localStorage.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Pour src/pages/docs/[...slug].astro visité à /docs sans segment suivant, que vaut Astro.params.slug ?",
    "options": [
      "La route vide doit renvoyer 404 avant l'exécution de la page",
      "Une chaîne vide toujours",
      "undefined, car le paramètre rest a correspondu à zéro segment",
      "Le texte littéral '[...slug]'"
    ],
    "correctIndex": 2,
    "explanation": "Un paramètre rest peut correspondre à zéro segment. Dans ce cas Astro.params.slug vaut undefined, ce que les pages remplacent souvent par ?? ''.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Dans une page .mdx, comment fonctionne un layout dans le frontmatter ?",
    "options": [
      "MDX ignore entièrement les layouts",
      "Une propriété layout (ou un layout exporté) enveloppe le contenu MDX compilé dans le composant de layout .astro donné",
      "Le layout doit être uniquement un composant React",
      "Les layouts en MDX ne s'appliquent qu'aux images"
    ],
    "correctIndex": 1,
    "explanation": "Les pages MDX prennent en charge le même enveloppement par layout que les pages Markdown, la sortie MDX étant placée dans le slot du layout.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "layouts"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "À qui s'applique un style scopé du composant qui a écrit le balisage passé par slot ?",
    "options": [
      "Uniquement aux éléments propres du layout receveur",
      "À aucun élément, car le contenu du slot n'est pas stylé",
      "Uniquement aux éléments à l'intérieur du fichier du composant enfant",
      "Au composant de page qui a écrit l'élément passé par slot, car le scopage suit l'endroit où le balisage est écrit"
    ],
    "correctIndex": 3,
    "explanation": "Les styles scopés s'attachent au balisage écrit dans ce composant. Le contenu passé dans le slot d'un enfant a été écrit par le parent, donc les règles scopées du parent le stylent.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components",
      "layouts"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Que fait inferSize pour une image distante dans le composant Image ?",
    "options": [
      "Réduit l'original sur le CDN",
      "Devine les dimensions depuis le nom de fichier",
      "Récupère l'image distante pour déduire sa largeur et sa hauteur intrinsèques lorsqu'elles ne sont pas données, évitant une erreur de build",
      "Supprime les attributs width/height de la sortie"
    ],
    "correctIndex": 2,
    "explanation": "Les images distantes exigent une largeur et une hauteur explicites sauf si inferSize est défini, auquel cas Astro demande les métadonnées de l'image pour connaître sa taille.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "data-fetching"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Comment ClientRouter gère-t-il la position de défilement lors de la navigation ?",
    "options": [
      "Il recharge toujours la page complète",
      "Il défile en haut pour les nouvelles navigations et restaure la position précédente pour les entrées d'historique retour/avant",
      "Il désactive entièrement le défilement",
      "Le défilement n'est géré que par l'adaptateur"
    ],
    "correctIndex": 1,
    "explanation": "Le routeur imite le comportement familier du navigateur : les liens frais démarrent en haut tandis que la navigation d'historique revient là où l'utilisateur a quitté cette page.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Avec prefixDefaultLocale: false, comment construire les liens internes de locale ?",
    "options": [
      "Coder en dur /en/ sur chaque lien",
      "Ne jamais lier entre locales",
      "Toujours utiliser des URL absolues de production",
      "Utiliser des aides comme getRelativeLocaleUrl pour que la locale par défaut reste sans préfixe et que les autres locales soient préfixées correctement"
    ],
    "correctIndex": 3,
    "explanation": "Les préfixes codés en dur cassent lorsque la stratégie de routage change. Les aides de locale construisent des URL conforme au réglage prefixDefaultLocale configuré.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Quelle est une utilisation statique typique d'un endpoint sitemap.xml.ts ?",
    "options": [
      "Générer une réponse XML de sitemap au moment du build à partir des routes connues ou des entrées de collection",
      "Stocker les mots de passe utilisateurs",
      "Hydrater des composants React",
      "Remplacer la page 404"
    ],
    "correctIndex": 0,
    "explanation": "Un endpoint peut renvoyer du XML généré avec le bon Content-Type, listant les URL pré-rendues pour les robots d'indexation sur un site statique.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "deployment"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Dans un middleware SSR, que fait le fait de renvoyer next() (ou de l'attendre) ?",
    "options": [
      "Termine la requête avec une réponse vide",
      "Passe à la page, l'endpoint ou le gestionnaire d'action correspondant, en laissant éventuellement le middleware inspecter ou modifier la réponse",
      "Redirige vers la page d'accueil",
      "Ignore définitivement tous les middlewares suivants et le rendu"
    ],
    "correctIndex": 1,
    "explanation": "next() transmet le contrôle. Un middleware qui renvoie lui-même une Response court-circuite, tandis qu'appeler next() laisse le gestionnaire produire la réponse.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Que fait la fonction de préchargement d'Astro pour les liens ordinaires ?",
    "options": [
      "Exécute le frontmatter des pages liées dans le navigateur",
      "Bloque la navigation jusqu'au chargement de tous les assets",
      "Précharge les pages/assets liés avant un clic (configurable via la configuration prefetch ou data-astro-prefetch) pour que la navigation semble instantanée",
      "Fonctionne uniquement sur les pages ClientRouter"
    ],
    "correctIndex": 2,
    "explanation": "Le préchargement récupère les pages cibles en arrière-plan avant le clic. Il peut être activé dans la configuration ou par lien, indépendamment des view transitions.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Pourquoi exécuter astro check en CI alors que astro build passe déjà ?",
    "options": [
      "Le build optimise les images, pas check",
      "Check déploie automatiquement un aperçu",
      "Le build exige un serveur de dev",
      "Le bundler supprime les types sans les valider, donc des erreurs de types peuvent passer un build et échouer à astro check"
    ],
    "correctIndex": 3,
    "explanation": "astro build transpile TypeScript en effaçant les types. astro check vérifie réellement les types du frontmatter, des props et de la configuration.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Que produit un build avec un adaptateur Node standalone qu'un build statique ne produit pas ?",
    "options": [
      "Uniquement des fichiers HTML, aucun code serveur",
      "Un point d'entrée serveur exécutable (par exemple dist/server/entry.mjs) qui doit être démarré avec Node pour traiter les requêtes",
      "Un package d'application mobile",
      "Des bundles JavaScript uniquement côté client sans HTML"
    ],
    "correctIndex": 1,
    "explanation": "La sortie SSR standalone est un serveur que vous lancez. Elle rend les pages et exécute endpoints et actions à la demande sous Node.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Qu'affiche normalement une island hydratée avant l'exécution de son JavaScript ?",
    "options": [
      "Rien, le serveur émet un espace réservé vide pour toutes les islands",
      "Une page blanche jusqu'à la fin de l'hydratation",
      "Uniquement un message d'erreur",
      "Le HTML rendu côté serveur du composant de framework, qui semble déjà correct avant l'attachement de l'interactivité"
    ],
    "correctIndex": 3,
    "explanation": "Les composants de framework sans client:only sont d'abord rendus côté serveur en HTML. L'hydratation attache ensuite le comportement à ce balisage existant.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Combien de directives client une instance de composant Astro peut-elle porter ?",
    "options": [
      "Autant que vous en listez ; la dernière gagne toujours silencieusement",
      "Exactement deux, une pour le chargement et une pour la visibilité",
      "Une stratégie d'hydratation par instance de composant, choisie selon où et quand elle doit devenir interactive",
      "Les directives client ne sont autorisées que sur les composants .astro"
    ],
    "correctIndex": 2,
    "explanation": "Chaque utilisation prend une seule directive comme client:load ou client:visible. Choisir la bonne par emplacement évite d'expédier du JS plus tôt que nécessaire.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Étant donné\n\n```\nconst name = undefined;\n```\n\net <p>{name ?? 'Guest'}</p>, que s'affiche-t-il ?",
    "options": [
      "<p>Guest</p>",
      "<p>undefined</p>",
      "<p></p> avec une erreur de build",
      "<p>null</p>"
    ],
    "correctIndex": 0,
    "explanation": "L'opérateur de coalescence nulle substitue 'Guest' lorsque name vaut undefined, et cette chaîne est rendue dans le paragraphe.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Étant donné\n\n```\nconst user = null;\n```\n\net <p>{user ? user.name : 'Anonymous'}</p>, qu'est-ce qui s'affiche ?",
    "options": [
      "Une erreur d'accès à user.name",
      "Anonymous",
      "null",
      "Un paragraphe vide"
    ],
    "correctIndex": 1,
    "explanation": "La condition du ternaire est fausse pour null, donc la branche else rend 'Anonymous' et user.name n'est jamais évalué.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Le frontmatter lit const { pathname } = Astro.url; et le modèle affiche <span>{pathname}</span> lors d'une visite à /pricing. Qu'apparaît-il ?",
    "options": [
      "https://example.com/pricing",
      "pricing sans barre oblique",
      "/pricing",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Astro.url est un objet URL et pathname est sa partie chemin, donc le visiteur voit '/pricing'.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "public/favicon.svg existe et un layout écrit <link rel='icon' href='/favicon.svg' />. Que demande le navigateur ?",
    "options": [
      "Un asset haché sous /_astro/",
      "/src/favicon.svg depuis l'arbre source de dev",
      "Rien, les fichiers public/ exigent d'abord des imports JS",
      "/favicon.svg, car les fichiers public/ sont copiés à la racine du site"
    ],
    "correctIndex": 3,
    "explanation": "Le contenu de public/ se mappe inchangé à la racine, donc favicon.svg est servi à /favicon.svg en dev et dans la sortie construite.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Une page à src/pages/blog/post.astro importe un layout. Quel chemin relatif atteint src/layouts/Base.astro ?",
    "options": [
      "./layouts/Base.astro",
      "../../layouts/Base.astro",
      "../src/layouts/Base.astro",
      "/layouts/Base.astro comme spécificateur de module"
    ],
    "correctIndex": 1,
    "explanation": "Depuis src/pages/blog/, '../' atteint src/pages/ et '../../' atteint src/, puis layouts/Base.astro se résout correctement.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "layouts"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "src/pages/[lang]/index.astro contient <h1>{Astro.params.lang}</h1>. Un visiteur ouvre /fr. Que s'affiche-t-il ?",
    "options": [
      "<h1>fr</h1>",
      "<h1>[lang]</h1>",
      "<h1>index</h1>",
      "Un 404, car les fichiers index ne peuvent pas être dynamiques"
    ],
    "correctIndex": 0,
    "explanation": "Le segment [lang] capture 'fr' dans Astro.params.lang et le fichier index sert la route de ce dossier.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "getStaticPaths renvoie params { slug: 'Hello World' } pour src/pages/blog/[slug].astro dans un build statique. Quelle URL est générée pour cet article ?",
    "options": [
      "/blog/Hello%20World, avec l'espace encodé en URL",
      "/blog/Hello World avec un espace brut dans le chemin de fichier",
      "/blog/hello-world slugifié automatiquement",
      "Aucune URL, les espaces sont rejetés"
    ],
    "correctIndex": 0,
    "explanation": "Astro encode en pourcentage les valeurs de paramètres lors de la construction des URL, donc l'espace devient %20 tandis qu'Astro.params.slug reçoit toujours la valeur décodée.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Un layout de base définit uniquement <footer><slot name='footer' /></footer>, et la page passe <p slot='foot'>Bye</p> dans le layout. Que devient 'Bye' ?",
    "options": [
      "Il apparaît dans le footer car les noms sont appariés approximativement",
      "Il n'est placé dans aucun slot nommé, donc il est supprimé plutôt qu'affiché dans le footer",
      "Il remplace tout le layout",
      "Il apparaît dans le fallback du slot par défaut"
    ],
    "correctIndex": 1,
    "explanation": "L'attribution aux slots se fait par nom exact. 'foot' ne correspond à aucun nom de slot, et ce layout n'a pas de slot par défaut pour le recevoir.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Le layout de base a <main><slot /></main> et Mid (qui utilise Base) a <section><slot /></section>. Une page écrit <Mid><p>X</p></Mid>. Où X finit-il ?",
    "options": [
      "Uniquement à l'extérieur de l'élément <main>",
      "Dans le <head> de la page",
      "Nulle part, les slots imbriqués ne sont pas pris en charge",
      "À l'intérieur de la section, qui est elle-même à l'intérieur du main de Base"
    ],
    "correctIndex": 3,
    "explanation": "Chaque slot transmet ses enfants vers l'intérieur : le contenu de la page atterrit dans le slot section de Mid, et Mid lui-même est le contenu du slot de Base à l'intérieur de main.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Une page a deux islands React <Counter /> séparées avec client:load. Cliquer trois fois sur le bouton + du premier compteur change les compteurs comment ?",
    "options": [
      "Les deux compteurs affichent 3",
      "Le deuxième compteur s'incrémente aussi à 3",
      "Seule la première island affiche 3 ; la deuxième garde son propre état",
      "Les deux se réinitialisent car les islands synchronisent l'état"
    ],
    "correctIndex": 2,
    "explanation": "Chaque island possède un état de composant séparé. Interagir avec une island ne change pas le compteur de l'autre island.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Un <Reviews client:load /> React sous la ligne de flottaison est très loin hors écran sur une longue page. Quand son JavaScript se charge-t-il ?",
    "options": [
      "Uniquement lorsqu'il défile dans la vue",
      "Jamais, client:load est une directive serveur",
      "Immédiatement avec le chargement initial de la page, même s'il est hors écran",
      "Après le délai de toutes les autres islands"
    ],
    "correctIndex": 2,
    "explanation": "client:load hydrate de façon avide au chargement de la page quelle que soit la position dans le viewport. Attendre la visibilité est exactement ce que client:visible ajoute.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Une island de menu mobile utilise client:media='(max-width: 600px)'. Sur un viewport bureau de 1280 px, que se passe-t-il ?",
    "options": [
      "Elle ne s'hydrate pas, car la media query ne correspond pas",
      "Elle s'hydrate immédiatement comme client:load",
      "Elle s'hydrate après 600 millisecondes",
      "Elle ne rend qu'une erreur serveur"
    ],
    "correctIndex": 0,
    "explanation": "client:media hydrate uniquement tant que sa media query correspond. Un bureau large ne correspond pas à max-width: 600px.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Étant donné const author = await getEntry('authors', 'ada'); et le modèle <p>{author.data.name}</p> où le frontmatter de ada.md a name: 'Ada Lovelace', que s'affiche-t-il ?",
    "options": [
      "<p>ada</p>",
      "<p>Ada Lovelace</p>",
      "<p>undefined</p>",
      "Le corps brut du fichier Markdown"
    ],
    "correctIndex": 1,
    "explanation": "getEntry renvoie l'entrée dont le frontmatter validé par le schéma se trouve sous .data, donc author.data.name vaut 'Ada Lovelace'.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Un champ de schéma de blog author: reference('authors') contient 'ada' dans un article. Comment l'entrée auteur est-elle résolue dans le code ?",
    "options": [
      "author.data est déjà l'entrée auteur complète",
      "Passer le slug de l'article à getEntry('blog', 'ada')",
      "Lire author.name directement sur la référence",
      "const authorEntry = await getEntry(post.data.author), donnant l'entrée authors"
    ],
    "correctIndex": 3,
    "explanation": "reference() stocke un pointeur typé. getEntry accepte cet objet référence ou sa collection/id et renvoie l'entrée référencée complète.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Un article .mdx importe un <Chart /> React et utilise <Chart data={[1, 2]} /> sans directive client. Que voit un visiteur ?",
    "options": [
      "Une erreur de build car MDX ne peut pas utiliser de composants",
      "Du HTML de graphique rendu côté serveur qui est statique, car aucune directive client ne l'hydrate",
      "Un graphique interactif hydraté par défaut",
      "Uniquement le texte littéral '<Chart />'"
    ],
    "correctIndex": 1,
    "explanation": "Sans directive client, aucune island JavaScript n'est créée. L'intégration de framework rend quand même en serveur le HTML initial du composant.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Un fichier MDX contient un bloc de code clôturé étiqueté jsx affichant '<Counter client:load />'. La visite de la page affiche :",
    "options": [
      "Un composant compteur hydraté",
      "Une erreur de build sur la directive en double",
      "Le texte du code dans un bloc <pre>, et non un composant actif",
      "Rien, les clôtures suppriment leur contenu"
    ],
    "correctIndex": 2,
    "explanation": "Les blocs clôturés sont des exemples de code littéraux. MDX ne compile en composants réels que le JSX situé hors des clôtures.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Dans le frontmatter : const [a, b] = await Promise.all([fetch(urlA), fetch(urlB)]); avec deux API de 200 ms. La phase de fetch prend approximativement :",
    "options": [
      "400 ms, car les fetchs se sérialisent toujours",
      "Instantanément, car fetch est simulée au build",
      "200 ms, car les deux requêtes s'exécutent concurremment et Promise.all attend la paire",
      "Elle planifie les deux dans le navigateur après le chargement"
    ],
    "correctIndex": 2,
    "explanation": "Les deux appels fetch démarrent immédiatement, donc Promise.all se résout lorsque la réponse la plus lente (~200 ms) arrive, plutôt qu'après 400 ms séquentielles.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Le frontmatter SSR fait : const res = await fetch(apiUrl); if (!res.ok) return new Response('Down', { status: 503 }); const data = await res.json(); Lorsque l'API est en panne, les visiteurs voient :",
    "options": [
      "503 avec le corps 'Down', car la page renvoie directement cette réponse",
      "Une page réussie avec des données vides",
      "Le JSON d'erreur de l'API analysé comme données",
      "Un spinner de réessai côté client pour toujours"
    ],
    "correctIndex": 0,
    "explanation": "Renvoyer une Response depuis le frontmatter court-circuite le rendu de la page avec ce statut et ce corps pour cette requête uniquement.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Le style scopé d'un layout dit h1 { color: red; }. Une page utilisant ce layout écrit son propre <h1>Page title</h1> comme contenu de slot. De quelle couleur est le titre de page ?",
    "options": [
      "Pas rouge à cause de cette règle, car le balisage h1 a été écrit dans la page, hors des styles scopés du layout",
      "Rouge, car les styles du layout cascades à tous les descendants",
      "Rouge uniquement en mode sombre",
      "Bleu, la valeur par défaut d'Astro"
    ],
    "correctIndex": 0,
    "explanation": "Les styles scopés suivent l'auteur : la règle h1 du layout vise les éléments h1 du modèle du layout, et non le contenu de slot écrit par la page.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Étant donné <div class:list={['btn', { active: true, hidden: false }, 'btn-primary']} />, quel attribut class en résulte ?",
    "options": [
      "btn hidden btn-primary",
      "btn active hidden btn-primary",
      "btn active btn-primary",
      "btn-primary uniquement"
    ],
    "correctIndex": 2,
    "explanation": "class:list inclut les chaînes et les clés d'objet dont les valeurs sont véridiques, donc active est conservée et hidden (false) est supprimée.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Un Picture reçoit une source avec media='(max-width: 600px)' utilisant une image mobile recadrée, plus un défaut bureau. Sur un téléphone de 390 px, le navigateur affiche :",
    "options": [
      "Le défaut bureau, redimensionné",
      "Une image cassée car les sources média exigent du JS",
      "Les deux images empilées",
      "L'image mobile recadrée, car sa media query correspond au viewport du téléphone"
    ],
    "correctIndex": 3,
    "explanation": "Le navigateur choisit la première source Picture dont la condition média correspond, le téléphone reçoit donc le recadrage mobile.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Utiliser une image locale importée sans props width/height : <Image src={hero} alt='Team' /> où hero est importé depuis src/assets. Que se passe-t-il ?",
    "options": [
      "Le build échoue car les dimensions sont toujours obligatoires",
      "Astro utilise les dimensions intrinsèques des métadonnées de l'image importée et émet des attributs width/height corrects",
      "Astro émet width=100% et height=100%",
      "L'image est entièrement ignorée"
    ],
    "correctIndex": 1,
    "explanation": "Les images locales importées portent des métadonnées, Astro connaît donc leur taille naturelle et peut écrire width/height pour éviter le décalage de mise en page.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Une island compteur d'en-tête (état 5) est enveloppée dans un élément avec transition:persist. Avec ClientRouter actif, l'utilisateur navigue ailleurs puis revient. Le compteur affiche :",
    "options": [
      "0, car la navigation remonte tout",
      "Une valeur aléatoire de la nouvelle page",
      "Toujours 5, car le DOM persisté et l'état de l'island survivent à la navigation côté client",
      "Non affiché, les éléments persistés sont supprimés"
    ],
    "correctIndex": 2,
    "explanation": "transition:persist transporte l'élément (et l'état de son island hydratée) à travers les navigations par view-transition au lieu de le recréer.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "islands-and-hydration"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Une page contient deux éléments différents portant tous deux transition:name='hero'. Naviguer vers une page dont le hero utilise aussi ce nom donne :",
    "options": [
      "Les deux éléments metamorphosent parfaitement",
      "Un appariement ambigu pour le nom partagé, la transition peut donc avertir ou animer le mauvais élément",
      "Astro renomme automatiquement les doublons",
      "Un rechargement complet de page est forcé"
    ],
    "correctIndex": 1,
    "explanation": "Les noms sont l'identité inter-pages pour le morphing. Dupliquer un nom sur une page rend l'appariement ambigu et peu fiable.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "La configuration a defaultLocale 'en' avec prefixDefaultLocale: false. getRelativeLocaleUrl('de', 'about') est appelé depuis n'importe quelle page. Il renvoie :",
    "options": [
      "/de/about",
      "/about",
      "de/about sans barre oblique initiale au sens href",
      "https://example.com/de/about toujours"
    ],
    "correctIndex": 0,
    "explanation": "L'allemand est une locale non par défaut, il reçoit donc son préfixe, et l'aide construit le chemin relatif à la racine /de/about.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Les locales i18n sont ['en', 'fr'] et une page à /fr/about lit Astro.currentLocale. Quelle valeur obtient-elle ?",
    "options": [
      "en, toujours",
      "undefined sur les routes index",
      "/fr/about",
      "'fr', déduit du préfixe de locale dans l'URL"
    ],
    "correctIndex": 3,
    "explanation": "currentLocale reflète la section de locale de la route courante, donc /fr/about rapporte 'fr'.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Un formulaire envoie vers une action avec le schéma d'entrée z.object({ email: z.string().email() }) et le visiteur saisit 'not-an-email'. Que se passe-t-il ?",
    "options": [
      "Le gestionnaire s'exécute avec l'email invalide",
      "La validation échoue avant le gestionnaire, et l'appelant reçoit une erreur de validation pour email",
      "Astro corrige silencieusement l'adresse",
      "Le navigateur bloque la soumission uniquement comme erreur native"
    ],
    "correctIndex": 1,
    "explanation": "La validation du schéma s'exécute en premier ; en cas d'échec le gestionnaire n'est pas appelé et le résultat du formulaire porte l'erreur du champ.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Code client : const result = await actions.login({ email: 'a@b.co' }); le gestionnaire renvoie { token: 't1' }. Que vaut result ?",
    "options": [
      "{ data: { token: 't1' } } avec error undefined",
      "{ token: 't1' } au premier niveau sans enveloppe",
      "Un objet Response HTTP brut",
      "'' chaîne vide en cas de succès"
    ],
    "correctIndex": 0,
    "explanation": "Appeler une action depuis du code se résout en un objet résultat : data contient la valeur renvoyée par le gestionnaire et error vaut undefined en cas de succès.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Un endpoint GET fait return Response.json({ ok: true }). Un client qui le récupère reçoit par défaut :",
    "options": [
      "Le statut 201 et un corps text/plain",
      "Le statut 404 avec du texte JSON",
      "Une page HTML enveloppant le JSON",
      "Le statut 200, Content-Type application/json, corps '{\"ok\":true}' comme texte JSON"
    ],
    "correctIndex": 3,
    "explanation": "Response.json sérialise la valeur, définit le type de contenu JSON et utilise par défaut le statut 200 sauf indication contraire.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Un endpoint POST fait const form = await request.formData(); const name = form.get('name'); pour un envoi de formulaire HTML normal. Que vaut name ?",
    "options": [
      "Toujours null pour les envois de formulaire",
      "L'URL de requête entière",
      "La valeur soumise du champ 'name' comme chaîne (ou File pour les entrées de fichier)",
      "Un objet analysé depuis du JSON"
    ],
    "correctIndex": 2,
    "explanation": "request.formData() analyse les corps urlencoded ou multipart, et .get renvoie la valeur du champ.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Une page SSR (prerender = false) rend <time>{new Date().toISOString()}</time> dans le frontmatter. Deux requêtes à une seconde d'intervalle affichent :",
    "options": [
      "Des horodatages différents, car le frontmatter s'exécute à nouveau par requête",
      "Le même horodatage du moment du build",
      "Des éléments time vides à la deuxième visite",
      "L'heure locale du client à la place"
    ],
    "correctIndex": 0,
    "explanation": "Les pages à la demande exécutent le frontmatter pour chaque requête, un horodatage fraîchement calculé change donc entre les visites.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "data-fetching"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Le middleware SSR pour /admin fait : if (!context.locals.user) return context.redirect('/login'); Une requête anonyme vers /admin obtient :",
    "options": [
      "La page admin avec une bannière d'avertissement",
      "Une réponse vide 200",
      "Une réponse de redirection vers /login, et le gestionnaire admin ne s'exécute jamais",
      "Un push du routeur client vers /login"
    ],
    "correctIndex": 2,
    "explanation": "Renvoyer une réponse de redirection depuis le middleware court-circuite la requête avant l'exécution du gestionnaire de page.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "La configuration définit site: 'https://example.com' et integrations: [sitemap()]. Après astro build, les robots peuvent récupérer le sitemap à :",
    "options": [
      "/sitemap.html",
      "/robots.txt seule sortie générée sans site",
      "/wp-sitemap.xml",
      "/sitemap-index.xml, avec des URL absolues construites depuis site"
    ],
    "correctIndex": 3,
    "explanation": "L'intégration sitemap écrit son index en utilisant l'URL site configurée pour que les emplacements soient absolus et corrects pour l'origine de déploiement.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "La configuration a trailingSlash: 'ignore' et build.format: 'directory'. La route /about est émise comme :",
    "options": [
      "/about.html toujours",
      "/about/ avec une redirection forcée depuis /about",
      "/about (sans barre oblique finale) comme une erreur",
      "La sortie d'index de répertoire /about/, sans qu'Astro force une redirection"
    ],
    "correctIndex": 3,
    "explanation": "Le format répertoire émet about/index.html. 'ignore' signifie qu'Astro ne redirige pas entre les variantes avec ou sans barre oblique et sert simplement ce qui a été généré.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Le frontmatter déclare const post: { title: string } = { title: 42 }; et la CI exécute astro check. Que signale-t-on ?",
    "options": [
      "Aucune erreur, les types ne sont que de la documentation",
      "Une erreur d'exécution dans le navigateur",
      "Un avertissement CSS",
      "Une erreur de type : number n'est pas assignable à string pour title"
    ],
    "correctIndex": 3,
    "explanation": "astro check vérifie les types du frontmatter, l'assignation incompatible est donc signalée même si le build par transpilation aurait supprimé l'annotation.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Une page .astro passe tags={'a'} (une chaîne) à une island React dont le type de props est { tags: string[] }. astro check signale :",
    "options": [
      "Rien, les props ne sont pas typées entre frameworks",
      "Une erreur de type, car string n'est pas assignable à string[] pour les props de l'island",
      "Uniquement une indication de lint sans échec",
      "Il convertit automatiquement la chaîne en tableau"
    ],
    "correctIndex": 1,
    "explanation": "Les props des composants de framework sont typées au site d'utilisation. Passer une chaîne là où string[] est requis est une erreur au moment du check.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "islands-and-hydration"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Un dépôt de site projet GitHub Pages est user.github.io/my-game et astro.config définit base: '/my-game'. Les URL d'assets construits sous /_astro sont demandées depuis :",
    "options": [
      "La racine du domaine, en ignorant base",
      "Un chemin CDN aléatoire",
      "/my-game/_astro/... pour que les assets se résolvent sous le sous-chemin du projet",
      "src/assets/... en production"
    ],
    "correctIndex": 2,
    "explanation": "La base préfixe les URL générées d'assets et de routes, correspondant au chemin /<repo>/ où vit un site projet Pages.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Avec l'adaptateur Node standalone construit, vous démarrez la production avec node ./dist/server/entry.mjs. Les requêtes sont alors traitées par :",
    "options": [
      "Ce processus serveur Node qui rend les pages SSR et les endpoints à la demande",
      "astro dev avec HMR",
      "Uniquement le serveur de fichiers de l'hôte statique",
      "Un worker de navigateur"
    ],
    "correctIndex": 0,
    "explanation": "La sortie standalone est un serveur Node exécutable. Lancer son point d'entrée démarre le processus qui rend les pages par requête.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Le même balisage d'island <Counter client:load /> est inclus deux fois sur une même page via un composant partagé. Chaque instance se comporte comme :",
    "options": [
      "Deux vues liées à un même objet d'état partagé",
      "Une seule island ; la deuxième est dédupliquée",
      "Une island séparée avec son propre état indépendant",
      "Une image statique après la première utilisation"
    ],
    "correctIndex": 2,
    "explanation": "Chaque utilisation de composant s'hydrate comme sa propre instance d'island. Inclure le composant deux fois crée deux compteurs à état indépendant.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "components"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Une page a un hero <Search client:load /> et un footer <Newsletter client:visible />. Au premier affichage avant défilement, le JS supplémentaire chargé sert principalement à :",
    "options": [
      "L'island de recherche du hero, car client:load hydrate immédiatement tandis que le footer attend la visibilité",
      "Les deux islands également, car les directives partagent le moment du bundle",
      "Aucune island, car les deux reportent",
      "Uniquement la newsletter du footer"
    ],
    "correctIndex": 0,
    "explanation": "client:load paie son coût d'hydratation au chargement. client:visible reporte l'island du footer jusqu'à son approche du viewport.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Une collection de blog chargée par glob contient src/content/blog/first-post.md. Pour cette entrée, entry.id vaut par défaut :",
    "options": [
      "'src/content/blog/first-post.md'",
      "'First Post'",
      "[object Object]",
      "'first-post', déduit du chemin de fichier relatif à la base de la collection sans son extension"
    ],
    "correctIndex": 3,
    "explanation": "Le loader glob génère les ids depuis le chemin relatif (moins l'extension avec le generateId par défaut), faisant de 'first-post' la clé de recherche.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Le frontmatter attend fetch A (300 ms) puis seulement démarre fetch B (200 ms), dans un build statique. Le temps total de fetch est d'environ :",
    "options": [
      "300 ms, le plus lent des deux",
      "500 ms, car les awaits s'exécutent séquentiellement",
      "200 ms, car B est préchargé",
      "Sans borne, car les fetchs séquentiels se bloquent"
    ],
    "correctIndex": 1,
    "explanation": "Les awaits séquentiels additionnent les latences. Promise.all les chevaucherait ; des instructions await séquentielles ordinaires non.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Étant donné\n\n```\nconst accent = 'tomato';\n```\n\net <style define:vars={{ accent }}> h1 { color: var(--accent); } </style>, la couleur du h1 est :",
    "options": [
      "La couleur héritée du body, car define:vars n'atteint pas le CSS",
      "Tomato, passée côté serveur comme propriété personnalisée CSS --accent",
      "Invalide, define:vars ne sert qu'aux scripts",
      "Rouge, la valeur par défaut des styles scopés"
    ],
    "correctIndex": 1,
    "explanation": "define:vars sur une balise style expose les valeurs du frontmatter comme variables CSS, donc var(--accent) se résout en tomato dans la feuille de style générée.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Étant donné <Picture src={hero} formats={['avif', 'webp']} /> dans un navigateur compatible AVIF, le format d'image servi est :",
    "options": [
      "Toujours le JPEG original",
      "Web scenes uniquement, AVIF est ignoré",
      "Aucune image, formats exige du JS client",
      "AVIF, car le navigateur choisit la première source prise en charge dans l'élément picture généré"
    ],
    "correctIndex": 3,
    "explanation": "Picture émet plusieurs sources ; le navigateur sélectionne le premier format qu'il prend en charge, préférant AVIF ici.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Un lien de navigation a data-astro-reload alors que ClientRouter est actif, et la page cible a une island compteur démarrant à 0. Cliquer le lien :",
    "options": [
      "Force un rechargement complet du document, réinitialisant l'état client comme le compteur à son rendu initial",
      "Échange les pages côté client comme tout autre lien",
      "Précharge uniquement la cible",
      "Ouvre la cible dans un nouvel onglet"
    ],
    "correctIndex": 0,
    "explanation": "data-astro-reload exclut cette navigation du routeur, le navigateur effectue donc un chargement complet normal et un état d'island frais.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Un gestionnaire d'action de formulaire se termine par return Astro.redirect('/thanks'); après une soumission de formulaire sans JS réussie, le navigateur finit :",
    "options": [
      "Sur le même formulaire avec le corps de redirection comme texte",
      "À /thanks uniquement si JavaScript intercepte la soumission",
      "Navigué vers /thanks, suivant la réponse de redirection de l'action",
      "Sur une page blanche car les actions ne peuvent pas rediriger"
    ],
    "correctIndex": 2,
    "explanation": "Les actions de formulaire renvoient une réponse HTTP comme tout endpoint. Une réponse de redirection envoie le navigateur vers /thanks avec ou sans JS.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Un endpoint dynamique src/pages/api/[id].ts exporte getStaticPaths renvoyant les ids 1 et 2 et est pré-rendu. Le build statique :",
    "options": [
      "Émet les fichiers de réponse /api/1 et /api/2 au moment du build",
      "Rejette getStaticPaths dans les endpoints",
      "Émet uniquement /api/ comme liste de répertoire",
      "Exige client:load pour générer les fichiers"
    ],
    "correctIndex": 0,
    "explanation": "Les endpoints dynamiques pré-rendus utilisent getStaticPaths comme les pages, produisant un fichier de réponse statique par ensemble de paramètres renvoyé.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "routing"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Une page statique entièrement pré-rendue lit Astro.locals.user pour personnaliser un message de bienvenue. En production, les locals pour cette page sont :",
    "options": [
      "Envoyés automatiquement depuis le navigateur de chaque visiteur",
      "Disponibles car le middleware s'exécute au build pour chaque utilisateur",
      "Pas des données par requête, car il n'y a pas de requête au moment du build pour peupler les locals",
      "Chargés depuis localStorage par Astro"
    ],
    "correctIndex": 2,
    "explanation": "Les pages pré-rendues sont construites une fois sans contexte visiteur. Les locals par requête exigent un rendu à la demande où le middleware s'exécute par requête.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Dans le frontmatter SSR, import.meta.env.PUBLIC_API_URL est lu avec PUBLIC_API_URL=https://api.example.com déployé. Il s'évalue à :",
    "options": [
      "undefined, car les variables publiques sont uniquement côté navigateur",
      "'https://api.example.com', exposée au code serveur et client par conception",
      "Le texte littéral 'PUBLIC_API_URL'",
      "Une fonction qui récupère l'API"
    ],
    "correctIndex": 1,
    "explanation": "Les variables préfixées PUBLIC_ sont intentionnellement publiques : elles sont disponibles dans le frontmatter et expédiées aux bundles clients.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Un projet avec output laissé statique (sans adaptateur) ajoute une page avec export const prerender = false et aucun autre changement. astro build alors :",
    "options": [
      "La pré-rend silencieusement quand même",
      "L'achemine vers une route uniquement client",
      "L'héberge automatiquement sur le niveau serverless de l'hôte statique",
      "Exige un adaptateur pour le rendu à la demande, le build ne peut donc pas se terminer comme un site purement statique"
    ],
    "correctIndex": 3,
    "explanation": "Les pages à la demande ont besoin d'un runtime serveur. Sans adaptateur, le build statique n'a nulle part où exécuter les pages prerender = false.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Les valeurs passées avec define:vars à une balise script doivent satisfaire quelle contrainte ?",
    "options": [
      "Elles peuvent contenir des fonctions actives et des nœuds DOM",
      "Elles sont exécutées dans le navigateur comme du code serveur",
      "Elles doivent être des valeurs sérialisables, car Astro les intègre comme données dans le script en ligne généré",
      "Elles ne peuvent être que des nombres"
    ],
    "correctIndex": 2,
    "explanation": "define:vars sérialise les valeurs du frontmatter dans la page pour que le script client puisse les lire. Les fonctions et les instances de classe ne peuvent pas franchir cette frontière de sérialisation.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Dans le frontmatter SSR, comment lire l'en-tête Host de la requête entrante ?",
    "options": [
      "Astro.request.headers.get('host') renvoie la valeur de l'en-tête Host",
      "Astro.url.host est la seule option et les en-têtes sont inaccessibles",
      "document.location.host dans le frontmatter",
      "Astro.params.host"
    ],
    "correctIndex": 0,
    "explanation": "Astro.request est l'objet Request du serveur, son API Headers expose donc host et tout autre en-tête de requête.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Que fait l'étalement des props sur un élément à l'intérieur d'un composant, comme dans <article {...Astro.props}> ?",
    "options": [
      "Il enregistre une directive client",
      "Il convertit l'élément en web component",
      "Il supprime les attributs en double",
      "Il transmet chaque prop reçue comme attribut sur cet élément"
    ],
    "correctIndex": 3,
    "explanation": "L'étalement d'attributs copie l'objet props sur l'élément, un motif courant pour les composants enveloppes qui transmettent des attributs comme class ou id.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Que fait généralement le tsconfig.json d'un projet starter pour les types Astro ?",
    "options": [
      "Il remplace entièrement astro.config",
      "Il étend le tsconfig de base généré d'Astro (.astro/tsconfigs/base.json) pour que l'outillage de l'éditeur récupère les types d'Astro",
      "Il désactive le mode strict globalement",
      "Il liste explicitement chaque fichier de composant"
    ],
    "correctIndex": 1,
    "explanation": "La configuration de base générée porte les options du compilateur Astro. L'étendre garde l'éditeur et astro check alignés sur les types générés.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Quels artefacts générés appartiennent au .gitignore d'un projet Astro typique ?",
    "options": [
      "src/pages/ et astro.config.mjs",
      "package.json et topics.json",
      "README.md uniquement",
      "node_modules/, dist/ et le dossier généré .astro/ de types/cache"
    ],
    "correctIndex": 3,
    "explanation": "Les dépendances, la sortie de build et les fichiers générés de types/cache sont reproductibles localement, le .gitignore du starter exclut donc les trois.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "configuration"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "src/pages/feed.astro et src/pages/feed.ts (un endpoint) peuvent-ils coexister comme routes ?",
    "options": [
      "Non, les deux se mappent sur /feed, créant un conflit de routage ; un chemin sert une page ou un endpoint",
      "Oui, .astro gagne toujours silencieusement",
      "Oui, l'endpoint gère le POST et la page le GET automatiquement",
      "Uniquement si l'un utilise prerender = false"
    ],
    "correctIndex": 0,
    "explanation": "Les routes sont résolues par chemin d'URL. Deux fichiers produisant /feed sont ambigus quelle que soit l'extension.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "endpoints"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Quel problème survient avec des routes dynamiques sœurs [id].astro et [slug].astro dans un même dossier ?",
    "options": [
      "Astro les fusionne en un seul paramètre",
      "Elles s'imbriquent comme parent et enfant",
      "Les deux correspondent au même segment unique, le routage est donc ambigu et l'une masque ou entre en conflit avec l'autre",
      "Les segments dynamiques ne peuvent pas être sœurs du tout"
    ],
    "correctIndex": 2,
    "explanation": "Deux paramètres nommés différemment au même niveau correspondent à des URL identiques. Astro ne peut pas savoir à quelle page une requête à un segment appartient.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Quel est un avantage de placer la récupération de données du site entier dans le frontmatter d'un layout ?",
    "options": [
      "Elle s'exécute dans le navigateur de chaque visiteur",
      "Chaque page utilisant le layout obtient ces données de frontmatter (nav, config) sans répéter le fetch par page",
      "Elle désactive le slot",
      "Elle fait du layout une action serveur"
    ],
    "correctIndex": 1,
    "explanation": "Le frontmatter du layout s'exécute partout où le layout est rendu, les données partagées de chrome sont donc définies une fois et réutilisées par toutes les pages adoptant le layout.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "data-fetching"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Comment une page fournit-elle normalement son <title> et sa meta description lorsqu'elle utilise un layout partagé ?",
    "options": [
      "En modifiant le fichier du layout par page",
      "Par un script côté client après le chargement",
      "En plaçant du texte dans le slot par défaut",
      "En passant des props title/description que le layout rend dans ses éléments head"
    ],
    "correctIndex": 3,
    "explanation": "Les layouts reçoivent des props comme tout composant. Les pages passent title et description, et le layout les interpole dans les balises title et meta.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Pourquoi client:only nuit-il au SEO et au rendu sans JS pour du contenu important ?",
    "options": [
      "Il chiffre le HTML",
      "Il exige toujours un adaptateur SSR",
      "Le serveur n'émet aucun HTML pour ce composant, les robots et les visiteurs sans JS ratent donc le contenu jusqu'à ce que/du JS s'exécute",
      "Il désactive toutes les autres islands de la page"
    ],
    "correctIndex": 2,
    "explanation": "client:only saute entièrement le rendu serveur. Le contenu important pour l'indexation ou le premier affichage doit plutôt hydrater une island rendue côté serveur.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Quel mécanisme navigateur alimente le moment d'hydratation de client:visible ?",
    "options": [
      "Un IntersectionObserver surveillant l'élément de l'island, hydratant lorsqu'il approche ou entre dans le viewport",
      "Un minuteur fixe de 2 secondes après le chargement",
      "Uniquement les événements de redimensionnement de fenêtre",
      "Des boucles requestAnimationFrame"
    ],
    "correctIndex": 0,
    "explanation": "client:visible observe l'intersection de l'élément avec le viewport et hydrate lorsqu'il est (ou est sur le point d'être) visible.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Si la requête d'une island client:media ne correspond initialement pas mais se met à correspondre après redimensionnement de la fenêtre par l'utilisateur, Astro :",
    "options": [
      "L'hydrate lorsque la media query correspond",
      "Ne l'hydrate jamais pour cette vue de page",
      "Recharge toute la page",
      "Supprime le composant du DOM"
    ],
    "correctIndex": 0,
    "explanation": "Astro écoute les changements de media query, entrer dans la plage correspondante déclenche donc l'hydratation à ce moment.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Dans la Content Layer API, qu'est-ce qui identifie une entrée pour getEntry lorsqu'on utilise des loaders ?",
    "options": [
      "Uniquement son chemin de fichier absolu",
      "Son id d'entrée (entry.id), que les loaders génèrent ou personnalisent, remplaçant l'ancienne recherche par slug",
      "Le texte de son premier titre",
      "Son numéro de ligne en base de données"
    ],
    "correctIndex": 1,
    "explanation": "Les loaders attribuent à chaque entrée un id dans le magasin. getEntry(collection, id) et les champs reference() sont exprimés dans ces ids.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Que peut accomplir une transformation de schéma Zod dans une collection de contenu, comme z.string().transform(s => new Date(s)) ?",
    "options": [
      "Elle réécrit le fichier source sur le disque",
      "Elle récupère à nouveau l'entrée au moment de l'exécution",
      "Elle rend le champ sans type",
      "Les données de l'entrée exposent un vrai objet Date tandis que le frontmatter source reste une chaîne"
    ],
    "correctIndex": 3,
    "explanation": "Les transformations s'exécutent pendant la validation, les consommateurs reçoivent donc le type transformé (Date) alors que les auteurs ont écrit des chaînes ISO dans le frontmatter.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Qu'un fichier .mdx peut-il contenir qu'un fichier .md ne peut pas ?",
    "options": [
      "Un bloc ESM avec imports et exports en haut, plus des composants JSX et des expressions dans le corps",
      "Du frontmatter YAML",
      "Des titres Markdown",
      "Des images"
    ],
    "correctIndex": 0,
    "explanation": "MDX est compilé comme un module, les instructions import/export et les composants en ligne coexistent donc avec la prose Markdown.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Dans le pipeline Markdown d'Astro, sur quoi les plugins remark et rehype opèrent-ils respectivement ?",
    "options": [
      "Remark transforme le CSS, rehype transforme le JavaScript",
      "Les deux opèrent uniquement sur le frontmatter",
      "Remark opère sur l'AST Markdown, rehype sur l'AST HTML résultant",
      "Remark s'exécute dans le navigateur, rehype au build"
    ],
    "correctIndex": 2,
    "explanation": "Les plugins Remark voient l'arbre Markdown avant la conversion HTML ; les plugins rehype voient l'arbre HTML ensuite, par exemple pour ajouter des ancres de titres.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "configuration"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Quelle conséquence de déploiement a la récupération de données requises au moment du build sans replis ?",
    "options": [
      "Les visiteurs déclenchent automatiquement des réessais en direct",
      "Une panne de la source de données fait échouer le build/déploiement au lieu de servir des pages, les déploiements révèlent donc tôt les données cassées",
      "Astro utilise silencieusement du contenu de substitution",
      "Le CDN sert indéfiniment des pages obsolètes"
    ],
    "correctIndex": 1,
    "explanation": "Les builds statiques intègrent les données. Si la source est en panne et que rien ne gère l'échec, le build échoue plutôt que d'expédier des pages vides.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Pourquoi paramétrer une URL de CMS du build avec une variable d'environnement comme PUBLIC_CMS_URL ?",
    "options": [
      "Cela accélère la résolution DNS du fetch",
      "Les variables sont réécrites par le navigateur",
      "Cela rend le CMS inscriptible publiquement",
      "Différents environnements (preview/production) peuvent pointer le build vers différentes sources de données sans modifier le code"
    ],
    "correctIndex": 3,
    "explanation": "Le build lit les valeurs d'environnement lors du rendu, les aperçus de staging peuvent donc être construits depuis des données brouillons tandis que la production utilise des données en direct.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "configuration"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Que devient le CSS d'un bloc <style> de composant dans un build de production Astro ?",
    "options": [
      "Il est intégré comme balise <style> dans les images de public/",
      "Il n'est envoyé au navigateur qu'après l'hydratation",
      "Il est traité et regroupé dans le CSS de sortie, avec le scopage appliqué, les styles arrivent donc avec la page sans flash",
      "Il est jeté sauf avec is:global"
    ],
    "correctIndex": 2,
    "explanation": "Astro/Vite extraient et regroupent les styles des composants dans du CSS servi avec le HTML, en préservant les sélecteurs scopés.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Qu'obtient-on en important un fichier *.module.css dans un composant Astro ?",
    "options": [
      "Une feuille de style globale incluse partout",
      "Des actions serveur en CSS",
      "Le mode sombre automatique",
      "Des noms de classes localement scopés et hachés exportés comme un objet à appliquer dans le balisage"
    ],
    "correctIndex": 3,
    "explanation": "Les CSS Modules hachent les noms de classes par fichier et exportent un mapping, évitant les collisions tout en gardant l'usage des classes explicite dans les modèles.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Pourquoi une Image sous la ligne de flottaison utiliserait-elle délibérément loading='eager' ou pourquoi la valeur par défaut opposée serait-elle annulée pour un hero ?",
    "options": [
      "Les attributs de chargement modifient automatiquement les dimensions de l'image",
      "Les images hero (LCP) bénéficient d'une priorité eager/élevée, tandis que les images sous la ligne de flottaison par défaut lazy ne doivent pas rivaliser avec le premier affichage",
      "Les images lazy sont de meilleure qualité",
      "Le chargement eager désactive l'optimisation"
    ],
    "correctIndex": 1,
    "explanation": "Les images Astro ont des valeurs par défaut sensées pour le contenu à faire défiler. Les images hero critiques sont généralement marquées eager pour ne pas être reportées après le premier affichage.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Dans un <picture> généré, quelle source le navigateur choisit-il parmi plusieurs sources de format/media ?",
    "options": [
      "La première source dont il prend en charge les types et les conditions média et qui correspond",
      "Toujours le fichier le plus gros",
      "La dernière source listée",
      "Une source prise en charge au hasard"
    ],
    "correctIndex": 0,
    "explanation": "La sélection de source Picture est ordonnée : le navigateur parcourt les sources de haut en bas et utilise la première correspondance utilisable.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Quelle animation par défaut une navigation ClientRouter applique-t-elle à la racine de la page ?",
    "options": [
      "Un spinner de rechargement pleine page",
      "Aucun changement visuel n'est possible",
      "Seul l'en-tête s'anime",
      "Un fondu enchaîné entre l'ancienne et la nouvelle page, sauf si des éléments optent pour des transitions spécifiques"
    ],
    "correctIndex": 3,
    "explanation": "Le routeur enveloppe la navigation dans une View Transition ; par défaut la racine fonde entre les pages, les éléments nommés ou animés obtenant un mouvement plus riche.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Que sélectionne transition:animate='slide' sur un élément ?",
    "options": [
      "Un worker d'animation côté serveur",
      "Un fichier CSS nommé slide.css",
      "Une animation slide nommée pour cet élément pendant la navigation du routeur, au lieu du fondu par défaut",
      "Il désactive l'élément pendant les transitions"
    ],
    "correctIndex": 2,
    "explanation": "transition:animate choisit des préréglages d'animation (none, initial, slide, fade, scale) pour les éléments appariés, remplaçant le comportement de fondu par défaut.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Les entrées de locales i18n Astro forme { path: 'en', codes: ['en-US', 'en-GB'] } existent pour :",
    "options": [
      "Stocker des mots de passe par locale",
      "Mapper un segment de chemin d'URL vers plusieurs codes de locale BCP-47 qu'il sert",
      "Désactiver le routage de locale",
      "Traduire les fichiers sur le disque"
    ],
    "correctIndex": 1,
    "explanation": "Un chemin comme /en peut servir plusieurs codes régionaux. Astro.currentLocale se résout alors vers le code correspondant le mieux au visiteur.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Quelle est la différence entre les stratégies de routage i18n comme prefix-always et prefix-other-locales ?",
    "options": [
      "Elles changent la langue par défaut de l'éditeur",
      "Elles traduisent automatiquement les fichiers de contenu",
      "Prefix-always met un préfixe de locale sur chaque locale y compris la défaut, tandis que prefix-other-locales laisse la locale par défaut à la racine",
      "Elles n'affectent que la sortie du sitemap"
    ],
    "correctIndex": 2,
    "explanation": "La stratégie de routage contrôle la forme des URL : /en/about pour toutes les locales contre /about pour l'anglais par défaut et /fr/about pour le français.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Où les actions serveur sont-elles conventionnellement définies et exportées dans un projet Astro ?",
    "options": [
      "Dans src/actions/ (généralement src/actions/index.ts), exportées comme un objet actions importé par les pages et composants",
      "Dans les balises <script> des composants",
      "Uniquement dans les intégrations de astro.config.mjs",
      "Dans public/ comme JSON statique"
    ],
    "correctIndex": 0,
    "explanation": "Les appels defineAction sont collectés dans un objet actions côté serveur. Les pages importent cet objet pour utiliser les actions dans des formulaires ou des appels clients.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "project-structure"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Avec accept: 'form', les valeurs soumises arrivent comme chaînes. Comment un champ quantité numérique est-il généralement traité dans le schéma d'entrée ?",
    "options": [
      "Astro analyse automatiquement toutes les chaînes en nombres",
      "Forcer avec un schéma comme z.coerce.number() pour que '3' devienne 3 avant l'exécution du gestionnaire",
      "Les gestionnaires reçoivent des objets File pour chaque champ",
      "Les champs numériques sont interdits dans les actions de formulaire"
    ],
    "correctIndex": 1,
    "explanation": "FormData est basé sur les chaînes. La coercition dans le schéma convertit le texte saisi vers le type attendu par le gestionnaire, avec des erreurs de validation sinon.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "typescript"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Que fournit l'argument context d'un gestionnaire d'endpoint ?",
    "options": [
      "Les paramètres de route, la Request, les aides redirect/rewrite, les locals et les utilitaires par requête associés",
      "Uniquement le texte du corps de réponse",
      "Un objet props React",
      "Le DOM côté client"
    ],
    "correctIndex": 0,
    "explanation": "Les gestionnaires déstructurent les valeurs de context comme params et request au lieu d'utiliser les API de style global d'Astro, utile pour les routes API dynamiques.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Pour un fichier d'endpoint src/pages/feed.xml.ts, quelle route et quelle responsabilité a-t-il ?",
    "options": [
      "Il crée les routes enfants /feed.xml/x",
      "Les fichiers XML ne peuvent pas être des endpoints dans Astro",
      "Il rend feed.xml comme modèle de composant",
      "Il sert GET /feed.xml en renvoyant un corps Response XML avec un type de contenu XML"
    ],
    "correctIndex": 3,
    "explanation": "La partie .xml fait partie de l'URL. Le gestionnaire renvoie du texte XML brut, généralement un flux généré depuis des collections ou des routes.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "routing"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Dans un site Astro majoritairement statique avec un adaptateur, comment les pages à la demande coexistent-elles avec les pages pré-rendues ?",
    "options": [
      "La sortie doit être server pour chaque page",
      "Les routes dynamiques sont interdites dans les sites statiques",
      "Par défaut les pages sont du HTML statique pré-rendu, et des pages individuelles optent pour le rendu au moment de la requête avec prerender = false",
      "Chaque page a besoin de son propre adaptateur"
    ],
    "correctIndex": 2,
    "explanation": "Le défaut reste SSG. Seules les pages exportant prerender = false sont rendues à la demande par l'adaptateur au moment de la requête.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Conceptuellement, que stocke la fonctionnalité sessions intégrée d'Astro pour les applications SSR ?",
    "options": [
      "Uniquement des données localStorage côté client",
      "Des données de session clé/valeur côté serveur associées à un cookie de session envoyé au visiteur",
      "Des identifiants de base de données dans des fichiers publics",
      "Du HTML statique dans dist/"
    ],
    "correctIndex": 1,
    "explanation": "Les sessions gardent l'état par visiteur côté serveur (adossé à un stockage) et l'identifient avec un cookie, plutôt que de faire confiance à des données dans le navigateur.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Où les plugins Markdown remark/rehype sont-ils enregistrés dans astro.config ?",
    "options": [
      "Sous server.headers",
      "Dans le corps de chaque fichier Markdown",
      "Sous les tableaux markdown.remarkPlugins et markdown.rehypePlugins dans la configuration",
      "Comme directives client"
    ],
    "correctIndex": 2,
    "explanation": "La clé de configuration markdown alimente les plugins unified dans le pipeline d'Astro : les plugins remark traitent le Markdown, les plugins rehype traitent l'arbre HTML.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "À quoi sert la configuration image domains / remotePatterns ?",
    "options": [
      "Restyler les images distantes",
      "Choisir le format d'image par défaut",
      "Augmenter les délais d'image",
      "Mettre en liste blanche les hôtes distants que le composant Image peut optimiser, en rejetant les autres pour la sécurité"
    ],
    "correctIndex": 3,
    "explanation": "L'optimisation distante est une liste blanche : seuls les domaines ou motifs configurés peuvent être récupérés et traités, évitant un proxy d'URL arbitraire.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "configuration",
      "images-and-assets"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Quel bénéfice de typage les types de contenu générés apportent-ils aux résultats de getCollection ?",
    "options": [
      "Ils sont toujours any",
      "Les données d'entrée sont typées depuis votre schéma, accéder à un champ de frontmatter mal orthographié est donc signalé par astro check",
      "Ils suppriment le besoin de schémas",
      "Ils convertissent les entrées en props React"
    ],
    "correctIndex": 1,
    "explanation": "Les déclarations générées lient les noms de collections et les formes de données d'entrée au schéma, donnant une vérification éditeur et CI sur l'accès au contenu.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "typescript",
      "content-collections"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Comment étendre src/env.d.ts pour des variables d'environnement personnalisées ?",
    "options": [
      "En déclarant une augmentation d'interface ImportMetaEnv avec les types de vos variables PUBLIC_",
      "En les ajoutant à topics.json",
      "En renommant astro.config",
      "Les variables personnalisées ne peuvent pas être typées"
    ],
    "correctIndex": 0,
    "explanation": "Augmenter ImportMetaEnv indique à TypeScript la forme de import.meta.env, les variables personnalisées obtiennent donc autocomplétion et erreurs de type en cas de mauvais usage.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Lors d'un déploiement sur un domaine personnalisé, pourquoi définir site sur l'origine de production ?",
    "options": [
      "Cela active le SSR dans les déploiements statiques",
      "Les liens canoniques, les emplacements de sitemap et les URL absolues générées par les intégrations l'utilisent, ils pointent donc vers le vrai domaine",
      "Les navigateurs l'exigent pour charger le CSS",
      "Cela remplace le chemin de base"
    ],
    "correctIndex": 1,
    "explanation": "site est l'origine canonique. Sitemaps, flux et aides d'URL absolues construisent des URL de production correctes depuis lui au lieu de localhost.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Quel avantage opérationnel un build statique dist/ donne-t-il aux rollbacks ?",
    "options": [
      "Aucun rollback n'est jamais nécessaire",
      "Les bases de données migrent automatiquement en arrière",
      "Redéployer l'artefact dist/ précédent restaure instantanément le site précédent exact, sans aucun état serveur impliqué",
      "Le rollback exige astro dev"
    ],
    "correctIndex": 2,
    "explanation": "Un build statique est un artefact autonome. Publier le dossier de build précédent échange tout le site atomiquement sur la plupart des hôtes.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Étant donné <input type='checkbox' checked={isOn} /> avec isOn faux dans un modèle .astro, que s'affiche-t-il ?",
    "options": [
      "checked='false' comme attribut chaîne",
      "Le mot false dans la balise",
      "Une erreur, les booléens sont des attributs invalides",
      "Aucun attribut checked, car Astro omet les attributs booléens dont la valeur est false"
    ],
    "correctIndex": 3,
    "explanation": "Astro traite spécialement les attributs booléens : true rend l'attribut nu et false l'omet, conformément à la sémantique HTML.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Quel effet a import './card.css' dans le frontmatter d'un composant, contrairement à son bloc <style> ?",
    "options": [
      "La feuille de style importée est globale (non scopée au composant), tandis que le contenu <style> est scopé",
      "Elle supprime les styles du composant",
      "Elle exécute le CSS comme du JavaScript",
      "Le CSS importé ne fonctionne que dans public/"
    ],
    "correctIndex": 0,
    "explanation": "Le CSS importé ordinaire entre dans la cascade globale. Le scopage est une fonctionnalité des blocs <style> à l'intérieur des composants .astro.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "En SSR, à quoi Astro.url.origin est-il utile ?",
    "options": [
      "Définir l'hôte de la base de données",
      "Lire le corps de la requête",
      "Choisir un préprocesseur CSS",
      "Construire des URL absolues pour l'origine courante, comme les liens canoniques, depuis le schéma plus l'hôte"
    ],
    "correctIndex": 3,
    "explanation": "origin combine le protocole et l'hôte de l'URL entrante, ce qui est utile lorsqu'une page doit émettre des liens absolus pour le déploiement qu'elle sert.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Pour une page [...slug], getStaticPaths renvoie params { slug: 'guides/astro/start' }. Quelles URL cela génère-t-il ?",
    "options": [
      "/guides/astro/start sous le préfixe de la page, avec les barres obliques préservées comme segments imbriqués",
      "/guides-astro-start aplati",
      "Uniquement /guides",
      "Un 404 car les paramètres ne peuvent pas contenir de barres obliques"
    ],
    "correctIndex": 0,
    "explanation": "Les paramètres rest acceptent des valeurs jointes par des barres obliques, chaque slug renvoyé devient donc un chemin imbriqué sous le préfixe de route.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Dans un fichier MDX, une variable déclarée dans le bloc ESM du haut (export const title = 'Hi') utilisée comme {title} dans la prose rend :",
    "options": [
      "Le texte littéral {title}",
      "'Hi', car les expressions MDX évaluent les valeurs du périmètre du module",
      "Une erreur de compilation, les expressions exigent un frontmatter",
      "La valeur du frontmatter à la place"
    ],
    "correctIndex": 1,
    "explanation": "MDX compile le fichier comme un module ; les trous d'expression s'évaluent dans ce périmètre, les constantes exportées ou déclarées se rendent donc dans la prose.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Dans un fichier CSS pur importé par Astro, où les règles @import doivent-elles apparaître pour être valides ?",
    "options": [
      "N'importe où dans le fichier",
      "Uniquement dans les media queries",
      "En haut du fichier, avant les autres règles hormis les instructions @charset/@layer",
      "Uniquement dans les blocs <style is:global>"
    ],
    "correctIndex": 2,
    "explanation": "Le CSS exige @import au début d'une feuille de style. Astro regroupe le CSS importé via Vite, qui respecte les règles de placement normales du CSS.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "configuration"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un SVG vectoriel de src/ est utilisé via Image d'astro:assets ?",
    "options": [
      "Astro le rastérise en PNG à 3 tailles",
      "Échec car SVG n'est pas pris en charge",
      "Astro transmet le SVG comme vecteur scalable sans générer de variantes raster srcset",
      "Il le convertit en web component"
    ],
    "correctIndex": 2,
    "explanation": "Les SVG se scalent sans perte, Astro sert donc le vecteur lui-même plutôt que d'inventer des variantes raster pour un format qui n'a pas besoin de redimensionnement.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Mécaniquement, que met transition:name='hero' sur l'élément ?",
    "options": [
      "Une clé React pour la réconciliation",
      "Un view-transition-name correspondant à cette valeur, pour que les instantanés ancienne et nouvelle page portant le même nom puissent metamorphoser",
      "Un id de session serveur",
      "Une classe CSS Modules"
    ],
    "correctIndex": 1,
    "explanation": "La directive définit le view-transition-name CSS. Le routeur apparie les éléments sortant et entrant partageant un nom pour l'animation d'élément partagé.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Qu'est-ce qui correspond à la meilleure locale d'un visiteur depuis son en-tête Accept-Language dans Astro i18n ?",
    "options": [
      "Les navigateurs l'envoient uniquement aux journaux du CDN",
      "Rien ; les locales correspondent uniquement par URL",
      "Astro.params.locale",
      "Astro.preferredLocale rapporte la locale configurée la mieux correspondante pour les décisions de redirection ou de rendu"
    ],
    "correctIndex": 3,
    "explanation": "preferredLocale effectue une négociation par rapport aux locales configurées, permettant à une route d'entrée de rediriger les visiteurs vers leur langue.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Dans un site adossé à un adaptateur, un endpoint avec export const prerender = true se comporte comment ?",
    "options": [
      "Sa réponse est générée au moment du build et servie comme fichier statique, même si le site prend en charge le SSR ailleurs",
      "Il s'exécute à chaque requête comme prerender = false",
      "Il est supprimé de la sortie",
      "Il devient un service worker côté client"
    ],
    "correctIndex": 0,
    "explanation": "prerender = true épingle cet endpoint au moment du build. Le reste du site peut toujours se rendre à la demande là où les pages s'en excluent.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Pourquoi le modèle islands garde-t-il le JavaScript expédié proportionnel aux zones interactives ?",
    "options": [
      "Chaque island expédie uniquement le runtime et le code dont son composant de framework a besoin, tandis que les régions statiques n'en expédient aucun, le coût JS suit donc l'interactivité plutôt que la taille de page",
      "Astro interdit le JavaScript au-delà d'une limite de taille de page",
      "Toutes les islands partagent un runtime minuscule quel que soit le framework",
      "Le HTML statique est servi depuis du JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "L'interactivité se paie par island. Une page majoritairement informative expédie presque aucun JS même si elle est très longue.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Quels composants peuvent porter des directives client dans Astro ?",
    "options": [
      "Uniquement les composants .astro, car ce sont les islands",
      "Uniquement des éléments HTML comme <div>",
      "N'importe quel fichier, y compris .css",
      "Des composants de framework/UI (par exemple .tsx, .jsx, .vue, .svelte), et non des composants .astro ordinaires"
    ],
    "correctIndex": 3,
    "explanation": "L'hydratation attache un runtime de framework à un composant UI. Les composants .astro ordinaires sont des modèles serveur sans cycle de vie client à hydrater.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "components"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Étant donné\n\n```\nconst isAdmin = false;\n```\n\net <input type='checkbox' checked={isAdmin} readOnly />, à quoi ressemble l'entrée rendue ?",
    "options": [
      "L'attribut checked='false' présent",
      "Aucun attribut checked, car une valeur booléenne fausse l'omet",
      "L'attribut checked présent avec la valeur false",
      "L'entrée est entièrement supprimée"
    ],
    "correctIndex": 1,
    "explanation": "Les attributs booléens se rendent nus lorsque vrais et sont omis lorsque faux, isAdmin faux produit donc une case à cocher non cochée.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Wrapper.astro a <section {...Astro.props}><slot /></section> et une page utilise <Wrapper id='hero' class='banner'>Hi</Wrapper>. Que s'affiche-t-il ?",
    "options": [
      "Une section avec les props comme contenu textuel",
      "Une erreur car Astro.props ne peut pas s'étaler",
      "<section id='hero' class='banner'>Hi</section>",
      "Une section sans attributs, les props sont avalées"
    ],
    "correctIndex": 2,
    "explanation": "Étaler Astro.props transmet les attributs de l'appelant sur la section, et le slot fournit les enfants 'Hi'.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Le frontmatter calcule const origin = Astro.url.origin; sur une requête vers https://example.com/pricing. Que vaut origin ?",
    "options": [
      "https://example.com/pricing",
      "example.com/pricing",
      "https://example.com",
      "undefined dans le frontmatter"
    ],
    "correctIndex": 2,
    "explanation": "URL.origin est le schéma plus l'hôte, chemin et requête exclus.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Un fichier de page est renommé de src/pages/blog.astro à src/pages/news.astro, sans redirections configurées. Visiter /blog maintenant :",
    "options": [
      "Renvoie 404 (ou la page 404 personnalisée), tandis que /news sert la page déplacée",
      "Redirige automatiquement vers /news",
      "Sert la page aux deux URL",
      "Sert le contenu de src/pages/index.astro"
    ],
    "correctIndex": 0,
    "explanation": "Les routes suivent les chemins de fichiers. Renommer déplace la route ; l'ancienne URL disparaît sauf ajout d'une redirection ou réécriture.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Le frontmatter fait import faqs from '../data/faqs.json'; puis rend {faqs.length} FAQs où le tableau JSON a 4 objets. Qu'est-ce qui s'affiche ?",
    "options": [
      "Une erreur, le JSON ne peut pas être importé dans Astro",
      "4",
      "undefined",
      "Le texte JSON brut"
    ],
    "correctIndex": 1,
    "explanation": "Vite analyse les imports JSON en valeurs JavaScript côté serveur, .length lit donc la longueur du tableau.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "project-structure",
      "data-fetching"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "src/pages/[...path].astro rend {Astro.params.path ?? 'home'} comme titre. Un visiteur ouvre /. Que s'affiche-t-il ?",
    "options": [
      "Un 404 car les routes rest exigent un segment",
      "Le texte littéral [...path]",
      "Un titre vide avec une erreur",
      "'home', car le paramètre rest vaut undefined à la racine"
    ],
    "correctIndex": 3,
    "explanation": "Le catch-all correspond à zéro segment à /, laissant params.path indéfini, le repli nul fournit donc 'home'.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Les fichiers existent : src/pages/about.astro (titre 'About us') et src/pages/[page].astro (titre depuis Astro.params.page). Visiter /contact rend :",
    "options": [
      "Le titre About us",
      "La page dynamique avec page = 'contact'",
      "Un 404",
      "Les deux titres concaténés"
    ],
    "correctIndex": 1,
    "explanation": "Aucun contact.astro statique n'existe, la route dynamique [page] correspond donc et reçoit 'contact'.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Un layout rend <title>{title}</title> depuis Props, et une page utilise le layout sans passer title. L'onglet du navigateur montre :",
    "options": [
      "Le nom du fichier du layout",
      "'undefined' comme texte du titre",
      "Le premier titre de la page automatiquement",
      "Un titre vide, car l'expression ne rend rien pour undefined"
    ],
    "correctIndex": 3,
    "explanation": "Les expressions indéfinies se rendent comme un texte vide (et non le mot 'undefined'), l'élément title finit donc vide.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Outer a <div><slot name='content' /></div>. Mid rend <Outer><div slot='content'><slot /></div></Outer>. Une page écrit <Mid>HELLO</Mid>. HELLO apparaît :",
    "options": [
      "À l'intérieur du slot content du div extérieur, enveloppé par le div interne de Mid",
      "Uniquement dans <head>",
      "Nulle part, les slots nommés imbriqués perdent le contenu par défaut",
      "Comme texte de la balise du composant Outer"
    ],
    "correctIndex": 0,
    "explanation": "Le slot par défaut de Mid reçoit HELLO, et Mid place son enveloppe de slot par défaut dans le slot content nommé d'Outer.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Une island React <Price client:load /> avec un prix de 9 $ est rendue côté serveur. Avant le chargement de son JS, un visiteur à connexion lente voit :",
    "options": [
      "Le prix de 9 $ dans le HTML serveur, car le composant se rend d'abord côté serveur",
      "Un trou blanc là où l'island se montera",
      "Un espace réservé d'erreur",
      "Du code source JavaScript comme texte"
    ],
    "correctIndex": 0,
    "explanation": "Les islands sans client:only émettent du vrai HTML depuis le serveur. L'hydratation rend ensuite ce balisage interactif.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Un <Reviews client:visible /> se trouve 3000 px sous la ligne de flottaison d'un long article. Immédiatement après le premier affichage, son état est :",
    "options": [
      "Pas encore hydraté, son JS se charge lorsque l'utilisateur défile près du viewport",
      "Hydraté, car visible n'affecte que le CSS",
      "Hydraté après 3000 ms",
      "En erreur serveur car il est hors écran"
    ],
    "correctIndex": 0,
    "explanation": "client:visible attend la proximité du viewport. Très sous la ligne de flottaison, le JS de l'island n'a pas encore été demandé au premier affichage.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "<ThemePicker client:media='(prefers-color-scheme: dark)' /> chez un visiteur dont le système d'exploitation est en mode clair. Hydratation :",
    "options": [
      "S'exécute immédiatement quelle que soit la media",
      "S'exécute uniquement après un clic de l'utilisateur",
      "Ne s'exécute pas tant que la media query ne correspond pas, jusqu'à ce que le système passe en sombre",
      "S'exécute avec une pénalité de taille de bundle propre au mode clair"
    ],
    "correctIndex": 2,
    "explanation": "La directive hydrate uniquement lorsque sa media query correspond. Le mode clair ne correspond pas à prefers-color-scheme: dark.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Les entrées ont publishedAt 2024-01-01 ('Old'), 2026-05-01 ('Newest'), 2025-01-01 ('Middle'). Le frontmatter trie par ordre décroissant de publishedAt et rend sorted[0].data.title. Qu'est-ce qui s'affiche ?",
    "options": [
      "Old",
      "Middle",
      "Le fichier qui se charge en premier",
      "Newest"
    ],
    "correctIndex": 3,
    "explanation": "L'ordre décroissant des dates place l'entrée de 2026 en premier, l'index 0 est donc 'Newest'.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Une page de détail fait const entry = await getEntry('blog', Astro.params.slug); if (!entry) return Astro.redirect('/blog'); et le slug vaut 'missing'. Les visiteurs SSR obtiennent :",
    "options": [
      "Un crash à la lecture de entry.data",
      "Une réponse de redirection vers /blog, car getEntry s'est résolu en undefined",
      "Une page vide 200",
      "Le dernier article du blog comme repli automatique"
    ],
    "correctIndex": 1,
    "explanation": "getEntry renvoie undefined pour les ids inconnus. Renvoyer Astro.redirect envoie la redirection par requête au lieu de rendre.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "astro-apis"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Un fichier MDX commence par export const year = 2026; et la prose lit 'Copyright {year}'. La page rendue affiche :",
    "options": [
      "Copyright {year} littéralement",
      "Une erreur de build pour les exports dans la prose",
      "Copyright undefined",
      "Copyright 2026"
    ],
    "correctIndex": 3,
    "explanation": "L'export ESM est dans le périmètre du module, le trou d'expression interpole donc 2026 dans le paragraphe.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Une entrée .mdx importe un <Faq client:visible /> Vue et le rend au milieu de l'article via <Content />. Au chargement, la FAQ :",
    "options": [
      "Échoue car le contenu MDX ne peut pas s'hydrater",
      "Se rend côté serveur, puis s'hydrate lorsqu'elle défile dans la vue selon client:visible",
      "S'hydrate de façon avide, les directives sont ignorées en MDX",
      "Se rend comme texte de code échappé"
    ],
    "correctIndex": 1,
    "explanation": "MDX compile en un arbre de composants, les composants de framework importés gardent donc leurs directives client lorsqu'ils sont rendus avec Content.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "client-directives",
      "content-collections"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Le frontmatter récupère un tableau JSON [{t:'A'},{t:'B'},{t:'C'}] et le mappe en éléments <li>{item.t}</li> joints dans une liste. La liste contient :",
    "options": [
      "Les éléments A, B et C dans l'ordre",
      "Uniquement 'A', la récupération s'arrête à un",
      "La chaîne JSON brute dans un élément",
      "Trois éléments vides car .t n'est pas data.t"
    ],
    "correctIndex": 0,
    "explanation": "Les objets JSON simples récupérés sont utilisés directement (contrairement aux entrées de collection), item.t lit donc le champ t de chaque objet.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Promise.all([fetchSlow(), fetchFast()]) se résout dans le frontmatter. L'ordre déstructuré [slowRes, fastRes] est :",
    "options": [
      "Fast en premier, car il a terminé en premier",
      "Aléatoire à chaque exécution",
      "L'ordre d'entrée : slowRes est la réponse du premier fetch même s'il a terminé plus tard",
      "Indéfini, Promise.all supprime les résultats lents"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all préserve l'ordre d'entrée dans son tableau de résultats quelle que soit l'ordre d'achèvement.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "typescript"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Le style scopé de Card.astro définit .card { border: 1px solid; }. Une page a aussi son propre <div class='card'>Outside</div> hors de tout Card. Ce div externe obtient :",
    "options": [
      "La bordure, car les noms de classes sont globaux par nom",
      "Une bordure uniquement en dev",
      "Aucune bordure de la règle de Card, car l'élément n'a pas été écrit dans Card.astro",
      "Une bordure doublée des deux fichiers"
    ],
    "correctIndex": 2,
    "explanation": "Les styles scopés s'attachent uniquement au balisage écrit dans ce composant, les classes de même nom ailleurs ne sont donc pas affectées.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Étant donné <span class:list={[['chip', 'chip-sm'], { active: true, disabled: false }]} />, la classe du span est :",
    "options": [
      "chip chip-sm active",
      "chip chip-sm active disabled",
      "active uniquement",
      "chip-sm active"
    ],
    "correctIndex": 0,
    "explanation": "Les tableaux imbriqués s'aplatissent et les clés d'objet aux valeurs véridiques sont incluses, disabled (false) est donc exclu.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Étant donné <Image src={hero} alt='' widths={[300, 600]} sizes='100vw' /> dans un viewport téléphone de 320 px avec DPR 2, le navigateur choisira très probablement :",
    "options": [
      "Le candidat 300w, car il est premier",
      "Le candidat 600w, car 320 px CSS à DPR 2 exige ~640 px d'image et 600 est le candidat suffisant le plus proche",
      "Le fichier original pleine taille intact",
      "Aucun srcset, sizes désactive la réactivité"
    ],
    "correctIndex": 1,
    "explanation": "Avec sizes=100vw l'emplacement fait 320 px CSS ; à DPR 2 cela veut environ 640 px d'image, le navigateur choisit donc le candidat 600w.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "La configuration met en liste blanche cdn.example.com et le code écrit <Image src='https://cdn.example.com/a.jpg' width={800} height={400} alt='A' />. Le build :",
    "options": [
      "Le rejette car les images distantes sont interdites",
      "L'émet non optimisé avec un avertissement et sans dimensions",
      "Le récupère uniquement dans le navigateur au moment de l'exécution",
      "L'optimise et émet les attributs width=800 height=400 pour éviter le décalage de mise en page"
    ],
    "correctIndex": 3,
    "explanation": "Une image distante en liste blanche avec des dimensions explicites est traitée comme une image locale et réserve la bonne boîte d'aspect.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "configuration"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Sur /list une miniature a transition:name='cover-7' ; sur /item/7 la grande couverture a le même transition:name. Cliquer avec ClientRouter :",
    "options": [
      "Recharge entièrement et ignore les noms",
      "Transforme la miniature en grande couverture via le view-transition-name partagé",
      "Duplique les deux images à l'écran",
      "Masque la couverture jusqu'au survol"
    ],
    "correctIndex": 1,
    "explanation": "Les noms correspondants apparient les éléments sortant et entrant pour que le routeur anime l'un vers l'autre.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "images-and-assets"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Avec ClientRouter installé, un utilisateur clique <a href='https://other.example/page'>. La navigation :",
    "options": [
      "Est interceptée et échangée sur place",
      "Échoue car l'inter-origine est bloquée",
      "Ouvre une modale dans la page",
      "Effectue une navigation complète normale hors du site"
    ],
    "correctIndex": 3,
    "explanation": "Le routeur n'améliore que les liens même origine. Les URL externes retombent sur la navigation standard du navigateur.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "routing"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Configuration : defaultLocale 'en', prefixDefaultLocale false. Sur une page racine /en (currentLocale 'en'), getRelativeLocaleUrl(Astro.currentLocale, 'contact') renvoie :",
    "options": [
      "/en/contact",
      "en/contact comme chemin de fichier relatif",
      "/contact",
      "https://example.com/contact"
    ],
    "correctIndex": 2,
    "explanation": "La locale par défaut est sans préfixe avec cette stratégie, l'URL de contact anglaise est donc simplement /contact.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Un gestionnaire d'action de formulaire renvoie { message: 'Subscribed' } et le code client fait const res = await actions.subscribe(data); if (res.data) show(res.data.message). En cas de succès l'utilisateur voit :",
    "options": [
      "'Subscribed', lu depuis les données du résultat de l'action",
      "Le code source de la fonction gestionnaire",
      "Une bannière vide car data est masquée",
      "Un rechargement complet de page requis pour la lire"
    ],
    "correctIndex": 0,
    "explanation": "Les appels d'action programmatiques se résolvent en { data, error } ; en cas de succès data porte l'objet renvoyé par le gestionnaire.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Un gestionnaire d'action vérifie ctx.locals.user et, n'en trouvant aucun, lève new ActionError({ code: 'UNAUTHORIZED', message: 'Log in first' }). Une page de formulaire inspectant le résultat voit :",
    "options": [
      "Un résultat vide réussi",
      "error.code 'UNAUTHORIZED' avec le message 'Log in first', et la logique de succès du gestionnaire ne s'est jamais exécutée",
      "Un message de bienvenue 200",
      "Uniquement un avertissement dans la console du navigateur"
    ],
    "correctIndex": 1,
    "explanation": "ActionError remonte comme result.error avec son code et son message, laissant la page rendre une invite de connexion.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Code d'endpoint : return Response.json({ error: 'Not found' }, { status: 404 }); Le fetch client vérifie res.status. Il lit :",
    "options": [
      "200, car JSON force le succès",
      "201 créé",
      "404, avec le corps d'erreur JSON toujours analysable",
      "500, car les corps d'erreur deviennent des erreurs serveur"
    ],
    "correctIndex": 2,
    "explanation": "Response.json honore l'option status, les clients reçoivent donc un vrai 404 dont le corps peut toujours être analysé comme JSON.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Un gestionnaire d'endpoint fait const q = new URL(request.url).searchParams.get('q'); pour un appel à /api/search?q=astro. q vaut :",
    "options": [
      "'search'",
      "undefined, les endpoints ne peuvent pas lire les requêtes",
      "La chaîne d'URL complète",
      "'astro', décodé depuis la chaîne de requête"
    ],
    "correctIndex": 3,
    "explanation": "L'URL de la Request porte la requête, searchParams.get('q') renvoie donc 'astro' pour cet appel.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Un middleware définit context.locals.role = 'editor'. Une page rend <p>{Astro.locals.role}</p>. Le visiteur voit :",
    "options": [
      "undefined, les locals sont réservés au middleware",
      "'editor', car les locals définis dans le middleware sont lisibles dans la requête de la page",
      "'role'",
      "Une erreur de build, les locals exigent une base de données"
    ],
    "correctIndex": 1,
    "explanation": "Middleware et gestionnaire partagent le même objet locals par requête, les valeurs définies dans onRequest sont donc disponibles pour la page.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Dans un site à sortie server, une page exporte prerender = true et rend <time>{new Date().toISOString()}</time>. Deux visiteurs à une heure d'intervalle voient :",
    "options": [
      "Leurs propres heures de requête",
      "Des heures à une heure d'intervalle",
      "Aucun élément time",
      "Le même horodatage du moment du build, car cette page a été rendue une fois au build"
    ],
    "correctIndex": 3,
    "explanation": "prerender = true épingle la page à la sortie du build. Son frontmatter s'est exécuté pendant le build, et non à chaque visite.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "PUBLIC_BACKEND_URL=https://old.example est intégré dans un build de production ; l'équipe modifie .env en https://new.example et redéploie sans reconstruire. Le code client appelant import.meta.env.PUBLIC_BACKEND_URL utilise toujours :",
    "options": [
      "https://new.example automatiquement au moment de l'exécution",
      "https://old.example, car les valeurs d'environnement sont intégrées au moment du build et une reconstruction est requise",
      "Une chaîne vide jusqu'au redémarrage des navigateurs des visiteurs",
      "L'environnement de processus courant du serveur par requête"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs d'environnement publiques sont substituées dans le bundle pendant le build. Modifier .env ne prend effet qu'au prochain build.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "La configuration définit site 'https://example.com' et base '/docs', avec l'intégration sitemap. L'emplacement sitemap de /about est :",
    "options": [
      "https://example.com/docs/about/, honorant site et base",
      "https://example.com/about/ ignorant base",
      "/about relatif",
      "https://localhost/docs/about/"
    ],
    "correctIndex": 0,
    "explanation": "Les URL du sitemap sont absolues depuis site et incluent le chemin base configuré où le site est servi.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Un composant bouton déclare Props { variant?: 'primary' | 'secondary' } et une page écrit <Btn variant='danger' />. astro check signale :",
    "options": [
      "Rien jusqu'à l'exécution",
      "Uniquement une erreur CSS",
      "Une erreur de type : 'danger' n'est pas assignable à 'primary' | 'secondary' pour variant",
      "Il corrige automatiquement danger en primary"
    ],
    "correctIndex": 2,
    "explanation": "Les types de props en union littérale sont vérifiés aux sites d'utilisation, une chaîne hors union fait donc échouer astro check.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Les Props du layout déclarent { title: string } (requis) et une page passe title={123}. Que se passe-t-il sous astro check ?",
    "options": [
      "123 est converti en chaîne silencieusement et passe",
      "title devient optionnel automatiquement",
      "Une erreur de type, car number n'est pas assignable à la prop string",
      "Le layout rend 123 sans diagnostic nulle part"
    ],
    "correctIndex": 2,
    "explanation": "Les props string requises rejettent les nombres au moment du check, attrapant l'erreur avant que le rendu d'exécution ne convertisse quoi que ce soit.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "layouts"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Après un astro build réussi, un développeur exécute npm run preview et ouvre /about. Le serveur :",
    "options": [
      "Sert la page /about construite depuis la sortie dist/ localement",
      "Démarre astro dev avec HMR à la place",
      "Téléverse dist/ vers l'hôte",
      "Reconstruit depuis src/ à chaque requête"
    ],
    "correctIndex": 0,
    "explanation": "preview sert le dossier de sortie de production pour vérifier exactement ce qui sera déployé.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Un projet utilise adapter: vercel() avec output 'server'. Déployer signifie que les pages et endpoints au moment de la requête s'exécutent comme :",
    "options": [
      "Des fichiers statiques uniquement ; l'adaptateur est ignoré",
      "Des fonctions serverless/edge créées par l'adaptateur pour le rendu à la demande",
      "Un serveur de dev sur la machine du visiteur",
      "Des workers Astro côté client"
    ],
    "correctIndex": 1,
    "explanation": "Les adaptateurs de plateforme empaquettent le rendu à la demande dans le runtime de fonctions de cette plateforme tandis que la sortie pré-rendue reste statique.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Une page passe une prop objet Date non sérialisable à une island React hydratée qui attend appeler date.getFullYear(). L'island reçoit :",
    "options": [
      "La même instance Date du serveur",
      "Une poignée de base de données côté serveur",
      "Une fonction qui recrée la Date à la demande",
      "Pas une Date fonctionnelle (les props doivent être sérialisables), l'island casse donc ou avertit au lieu d'appeler des méthodes sur une vraie Date"
    ],
    "correctIndex": 3,
    "explanation": "Les props d'island franchissent une frontière de sérialisation vers le navigateur. Les objets riches comme les instances Date ne la survivent pas intacts, passez donc des chaînes ou des horodatages et reconstruisez côté client.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Le bouton d'un widget <Chat client:idle /> est tapé immédiatement sur une page lente et occupée avant l'hydratation idle. L'expérience probable est :",
    "options": [
      "Une réponse instantanée, idle signifie préchargée",
      "Le tap ne fait rien pour l'instant car l'island n'est pas hydratée ; elle devient interactive pendant une période idle ultérieure",
      "Un rechargement complet de page",
      "Le serveur rend une session de chat instantanément"
    ],
    "correctIndex": 1,
    "explanation": "client:idle reporte délibérément l'hydratation pour les widgets non critiques, échangeant une interactivité immédiate contre un chargement initial plus léger.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "<Map client:only='vue' /> est utilisé pour une bibliothèque de cartographie uniquement navigateur dépendant de window. Le HTML initial contient :",
    "options": [
      "Des tuiles de carte entièrement rendues depuis le serveur",
      "La carte plus les contrôles hydratés",
      "Du contenu HTML statique de repli depuis le SSR Vue",
      "Aucun HTML de carte, car client:only saute le rendu serveur et Vue le monte entièrement dans le navigateur"
    ],
    "correctIndex": 3,
    "explanation": "client:only réserve le rendu au client, ce qui est exactement juste pour les widgets dépendant de window et faux pour le contenu critique pour le SEO.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Une entrée de blog omet le champ requis du schéma title: z.string(). Construction du site :",
    "options": [
      "Remplace title par le nom de fichier par défaut",
      "Omet silencieusement l'entrée sans erreur",
      "Échoue à la validation du contenu, rapportant quelle entrée et quel champ sont invalides",
      "Définit title à null et rend 'null'"
    ],
    "correctIndex": 2,
    "explanation": "Les champs requis sans valeurs par défaut sont validés pour chaque entrée. Un title manquant est une erreur de schéma au moment du build nommant l'entrée.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Le loader glob base './src/content/blog' charge '2024/hello.md' au premier niveau avec le motif '**/*.md'. Son id d'entrée généré est :",
    "options": [
      "'2024/hello', incluant le chemin de dossier imbriqué relatif à la base",
      "'hello' uniquement, dossiers ignorés",
      "'src/content/blog/2024/hello.md'",
      "Un UUID aléatoire par build"
    ],
    "correctIndex": 0,
    "explanation": "Les ids glob par défaut préservent le chemin relatif à la base du loader (moins l'extension), les fichiers imbriqués gardent donc leur préfixe de dossier.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "project-structure"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Une entrée .mdx rendue avec <Content /> importe Signoff.astro et place <Signoff /> deux fois. La page rendue montre :",
    "options": [
      "Deux blocs Signoff rendus, car les utilisations de composants MDX se compilent normalement",
      "Un bloc, les doublons sont dédupliqués",
      "Le texte échappé <Signoff /> deux fois",
      "Une erreur de build, .astro ne peut pas être utilisé en MDX"
    ],
    "correctIndex": 0,
    "explanation": "MDX traite le contenu comme un arbre de composants, les composants Astro importés se rendent donc partout où ils sont placés dans l'entrée.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "components",
      "content-collections"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Frontmatter de build : const res = await fetch(cms); if (!res.ok) throw new Error('CMS failed'); puis utilise res.json(). Le CMS renvoie 500 pendant le déploiement. Résultat :",
    "options": [
      "Le build réussit avec un contenu vide",
      "Les visiteurs voient une ancienne page en cache",
      "Le build astro échoue avec 'CMS failed' et rien de nouveau n'est publié",
      "Le navigateur réessaie le CMS par visiteur"
    ],
    "correctIndex": 2,
    "explanation": "fetch se résout sur un HTTP 500, la vérification explicite ok lève donc. Une exception non interceptée avorte le build avant l'expédition d'une sortie cassée.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Étant donné\n\n```\nconst theme = 'dark';\n```\n\net <script define:vars={{ theme }}>console.log(theme);</script>, la console du navigateur affiche :",
    "options": [
      "undefined, define:vars ne sert qu'aux styles",
      "L'objet frontmatter entier",
      "Une erreur de référence, theme n'existe que côté serveur",
      "'dark', injectée comme variable par Astro dans le script"
    ],
    "correctIndex": 3,
    "explanation": "define:vars sur les scripts émet des déclarations des valeurs sérialisées, theme vaut donc 'dark' dans le périmètre du script du navigateur.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Étant donné <Picture src={hero} formats={['webp']} /> visité dans un navigateur sans prise en charge WebP, le navigateur affiche :",
    "options": [
      "Une icône d'image cassée",
      "L'image de repli au format original depuis l'élément picture généré",
      "Rien, les formats non pris en charge suppriment l'image",
      "Une conversion AVIF faite à la volée"
    ],
    "correctIndex": 1,
    "explanation": "Le picture généré garde l'image originale comme source de repli, les formats non pris en charge dégradent donc vers l'image de base plutôt que de casser.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Une island badge de panier (état 3) se trouve dans un en-tête transition:persist. L'utilisateur recharge la page en dur (F5). Le badge affiche maintenant :",
    "options": [
      "3, persisté aussi à travers les rechargements",
      "Une erreur, persist interdit les rechargements",
      "Rien jusqu'à la reconnexion WebSocket",
      "La valeur initiale rendue côté serveur du nouveau document, car persist ne survit qu'aux navigations du routeur côté client"
    ],
    "correctIndex": 3,
    "explanation": "transition:persist transporte le DOM à travers les navigations interceptées dans une session de document. Un vrai rechargement démarre un document frais et un état d'island frais.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "islands-and-hydration"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Le fallback i18n mappe fr vers en, et /fr/pricing n'a pas de page française tandis que /pricing (anglais) existe. Visiter /fr/pricing :",
    "options": [
      "Renvoie 404 car la page française est manquante",
      "Sert la page de tarification anglaise à l'URL /fr/pricing via le fallback",
      "Redirige définitivement vers /pricing",
      "Traduit automatiquement la page anglaise"
    ],
    "correctIndex": 1,
    "explanation": "Le fallback sert le contenu de la locale de secours à la place, l'URL française rend donc la page anglaise au lieu d'un 404.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Une zone de recherche a besoin de résultats GET mis en cache auxquels d'autres pages font des liens (URL de style /?q=astro), tandis qu'un formulaire de paiement mute des commandes. Choisir :",
    "options": [
      "Un endpoint pour les requêtes de recherche, une action serveur pour la mutation de commande",
      "Des actions pour les deux, les liens ne peuvent pas pointer vers des actions",
      "Des endpoints pour les deux, les actions ne peuvent pas valider",
      "Ni l'un ni l'autre ; les deux doivent être des fetchs clients vers des API publiques"
    ],
    "correctIndex": 0,
    "explanation": "Les lectures partageables et mises en cache appartiennent aux endpoints ou pages ; les soumissions modifiant l'état avec validation typée appartiennent aux actions.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "endpoints"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "La sortie du site est 'server' avec un adaptateur Node. La route /feed.xml.ts a prerender = true, tandis que /account a prerender = false. Au moment de l'exécution :",
    "options": [
      "Les deux se rendent par requête de façon identique",
      "Aucun n'est servi sans navigateur",
      "Le flux est servi depuis la sortie du moment du build tandis que /account se rend à la demande par requête",
      "Le flux se rend par requête et /account est statique"
    ],
    "correctIndex": 2,
    "explanation": "prerender est par route : le flux a été généré au build, et la page compte exécute le frontmatter fraîchement pour chaque requête authentifiée.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "endpoints"
    ]
  }
];
