# Où déposer les photos

Placez simplement vos fichiers **dans ce dossier**, puis déclarez-les dans
`../js/config.js`. Aucun traitement n'est nécessaire côté code.

## Fichiers attendus par défaut

| Fichier        | Rôle                                   | Format conseillé          |
|----------------|----------------------------------------|---------------------------|
| `porte.jpg`    | Photo visible par la porte ouverte     | **1280 × 1920 px**, portrait, sujet centré |
| `photo-5.jpg` … `photo-10.jpg` | Galerie                | **1400 px** sur le grand côté |

Les noms ne sont pas imposés : ils sont listés dans `config.js`, changez-les
librement. Vous pouvez mettre plus ou moins de six photos — ajoutez ou
supprimez des lignes dans le tableau `galerie`.

## Trois conseils qui comptent

1. **Poids.** Visez **moins de 300 Ko par photo**. Une photo sortie
   d'un téléphone pèse souvent 4 Mo : sur la 4G d'une salle de réception,
   six photos non compressées font une page qui ne se charge pas.
   Passez-les par un outil de compression (Squoosh, TinyJPG…) avant de les
   déposer.
2. **Cadrage.** Les photos de la galerie s'affichent **entières**. Alternez
   paysage et portrait : les rangées se remplissent mieux.
3. **Photo d'accueil.** Le haut de la porte est arrondi et le « & » se pose
   en bas au centre : laissez de l'air au-dessus des têtes, et rien
   d'important tout en bas.

## Si une photo manque

Rien ne casse : la vignette concernée disparaît, et la photo d'accueil est
remplacée par un dégradé de la palette. Le site reste présentable même
totalement vide de photos.
