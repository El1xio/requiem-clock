# L’Horloge des Damnés · Foundry VTT 13 et 14

**URL du manifeste (Foundry VTT)** :
```text
https://github.com/El1xio/requiem-clock/releases/latest/download/module.json
```

Installez le module avec cette URL, ou décompressez l’archive dans Data/modules/requiem-clock. Activez ensuite le module dans la gestion des modules du monde.

Le rubis pointe vers le milieu de la partie active. L’heure exacte reste affichée au centre. Un halo coloré accompagne chaque changement de partie, sauf si les animations sont réduites dans le système.

Le MJ règle le découpage de la journée dans les paramètres du module :

- **Nombre de parties sur 24 h** : de 1 à 12, jour et nuit compris.
- **Dont parties de jour** : le reste forme la nuit.

Le jour va de 6 h à 18 h et la nuit de 18 h à 6 h ; chaque moitié est divisée en parties égales, à la minute près. Sans partie de jour, la nuit couvre les 24 h, et inversement. Les parties sont numérotées depuis 18 h (depuis 6 h s’il n’y a que du jour). Le réglage par défaut (4 parties, dont 1 de jour) donne ces horaires :

- I · Nuit de 18 h à 22 h
- II · Nuit de 22 h à 02 h
- III · Nuit de 02 h à 06 h
- IV · Jour de 06 h à 18 h

Le MJ utilise les flèches pour atteindre le début de la partie précédente ou suivante. Maj + clic déplace le temps d’une heure. Les joueurs voient le même temps sans les commandes.

Déplacez la fenêtre en faisant glisser le cadran. Cliquez sur − pour la réduire en haut à droite. Faites glisser la miniature vers le coin de votre choix ou cliquez dessus pour restaurer la fenêtre. Chaque navigateur mémorise les positions par monde et utilisateur.

Dans les paramètres du module (**Configurer les paramètres → Paramètres du module → Requiem — L’Horloge des Damnés**), chaque utilisateur peut choisir parmi 14 styles graphiques — incluant des architectures et rendus entièrement différents (Montre à Gousset & Engrenages, Grimoire Occulte sur parchemin, Pendule de Manoir victorienne, Relique Octogonale, Estampe Sumi-e, Console Moderne HUD) ainsi que des variantes gothiques/occultes du cadran classique. Le style s’applique et s’enregistre dès qu’il est choisi dans la liste, sans enregistrer les paramètres ni recharger Foundry.

Le module utilise game.time.advance et écoute updateWorldTime. Il suit les modifications externes et ne lance aucun minuteur. Un calendrier tiers doit suivre le temps du monde de Foundry. Les calendriers autonomes et les journées de durée non standard ne sont pas pris en charge. Reculer l’heure ne révoque pas les événements déjà déclenchés par d’autres modules.

Test : `node --test tests/parts.test.mjs`
