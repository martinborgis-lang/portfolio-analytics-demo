/**
 * Routes API pour la gestion des portfolios
 * Endpoints: GET, POST, PUT, DELETE pour les portfolios
 */

import express, { Request, Response } from 'express';
import {
  getAllPortfolios,
  getPortfolioById,
  createPortfolio,
  updatePortfolio,
  deletePortfolio,
  addPosition
} from '../services/portfolioService';
import { CreatePortfolioRequest, Position } from '../models/types';

const router = express.Router();

/**
 * GET /api/portfolios
 * Récupère tous les portfolios
 */
router.get('/', (req: Request, res: Response) => {
  try {
    const portfolios = getAllPortfolios();
    res.json(portfolios);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Erreur lors de la récupération des portfolios',
      statusCode: 500
    });
  }
});

/**
 * GET /api/portfolios/:id
 * Récupère un portfolio par son ID
 */
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const portfolio = getPortfolioById(id);

    if (!portfolio) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Portfolio avec l'ID ${id} introuvable`,
        statusCode: 404
      });
    }

    res.json(portfolio);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Erreur lors de la récupération du portfolio',
      statusCode: 500
    });
  }
});

/**
 * POST /api/portfolios
 * Crée un nouveau portfolio
 */
router.post('/', (req: Request, res: Response) => {
  try {
    const portfolioData: CreatePortfolioRequest = req.body;

    // Validation basique
    if (!portfolioData.name || !portfolioData.owner || !portfolioData.currency) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Les champs name, owner et currency sont requis',
        statusCode: 400
      });
    }

    if (typeof portfolioData.initialInvestment !== 'number' || portfolioData.initialInvestment <= 0) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'initialInvestment doit être un nombre positif',
        statusCode: 400
      });
    }

    const newPortfolio = createPortfolio(portfolioData);
    res.status(201).json(newPortfolio);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Erreur lors de la création du portfolio',
      statusCode: 500
    });
  }
});

/**
 * PUT /api/portfolios/:id
 * Met à jour un portfolio existant
 */
router.put('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedPortfolio = updatePortfolio(id, updates);

    if (!updatedPortfolio) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Portfolio avec l'ID ${id} introuvable`,
        statusCode: 404
      });
    }

    res.json(updatedPortfolio);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Erreur lors de la mise à jour du portfolio',
      statusCode: 500
    });
  }
});

/**
 * DELETE /api/portfolios/:id
 * Supprime un portfolio
 */
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = deletePortfolio(id);

    if (!deleted) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Portfolio avec l'ID ${id} introuvable`,
        statusCode: 404
      });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Erreur lors de la suppression du portfolio',
      statusCode: 500
    });
  }
});

/**
 * POST /api/portfolios/:id/positions
 * Ajoute une position à un portfolio
 */
router.post('/:id/positions', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const position: Position = req.body;

    // Validation basique
    if (!position.symbol || !position.name || !position.type) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Les champs symbol, name et type sont requis',
        statusCode: 400
      });
    }

    const updatedPortfolio = addPosition(id, position);

    if (!updatedPortfolio) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Portfolio avec l'ID ${id} introuvable`,
        statusCode: 404
      });
    }

    res.status(201).json(updatedPortfolio);
  } catch (error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Erreur lors de l\'ajout de la position',
      statusCode: 500
    });
  }
});

export default router;
