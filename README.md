# PocketTrip

Une application mobile pour préparer ses voyages : la destination, les dates, puis le programme jour par jour.

L'accueil ressemble à un tableau des départs d'aéroport. Le prochain voyage s'affiche en grandes palettes qui tournent à l'ouverture, les suivants en lignes, avec le compte à rebours (« J-45 »).

## Fonctionnalités

- Créer un voyage : destination, pays, dates de départ et de retour, couleur.
- Voir le détail d'un voyage : départ, retour, durée et programme.
- Ajouter une activité à un jour du voyage, avec une note.
- Cocher une activité faite, ou la supprimer.
- Supprimer un voyage.
- Mode clair et mode sombre, selon le réglage du téléphone.

Les données restent sur le téléphone : pas de compte, pas de serveur, et l'application fonctionne hors connexion.

## Technologies

- [Expo](https://expo.dev) (SDK 58) et React Native, en TypeScript.
- [Expo Router](https://docs.expo.dev/router/introduction) pour la navigation : chaque fichier de `src/app` est un écran.
- `expo-sqlite` pour enregistrer les voyages sur iOS et Android, `localStorage` sur le web.
- La police [Barlow](https://fonts.google.com/specimen/Barlow), inspirée de la signalisation routière.

L'application fonctionne dans **Expo Go**, sans compte payant ni build natif.

## Lancer l'application

Il faut [Node.js](https://nodejs.org) sur l'ordinateur et l'application **Expo Go** sur le téléphone ([iOS](https://apps.apple.com/app/expo-go/id982107779) ou [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)).

1. Installer les dépendances :

   ```bash
   npm install
   ```

2. Démarrer le serveur de développement :

   ```bash
   npx expo start
   ```

3. Scanner le QR code affiché dans le terminal : avec l'appareil photo sur iPhone, avec Expo Go sur Android. Le téléphone et l'ordinateur doivent être sur le même réseau Wi-Fi.

Pour l'ouvrir dans le navigateur, appuyez sur `w` dans le terminal.

## Vérifier le code

```bash
npx tsc --noEmit   # vérification des types
npx expo lint      # règles de style et erreurs courantes
```

## Organisation du projet

```
src/
  app/          Les écrans (un fichier = une route)
    index.tsx          Accueil : le tableau des départs
    trip/new.tsx       Nouveau voyage
    trip/[id].tsx      Détail d'un voyage
    trip/[id]/activity.tsx   Nouvelle activité
  components/
    board/      Le tableau des départs et ses palettes
    trips/      Le programme (itinéraire) et les activités
    ui/         Boutons, champs, sélecteurs de date, bandeaux…
  context/      Chargement et enregistrement des voyages
  storage/      Lecture et écriture sur l'appareil
  theme/        Couleurs, polices, espacements (le design system)
  utils/        Dates, validation, textes, confirmations
```

## Licence

Le projet part du modèle `create-expo-app`, publié sous licence MIT (voir [LICENSE](LICENSE)).
