/* ==========================================================================
   tunis.js — ce qui bouge et répond sur la page de Tunis
   --------------------------------------------------------------------------
   Chargé APRÈS main.js, qui remplit la page. Tout ici est un supplément :
   sans ce fichier, ou avec « mouvement réduit », la page reste complète.

     1. Le jasmin            4. L'agenda et le compteur
     2. La traversée         5. Les raccourcis
     3. La surprise          6. Galerie et faïences
   ========================================================================== */
(function () {
  "use strict";

  var C = window.MARIAGE_CONFIG || {};
  function $(id) { return document.getElementById(id); }
  function rempli(v) { return typeof v === "string" && v.trim() !== ""; }
  function borne(v, a, b) { return Math.max(a, Math.min(b, v)); }
  /** Avancement de v entre a et b, ramené entre 0 et 1. */
  function part(v, a, b) { return borne((v - a) / (b - a), 0, 1); }

  var reduit = !!(window.matchMedia
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ======================================================================
     1. LE JASMIN
     Des fleurs portées par l'air, aux seuls moments qui le méritent : la
     porte qui s'ouvre, la surprise, une réponse envoyée. Le canvas n'existe
     que tant qu'il reste des fleurs : rien ne tourne en fond.
     ====================================================================== */

  var jasmin = (function () {
    var toile = null, ctx = null, fleurs = [], image = null, boucle = 0, avant = 0, haut = 0;

    /* La fleur est dessinée une fois, puis recopiée : bien moins coûteux
       que de retracer cinq pétales par fleur et par image. */
    function dessinerFleur() {
      var c = document.createElement("canvas");
      c.width = c.height = 96;
      var x = c.getContext("2d");
      x.translate(48, 48);
      for (var i = 0; i < 5; i++) {
        x.save();
        x.rotate(i * Math.PI * 2 / 5);
        x.beginPath();
        x.moveTo(0, 0);
        x.bezierCurveTo(-17, -14, -13, -38, 0, -44);
        x.bezierCurveTo(13, -38, 17, -14, 0, 0);
        x.fillStyle = "#fff";
        x.fill();
        x.strokeStyle = "rgba(29, 63, 158, .22)";
        x.lineWidth = 2;
        x.stroke();
        x.restore();
      }
      x.beginPath();
      x.arc(0, 0, 6, 0, 7);
      x.fillStyle = "#f4b731";
      x.fill();
      return c;
    }

    function tailler() {
      var d = Math.min(window.devicePixelRatio || 1, 2);
      toile.width = window.innerWidth * d;
      toile.height = window.innerHeight * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }

    function dessiner(t) {
      var dt = Math.min((t - avant) / 1000, .05);
      avant = t;
      /* Les fleurs restent à leur place dans la page : elles ne suivent pas
         l'invité devant le texte qu'il est parti lire. */
      var monte = window.scrollY - haut;
      haut = window.scrollY;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      fleurs = fleurs.filter(function (f) {
        f.age += dt;
        f.y -= monte;
        if (f.age < 0) { return true; }             /* pas encore envolée */
        f.vx *= 1 - 1.1 * dt;                       /* l'air freine l'élan */
        f.vy += (f.chute - f.vy) * 1.3 * dt;        /* puis la chute s'installe */
        f.x += (f.vx + Math.sin(f.age * f.houle + f.phase) * 26) * dt;
        f.y += f.vy * dt;
        f.angle += f.tour * dt;
        if (f.age > f.vie || f.y > window.innerHeight + 40 || f.y < -400) { return false; }
        ctx.save();
        ctx.globalAlpha = Math.min(1, f.age * 5, (f.vie - f.age) * 1.4);
        ctx.translate(f.x, f.y);
        ctx.rotate(f.angle);
        ctx.scale(1, .55 + .45 * Math.cos(f.age * f.houle * .8 + f.phase));  /* bascule */
        ctx.drawImage(image, -f.taille / 2, -f.taille / 2, f.taille, f.taille);
        ctx.restore();
        return true;
      });
      if (fleurs.length) { boucle = requestAnimationFrame(dessiner); return; }
      boucle = 0;
      window.removeEventListener("resize", tailler);
      toile.remove();
      toile = null;
    }

    /** Souffle n fleurs depuis un élément. */
    return function (element, n) {
      if (reduit || !element || document.hidden) { return; }
      var r = element.getBoundingClientRect();
      if (!boucle) { haut = window.scrollY; }
      if (!image) { image = dessinerFleur(); }
      if (!toile) {
        toile = document.createElement("canvas");
        toile.className = "jasmin";
        toile.setAttribute("aria-hidden", "true");
        ctx = toile.getContext("2d");
        if (!ctx) { toile = null; return; }
        document.body.appendChild(toile);
        tailler();
        window.addEventListener("resize", tailler);
      }
      for (var i = 0; i < n; i++) {
        var a = -Math.PI * (.08 + .84 * Math.random());   /* vers le haut, en éventail */
        var elan = 130 + Math.random() * 330;
        fleurs.push({
          x: r.left + r.width * (.2 + .6 * Math.random()),
          y: r.top + r.height * (.3 + .5 * Math.random()),
          vx: Math.cos(a) * elan, vy: Math.sin(a) * elan,
          chute: 55 + Math.random() * 70,
          taille: 14 + Math.random() * 20,
          angle: Math.random() * 6, tour: (Math.random() - .5) * 2.4,
          houle: 1 + Math.random() * 1.4, phase: Math.random() * 6,
          age: -Math.random() * .5, vie: 5 + Math.random() * 3
        });
      }
      if (!boucle) { avant = performance.now(); boucle = requestAnimationFrame(dessiner); }
    };
  })();

  /* ======================================================================
     2. LA TRAVERSÉE
     En défilant, l'invité avance vers la porte et la franchit : la photo
     remplit l'écran, les prénoms s'y écrivent en arabe, puis la page monte
     par-dessus. Tout dépend de la seule position de défilement, et se
     rejoue donc à l'envers en remontant.
     ====================================================================== */

  (function traversee() {
    var passage = $("passage"), hero = $("accueil"), arabe = $("hero-arabe");
    var nomsArabes = C.couple && C.couple.prenomsArabes;
    if (rempli(nomsArabes)) {
      [arabe, $("pied-arabe")].forEach(function (el) {
        if (!el) { return; }
        var dessin = "url(\"" + nomsArabes + "\")";
        el.style.webkitMaskImage = dessin;
        el.style.maskImage = dessin;
        el.hidden = false;
      });
    }
    if (!passage || !hero || !arabe || reduit) { return; }

    var porte = hero.querySelector(".porte");
    var ouverture = porte.querySelector(".porte__ouverture");
    var decor = porte.querySelectorAll(".porte__cadre, .porte__vantail");
    var nomA = $("prenom-a"), nomB = $("prenom-b");
    var et = hero.querySelector(".hero__esperluette");
    var annonce = hero.querySelector(".hero__annonce");
    var voile = $("hero-voile");
    var m = null, demande = 0, dernier = -1;

    function mesurer() {
      m = null;
      poser(0);
      passage.classList.add("passage--actif");
      /* Un écran trop bas (téléphone couché) ne montrerait pas tout l'accueil
         une fois figé : on garde alors la page ordinaire. */
      var actif = annonce.offsetTop + annonce.offsetHeight <= window.innerHeight + 4;
      passage.classList.toggle("passage--actif", actif);
      if (!actif) { return; }

      var h = hero.getBoundingClientRect(), p = porte.getBoundingClientRect();
      var l = ouverture.offsetWidth, ht = ouverture.offsetHeight;
      /* En portrait, un peu plus que l'écran : sinon le bas de la photo ne
         touche le bord qu'à la toute fin. */
      var S = Math.max(h.width / l, h.height / ht) * (h.height > h.width ? 1.18 : 1.03);
      /* Le point de la photo qui finit au centre de l'écran, sans jamais
         découvrir un bord. */
      var demi = h.height / (2 * S * ht);
      var foyer = borne(.5, demi, 1 - demi);
      var ox = ouverture.offsetLeft + l / 2, oy = ouverture.offsetTop + ht * foyer;
      porte.style.transformOrigin = ox + "px " + oy + "px";
      m = {
        S: S,
        dx: h.width / 2 - (p.left - h.left + ox),
        dy: h.height / 2 - (p.top - h.top + oy),
        course: passage.offsetHeight - 2 * h.height,
        cote: window.matchMedia("(min-width: 60rem)").matches,
        rayon: l / 2
      };
      dernier = -1;
      defiler();
    }

    function poser(p) {
      var bouge = !!m && p > 0;
      var s = bouge ? Math.pow(m.S, part(p, 0, .72)) : 1;   /* approche à vitesse constante */
      var t = bouge ? (s - 1) / (m.S - 1) : 0;
      var ty = 1 - (1 - t) * (1 - t) * (1 - t);   /* le seuil descend sous l'écran avant le reste */
      var loin = part(p, 0, .34);
      var cadre = 1 - part(p, .46, .68);

      porte.style.transform = bouge
        ? "translate(" + m.dx * t + "px," + m.dy * ty + "px) scale(" + s + ")" : "";
      for (var i = 0; i < decor.length; i++) { decor[i].style.opacity = bouge ? cadre : ""; }
      /* L'arc se déplie en plein écran pendant que l'encadrement s'efface. */
      var r = bouge ? m.rayon * (1 - part(p, .44, .7)) : 0;
      ouverture.style.borderRadius = bouge && p > .44 ? r + "px " + r + "px 0 0" : "";

      var axe = bouge && m.cote ? "translateX(" : "translateY(";
      var ecart = loin * (bouge && m.cote ? 34 : 60);
      nomA.style.transform = bouge ? axe + -ecart + "%)" : "";
      nomB.style.transform = bouge ? axe + ecart + "%)" : "";
      [nomA, nomB, et, annonce].forEach(function (el) {
        el.style.opacity = bouge ? 1 - loin : "";
      });
      annonce.style.visibility = loin >= 1 ? "hidden" : "";   /* plus cliquable sous la photo */

      voile.style.opacity = part(p, .58, .8);
      /* L'arabe s'écrit de droite à gauche : le masque s'ouvre dans ce sens. */
      arabe.style.clipPath = "inset(0 0 0 " + (100 - 100 * part(p, .68, .96)) + "%)";
    }

    function defiler() {
      demande = 0;
      if (!m) { return; }
      var p = part(window.scrollY, 0, m.course);
      if (p !== dernier) { dernier = p; poser(p); }
    }

    window.addEventListener("scroll", function () {
      if (!demande) { demande = requestAnimationFrame(defiler); }
    }, { passive: true });

    /* La hauteur seule change quand la barre d'adresse mobile se replie, en
       plein défilement : on ne recalcule alors rien. */
    var largeur = window.innerWidth;
    window.addEventListener("resize", function () {
      if (window.innerWidth !== largeur) { largeur = window.innerWidth; mesurer(); }
    });

    mesurer();
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(mesurer); }

    /* Le souffle d'air au moment où les vantaux s'écartent. */
    setTimeout(function () {
      if (window.scrollY < window.innerHeight / 2) { jasmin(ouverture, 26); }
    }, 1350);
  })();

  /* ======================================================================
     3. LA SURPRISE — on peut frapper à la porte
     ====================================================================== */

  (function surprise() {
    var porte = $("surprise-porte"), texte = $("surprise-texte");
    var conf = C.surprise || {};
    var reponses = (conf.reponses || []).filter(rempli);
    if (!porte || !texte) { return; }
    if (!rempli(conf.invitation) || !reponses.length) { porte.disabled = true; return; }

    texte.textContent = conf.invitation;
    texte.hidden = false;
    var i = 0, retour = 0;

    porte.addEventListener("click", function () {
      texte.textContent = reponses[i % reponses.length];
      i++;
      if (!reduit) {
        if (navigator.vibrate) { navigator.vibrate([18, 90, 18]); }
        if (porte.animate) {                        /* toc, toc */
          porte.animate([
            { transform: "none" },
            { transform: "translateX(-3px)", offset: .12 },
            { transform: "none", offset: .38 },
            { transform: "translateX(-3px)", offset: .5 },
            { transform: "none" }
          ], { duration: 420, easing: "cubic-bezier(.23, 1, .32, 1)" });
        }
        jasmin(porte.querySelector(".porte__ouverture"), 14);
      }
      porte.classList.add("porte--frappee");
      clearTimeout(retour);
      retour = setTimeout(function () { porte.classList.remove("porte--frappee"); }, 1500);
    });
  })();

  /* ======================================================================
     4. L'AGENDA, LE COMPTEUR, LA RÉPONSE ENVOYÉE
     ====================================================================== */

  (function agenda() {
    var lien = $("lieu-agenda");
    if (!lien || !rempli(C.calendrier)) { return; }
    lien.href = C.calendrier;
    lien.hidden = false;
  })();

  /* Des boutons − et + : sur téléphone, plus simples qu'un clavier. Le champ
     reste un vrai champ, donc main.js n'a rien à savoir de tout cela. */
  (function compteur() {
    var champ = $("accompagnants");
    if (!champ) { return; }
    var min = Number(champ.min), max = Number(champ.max);
    var groupe = document.createElement("div");
    groupe.className = "compteur";
    champ.parentNode.insertBefore(groupe, champ);

    function valeur() { return parseInt(champ.value, 10) || 0; }
    function bouton(signe, pas, nom) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = signe;
      b.setAttribute("aria-label", nom);
      b.addEventListener("click", function () {
        champ.value = borne(valeur() + pas, min, max);
        etat();
      });
      return b;
    }
    var moins = bouton("−", -1, "Une personne de moins");
    var plus = bouton("+", 1, "Une personne de plus");
    function etat() {
      moins.disabled = valeur() <= min;
      plus.disabled = valeur() >= max;
    }
    groupe.appendChild(moins);
    groupe.appendChild(champ);
    groupe.appendChild(plus);
    champ.addEventListener("input", etat);
    etat();
  })();

  /* Le formulaire disparaît d'un coup à l'envoi et la page raccourcit :
     on ramène l'invité devant son message de confirmation. */
  document.addEventListener("rsvp:envoye", function (e) {
    var etat = $("form-etat");
    if (!etat) { return; }
    etat.scrollIntoView({ block: "center", behavior: "instant" });
    if (e.detail && e.detail.vient) {
      setTimeout(function () { jasmin(etat, 44); }, 150);
    }
  });

  /* ======================================================================
     5. LES RACCOURCIS — toujours sous le pouce
     Absents pendant l'accueil (rien ne doit distraire de la porte) et devant
     le formulaire, où ils couvriraient les champs.
     ====================================================================== */

  (function raccourcis() {
    var nav = $("raccourcis");
    if (!nav) { return; }
    var liens = [].slice.call(nav.querySelectorAll("a")).filter(function (a) {
      a.cible = document.querySelector(a.getAttribute("href"));
      if (!a.cible || a.cible.hidden) { a.remove(); return false; }
      return true;
    });
    if (liens.length < 2) { return; }
    nav.hidden = false;

    var rsvp = $("rsvp"), contenu = $("contenu"), pied = document.querySelector(".pied");
    var demande = 0;
    function maj() {
      demande = 0;
      var h = window.innerHeight;
      var r = rsvp.getBoundingClientRect();
      var surForm = r.top < h * .75 && r.bottom > h * .5;
      var fin = pied.getBoundingClientRect().top < h * .8;
      var visible = contenu.getBoundingClientRect().top < h * .25 && !surForm && !fin;
      nav.classList.toggle("raccourcis--visible", visible);
      nav.inert = !visible;
      liens.forEach(function (a) {
        var c = a.cible.getBoundingClientRect();
        if (c.top < h * .5 && c.bottom > h * .5) { a.setAttribute("aria-current", "true"); }
        else { a.removeAttribute("aria-current"); }
      });
    }
    window.addEventListener("scroll", function () {
      if (!demande) { demande = requestAnimationFrame(maj); }
    }, { passive: true });
    maj();
  })();

  /* ======================================================================
     6. LA GALERIE ET LES FAÏENCES
     ====================================================================== */

  /* Chaque photo s'ouvre comme une porte : d'un arc vers l'image entière. */
  (function arches() {
    var grille = $("galerie-grille");
    if (!grille || reduit || !("IntersectionObserver" in window)) { return; }
    grille.classList.add("galerie--arches");
    var o = new IntersectionObserver(function (entrees) {
      var rang = 0;
      entrees.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        e.target.style.transitionDelay = [0, 110, 190, 250][Math.min(rang++, 3)] + "ms";
        e.target.classList.add("galerie__vignette--ouverte");
        o.unobserve(e.target);
      });
    }, { threshold: .3 });
    [].forEach.call(grille.children, function (v) { o.observe(v); });
  })();

  /* Le mur de carreaux : une vague le retourne à l'arrivée, puis chaque
     carreau se retourne au passage de la souris ou sous le doigt. */
  (function faiences() {
    var mur = $("faiences");
    if (!mur || reduit || !("IntersectionObserver" in window)) { return; }
    var COTE = 96, RANGS = 2, cols = 0, largeur = window.innerWidth;

    function batir() {
      cols = Math.ceil(window.innerWidth / COTE);
      if (cols % 2 === 0) { cols++; }        /* un carreau entier au milieu */
      mur.textContent = "";
      mur.style.gridTemplateColumns = "repeat(" + cols + ", " + COTE + "px)";
      for (var i = 0; i < cols * RANGS; i++) {
        var c = document.createElement("span");
        c.className = "faience";
        c.appendChild(document.createElement("i"));
        mur.appendChild(c);
      }
      mur.classList.add("faiences--pret");
    }
    function retourner(c) {
      if (c.classList.contains("faience")) { c.classList.toggle("faience--envers"); }
    }

    batir();
    window.addEventListener("resize", function () {
      if (window.innerWidth !== largeur) { largeur = window.innerWidth; batir(); }
    });
    mur.addEventListener("pointerover", function (e) {
      if (e.pointerType === "mouse") { retourner(e.target); }
    });
    mur.addEventListener("click", function (e) {
      if (e.pointerType !== "mouse") { retourner(e.target); }
    });

    var o = new IntersectionObserver(function (entrees) {
      if (!entrees[0].isIntersecting) { return; }
      o.disconnect();
      [].forEach.call(mur.children, function (c, i) {
        var x = Math.abs(i % cols - (cols - 1) / 2), y = Math.floor(i / cols);
        var t = 70 * x + 90 * y;              /* du centre vers les bords */
        setTimeout(function () { retourner(c); }, t);
        /* Un carreau sur deux reste à l'envers : le mur garde la trace. */
        if ((i % cols + y) % 2) { setTimeout(function () { retourner(c); }, t + 850); }
      });
    }, { threshold: .6 });
    o.observe(mur);
  })();

})();
