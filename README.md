# L’Horloge des Damnés · Foundry VTT 13 et 14

**URL du manifeste (Foundry VTT)** :
```text
https://github.com/El1xio/requiem-clock/releases/latest/download/module.json
```

Installez le module avec cette URL, ou décompressez l’archive dans Data/modules/requiem-clock. Activez ensuite le module dans la gestion des modules du monde.

Le rubis pointe vers le milieu de la phase active. L’heure exacte reste affichée au centre. Un halo coloré accompagne chaque changement de phase, sauf si les animations sont réduites dans le système. Les secteurs se succèdent dans cet ordre sur une journée de 24 heures.

- Jour de 06 h à 18 h
- I · Crépuscule de 18 h à 22 h
- II · Cœur de nuit de 22 h à 02 h
- III · Avant l’aube de 02 h à 06 h

Le MJ utilise les flèches pour atteindre le début de la phase précédente ou suivante. Maj + clic déplace le temps d’une heure. Les joueurs voient le même temps sans les commandes.

Déplacez la fenêtre en faisant glisser le cadran. Cliquez sur − pour la réduire en haut à droite. Faites glisser la miniature vers le coin de votre choix ou cliquez dessus pour restaurer la fenêtre. Chaque navigateur mémorise les positions par monde et utilisateur.

Dans les paramètres du module (**Configurer les paramètres → Paramètres du module → Requiem — L’Horloge des Damnés**), chaque utilisateur peut choisir parmi 14 styles graphiques — incluant des architectures et rendus entièrement différents (Montre à Gousset & Engrenages, Grimoire Occulte sur parchemin, Pendule de Manoir victorienne, Relique Octogonale, Estampe Sumi-e, Console Moderne HUD) ainsi que des variantes gothiques/occultes du cadran classique. Le changement s’applique immédiatement sans recharger Foundry.

Le module utilise game.time.advance et écoute updateWorldTime. Il suit les modifications externes et ne lance aucun minuteur. Un calendrier tiers doit suivre le temps du monde de Foundry. Les calendriers autonomes et les journées de durée non standard ne sont pas pris en charge. Reculer l’heure ne révoque pas les événements déjà déclenchés par d’autres modules.
