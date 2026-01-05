/**
 * Types et interfaces pour le Portfolio Analytics Dashboard
 */

// Position individuelle dans un portfolio (action ou obligation)
export interface Position {
  id: string;
  symbol: string; // Ex: "AAPL", "MSFT", "US10Y"
  name: string; // Nom complet de l'actif
  type: 'stock' | 'bond' | 'cash' | 'other';
  quantity: number;
  averagePrice: number; // Prix moyen d'achat
  currentPrice: number; // Prix actuel
  currency: string; // "USD", "EUR", etc.
  purchaseDate: string; // ISO date string
}

// Portfolio complet
export interface Portfolio {
  id: string;
  name: string;
  description: string;
  owner: string; // Nom du client
  createdDate: string; // ISO date string
  lastUpdated: string; // ISO date string
  totalValue: number; // Valeur totale actuelle
  initialInvestment: number; // Investissement initial total
  currency: string;
  positions: Position[];
}

// Allocation par type d'actif
export interface AssetAllocation {
  type: 'stock' | 'bond' | 'cash' | 'other';
  value: number;
  percentage: number;
}

// Métriques de performance
export interface PerformanceMetrics {
  totalReturn: number; // Rendement total en %
  totalReturnAmount: number; // Rendement en valeur absolue
  ytdReturn: number; // Year-to-date return en %
  sharpeRatio: number; // Ratio de Sharpe (rendement ajusté au risque)
  volatility: number; // Volatilité annualisée en %
}

// Analytics complet pour un portfolio
export interface PortfolioAnalytics {
  portfolioId: string;
  portfolioName: string;
  totalValue: number;
  performance: PerformanceMetrics;
  allocation: AssetAllocation[];
  topPositions: Position[]; // Top 5 positions par valeur
  generatedAt: string; // ISO date string
}

// Requête pour créer un nouveau portfolio
export interface CreatePortfolioRequest {
  name: string;
  description: string;
  owner: string;
  currency: string;
  initialInvestment: number;
  positions?: Position[];
}

// Réponse d'erreur standardisée
export interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
}
