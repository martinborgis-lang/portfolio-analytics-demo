# Portfolio Analytics Dashboard

Application web full-stack professionnelle pour l'analyse et la gestion de portefeuilles financiers, dans un contexte de wealth management.

## Description

Portfolio Analytics Dashboard est une application de démonstration qui permet de :
- Visualiser et gérer plusieurs portefeuilles d'investissement
- Analyser les performances avec des métriques sophistiquées (Sharpe ratio, volatilité, rendements)
- Afficher l'allocation d'actifs avec des graphiques interactifs
- Suivre les positions individuelles et leurs performances
- Consulter les top positions de chaque portfolio

Cette application a été conçue pour démontrer la puissance du développement assisté par IA avec **Claude Code**.

## Stack Technique

### Backend
- **Node.js** - Runtime JavaScript
- **TypeScript** - Typage statique pour plus de robustesse
- **Express** - Framework web minimaliste
- **CORS** - Gestion des requêtes cross-origin
- **Jest** - Framework de tests (configuré)

### Frontend
- **React 18** - Bibliothèque UI moderne
- **TypeScript** - Type safety côté client
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Framework CSS utilitaire
- **React Router** - Navigation côté client
- **Recharts** - Bibliothèque de graphiques pour React

### Data
- Données mock en JSON (pas de base de données réelle)
- Simulation réaliste de portefeuilles wealth management

## Structure du Projet

```
portfolio-analytics-demo/
├── backend/
│   ├── src/
│   │   ├── index.ts              # Serveur Express principal
│   │   ├── routes/
│   │   │   ├── portfolios.ts     # Routes CRUD portfolios
│   │   │   └── analytics.ts      # Routes analytics/métriques
│   │   ├── services/
│   │   │   ├── portfolioService.ts   # Logique métier portfolios
│   │   │   └── analyticsService.ts   # Calculs métriques
│   │   ├── models/
│   │   │   └── types.ts          # Interfaces TypeScript
│   │   └── data/
│   │       └── mockPortfolios.json   # Données de test
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx               # Composant principal
│   │   ├── main.tsx              # Point d'entrée
│   │   ├── components/
│   │   │   ├── PortfolioList.tsx      # Liste des portfolios
│   │   │   ├── PortfolioDetail.tsx    # Détails d'un portfolio
│   │   │   └── AnalyticsDashboard.tsx # Dashboard analytics
│   │   ├── services/
│   │   │   └── api.ts            # Client API
│   │   └── types/
│   │       └── portfolio.ts      # Types TypeScript
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── README.md                     # Ce fichier
├── CLAUDE.md                     # Documentation technique
└── .gitignore
```

## Installation

### Prérequis
- Node.js 18+ installé
- npm ou yarn

### Étape 1 : Cloner le projet
```bash
git clone <repository-url>
cd portfolio-analytics-demo
```

### Étape 2 : Installer les dépendances du backend
```bash
cd backend
npm install
```

### Étape 3 : Configurer l'environnement backend
```bash
# Copier le fichier d'exemple
cp .env.example .env

# Le fichier .env contient déjà les bonnes valeurs par défaut :
# PORT=3001
# NODE_ENV=development
# FRONTEND_URL=http://localhost:5173
```

### Étape 4 : Installer les dépendances du frontend
```bash
cd ../frontend
npm install
```

## Lancement de l'Application

### Option 1 : Lancer Backend et Frontend séparément

**Terminal 1 - Backend :**
```bash
cd backend
npm run dev
```
Le serveur backend démarre sur `http://localhost:3001`

**Terminal 2 - Frontend :**
```bash
cd frontend
npm run dev
```
Le frontend démarre sur `http://localhost:5173`

### Option 2 : Lancer depuis la racine (recommandé)

Vous pouvez créer un script à la racine pour lancer les deux en parallèle.

**Ensuite, accédez à l'application :**
Ouvrez votre navigateur sur `http://localhost:5173`

## Endpoints API Disponibles

### Portfolios

- **GET** `/api/portfolios`
  - Récupère tous les portfolios
  - Response: `Portfolio[]`

- **GET** `/api/portfolios/:id`
  - Récupère un portfolio spécifique
  - Response: `Portfolio`

- **POST** `/api/portfolios`
  - Crée un nouveau portfolio
  - Body: `CreatePortfolioRequest`
  - Response: `Portfolio`

- **PUT** `/api/portfolios/:id`
  - Met à jour un portfolio
  - Body: `Partial<Portfolio>`
  - Response: `Portfolio`

- **DELETE** `/api/portfolios/:id`
  - Supprime un portfolio
  - Response: 204 No Content

- **POST** `/api/portfolios/:id/positions`
  - Ajoute une position à un portfolio
  - Body: `Position`
  - Response: `Portfolio`

### Analytics

- **GET** `/api/analytics/:id`
  - Récupère l'analyse complète d'un portfolio
  - Response: `PortfolioAnalytics`
  - Inclut :
    - Performance metrics (rendement total, YTD, Sharpe ratio, volatilité)
    - Allocation d'actifs par type
    - Top 5 positions

- **GET** `/api/analytics/:id/risk`
  - Récupère les métriques de risque
  - Response: Métriques de risque détaillées

### Health Check

- **GET** `/health`
  - Vérification de l'état du serveur
  - Response: Status, timestamp, uptime

## Fonctionnalités

### 1. Liste des Portfolios
- Affichage en grille de tous les portfolios
- Cards visuelles avec informations clés
- Valeur totale, performance, nombre de positions
- Navigation vers les détails d'un portfolio

### 2. Détails du Portfolio
- Vue détaillée d'un portfolio spécifique
- Tableau complet de toutes les positions
- Informations sur chaque actif (symbole, type, quantité, prix, performance)
- Calcul automatique des gains/pertes par position
- Badge coloré par type d'actif (Actions, Obligations, Liquidités, Autres)

### 3. Dashboard Analytics
- **Métriques de Performance :**
  - Rendement Total (en % et montant)
  - Rendement Year-to-Date (YTD)
  - Ratio de Sharpe (rendement ajusté au risque)
  - Volatilité annualisée

- **Graphique d'Allocation :**
  - Pie chart interactif montrant la répartition par type d'actif
  - Pourcentages et valeurs détaillées

- **Top 5 Positions :**
  - Bar chart des positions les plus importantes
  - Liste détaillée avec performances individuelles

- **Interprétation des Métriques :**
  - Explications pédagogiques des indicateurs

## Scripts Disponibles

### Backend
```bash
npm run dev      # Lancer en mode développement avec hot-reload
npm run build    # Compiler TypeScript vers JavaScript
npm start        # Lancer la version compilée
npm test         # Exécuter les tests Jest
```

### Frontend
```bash
npm run dev      # Lancer le serveur de développement Vite
npm run build    # Créer le build de production
npm run preview  # Prévisualiser le build de production
```

## Développé avec Claude Code

Ce projet a été entièrement développé avec l'assistance de **Claude Code**, l'outil de développement IA d'Anthropic.

Claude Code a permis de :
- Générer l'architecture complète full-stack
- Créer tous les fichiers de configuration (TypeScript, Tailwind, Vite, etc.)
- Implémenter la logique backend (services, routes, calculs de métriques)
- Développer les composants React avec TypeScript
- Configurer le routing et l'intégration API
- Créer des données mock réalistes
- Générer cette documentation

## Données de Démonstration

L'application inclut 5 portfolios exemple :
1. **Portfolio Croissance Dynamique** - Focus technologie et innovation
2. **Portfolio Équilibré Patrimoine** - Allocation équilibrée actions/obligations
3. **Portfolio Retraite Sécurisé** - Orientation conservatrice revenus
4. **Portfolio Dividendes Premium** - Stratégie de revenus dividendes
5. **Portfolio ESG Impact** - Investissement responsable ESG

Chaque portfolio contient des positions réalistes avec des données de marché simulées.

## Technologies Utilisées

- TypeScript strict mode pour la sécurité de type
- Gestion d'erreurs appropriée côté backend et frontend
- Code modulaire et maintenable
- Commentaires en français pour la clarté
- Design responsive avec Tailwind CSS
- Composants React réutilisables

## Améliorations Futures Possibles

- Authentification utilisateur
- Base de données réelle (PostgreSQL, MongoDB)
- Graphiques de performance historique
- Export PDF des rapports
- Comparaison de portfolios
- Alertes et notifications
- Mode sombre
- Tests unitaires et d'intégration complets

## Licence

MIT

## Contact

Pour toute question sur ce projet de démonstration, veuillez consulter la documentation dans `CLAUDE.md`.

---

**Note :** Cette application est une démonstration et utilise des données fictives. Elle n'est pas destinée à gérer de vrais investissements financiers.
