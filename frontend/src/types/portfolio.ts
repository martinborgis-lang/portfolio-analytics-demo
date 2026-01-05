/**
 * Types TypeScript pour le frontend
 * Miroir des types backend pour la cohérence
 */

export interface Position {
  id: string;
  symbol: string;
  name: string;
  type: 'stock' | 'bond' | 'cash' | 'other';
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  currency: string;
  purchaseDate: string;
}

export interface Portfolio {
  id: string;
  name: string;
  description: string;
  owner: string;
  createdDate: string;
  lastUpdated: string;
  totalValue: number;
  initialInvestment: number;
  currency: string;
  positions: Position[];
}

export interface AssetAllocation {
  type: 'stock' | 'bond' | 'cash' | 'other';
  value: number;
  percentage: number;
}

export interface PerformanceMetrics {
  totalReturn: number;
  totalReturnAmount: number;
  ytdReturn: number;
  sharpeRatio: number;
  volatility: number;
}

export interface PortfolioAnalytics {
  portfolioId: string;
  portfolioName: string;
  totalValue: number;
  performance: PerformanceMetrics;
  allocation: AssetAllocation[];
  topPositions: Position[];
  generatedAt: string;
}

export interface CreatePortfolioRequest {
  name: string;
  description: string;
  owner: string;
  currency: string;
  initialInvestment: number;
  positions?: Position[];
}
