# 🎵 MusicHistory

Application web qui raconte **l'histoire derrière chaque morceau** : recherche un titre ou un
artiste et découvre son année de sortie, son genre, son label, les musiciens crédités, un extrait
audio et une fiche contextuelle. Connecte-toi pour sauvegarder tes morceaux préférés.

Projet individuel — Module **Application Web (B3)** — SvelteKit + TypeScript strict + TailwindCSS v4.

---

## 🧱 Stack technique

| Couche                    | Choix                                                                       |
| ------------------------- | --------------------------------------------------------------------------- |
| Framework                 | **SvelteKit** (routing file-based, Svelte 5 / runes)                        |
| Langage                   | **TypeScript** (mode strict, aucun `any`)                                   |
| Styles                    | **TailwindCSS v4** (mobile-first)                                           |
| Auth & persistance (BaaS) | **Supabase** (auth JWT par cookies + Postgres + RLS)                        |
| API de contenu            | **[Deezer API](https://developers.deezer.com/api)** + bios **Wikipédia FR** |
| Déploiement               | **Vercel** (`@sveltejs/adapter-auto`, détecte Vercel au build)              |
| CI                        | **GitHub Actions** (lint + check + build)                                   |

---

## 🚀 Lancer le projet en local

### 1. Prérequis

- Node.js ≥ 20
- Un projet Supabase (gratuit)

### 2. Installation

```sh
npm install
```

### 3. Variables d'environnement

Copie `.env.example` en `.env` et renseigne les valeurs de ton projet Supabase
(_Dashboard → Project Settings → API_) :

```sh
PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
PUBLIC_SUPABASE_ANON_KEY=votre-cle-anon-publique
```

### 4. Base de données

Dans le **SQL Editor** de Supabase, exécute le contenu de [`supabase/schema.sql`](supabase/schema.sql).
Il crée les tables `favorites` et `profiles`, leurs politiques **Row Level Security**, et un trigger
qui crée automatiquement un profil à l'inscription.

> Pour un test rapide sans confirmation d'email : _Authentication → Providers → Email → désactiver
> « Confirm email »_.

### 5. Démarrer

```sh
npm run dev
```

L'app tourne sur `http://localhost:5173`.

### Scripts utiles

| Commande          | Rôle                             |
| ----------------- | -------------------------------- |
| `npm run dev`     | Serveur de développement         |
| `npm run build`   | Build de production              |
| `npm run preview` | Prévisualise le build            |
| `npm run check`   | Vérification TypeScript + Svelte |
| `npm run lint`    | Prettier + ESLint                |
| `npm run format`  | Formate le code                  |

---

## 📁 Structure des fichiers

```
src/
├─ app.css                       # Entrée TailwindCSS v4
├─ app.d.ts                      # Types globaux (App.Locals, App.PageData)
├─ hooks.server.ts               # Client Supabase SSR + garde des routes protégées
├─ lib/
│  ├─ types.ts                   # Interfaces des données API (Track, TrackDetail, Profile…)
│  ├─ server/deezer.ts           # API Deezer (liste, détail, artiste) + bio Wikipédia — serveur
│  ├─ state/favorites.svelte.ts  # État partagé des favoris (Universal Reactivity)
│  └─ components/
│     ├─ TrackCard.svelte        # Carte d'un morceau
│     └─ FavoriteButton.svelte   # Bouton favori (optimiste)
└─ routes/
   ├─ +layout.server.ts          # Charge session + favoris pour toute l'app
   ├─ +layout.svelte             # Barre de navigation, hydratation des favoris
   ├─ +error.svelte              # Page d'erreur (404 / 5xx)
   ├─ +page.server.ts            # Liste principale paginée (charts ou recherche par ?q= & ?page=)
   ├─ +page.svelte               # Accueil : recherche, filtres/tri, pagination numérotée
   ├─ login/                     # Connexion (server action)
   ├─ register/                  # Inscription (server action + validation)
   ├─ logout/                    # Déconnexion (server action)
   ├─ profile/                   # Profil : affichage + modification (server action)
   ├─ favorites/                 # Liste des favoris (route protégée)
   ├─ track/[id]/                # Page détail enrichie d'un morceau
   ├─ artist/[id]/               # Page artiste : bio (Wikipédia), top titres, albums
   └─ api/
      └─ favorites/              # POST / DELETE des favoris
```

Chaque page possède son propre fichier `+page.server.ts` (ou `+layout.server.ts`) comme demandé.

---

## ✅ Fonctionnalités

### Implémentées

- **Inscription** avec validation (pseudo, email, mot de passe, confirmation) — server action
- **Connexion / Déconnexion** via Supabase (JWT en cookies, SSR sûr avec `getUser()`)
- **Profil utilisateur** : affichage et modification (pseudo, nom complet) — server action
- **Liste principale** : top charts Deezer avec **pagination numérotée** (15 morceaux/page, `?page=`)
- **Recherche** en temps réel (debounce) pilotée côté serveur via le paramètre `?q=`
- **Page détail** : année, genre, label, durée, tempo, musiciens crédités (cliquables), extrait audio,
  et un **récit réel du morceau** (Wikipédia FR, best-effort) avec repli sur un résumé généré
- **Page artiste** : biographie (Wikipédia FR), titres populaires et albums (singles exclus : albums + EP),
  accessible en cliquant sur un musicien ou l'artiste depuis la page d'un morceau
- **Favoris** : ajout/retrait optimiste, persistance Supabase, **état partagé** (`.svelte.ts`)
- **Filtres / Tri côté client** : « avec extrait audio » + tri par titre / artiste
- **États UI** : loading (skeleton/spinner), error (avec retry) et success sur chaque appel
- **Responsive** mobile-first, **TypeScript strict**, **routes protégées** (`/profile`, `/favorites`)
- **CI GitHub Actions** (lint + check + build) et **déploiement Vercel**

### Non implémentées (bonus)

- Tests Vitest / Playwright (le harnais Playwright est présent mais sans suite métier)
- Thème clair/sombre (l'app est en thème sombre uniquement)
- Accessibilité poussée (les bases sont là : aria-labels, navigation clavier, contrastes)

---

## 🖼️ Captures d'écran

> _À compléter avant le rendu : accueil, page détail, favoris, profil._
>
> ![Accueil](docs/screenshot-home.png)
> ![Détail](docs/screenshot-track.png)

---

## 🧗 Difficultés rencontrées & solutions

- **Auth SSR cohérente** : la déconnexion côté client (localStorage) ne nettoyait pas les cookies
  serveur. → Passage à `@supabase/ssr` partout (cookies), connexion/déconnexion gérées par des
  **server actions** et garde des routes dans `hooks.server.ts`.
- **État des favoris partagé entre pages** : géré via un **singleton `.svelte.ts`** (Universal
  Reactivity) hydraté côté serveur dans `+layout.server.ts`, avec mises à jour **optimistes** et
  rollback en cas d'échec réseau.
- **Pagination de l'API** : l'endpoint `chart` de Deezer renvoie un `total` non fiable (égal à la
  taille de page) ; on force donc 100 titres pour le top, et on utilise `total` tel quel pour la
  recherche. Appels Deezer factorisés dans `lib/server/deezer.ts` (`fetchTracksPage` / `fetchTrackDetail`).

---

## 🔗 Liens du rendu

- **Dépôt GitHub** : _à compléter_
- **URL Vercel** : _à compléter_
