/**
 * Service de gestion des portfolios
 * Gère la logique métier pour la création, lecture, mise à jour et suppression des portfolios
 */

import { Portfolio, CreatePortfolioRequest, Position } from '../models/types';
import portfoliosData from '../data/mockPortfolios.json';

// En-mémoire storage (pour la démo - en production utiliser une vraie DB)
let portfolios: Portfolio[] = portfoliosData as Portfolio[];

/**
 * Récupère tous les portfolios
 */
export const getAllPortfolios = (): Portfolio[] => {
  return portfolios;
};

/**
 * Récupère un portfolio par son ID
 */
export const getPortfolioById = (id: string): Portfolio | undefined => {
  return portfolios.find(p => p.id === id);
};

/**
 * Crée un nouveau portfolio
 */
export const createPortfolio = (request: CreatePortfolioRequest): Portfolio => {
  // Génération d'un ID unique
  const id = `ptf-${String(portfolios.length + 1).padStart(3, '0')}`;

  const now = new Date().toISOString();

  const newPortfolio: Portfolio = {
    id,
    name: request.name,
    description: request.description,
    owner: request.owner,
    currency: request.currency,
    initialInvestment: request.initialInvestment,
    totalValue: request.initialInvestment, // Au départ, valeur = investissement initial
    createdDate: now,
    lastUpdated: now,
    positions: request.positions || []
  };

  portfolios.push(newPortfolio);
  return newPortfolio;
};

/**
 * Met à jour un portfolio existant
 */
export const updatePortfolio = (id: string, updates: Partial<Portfolio>): Portfolio | undefined => {
  const index = portfolios.findIndex(p => p.id === id);

  if (index === -1) {
    return undefined;
  }

  portfolios[index] = {
    ...portfolios[index],
    ...updates,
    id, // Assurer que l'ID ne change pas
    lastUpdated: new Date().toISOString()
  };

  return portfolios[index];
};

/**
 * Supprime un portfolio
 */
export const deletePortfolio = (id: string): boolean => {
  const initialLength = portfolios.length;
  portfolios = portfolios.filter(p => p.id !== id);
  return portfolios.length < initialLength;
};

/**
 * Ajoute une position à un portfolio
 */
export const addPosition = (portfolioId: string, position: Position): Portfolio | undefined => {
  const portfolio = getPortfolioById(portfolioId);

  if (!portfolio) {
    return undefined;
  }

  // Générer un ID unique pour la position
  const maxId = Math.max(
    0,
    ...portfolios.flatMap(p => p.positions).map(pos => {
      const match = pos.id.match(/pos-(\d+)/);
      return match ? parseInt(match[1], 10) : 0;
    })
  );

  const newPosition: Position = {
    ...position,
    id: `pos-${String(maxId + 1).padStart(3, '0')}`
  };

  portfolio.positions.push(newPosition);
  portfolio.lastUpdated = new Date().toISOString();

  // Recalculer la valeur totale
  portfolio.totalValue = calculateTotalValue(portfolio);

  return portfolio;
};

/**
 * Calcule la valeur totale d'un portfolio
 */
const calculateTotalValue = (portfolio: Portfolio): number => {
  return portfolio.positions.reduce((total, position) => {
    return total + (position.quantity * position.currentPrice);
  }, 0);
};
