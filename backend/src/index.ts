/**
 * Serveur Express principal pour Portfolio Analytics Dashboard
 * Point d'entrée de l'application backend
 */

import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import portfoliosRouter from './routes/portfolios';
import analyticsRouter from './routes/analytics';

// Charger les variables d'environnement
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger middleware simple
app.use((req: Request, res: Response, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/portfolios', portfoliosRouter);
app.use('/api/analytics', analyticsRouter);

// Route de health check
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Route racine
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Portfolio Analytics Dashboard API',
    version: '1.0.0',
    endpoints: {
      portfolios: '/api/portfolios',
      analytics: '/api/analytics/:id',
      health: '/health'
    }
  });
});

// Gestion des erreurs 404
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'Route non trouvée',
    statusCode: 404
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 Portfolio Analytics Dashboard API');
  console.log('='.repeat(50));
  console.log(`📡 Serveur démarré sur le port ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
  console.log(`📊 API Portfolios: http://localhost:${PORT}/api/portfolios`);
  console.log(`📈 API Analytics: http://localhost:${PORT}/api/analytics/:id`);
  console.log('='.repeat(50));
});

export default app;
