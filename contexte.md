# GeoGuiz — Contexte du Projet

## 🎯 Vision

GeoGuiz est un jeu de quiz géographique multijoueur en ligne avec une esthétique **arcade rétro-futuriste**. Inspiré de GeoGuessr, le jeu propose des modes de jeu variés (drapeaux, capitales, carte) dans une interface immersive avec des effets néon, des animations dynamiques, et un système de scoring compétitif.

## 🏗️ Architecture Technique

### Stack

| Couche | Technologie | Rôle |
|--------|------------|------|
| Frontend | **Next.js 14** (App Router) + TypeScript | Rendu SSR/CSR, routing |
| Style | **TailwindCSS v4** | Système de design arcade |
| Auth | **Supabase Auth** | Magic link + email/password |
| Database | **Supabase Postgres** | Données de jeu, profils, scores |
| Realtime | **Supabase Realtime** | Sync salles, joueurs, match |
| State | **Zustand** | État global côté client |
| Animations | **Framer Motion** | Transitions, feedback, UI |
| Carte | **MapLibre GL** (stub) | Mode Map Pin (futur) |

### Patterns Architecturaux

- **App Router** : utilisation des Server Components par défaut, `'use client'` pour les composants interactifs
- **Zustand Stores** : séparation en 3 stores (`authStore`, `gameStore`, `roomStore`)
- **Supabase SSR** : client séparé pour le navigateur (`client.ts`) et le serveur (`server.ts`)
- **Middleware** : rafraîchissement de session + protection des routes

## 📁 Structure des Fichiers

```
src/
├── app/                    # Routes Next.js (App Router)
│   ├── layout.tsx          # Layout racine (Server Component)
│   ├── client-layout.tsx   # Layout client (auth init, grid, header)
│   ├── globals.css         # Styles globaux + thème @theme
│   ├── page.tsx            # Landing page (/)
│   ├── auth/page.tsx       # Authentification (/auth)
│   ├── home/page.tsx       # Hub principal (/home)
│   ├── mode/page.tsx       # Sélection du mode (/mode)
│   ├── room/[code]/page.tsx      # Lobby de salle (/room/[code])
│   ├── match/[id]/page.tsx       # Gameplay (/match/[id])
│   ├── match/[id]/results/page.tsx # Résultats (/match/[id]/results)
│   ├── leaderboard/page.tsx      # Classement (/leaderboard)
│   └── profile/page.tsx          # Profil (/profile)
├── components/
│   ├── ui/                 # Composants UI réutilisables
│   │   ├── ArcadeButton    # Bouton avec glow néon
│   │   ├── NeonPanel       # Panneau glassmorphism
│   │   ├── TimerRing       # Timer circulaire SVG
│   │   └── HUD             # Affichage tête haute (score, streak, timer)
│   ├── game/               # Composants spécifiques au jeu
│   │   ├── QuestionCard    # Carte de question avec feedback
│   │   ├── LobbySlots      # Slots de joueurs dans le lobby
│   │   ├── Podium          # Podium des résultats
│   │   └── MapPlaceholder  # Placeholder pour le mode carte
│   └── layout/
│       ├── AnimatedGrid    # Fond grille animé
│       └── Header          # Navigation
├── stores/                 # État global Zustand
│   ├── authStore.ts        # User + profile
│   ├── gameStore.ts        # Questions, score, streak, timer
│   └── roomStore.ts        # Salle, joueurs, ready states
├── lib/                    # Utilitaires et helpers
│   ├── supabase/           # Clients Supabase (browser, server, middleware)
│   ├── scoring.ts          # Calcul du score (base + speed + streak)
│   ├── realtime.ts         # Helpers Supabase Realtime
│   └── questions.ts        # Fetch et shuffle des questions
└── types/                  # Types TypeScript
    ├── database.ts         # Interfaces DB (Profile, Room, Match...)
    └── game.ts             # Types de jeu (GameMode, ScoreBreakdown...)
```

## 🗄️ Schéma de Base de Données

```mermaid
erDiagram
    profiles ||--o{ room_players : joins
    profiles ||--o{ match_players : plays
    profiles ||--o{ round_answers : answers
    rooms ||--o{ room_players : has
    rooms ||--o{ matches : hosts
    matches ||--o{ match_players : has
    matches ||--o{ rounds : contains
    questions ||--o{ rounds : used_in
    rounds ||--o{ round_answers : receives

    profiles {
        uuid id PK
        text username
        text avatar_color
        bigint total_score
        int games_played
    }
    questions {
        uuid id PK
        text type
        text prompt
        jsonb choices
        text answer
        text difficulty
        text region
    }
    rooms {
        uuid id PK
        text code
        uuid host_id FK
        text mode
        jsonb settings
        text status
    }
    matches {
        uuid id PK
        uuid room_id FK
        text mode
        text status
    }
```

## 🎮 Modes de Jeu

| Mode | Description | Interaction |
|------|-------------|-------------|
| **Drapeaux** 🏳️ | Identifier le pays par son drapeau | Choix multiple (4 options) |
| **Capitales** 🏛️ | Nommer la capitale d'un pays | Choix multiple (4 options) |
| **Map Pin** 📍 | Localiser un pays sur la carte | Clic sur carte (placeholder) |

## 🏆 Système de Score

```
Score = (BasePoints + SpeedBonus) × StreakMultiplier

BasePoints     = 100 (réponse correcte)
SpeedBonus     = 0-50 (proportionnel au temps restant)
StreakMultiplier = 1x → 1.5x → 2x → 2.5x → 3x (streak consécutif)
```

## 🔐 Sécurité (RLS)

- Les utilisateurs ne peuvent modifier que **leur propre profil**
- Les questions sont lisibles par tout utilisateur authentifié
- Seul le **host** peut modifier une salle et lancer un match
- Les joueurs ne peuvent soumettre des réponses que **pour eux-mêmes**
- Les salles et résultats sont lisibles par tous les joueurs authentifiés

## 🔄 Flux de Jeu

1. **Auth** → Login/Register → Création du profil
2. **Home** → Choisir "Casual Play" ou "Private Room"
3. **Mode** → Sélectionner Drapeaux / Capitales / Map Pin
4. **Match** → Countdown 3-2-1 → 10 questions × 15s chacune
5. **Résultats** → Podium + stats + breakdown des réponses
6. **Replay** → Rejouer / Changer de mode / Retour home

## 🛠️ Étapes de Développement

### Phase 1 : Fondation ✅
- [x] Configuration projet (Next.js, Tailwind, ESLint)
- [x] Types TypeScript (database + game)
- [x] Clients Supabase (browser + server + middleware)

### Phase 2 : État et Logique ✅
- [x] Stores Zustand (auth, game, room)
- [x] Helpers scoring, realtime, questions

### Phase 3 : Composants UI ✅
- [x] ArcadeButton, NeonPanel, TimerRing, HUD
- [x] QuestionCard, LobbySlots, Podium, MapPlaceholder
- [x] AnimatedGrid, Header

### Phase 4 : Pages et Routes ✅
- [x] Landing, Auth, Home, Mode, Room, Match, Results, Leaderboard, Profile

### Phase 5 : Base de Données ✅
- [x] Migration SQL (tables + RLS + triggers)
- [x] Seed data (100 questions)

### Phase 6 : Prochaines Étapes 🔜
- [ ] Intégration MapLibre GL (mode Map Pin complet)
- [ ] Typed input pour les capitales (feature flag)
- [ ] Historique des matchs par joueur
- [ ] Notifications Realtime avancées
- [ ] Tests unitaires et E2E
- [ ] Déploiement Vercel + Supabase production

## ⚙️ Variables d'Environnement

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

## 🚀 Instructions de Lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Copier et configurer les variables
cp .env.local.example .env.local
# → Remplir avec les clés Supabase

# 3. Exécuter les migrations SQL dans Supabase Dashboard
# → SQL Editor → coller supabase/migrations/001_schema.sql
# → SQL Editor → coller supabase/seed.sql

# 4. Lancer le serveur de développement
npm run dev

# 5. Ouvrir http://localhost:3000
```
