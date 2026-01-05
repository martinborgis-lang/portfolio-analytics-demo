/**
 * Service d'analytics pour les portfolios
 * Calcule les métriques de performance, allocations, ratios, etc.
 */

import { Portfolio, PortfolioAnalytics, PerformanceMetrics, AssetAllocation, Position } from '../models/types';
import { getPortfolioById } from './portfolioService';

/**
 * Génère l'analyse complète d'un portfolio
 */
export const generatePortfolioAnalytics = (portfolioId: string): PortfolioAnalytics | null => {
  const portfolio = getPortfolioById(portfolioId);

  if (!portfolio) {
    return null;
  }

  const totalValue = calculateTotalValue(portfolio);
  const performance = calculatePerformanceMetrics(portfolio);
  const allocation = calculateAssetAllocation(portfolio);
  const topPositions = getTopPositions(portfolio, 5);

  return {
    portfolioId: portfolio.id,
    portfolioName: portfolio.name,
    totalValue,
    performance,
    allocation,
    topPositions,
    generatedAt: new Date().toISOString()
  };
};

/**
 * Calcule la valeur totale actuelle du portfolio
 */
const calculateTotalValue = (portfolio: Portfolio): number => {
  return portfolio.positions.reduce((total, position) => {
    return total + (position.quantity * position.currentPrice);
  }, 0);
};

/**
 * Calcule les métriques de performance
 */
const calculatePerformanceMetrics = (portfolio: Portfolio): PerformanceMetrics => {
  const totalValue = calculateTotalValue(portfolio);
  const initialInvestment = portfolio.initialInvestment;

  // Rendement total
  const totalReturnAmount = totalValue - initialInvestment;
  const totalReturn = (totalReturnAmount / initialInvestment) * 100;

  // YTD return (simplifié - assume que la date de création est le début d'année)
  const ytdReturn = calculateYTDReturn(portfolio);

  // Ratio de Sharpe (simplifié pour la démo)
  const sharpeRatio = calculateSharpeRatio(portfolio);

  // Volatilité annualisée (simulée pour la démo)
  const volatility = calculateVolatility(portfolio);

  return {
    totalReturn,
    totalReturnAmount,
    ytdReturn,
    sharpeRatio,
    volatility
  };
};

/**
 * Calcule le rendement Year-to-Date
 * Simplifié pour la démo
 */
const calculateYTDReturn = (portfolio: Portfolio): number => {
  // Pour la démo, on simule un YTD basé sur le rendement total
  // En production, il faudrait la valeur au 1er janvier
  const totalValue = calculateTotalValue(portfolio);
  const initialInvestment = portfolio.initialInvestment;
  const totalReturn = ((totalValue - initialInvestment) / initialInvestment) * 100;

  // Simuler un YTD comme une fraction du rendement total
  return totalReturn * 0.6; // Assume que 60% du rendement a été fait cette année
};

/**
 * Calcule le ratio de Sharpe
 * (Rendement - Taux sans risque) / Volatilité
 * Simplifié pour la démo
 */
const calculateSharpeRatio = (portfolio: Portfolio): number => {
  const totalValue = calculateTotalValue(portfolio);
  const initialInvestment = portfolio.initialInvestment;
  const annualReturn = ((totalValue - initialInvestment) / initialInvestment) * 100;

  const riskFreeRate = 3.0; // Taux sans risque assumé à 3%
  const volatility = calculateVolatility(portfolio);

  if (volatility === 0) return 0;

  return (annualReturn - riskFreeRate) / volatility;
};

/**
 * Calcule la volatilité annualisée
 * Simplifié pour la démo - basé sur l'allocation
 */
const calculateVolatility = (portfolio: Portfolio): number => {
  const allocation = calculateAssetAllocation(portfolio);

  // Volatilités typiques par classe d'actifs
  const volatilityByType: Record<string, number> = {
    stock: 18.0,  // Actions: ~18% volatilité annuelle
    bond: 6.0,    // Obligations: ~6% volatilité annuelle
    cash: 0.5,    // Cash: quasi nulle
    other: 12.0   // Autres: moyenne
  };

  // Calcul de la volatilité pondérée
  const weightedVolatility = allocation.reduce((total, asset) => {
    const assetVolatility = volatilityByType[asset.type] || 10.0;
    return total + (assetVolatility * asset.percentage / 100);
  }, 0);

  return Number(weightedVolatility.toFixed(2));
};

/**
 * Calcule l'allocation par type d'actif
 */
const calculateAssetAllocation = (portfolio: Portfolio): AssetAllocation[] => {
  const totalValue = calculateTotalValue(portfolio);

  // Grouper les positions par type
  const allocationMap = new Map<string, number>();

  portfolio.positions.forEach(position => {
    const positionValue = position.quantity * position.currentPrice;
    const currentValue = allocationMap.get(position.type) || 0;
    allocationMap.set(position.type, currentValue + positionValue);
  });

  // Convertir en tableau avec pourcentages
  const allocation: AssetAllocation[] = [];
  allocationMap.forEach((value, type) => {
    allocation.push({
      type: type as 'stock' | 'bond' | 'cash' | 'other',
      value,
      percentage: Number(((value / totalValue) * 100).toFixed(2))
    });
  });

  // Trier par valeur décroissante
  return allocation.sort((a, b) => b.value - a.value);
};

/**
 * Récupère les top N positions par valeur
 */
const getTopPositions = (portfolio: Portfolio, limit: number): Position[] => {
  // Calculer la valeur de chaque position et trier
  const positionsWithValue = portfolio.positions.map(position => ({
    ...position,
    totalValue: position.quantity * position.currentPrice
  }));

  // Trier par valeur décroissante et prendre les top N
  return positionsWithValue
    .sort((a, b) => b.totalValue - a.totalValue)
    .slice(0, limit)
    .map(({ totalValue, ...position }) => position); // Enlever le champ temporaire
};

/**
 * Calcule les métriques de risque pour un portfolio
 */
export const calculateRiskMetrics = (portfolioId: string) => {
  const portfolio = getPortfolioById(portfolioId);

  if (!portfolio) {
    return null;
  }

  const volatility = calculateVolatility(portfolio);
  const sharpeRatio = calculateSharpeRatio(portfolio);
  const allocation = calculateAssetAllocation(portfolio);

  // Score de diversification (0-100, basé sur le nombre de positions et l'équilibre)
  const diversificationScore = calculateDiversificationScore(portfolio);

  return {
    volatility,
    sharpeRatio,
    diversificationScore,
    allocation
  };
};

/**
 * Calcule un score de diversification
 */
const calculateDiversificationScore = (portfolio: Portfolio): number => {
  const numPositions = portfolio.positions.length;
  const allocation = calculateAssetAllocation(portfolio);

  // Score basé sur le nombre de positions (max 50 points)
  let score = Math.min(numPositions * 5, 50);

  // Bonus pour équilibre entre types d'actifs (max 50 points)
  const numAssetTypes = allocation.length;
  const typeBonus = Math.min(numAssetTypes * 12.5, 50);

  score += typeBonus;

  // Pénalité si une position domine (>40% du portfolio)
  const maxAllocation = Math.max(...allocation.map(a => a.percentage));
  if (maxAllocation > 40) {
    score -= (maxAllocation - 40);
  }

  return Math.max(0, Math.min(100, score));
};
