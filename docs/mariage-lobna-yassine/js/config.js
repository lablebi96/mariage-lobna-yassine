/* ==========================================================================
   config.js — LE SEUL FICHIER À MODIFIER POUR REMPLIR LE SITE
   --------------------------------------------------------------------------
   Tout le contenu de la page se trouve ici. Ne touchez ni au HTML, ni au CSS,
   ni à main.js : remplacez simplement les valeurs entre guillemets ci-dessous.

   Règles :
   - Laisser une valeur VIDE ("") masque proprement l'élément correspondant.
     Rien ne casse, rien n'affiche « undefined ».
   - Les lignes marquées [À COMPLÉTER] sont des valeurs d'exemple : elles
     DOIVENT être remplacées avant d'envoyer le lien aux invités.
   - Après modification : enregistrer le fichier, puis rafraîchir la page.
   ========================================================================== */

window.MARIAGE_CONFIG = {

  /* --- 1. LE COUPLE -------------------------------------------------- */
  couple: {
    prenomA: "Lobna",
    prenomB: "Yassine",
    // Les prénoms en arabe (لبنى وياسين), écrits sur la photo une fois la porte
    // franchie, et en pied de page. C'est un dessin : pour changer
    // l'orthographe, il faut refaire le fichier. "" les fait disparaître.
    prenomsArabes: "images/prenoms-arabes.svg"
  },

  /* --- 2. LA DATE ----------------------------------------------------
     dateISO pilote le compte à rebours. Format :
        "AAAA-MM-JJTHH:MM:SS+01:00"
     Le "+01:00" est le décalage horaire (France : +01:00 en hiver,
     +02:00 en été). Se tromper d'une heure n'a aucune conséquence visible.
     Laisser "" masque entièrement le compte à rebours.

     dateAffichee est le texte montré à l'écran. Laissez "" pour qu'il soit
     écrit automatiquement à partir de dateISO (ex. « samedi 12 juin 2027 »).
     -------------------------------------------------------------------- */
  dateISO: "2027-03-26T19:30:00+01:00",           // vendredi 26 mars 2027, 19h30
  dateAffichee: "",                                // auto → « vendredi 26 mars 2027 »

  /* Mention affichée sous la date, quand celle-ci n'est pas encore ferme.
     Vide = aucune mention. */
  dateNote: "",

  /* Phrase au-dessus des prénoms, tout en haut de la page. */
  surTitre: "Nous nous marions",

  /* Le bouton du grand écran d'accueil : il invite à faire défiler. (Le
     formulaire, réservé aux invités venant d'Europe, est plus bas.)
     texte: "" supprime le bouton. */
  heroBouton: {
    texte: "Découvrir",
    ancre: "#lieu"
  },

  /* --- 3. NOTRE HISTOIRE (section optionnelle) ------------------------
     Mettre texte: "" pour supprimer complètement la section.
     -------------------------------------------------------------------- */
  histoire: {
    titre: "Notre histoire",
    texte: "Tout a commencé à Toulouse. Depuis 2019, nos chemins se sont " +
           "croisés, éloignés, puis retrouvés — plusieurs fois. Assez de fois " +
           "pour comprendre qu'ils n'étaient pas faits pour rester séparés. " +
           "En août 2023, nous nous sommes fiancés. Le 26 mars 2027, nous " +
           "aimerions vous avoir auprès de nous."
  },

  /* --- 4. DATE & LIEU -------------------------------------------------
     mapsQuery : ce que vous taperiez dans Google Maps pour trouver le lieu.
     Le plus fiable est l'adresse complète, ou bien des coordonnées GPS
     ("36.8065, 10.1815"). Laisser "" masque la carte.
     -------------------------------------------------------------------- */
  lieu: {
    nom: "Vienna Event House",
    adresse: "Ben Arous, Tunis, Tunisie",
    heureArrivee: "Accueil des invités à partir de 19h30",
    // Vérifiez que la carte pointe au bon endroit ; sinon, remplacez cette
    // ligne par des coordonnées GPS relevées sur Google Maps (ex. "36.75, 10.22").
    mapsQuery: "Vienna Event House, Ben Arous, Tunisie",
    parking: "Un parking est disponible sur place, au Vienna Event House.",
    acces: "En voiture, l'accès se fait derrière la pharmacie centrale."
  },

  /* --- 5. DÉROULEMENT DE LA JOURNÉE ----------------------------------
     Ajoutez ou supprimez des blocs { … } librement : la timeline s'adapte.
     -------------------------------------------------------------------- */
  programme: [
    { heure: "19h30", titre: "Accueil des invités", texte: "La soirée commence à partir de 19h30." },
    { heure: "Ensuite", titre: "C'est une surprise !", texte: "Nous n'en dirons pas plus : la suite se découvre sur place." }
  ],

  /* La porte de la surprise : l'invité peut y frapper. Les réponses défilent
     dans l'ordre. invitation: "" en fait une porte simplement décorative. */
  surprise: {
    invitation: "Frappez à la porte, pour voir…",
    reponses: [
      "Qui est là ?",
      "Presque… mais non, c'est une surprise !",
      "Patience. Rendez-vous le 26 mars."
    ]
  },

  /* Fichier d'agenda proposé sous l'adresse. ⚠ Il contient sa propre copie
     de la date, de l'heure et du lieu : modifiez-le aussi s'ils changent.
     Laisser "" pour masquer le bouton. */
  calendrier: "mariage.ics",

  /* --- 6. GALERIE PHOTOS ----------------------------------------------
     Déposez vos photos dans le dossier images/ puis listez-les ici.
     "alt" décrit la photo pour les personnes qui ne la voient pas.
     Une photo absente du dossier est simplement ignorée : rien ne casse.
     Laisser la liste vide ([]) masque la section.
     -------------------------------------------------------------------- */
  galerie: [
    { fichier: "photo-5.jpg", alt: "Lobna et Yassine rient sous un parapluie transparent, devant la tour Eiffel" },
    { fichier: "photo-6.jpg", alt: "Front contre front sous le pont de Bir-Hakeim, à Paris" },
    { fichier: "photo-7.jpg", alt: "Lobna ajuste la cravate de Yassine, au bord de la Seine" },
    { fichier: "photo-8.jpg", alt: "Yassine fait tourner Lobna sur un pont, devant la tour Eiffel" },
    { fichier: "photo-9.jpg", alt: "Lobna et Yassine montrent leurs alliances en riant" },
    { fichier: "photo-10.jpg", alt: "Face à face sous une arche de pierre, la tour Eiffel au loin, en noir et blanc" }
  ],

  /* Photo visible par la porte ouverte (dans images/), en portrait et bien
     centrée. Laisser "" pour une simple lumière dorée. */
  photoAccueil: "porte.jpg",

  /* --- 7. RSVP — INVITÉS VENANT D'EUROPE ---------------------------
     Ce formulaire sert à organiser l'accueil des invités qui viennent
     d'Europe : appartements loués du jeudi 25 au samedi 27 mars, et
     aller-retour vers la salle le vendredi soir. Les invités de Tunisie
     n'ont rien à remplir — c'est écrit en tête de section.

     Les réponses arrivent dans le Google Sheet, onglet « Tunisie — Europe »
     (voir apps-script/Code.gs).
     ⚠ Le script Google doit avoir été mis à jour ET redéployé (nouvelle
     version), sinon les colonnes logement / transport sont perdues.
     -------------------------------------------------------------------- */
  rsvp: {
    actif: true,
    titre: "Vous venez d'Europe ?",

    endpoint: "https://script.google.com/macros/s/AKfycbwDrco6-LqiB7I2Ir87Ip70QxDCYWiGT7uuJ3JqArfcKkBGK6enO5xiU051lekuwQZK/exec",
    emailSecours: "yassouna.rouis@gmail.com",

    // [À CONFIRMER] la date limite : assez tôt pour réserver les appartements.
    dateLimite: "Nous nous occupons de votre logement et de vos trajets le " +
                "soir de la fête. Pour réserver les appartements à temps, " +
                "merci de nous répondre avant le 31 janvier 2027 — une " +
                "réponse par foyer suffit.",

    note: "Ce formulaire concerne uniquement les invités qui font le voyage " +
          "depuis l'Europe. Vous vivez en Tunisie ? Il n'y a rien à remplir : " +
          "nous avons hâte de vous retrouver le 26 mars.",

    evenement: "Tunisie — 26 mars 2027",

    /* Questions logistiques (logement, transport, dates, vols).
       Supprimer ce bloc revient au formulaire simple. */
    voyage: {
      libelleAccompagnants: "Personnes voyageant avec vous",
      logementQuestion: "Souhaitez-vous être logé·e dans l'un de nos appartements, du jeudi 25 au samedi 27 mars ?",
      transportQuestion: "Souhaitez-vous profiter du transport aller-retour vers la salle, le vendredi soir ?",
      boutonTexte: "Envoyer ma réponse"
    }
  },

  /* --- 8. INFOS PRATIQUES ---------------------------------------------
     Chaque bloc dont le "texte" est vide disparaît de la page.
     -------------------------------------------------------------------- */
  infos: {
    dressCode:   { titre: "Dress code",   texte: "Classique / chic." },
    hebergement: {
      titre: "Hébergement",
      texte: "Vous venez d'Europe ? Nous louons des appartements pour vous " +
             "accueillir du jeudi 25 au samedi 27 mars.",
      lienTexte: "Je réponds au formulaire",
      lienUrl: "#rsvp"
    },
    transport: {
      titre: "Transport",
      texte: "Le vendredi soir, nous organisons l'aller-retour entre les " +
             "appartements et la salle : pas besoin de voiture ni de taxi.",
      lienTexte: "Je réponds au formulaire",
      lienUrl: "#rsvp"
    },
    contact: {
      titre: "Une question ?",
      texte: "Écrivez-nous, nous répondons vite.",
      lienTexte: "Nous écrire sur WhatsApp",
      lienUrl: "https://wa.me/33780813250"
    }
  },

  /* Contacts cliquables affichés en bas de page. Laisser "" pour masquer. */
  contact: {
    telephone: "+33 7 80 81 32 50",                                 // ex. "+33 6 12 34 56 78"
    email: ""                                      // ex. "lobna.yassine@example.com"
  },

  /* --- 9. PALETTE (optionnel) -----------------------------------------
     Les couleurs des céramiques de Nabeul et de Qallaline. Modifier ces
     valeurs change toute la page, sauf les dessins (porte et carreaux),
     dont les couleurs sont dans images/porte-*.svg et images/carreau.svg.
     -------------------------------------------------------------------- */
  palette: {
    chaux:  "#f7f9fc",   // blanc de chaux, fond général
    bleu:   "#1d3f9e",   // cobalt : accueil, titres, boutons, pied de page
    nuit:   "#12235c",   // bleu nuit : la soirée, le texte
    azur:   "#3f8fd6",   // bleu des portes
    safran: "#f4b731"    // jaune : lumière, formulaire
  }
};
