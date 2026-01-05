/**
 * Composant PortfolioList
 * Affiche la liste de tous les portfolios sous forme de cards
 */

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Portfolio } from '../types/portfolio';
import { getAllPortfolios } from '../services/api';

const PortfolioList = () => {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadPortfolios();
  }, []);

  const loadPortfolios = async () => {
    try {
      setLoading(true);
      const data = await getAllPortfolios();
      setPortfolios(data);
      setError(null);
    } catch (err) {
      setError('Impossible de charger les portfolios');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const calculateReturn = (portfolio: Portfolio) => {
    const returnAmount = portfolio.totalValue - portfolio.initialInvestment;
    const returnPercent = (returnAmount / portfolio.initialInvestment) * 100;
    return { amount: returnAmount, percent: returnPercent };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des portfolios...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <p className="text-red-800 font-semibold">Erreur</p>
          <p className="text-red-600 mt-2">{error}</p>
          <button
            onClick={loadPortfolios}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Portfolios</h1>
          <p className="mt-2 text-gray-600">
            Vue d'ensemble de vos {portfolios.length} portfolio{portfolios.length > 1 ? 's' : ''}
          </p>
        </div>

        {/* Grid de portfolios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolios.map((portfolio) => {
            const returns = calculateReturn(portfolio);
            const isPositive = returns.amount >= 0;

            return (
              <div
                key={portfolio.id}
                onClick={() => navigate(`/portfolio/${portfolio.id}`)}
                className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer overflow-hidden"
              >
                {/* Header de la card */}
                <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-6 text-white">
                  <h3 className="text-xl font-semibold mb-1">{portfolio.name}</h3>
                  <p className="text-primary-100 text-sm">{portfolio.owner}</p>
                </div>

                {/* Contenu de la card */}
                <div className="p-6">
                  {/* Valeur totale */}
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-1">Valeur totale</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {formatCurrency(portfolio.totalValue, portfolio.currency)}
                    </p>
                  </div>

                  {/* Performance */}
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-1">Performance</p>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-lg font-semibold ${
                          isPositive ? 'text-success-600' : 'text-danger-600'
                        }`}
                      >
                        {isPositive ? '+' : ''}
                        {returns.percent.toFixed(2)}%
                      </span>
                      <span className={`text-sm ${isPositive ? 'text-success-600' : 'text-danger-600'}`}>
                        ({isPositive ? '+' : ''}
                        {formatCurrency(returns.amount, portfolio.currency)})
                      </span>
                    </div>
                  </div>

                  {/* Informations supplémentaires */}
                  <div className="border-t pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Positions</span>
                      <span className="font-semibold text-gray-900">{portfolio.positions.length}</span>
                    </div>
                    <div className="flex justify-between text-sm mt-2">
                      <span className="text-gray-600">Investissement initial</span>
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(portfolio.initialInvestment, portfolio.currency)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 px-6 py-3 text-sm text-gray-600">
                  Mis à jour: {new Date(portfolio.lastUpdated).toLocaleDateString('fr-FR')}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PortfolioList;
