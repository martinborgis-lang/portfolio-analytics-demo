# CLAUDE.md - Documentation Technique pour Claude Code

Ce fichier contient la documentation technique du projet Portfolio Analytics Dashboard pour faciliter les futures modifications avec Claude Code.

## Contexte du Projet

**Nom :** Portfolio Analytics Dashboard
**Type :** Application web full-stack de démonstration
**Domaine :** Wealth Management / Analyse de portefeuilles financiers
**Objectif :** Démontrer les capacités de développement assisté par IA (Claude Code)

### Cas d'Usage Principal
L'application permet à un gestionnaire de patrimoine (ou un investisseur) de :
- Visualiser plusieurs portefeuilles d'investissement
- Analyser les performances avec des métriques financières avancées
- Consulter l'allocation d'actifs
- Suivre les positions individuelles et leurs gains/pertes

## Architecture Technique

### Vue d'Ensemble
```
┌─────────────────┐         ┌─────────────────┐
│   Frontend      │         │    Backend      │
│   React + Vite  │ ◄─────► │  Express + TS   │
│   Port 5173     │  HTTP   │  Port 3001      │
└─────────────────┘         └─────────────────┘
                                     │
                                     ▼
                            ┌─────────────────┐
                            │  Mock Data JSON │
                            │  (In-memory)    │
                            └─────────────────┘
```

### Stack Détaillée

#### Backend
- **Runtime :** Node.js 18+
- **Langage :** TypeScript (strict mode activé)
- **Framework :** Express.js
- **Middlewares :**
  - `cors` : Gestion CORS pour frontend
  - `express.json()` : Parse JSON bodies
  - Logger custom : Log toutes les requêtes

#### Frontend
- **Bibliothèque UI :** React 18 (avec hooks)
- **Langage :** TypeScript (strict mode)
- **Build Tool :** Vite (pour performance)
- **Styling :** Tailwind CSS 3
- **Routing :** React Router v6
- **Charts :** Recharts (PieChart, BarChart)

#### Data Layer
- Fichier JSON statique (`mockPortfolios.json`)
- Stockage en mémoire (variable `portfolios` dans `portfolioService.ts`)
- Pas de base de données réelle (c'est une démo)

## Conventions de Code

### TypeScript
- **Mode strict activé** dans tous les `tsconfig.json`
- **Pas de `any`** : Tous les types doivent être explicites
- **Interfaces plutôt que types** pour les objets métier
- **Exports nommés** préférés aux exports par défaut (sauf pour composants React)

### Naming Conventions

**Backend :**
- Fichiers : `camelCase.ts` (ex: `portfolioService.ts`)
- Interfaces : `PascalCase` (ex: `Portfolio`, `PortfolioAnalytics`)
- Fonctions : `camelCase` (ex: `getAllPortfolios`, `calculateSharpeRatio`)
- Routes : `kebab-case` ou `/api/resource/:id`

**Frontend :**
- Composants : `PascalCase.tsx` (ex: `PortfolioList.tsx`)
- Hooks custom : `useCamelCase` (si ajoutés)
- Types : `PascalCase` (ex: `Portfolio`)
- Fonctions utilitaires : `camelCase`

### Structure des Fichiers

**Backend :**
```
backend/src/
  index.ts           → Point d'entrée, serveur Express
  routes/            → Définition des endpoints REST
  services/          → Logique métier (business logic)
  models/            → Types et interfaces TypeScript
  data/              → Données mock JSON
```

**Frontend :**
```
frontend/src/
  main.tsx           → Point d'entrée React
  App.tsx            → Composant racine avec Router
  components/        → Composants React de page
  services/          → Clients API (fetch)
  types/             → Types TypeScript partagés
```

## Structure des Données

### Types Principaux

#### Portfolio
```typescript
interface Portfolio {
  id: string;                    // Format: "ptf-XXX"
  name: string;                  // Nom du portfolio
  description: string;           // Description
  owner: string;                 // Nom du propriétaire
  createdDate: string;           // ISO date string
  lastUpdated: string;           // ISO date string
  totalValue: number;            // Valeur actuelle totale
  initialInvestment: number;     // Investissement initial
  currency: string;              // "EUR", "USD", etc.
  positions: Position[];         // Tableau de positions
}
```

#### Position
```typescript
interface Position {
  id: string;                    // Format: "pos-XXX"
  symbol: string;                // Ticker (ex: "AAPL", "MSFT")
  name: string;                  // Nom complet
  type: 'stock' | 'bond' | 'cash' | 'other';
  quantity: number;              // Nombre d'unités
  averagePrice: number;          // Prix moyen d'achat
  currentPrice: number;          // Prix actuel
  currency: string;
  purchaseDate: string;          // ISO date string
}
```

#### PortfolioAnalytics
```typescript
interface PortfolioAnalytics {
  portfolioId: string;
  portfolioName: string;
  totalValue: number;
  performance: PerformanceMetrics;
  allocation: AssetAllocation[];
  topPositions: Position[];      // Top 5
  generatedAt: string;
}
```

### Calculs de Métriques

#### Sharpe Ratio
```
Sharpe Ratio = (Rendement Annuel - Taux Sans Risque) / Volatilité
```
- Taux sans risque assumé : 3%
- Plus le ratio est élevé, meilleur est le rendement ajusté au risque
- > 1 : Excellent | 0.5-1 : Bon | < 0.5 : Moyen

#### Volatilité
Calculée comme moyenne pondérée des volatilités par type :
- Actions : 18% annualisée
- Obligations : 6% annualisée
- Cash : 0.5% annualisée
- Autres : 12% annualisée

#### YTD Return
Simplifié pour la démo : 60% du rendement total
(En production, il faudrait la valeur au 1er janvier)

## Endpoints API

### Format des Réponses

**Succès :**
```json
{
  // Données directement
}
```

**Erreur :**
```json
{
  "error": "NotFound",
  "message": "Portfolio avec l'ID xxx introuvable",
  "statusCode": 404
}
```

### Routes Disponibles

| Méthode | Endpoint | Description | Body | Response |
|---------|----------|-------------|------|----------|
| GET | `/api/portfolios` | Liste tous | - | `Portfolio[]` |
| GET | `/api/portfolios/:id` | Détails | - | `Portfolio` |
| POST | `/api/portfolios` | Créer | `CreatePortfolioRequest` | `Portfolio` |
| PUT | `/api/portfolios/:id` | Modifier | `Partial<Portfolio>` | `Portfolio` |
| DELETE | `/api/portfolios/:id` | Supprimer | - | 204 |
| POST | `/api/portfolios/:id/positions` | Ajouter position | `Position` | `Portfolio` |
| GET | `/api/analytics/:id` | Analytics complet | - | `PortfolioAnalytics` |
| GET | `/api/analytics/:id/risk` | Métriques risque | - | Métriques |

## Configuration des Ports

- **Backend :** Port `3001` (configurable via `.env`)
- **Frontend :** Port `5173` (défaut Vite)
- **Proxy Vite :** `/api` → `http://localhost:3001`

### Variables d'Environnement Backend

Fichier : `backend/.env`
```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## Composants React

### PortfolioList
- Route : `/`
- Affiche une grille de portfolios
- Cards avec valeur, performance, nombre de positions
- Navigation vers détails au clic

### PortfolioDetail
- Route : `/portfolio/:id`
- Détails d'un portfolio spécifique
- Tableau de toutes les positions
- Calcul gains/pertes par position
- Bouton vers Analytics

### AnalyticsDashboard
- Route : `/analytics/:id`
- Métriques de performance (4 cards)
- PieChart allocation d'actifs
- BarChart top 5 positions
- Interprétations pédagogiques

## Comment Ajouter des Fonctionnalités

### Ajouter un Nouveau Endpoint Backend

1. **Définir le type dans `models/types.ts`** (si nécessaire)
2. **Créer la fonction dans le service approprié**
   ```typescript
   // backend/src/services/portfolioService.ts
   export const maNouvelleFonction = (params) => {
     // logique métier
   };
   ```
3. **Ajouter la route dans `routes/`**
   ```typescript
   router.get('/nouveau-endpoint', (req, res) => {
     const result = maNouvelleFonction(req.params.xxx);
     res.json(result);
   });
   ```

### Ajouter un Nouveau Composant Frontend

1. **Créer le fichier dans `frontend/src/components/`**
   ```typescript
   // MonComposant.tsx
   import { useState, useEffect } from 'react';

   const MonComposant = () => {
     // logique composant
     return <div>...</div>;
   };

   export default MonComposant;
   ```

2. **Ajouter la route dans `App.tsx`**
   ```typescript
   <Route path="/mon-chemin" element={<MonComposant />} />
   ```

3. **Créer le service API si nécessaire**
   ```typescript
   // frontend/src/services/api.ts
   export const fetchNouvelleDonnee = async () => {
     const response = await fetch('/api/nouveau-endpoint');
     return handleResponse(response);
   };
   ```

### Ajouter un Nouveau Type d'Actif

1. **Mettre à jour l'union type dans `types.ts`**
   ```typescript
   type: 'stock' | 'bond' | 'cash' | 'other' | 'crypto'
   ```

2. **Ajouter la couleur dans le composant**
   ```typescript
   const COLORS = {
     ...
     crypto: '#f97316'  // Orange
   };
   ```

3. **Ajouter le label**
   ```typescript
   const getAssetTypeLabel = (type: string) => {
     ...
     crypto: 'Cryptomonnaie'
   };
   ```

4. **Ajouter la volatilité dans `analyticsService.ts`**
   ```typescript
   const volatilityByType = {
     ...
     crypto: 80.0  // Très volatile
   };
   ```

## Tests

### Backend
Framework configuré : **Jest**

Pour ajouter des tests :
```typescript
// backend/src/services/__tests__/portfolioService.test.ts
import { getAllPortfolios } from '../portfolioService';

describe('portfolioService', () => {
  test('getAllPortfolios retourne un tableau', () => {
    const portfolios = getAllPortfolios();
    expect(Array.isArray(portfolios)).toBe(true);
  });
});
```

### Frontend
Pas de tests configurés actuellement (possibilité d'ajouter Vitest).

## Gestion d'Erreurs

### Backend
- Try-catch dans toutes les routes
- Réponses d'erreur standardisées avec `ErrorResponse`
- Status codes HTTP appropriés (404, 400, 500)

### Frontend
- Try-catch dans les appels API
- États `error` dans les composants
- Affichage de messages d'erreur utilisateur-friendly
- Bouton "Réessayer" en cas d'échec

## Performance

### Backend
- Données en mémoire (très rapide)
- Pas de requêtes DB
- Calculs synchrones (acceptable pour démo)

### Frontend
- Lazy loading des routes (si ajouté)
- Recharts optimisé pour graphiques
- Vite pour hot-reload ultra-rapide en dev

## Sécurité

### Actuellement Implémenté
- CORS configuré avec origine spécifique
- Validation basique des inputs
- TypeScript strict (évite certaines erreurs)

### À Ajouter en Production
- Authentification JWT
- Validation avec bibliothèque (Zod, Joi)
- Rate limiting
- Helmet.js pour headers sécurisés
- Sanitization des inputs
- HTTPS uniquement

## Déploiement

### Backend
```bash
cd backend
npm run build    # Compile TypeScript
npm start        # Lance depuis dist/
```

### Frontend
```bash
cd frontend
npm run build    # Crée dist/ optimisé
```

Servir `frontend/dist/` avec un serveur static (Nginx, Vercel, Netlify).

### Variables d'Environnement Production
- `PORT` : Port backend
- `NODE_ENV=production`
- `FRONTEND_URL` : URL réelle du frontend

## Commandes Utiles

```bash
# Installation complète
cd backend && npm install && cd ../frontend && npm install

# Développement (2 terminaux)
cd backend && npm run dev
cd frontend && npm run dev

# Build production
cd backend && npm run build
cd frontend && npm run build

# Nettoyage
rm -rf backend/node_modules frontend/node_modules
rm -rf backend/dist frontend/dist
```

## Limites Connues (Démo)

1. **Pas de persistance** : Redémarrer le serveur = perte des modifications
2. **Métriques simplifiées** : Calculs YTD, Sharpe ratio basiques
3. **Pas de données historiques** : Graphiques temps réel non disponibles
4. **Pas d'authentification** : Accès libre à tous les portfolios
5. **Mono-devise analytics** : Assume EUR, pas de conversion

## Ressources et Documentation

- [Express.js](https://expressjs.com/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [Vite](https://vitejs.dev/)

## Support Claude Code

Ce projet a été conçu pour être facilement modifiable avec Claude Code. Chaque fichier contient :
- Commentaires clairs en français
- Types explicites
- Structure modulaire
- Séparation des responsabilités

Pour modifier avec Claude, référencez ce fichier pour comprendre l'architecture et les conventions.

---

**Version :** 1.0.0
**Dernière mise à jour :** Janvier 2026
**Développé avec :** Claude Code par Anthropic
