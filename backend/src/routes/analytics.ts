/**
 * Routes API pour les analytics des portfolios
 * Endpoints pour métriques, Sharpe ratio, allocations, etc.
 */

import express, { Request, Response } from 'express';
import { generatePortfolioAnalytics, calculateRiskMetrics } from '../services/analyticsService';

const router = express.Router();

/**
 * GET /api/analytics/:id
 * Récupère l'analyse complète d'un portfolio
 */
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const analytics = generatePortfolioAnalytics(id);

    if (!analytics) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Portfolio avec l'ID ${id} introuvable`,
        statusCode: 404
      });
    }

    res.json(analytics);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Erreur lors de la génération de l\'analyse',
      statusCode: 500
    });
  }
});

/**
 * GET /api/analytics/:id/risk
 * Récupère les métriques de risque d'un portfolio
 */
router.get('/:id/risk', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const riskMetrics = calculateRiskMetrics(id);

    if (!riskMetrics) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Portfolio avec l'ID ${id} introuvable`,
        statusCode: 404
      });
    }

    res.json(riskMetrics);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Erreur lors du calcul des métriques de risque',
      statusCode: 500
    });
  }
});

export default router;
