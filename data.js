/**
 * EcoChallenge — Jeu de données fictives initiales
 * Toutes les données ci-dessous sont simulées côté navigateur pour la démonstration.
 */
(function (global) {
  'use strict';

  var CATEGORIES = [
    {
      id: 'energie',
      nom: 'Énergie',
      description: 'Réduire la consommation électrique, le chauffage excessif et la pollution numérique.',
      couleur: 'energie',
      icone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" fill="currentColor"/></svg>'
    },
    {
      id: 'eau',
      nom: 'Eau',
      description: 'Préserver la ressource en eau grâce à des gestes simples à la maison et sur le campus.',
      couleur: 'eau',
      icone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5C12 2.5 5 10.2 5 14.8A7 7 0 0 0 19 14.8C19 10.2 12 2.5 12 2.5Z" fill="currentColor"/></svg>'
    },
    {
      id: 'mobilite',
      nom: 'Mobilité',
      description: 'Privilégier la marche, le vélo, le covoiturage et les transports collectifs.',
      couleur: 'mobilite',
      icone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm14 0a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm-9-2 2-5h3l2 5M9 10h4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'
    },
    {
      id: 'dechets',
      nom: 'Déchets',
      description: 'Limiter les emballages jetables, trier correctement, composter et réparer.',
      couleur: 'dechets',
      icone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l3-4h4l3 4M5 10l-2 4 4 4M19 10l2 4-4 4M9 19h6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'
    },
    {
      id: 'consommation',
      nom: 'Consommation',
      description: 'Adopter une alimentation plus durable, acheter local et favoriser la seconde main.',
      couleur: 'consommation',
      icone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7Zm3 0V5a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'
    }
  ];

  var GLOBAL_STATS_SIMULES = [
    {
      id: 'stat-defis',
      valeur: '1 420',
      label: 'Défis relevés (simulation)',
      detail: 'Cumul fictif de la communauté étudiante'
    },
    {
      id: 'stat-participants',
      valeur: '285',
      label: 'Participants actifs (simulation)',
      detail: 'Profils fictifs de démonstration'
    },
    {
      id: 'stat-co2',
      valeur: '3 180 kg',
      label: 'CO₂ fictif économisé',
      detail: 'Estimation pédagogique indicative'
    },
    {
      id: 'stat-themes',
      valeur: '5 domaines',
      label: 'Actions du quotidien',
      detail: 'Énergie, eau, mobilité, déchets, consommation'
    }
  ];

  var DEFIS = [
    {
      id: 'defi-01',
      titre: 'Zéro veille électrique pendant 7 jours',
      categorie: 'energie',
      difficulte: 'Facile',
      points: 40,
      dureeJours: 7,
      dureeLabel: '7 jours',
      featured: true,
      resume: 'Coupez complètement les multiprises (TV, PC, console, chargeurs) chaque soir avant de dormir.',
      consignes: [
        'Identifiez les appareils qui restent en veille dans votre chambre ou salon.',
        'Branchez-les sur une multiprise à interrupteur accessible.',
        'Éteignez l’interrupteur chaque soir pendant une semaine complète.'
      ],
      impactEstime: '~1,8 kWh fictifs économisés sur la semaine'
    },
    {
      id: 'defi-02',
      titre: 'Nettoyage de boîte mail et cloud',
      categorie: 'energie',
      difficulte: 'Facile',
      points: 35,
      dureeJours: 1,
      dureeLabel: '1 jour',
      featured: false,
      resume: 'Supprimez au moins 200 e-mails obsolètes, pièces jointes lourdes et doublons dans votre espace cloud.',
      consignes: [
        'Filtrez votre messagerie par taille (> 5 Mo) et par newsletters non lues.',
        'Désabonnez-vous de 5 listes de diffusion inutiles.',
        'Videz la corbeille de votre boîte mail et de votre espace cloud.'
      ],
      impactEstime: '~1,2 kg CO₂e fictifs évités en stockage serveur'
    },
    {
      id: 'defi-03',
      titre: 'Lavage à froid pendant 2 semaines',
      categorie: 'energie',
      difficulte: 'Moyen',
      points: 60,
      dureeJours: 14,
      dureeLabel: '14 jours',
      featured: false,
      resume: 'Programmez toutes vos lessives à 30 °C ou à froid et privilégiez le séchage à l’air libre.',
      consignes: [
        'Sélectionnez le cycle 30 °C ou Eco pour chaque machine de linge courant.',
        'Attendez que le tambour soit plein avant de lancer un cycle.',
        'Étendez votre linge naturellement au lieu d’utiliser un sèche-linge.'
      ],
      impactEstime: '~40 % d’énergie consommée en moins par lavage (simulation)'
    },
    {
      id: 'defi-04',
      titre: 'Semaine lumière naturelle et mode sombre',
      categorie: 'energie',
      difficulte: 'Moyen',
      points: 55,
      dureeJours: 7,
      dureeLabel: '7 jours',
      featured: false,
      resume: 'Optimisez votre poste de travail près d’une fenêtre et réduisez la luminosité de vos écrans.',
      consignes: [
        'Travaillez en profitant au maximum de la lumière du jour sans allumer les lampes.',
        'Réglez la luminosité de vos écrans à 60 % et activez la mise en veille rapide (5 min).',
        'Éteignez systématiquement l’éclairage en quittant une pièce.'
      ],
      impactEstime: '~2,4 kWh fictifs économisés sur le poste d’étude'
    },
    {
      id: 'defi-05',
      titre: 'Douche chrono de 5 minutes',
      categorie: 'eau',
      difficulte: 'Facile',
      points: 40,
      dureeJours: 7,
      dureeLabel: '7 jours',
      featured: true,
      resume: 'Réduisez le temps sous la douche à 5 minutes maximum et coupez l’eau pendant le savonnage.',
      consignes: [
        'Lancez une chanson de 4 à 5 minutes ou un minuteur avant d’entrer sous la douche.',
        'Coupez le mitigeur pendant le savonnage et le shampoing.',
        'Notez votre régularité sur 7 jours consécutifs.'
      ],
      impactEstime: '~280 litres d’eau fictifs préservés sur la semaine'
    },
    {
      id: 'defi-06',
      titre: 'Zéro fuite et récupération d’eau froide',
      categorie: 'eau',
      difficulte: 'Moyen',
      points: 65,
      dureeJours: 10,
      dureeLabel: '10 jours',
      featured: false,
      resume: 'Récupérez l’eau froide qui coule en attendant l’eau chaude et utilisez-la pour les plantes ou le ménage.',
      consignes: [
        'Placez une carafe ou un petit seau sous le robinet avant qu’il ne chauffe.',
        'Inspectez les robinets et la chasse d’eau pour vérifier l’absence de goutte-à-goutte.',
        'Réutilisez l’eau collectée pour arroser les plantes ou nettoyer les sols.'
      ],
      impactEstime: '~45 litres d’eau réutilisés (estimation simulée)'
    },
    {
      id: 'defi-07',
      titre: 'Vaisselle raisonnée sans filet continu',
      categorie: 'eau',
      difficulte: 'Facile',
      points: 35,
      dureeJours: 5,
      dureeLabel: '5 jours',
      featured: false,
      resume: 'Faites la vaisselle en deux bacs (lavage et rinçage) au lieu de laisser couler le robinet en continu.',
      consignes: [
        'Rassemblez la vaisselle et essuyez les restes avant de mouiller.',
        'Utilisez une bassine d’eau savonneuse tiède pour laver l’ensemble.',
        'Rincez rapidement à l’eau claire en fin de session.'
      ],
      impactEstime: '~120 litres d’eau économisés en 5 jours (simulation)'
    },
    {
      id: 'defi-08',
      titre: 'Une semaine 100 % mobilité douce',
      categorie: 'mobilite',
      difficulte: 'Avancé',
      points: 100,
      dureeJours: 7,
      dureeLabel: '7 jours',
      featured: true,
      resume: 'Effectuez tous vos trajets quotidiens (campus, courses, loisirs) à pied, à vélo ou en transport en commun.',
      consignes: [
        'Planifiez vos horaires de bus, train ou itinéraires cyclables la veille.',
        'Marchez pour tous les trajets de moins de 2 km.',
        'Enregistrez vos déplacements effectués sans voiture individuelle.'
      ],
      impactEstime: '~14 kg de CO₂ fictifs évités'
    },
    {
      id: 'defi-09',
      titre: 'Covoiturage campus pendant 14 jours',
      categorie: 'mobilite',
      difficulte: 'Moyen',
      points: 75,
      dureeJours: 14,
      dureeLabel: '14 jours',
      featured: false,
      resume: 'Partagez au moins 4 trajets domicile-campus avec d’autres étudiants ou collègues.',
      consignes: [
        'Proposez ou rejoignez un trajet partagé sur votre groupe de classe ou quartier.',
        'Fixez un point de rendez-vous commun et ponctuel.',
        'Réduisez de moitié le nombre de véhicules utilisés pour le même trajet.'
      ],
      impactEstime: '~9 kg de CO₂ fictifs économisés'
    },
    {
      id: 'defi-10',
      titre: 'Journée sans voiture individuelle',
      categorie: 'mobilite',
      difficulte: 'Facile',
      points: 30,
      dureeJours: 1,
      dureeLabel: '1 jour',
      featured: false,
      resume: 'Testez une journée complète sans utiliser ni voiture ni moto thermique.',
      consignes: [
        'Choisissez une journée chargée ou ordinaire de votre semaine.',
        'Combinez marche active et transport collectif pour vos déplacements.',
        'Observez le temps gagné ou le budget carburant économisé.'
      ],
      impactEstime: '~2,5 kg de CO₂ fictifs évités sur la journée'
    },
    {
      id: 'defi-11',
      titre: 'Kit zéro plastique jetable pendant 10 jours',
      categorie: 'dechets',
      difficulte: 'Moyen',
      points: 70,
      dureeJours: 10,
      dureeLabel: '10 jours',
      featured: true,
      resume: 'Remplacez systématiquement bouteilles, gobelets, couverts et sacs jetables par des alternatives réutilisables.',
      consignes: [
        'Préparez votre kit quotidien : gourde, tote-bag et boîte repas ou mug réutilisable.',
        'Refusez les sacs et couverts en plastique à usage unique lors de vos achats.',
        'Tenez bon pendant 10 jours sans aucun achat d’emballage jetable de boisson.'
      ],
      impactEstime: '~15 emballages plastiques évités (simulation)'
    },
    {
      id: 'defi-12',
      titre: 'Tri sélectif rigoureux et biodéchets',
      categorie: 'dechets',
      difficulte: 'Moyen',
      points: 60,
      dureeJours: 14,
      dureeLabel: '14 jours',
      featured: false,
      resume: 'Mettez en place deux points de tri dédiés (recyclables propres et déchets organiques/compost).',
      consignes: [
        'Vérifiez les consignes de tri de votre commune (papier, carton, verre, plastique, métal).',
        'Séparez les épluchures et restes végétaux pour un compost ou bac dédié.',
        'Aplatissez vos cartons avant dépôt pour réduire le volume des bacs.'
      ],
      impactEstime: '~4 kg de déchets valorisés (simulation)'
    },
    {
      id: 'defi-13',
      titre: 'Opération réparation : sauver 2 objets',
      categorie: 'dechets',
      difficulte: 'Avancé',
      points: 95,
      dureeJours: 21,
      dureeLabel: '21 jours',
      featured: false,
      resume: 'Réparez, recousez ou faites réparer deux objets du quotidien au lieu de les jeter et racheter neuf.',
      consignes: [
        'Sélectionnez deux objets abîmés (vêtement, sac, petit appareil, vélo).',
        'Consultez un tutoriel de réparation ou sollicitez un atelier associatif.',
        'Prolongez leur durée d’usage plutôt que de remplacer par du neuf.'
      ],
      impactEstime: '~12 kg de CO₂e fictifs évités en fabrication'
    },
    {
      id: 'defi-14',
      titre: 'Stop publicité papier & impressions inutiles',
      categorie: 'dechets',
      difficulte: 'Facile',
      points: 30,
      dureeJours: 3,
      dureeLabel: '3 jours',
      featured: false,
      resume: 'Passez vos supports de cours au numérique raisonné ou imprimez uniquement en recto-verso brouillon.',
      consignes: [
        'Apposez une étiquette « Stop Pub » si vous recevez des prospectus non lus.',
        'Configurez votre imprimante en recto-verso et niveau d’encre économique par défaut.',
        'Réutilisez le verso des feuilles déjà imprimées comme papier brouillon.'
      ],
      impactEstime: '~80 feuilles de papier économisées (simulation)'
    },
    {
      id: 'defi-15',
      titre: 'Semaine repas végétariens et anti-gaspi',
      categorie: 'consommation',
      difficulte: 'Moyen',
      points: 75,
      dureeJours: 7,
      dureeLabel: '7 jours',
      featured: true,
      resume: 'Cuisinez au moins 5 repas végétariens de saison et planifiez vos menus pour ne jeter aucun reste.',
      consignes: [
        'Établissez votre menu de la semaine avant de faire les courses.',
        'Intégrez légumineuses et légumes locaux de saison dans 5 repas.',
        'Transformez les restes du soir en lunchbox du lendemain.'
      ],
      impactEstime: '~8,5 kg de CO₂e fictifs évités'
    },
    {
      id: 'defi-16',
      titre: 'Mois sans achat impulsif (hors essentiel)',
      categorie: 'consommation',
      difficulte: 'Avancé',
      points: 120,
      dureeJours: 30,
      dureeLabel: '30 jours',
      featured: false,
      resume: 'Appliquez la règle des 72 heures de réflexion avant tout achat non alimentaire ou vestimentaire.',
      consignes: [
        'Notez toute envie d’achat dans une liste d’attente au lieu de payer immédiatement.',
        'Attendez 72 heures et vérifiez si le besoin est toujours réel.',
        'Privilégiez le prêt ou la seconde main si l’achat reste indispensable.'
      ],
      impactEstime: '~20 kg de CO₂e fictifs évités sur le mois'
    },
    {
      id: 'defi-17',
      titre: 'Courses en vrac et produits locaux',
      categorie: 'consommation',
      difficulte: 'Moyen',
      points: 65,
      dureeJours: 14,
      dureeLabel: '14 jours',
      featured: false,
      resume: 'Achetez vos denrées sèches (pâtes, riz, légumineuses, fruits secs) avec vos propres bocaux ou sacs en tissu.',
      consignes: [
        'Préparez 3 à 4 contenants propres et légers avant d’aller au marché ou en épicerie.',
        'Privilégiez des produits cultivés ou fabriqués localement.',
        'Comparez la quantité d’emballages évités à la fin des deux semaines.'
      ],
      impactEstime: '~1,5 kg d’emballages évités (simulation)'
    },
    {
      id: 'defi-18',
      titre: 'Défi seconde main pour un équipement',
      categorie: 'consommation',
      difficulte: 'Facile',
      points: 45,
      dureeJours: 7,
      dureeLabel: '7 jours',
      featured: false,
      resume: 'Pour votre prochain besoin (livre, accessoire informatique, meuble ou vêtement), passez par le réemploi.',
      consignes: [
        'Consultez les plateformes d’occasion, ressourceries ou bourses étudiantes.',
        'Vérifiez l’état et la réparabilité de l’article choisi.',
        'Donnez ou revendez un objet que vous n’utilisez plus en parallèle.'
      ],
      impactEstime: '~6 kg de CO₂e fictifs économisés'
    }
  ];

  var BADGES = [
    {
      id: 'badge-graine',
      nom: 'Graine d’action',
      seuilPoints: 50,
      description: 'Premier palier franchi : 50 points cumulés sur des gestes concrets.',
      niveau: 'Bronze'
    },
    {
      id: 'badge-pousse',
      nom: 'Jeune pousse',
      seuilPoints: 150,
      description: 'Régularité confirmée avec au moins 150 points acquis.',
      niveau: 'Argent'
    },
    {
      id: 'badge-gardien',
      nom: 'Gardien du quotidien',
      seuilPoints: 300,
      description: 'Engagement solide : 300 points cumulés dans les défis écologiques.',
      niveau: 'Or'
    },
    {
      id: 'badge-ambassadeur',
      nom: 'Ambassadeur vert',
      seuilPoints: 500,
      description: 'Impact remarquable avec 500 points et des défis variés.',
      niveau: 'Platine'
    },
    {
      id: 'badge-pionnier',
      nom: 'Pionnier durable',
      seuilPoints: 800,
      description: 'Excellence écologique : 800 points dépassés sur le parcours.',
      niveau: 'Diamant'
    }
  ];

  var PARTICIPANTS_FICTIFS = [
    { id: 'p-1', nom: 'Yasmine Ben Salem', filiere: 'Génie Logiciel (simulé)', points: 420, defisTermines: 7, categorieFavorite: 'mobilite' },
    { id: 'p-2', nom: 'Mehdi Trabelsi', filiere: 'Génie Électrique (simulé)', points: 345, defisTermines: 6, categorieFavorite: 'energie' },
    { id: 'p-3', nom: 'Sarra Khelifi', filiere: 'Architecture (simulé)', points: 280, defisTermines: 5, categorieFavorite: 'dechets' },
    { id: 'p-4', nom: 'Amine Gharbi', filiere: 'Génie Mécanique (simulé)', points: 215, defisTermines: 4, categorieFavorite: 'consommation' },
    { id: 'p-5', nom: 'Nour Haddad', filiere: 'Informatique (simulé)', points: 170, defisTermines: 3, categorieFavorite: 'eau' },
    { id: 'p-6', nom: 'Karim Mansouri', filiere: 'Télécoms (simulé)', points: 125, defisTermines: 2, categorieFavorite: 'energie' },
    { id: 'p-7', nom: 'Ines Bouazizi', filiere: 'Data Science (simulé)', points: 95, defisTermines: 2, categorieFavorite: 'dechets' },
    { id: 'p-8', nom: 'Omar Jaziri', filiere: 'Électromécanique (simulé)', points: 55, defisTermines: 1, categorieFavorite: 'eau' }
  ];

  var CONSEILS = [
    {
      id: 'cons-1',
      categorie: 'energie',
      titre: 'Éliminer les consommations fantômes',
      tempsLecture: '2 min',
      contenu: 'Les appareils en veille représentent jusqu’à 10 % de la facture électrique d’un foyer. Utiliser une multiprise à interrupteur permet de couper box TV, console et écrans en un seul geste chaque soir.',
      astuce: 'Débranchez les chargeurs dès que la batterie atteint 100 %.'
    },
    {
      id: 'cons-2',
      categorie: 'energie',
      titre: 'Alléger son empreinte numérique',
      tempsLecture: '2 min',
      contenu: 'Chaque e-mail stocké avec de lourdes pièces jointes mobilise des serveurs refroidis en permanence. Privilégiez les liens temporaires pour les gros fichiers et faites le tri trimestriellement.',
      astuce: 'Regardez les vidéos en 720p sur mobile plutôt qu’en 4K.'
    },
    {
      id: 'cons-3',
      categorie: 'eau',
      titre: 'Installer un mousseur hydro-économe',
      tempsLecture: '2 min',
      contenu: 'Un simple mousseur vissé au bout du robinet mélange de l’air à l’eau et réduit le débit de 30 à 50 % sans perte de confort pour le lavage des mains ou de la vaisselle.',
      astuce: 'Un robinet qui goutte gaspille jusqu’à 120 litres par jour.'
    },
    {
      id: 'cons-4',
      categorie: 'eau',
      titre: 'Arroser au bon moment',
      tempsLecture: '1 min',
      contenu: 'Arroser ses plantes tôt le matin ou en fin de journée limite fortement l’évaporation. Récupérer l’eau de rinçage des légumes est un réflexe simple et gratuit.',
      astuce: 'Paillez la terre des jardinières pour conserver l’humidité.'
    },
    {
      id: 'cons-5',
      categorie: 'mobilite',
      titre: 'Optimiser les petits trajets urbains',
      tempsLecture: '2 min',
      contenu: 'En ville, un moteur consomme et pollue davantage sur les deux premiers kilomètres lorsqu’il est encore froid. Sur moins de 2 km, la marche ou le vélo sont souvent tout aussi rapides.',
      astuce: 'Regroupez plusieurs courses sur un seul déplacement.'
    },
    {
      id: 'cons-6',
      categorie: 'mobilite',
      titre: 'Adopter l’éco-conduite et le covoiturage',
      tempsLecture: '2 min',
      contenu: 'Lorsque la voiture reste indispensable, passer les rapports tôt, vérifier la pression des pneus et partager son trajet avec des étudiants réduit immédiatement les émissions par personne.',
      astuce: 'Baisser sa vitesse de 10 km/h sur voie rapide économise jusqu’à 15 % de carburant.'
    },
    {
      id: 'cons-7',
      categorie: 'dechets',
      titre: 'La règle des 5 R : Refuser d’abord',
      tempsLecture: '2 min',
      contenu: 'Le meilleur déchet est celui qu’on ne produit pas. Avant même de trier ou recycler, refuser les objets promotionnels gratuits, gobelets jetables et sacs superflus allège nettement la poubelle.',
      astuce: 'Gardez toujours un sac pliable dans votre sac à dos.'
    },
    {
      id: 'cons-8',
      categorie: 'dechets',
      titre: 'Valoriser ses biodéchets',
      tempsLecture: '2 min',
      contenu: 'Les épluchures et restes alimentaires représentent près d’un tiers des ordures ménagères. Les orienter vers un compost partagé transforme un déchet humide en engrais naturel.',
      astuce: 'Évitez de mettre les restes de viande ou produits laitiers dans un compost domestique.'
    },
    {
      id: 'cons-9',
      categorie: 'consommation',
      titre: 'Privilégier le local et la saisonnalité',
      tempsLecture: '2 min',
      contenu: 'Un fruit ou légume cultivé localement et de saison nécessite moins de serres chauffées et moins de transport réfrigéré longue distance, tout en offrant une meilleure qualité gustative.',
      astuce: 'Consultez un calendrier des fruits et légumes de saison avant le marché.'
    },
    {
      id: 'cons-10',
      categorie: 'consommation',
      titre: 'Allonger la durée de vie de l’électronique',
      tempsLecture: '2 min',
      contenu: 'La majeure partie de l’impact écologique d’un smartphone ou d’un ordinateur provient de sa fabrication. Le protéger, remplacer sa batterie ou choisir du reconditionné divise fortement son empreinte.',
      astuce: 'Attendez au moins 4 ans avant de renouveler un appareil fonctionnel.'
    }
  ];

  var QUIZ_QUESTIONS = [
    {
      id: 'q-1',
      categorie: 'energie',
      question: 'Quelle action réduit le plus efficacement la consommation électrique d’un lave-linge ?',
      options: [
        'Laver à 30 °C ou à froid avec un tambour plein',
        'Utiliser le programme prélavage à 60 °C',
        'Lancer de petites machines tous les jours',
        'Augmenter la vitesse d’essorage à vide'
      ],
      correctIndex: 0,
      explication: 'Chauffer l’eau représente environ 80 % de l’électricité d’un cycle de lavage. Laver à 30 °C tambour plein réduit nettement la consommation.'
    },
    {
      id: 'q-2',
      categorie: 'eau',
      question: 'Combien d’eau peut-on économiser en moyenne en installant un mousseur sur un robinet ?',
      options: [
        'Environ 5 %',
        'Entre 30 % et 50 %',
        'Exactement 90 %',
        'Aucune économie, c’est uniquement esthétique'
      ],
      correctIndex: 1,
      explication: 'Un mousseur injecte de l’air dans le jet, maintenant la pression perçue tout en réduisant le débit de 30 à 50 %.'
    },
    {
      id: 'q-3',
      categorie: 'mobilite',
      question: 'Pour un trajet urbain de 1,5 km, pourquoi la voiture est-elle particulièrement polluante ?',
      options: [
        'Parce que les pneus s’usent deux fois plus vite',
        'Parce qu’un moteur froid consomme et émet nettement plus sur les premiers kilomètres',
        'Parce que la climatisation s’allume automatiquement',
        'Ce n’est pas le cas, les courts trajets consomment moins proportionnellement'
      ],
      correctIndex: 1,
      explication: 'Sur les premiers kilomètres, le moteur et le pot catalytique n’ont pas atteint leur température optimale, ce qui augmente surconsommation et rejets.'
    },
    {
      id: 'q-4',
      categorie: 'dechets',
      question: 'Dans la démarche « zéro déchet », quelle est la première étape prioritaire ?',
      options: [
        'Incinérer les emballages',
        'Refuser et réduire ce qui est superflu avant de recycler',
        'Acheter des sacs poubelles plus grands',
        'Tout mélanger dans le bac de recyclage'
      ],
      correctIndex: 1,
      explication: 'Le recyclage demande encore de l’énergie et des transports. Refuser les emballages inutiles et réutiliser restent les leviers prioritaires.'
    },
    {
      id: 'q-5',
      categorie: 'consommation',
      question: 'Où se situe la plus grande part de l’empreinte carbone d’un smartphone ?',
      options: [
        'Lors de sa recharge électrique quotidienne',
        'Lors de l’envoi de SMS',
        'Lors de sa fabrication (extraction des métaux et assemblage)',
        'Dans son emballage en carton'
      ],
      correctIndex: 2,
      explication: 'Environ 70 à 80 % de l’impact environnemental d’un appareil numérique vient de sa phase de fabrication. Le garder plus longtemps ou acheter reconditionné est décisif.'
    }
  ];

  // État initial de démonstration (chargé uniquement si LocalStorage est encore vierge)
  var DEMO_INITIAL_PARCOURS = {
    'defi-01': { statut: 'termine', dateMaj: '2026-11-22' },
    'defi-05': { statut: 'termine', dateMaj: '2026-11-25' },
    'defi-11': { statut: 'en_cours', dateMaj: '2026-11-28' },
    'defi-15': { statut: 'en_cours', dateMaj: '2026-11-29' },
    'defi-08': { statut: 'abandonne', dateMaj: '2026-11-26' }
  };

  global.EcoData = {
    CATEGORIES: CATEGORIES,
    GLOBAL_STATS_SIMULES: GLOBAL_STATS_SIMULES,
    DEFIS: DEFIS,
    BADGES: BADGES,
    PARTICIPANTS_FICTIFS: PARTICIPANTS_FICTIFS,
    CONSEILS: CONSEILS,
    QUIZ_QUESTIONS: QUIZ_QUESTIONS,
    DEMO_INITIAL_PARCOURS: DEMO_INITIAL_PARCOURS,
    OBJECTIF_POINTS_MAX: 800
  };
})(window);
