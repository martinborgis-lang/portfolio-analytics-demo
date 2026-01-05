/**
 * Service API pour communiquer avec le backend
 * Gère tous les appels HTTP vers l'API
 */

import { Portfolio, PortfolioAnalytics, CreatePortfolioRequest } from '../types/portfolio';

const API_BASE_URL = '/api';

/**
 * Gestion des erreurs HTTP
 */
const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({
      error: 'Unknown Error',
      message: 'Une erreur est survenue',
    }));
    throw new Error(error.message || 'Erreur lors de la requête');
  }
  return response.json();
};

/**
 * Récupère tous les portfolios
 */
export const getAllPortfolios = async (): Promise<Portfolio[]> => {
  const response = await fetch(`${API_BASE_URL}/portfolios`);
  return handleResponse<Portfolio[]>(response);
};

/**
 * Récupère un portfolio par son ID
 */
export const getPortfolioById = async (id: string): Promise<Portfolio> => {
  const response = await fetch(`${API_BASE_URL}/portfolios/${id}`);
  return handleResponse<Portfolio>(response);
};

/**
 * Crée un nouveau portfolio
 */
export const createPortfolio = async (data: CreatePortfolioRequest): Promise<Portfolio> => {
  const response = await fetch(`${API_BASE_URL}/portfolios`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  return handleResponse<Portfolio>(response);
};

/**
 * Met à jour un portfolio
 */
export const updatePortfolio = async (id: string, updates: Partial<Portfolio>): Promise<Portfolio> => {
  const response = await fetch(`${API_BASE_URL}/portfolios/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  });
  return handleResponse<Portfolio>(response);
};

/**
 * Supprime un portfolio
 */
export const deletePortfolio = async (id: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/portfolios/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Erreur lors de la suppression du portfolio');
  }
};

/**
 * Récupère l'analyse d'un portfolio
 */
export const getPortfolioAnalytics = async (id: string): Promise<PortfolioAnalytics> => {
  const response = await fetch(`${API_BASE_URL}/analytics/${id}`);
  return handleResponse<PortfolioAnalytics>(response);
};
