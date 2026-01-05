/**
 * Composant PortfolioDetail
 * Affiche les détails d'un portfolio spécifique avec ses positions
 */

import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Portfolio, Position } from '../types/portfolio';
import { getPortfolioById } from '../services/api';

const PortfolioDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadPortfolio(id);
    }
  }, [id]);

  const loadPortfolio = async (portfolioId: string) => {
    try {
      setLoading(true);
      const data = await getPortfolioById(portfolioId);
      setPortfolio(data);
      setError(null);
    } catch (err) {
      setError('Impossible de charger le portfolio');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
    }).format(value);
  };

  const calculatePositionValue = (position: Position) => {
    return position.quantity * position.currentPrice;
  };

  const calculatePositionReturn = (position: Position) => {
    const currentValue = calculatePositionValue(position);
    const initialValue = position.quantity * position.averagePrice;
    const returnAmount = currentValue - initialValue;
    const returnPercent = (returnAmount / initialValue) * 100;
    return { amount: returnAmount, percent: returnPercent };
  };

  const getAssetTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      stock: 'Action',
      bond: 'Obligation',
      cash: 'Liquidité',
      other: 'Autre',
    };
    return labels[type] || type;
  };

  const getAssetTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      stock: 'bg-blue-100 text-blue-800',
      bond: 'bg-green-100 text-green-800',
      cash: 'bg-gray-100 text-gray-800',
      other: 'bg-purple-100 text-purple-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement du portfolio...</p>
        </div>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <p className="text-red-800 font-semibold">Erreur</p>
          <p className="text-red-600 mt-2">{error || 'Portfolio introuvable'}</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retour à la liste
          </button>
        </div>
      </div>
    );
  }

  const totalReturn = portfolio.totalValue - portfolio.initialInvestment;
  const totalReturnPercent = (totalReturn / portfolio.initialInvestment) * 100;
  const isPositive = totalReturn >= 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Bouton retour */}
        <button
          onClick={() => navigate('/')}
          className="mb-6 flex items-center text-gray-600 hover:text-gray-900"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Retour à la liste
        </button>

        {/* Header du portfolio */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{portfolio.name}</h1>
              <p className="text-gray-600">{portfolio.description}</p>
              <p className="text-sm text-gray-500 mt-2">Propriétaire: {portfolio.owner}</p>
            </div>
            <button
              onClick={() => navigate(`/analytics/${portfolio.id}`)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Voir Analytics
            </button>
          </div>

          {/* Métriques principales */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-6 rounded-lg">
              <p className="text-sm text-primary-700 mb-1">Valeur Totale</p>
              <p className="text-3xl font-bold text-primary-900">
                {formatCurrency(portfolio.totalValue, portfolio.currency)}
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-lg">
              <p className="text-sm text-gray-700 mb-1">Investissement Initial</p>
              <p className="text-3xl font-bold text-gray-900">
                {formatCurrency(portfolio.initialInvestment, portfolio.currency)}
              </p>
            </div>
            <div
              className={`bg-gradient-to-br ${
                isPositive ? 'from-success-50 to-success-100' : 'from-danger-50 to-danger-100'
              } p-6 rounded-lg`}
            >
              <p className={`text-sm ${isPositive ? 'text-success-700' : 'text-danger-700'} mb-1`}>
                Gain/Perte
              </p>
              <p className={`text-3xl font-bold ${isPositive ? 'text-success-900' : 'text-danger-900'}`}>
                {isPositive ? '+' : ''}
                {totalReturnPercent.toFixed(2)}%
              </p>
              <p className={`text-sm ${isPositive ? 'text-success-700' : 'text-danger-700'} mt-1`}>
                {isPositive ? '+' : ''}
                {formatCurrency(totalReturn, portfolio.currency)}
              </p>
            </div>
          </div>
        </div>

        {/* Liste des positions */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Positions ({portfolio.positions.length})
          </h2>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actif
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantité
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Prix Moyen
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Prix Actuel
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Valeur
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Performance
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {portfolio.positions.map((position) => {
                  const positionReturn = calculatePositionReturn(position);
                  const positionValue = calculatePositionValue(position);
                  const isPosPositive = positionReturn.amount >= 0;

                  return (
                    <tr key={position.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{position.symbol}</div>
                          <div className="text-sm text-gray-500">{position.name}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getAssetTypeColor(
                            position.type
                          )}`}
                        >
                          {getAssetTypeLabel(position.type)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                        {position.quantity.toLocaleString('fr-FR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                        {formatCurrency(position.averagePrice, position.currency)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                        {formatCurrency(position.currentPrice, position.currency)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-semibold text-gray-900">
                        {formatCurrency(positionValue, position.currency)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div
                          className={`text-sm font-semibold ${
                            isPosPositive ? 'text-success-600' : 'text-danger-600'
                          }`}
                        >
                          {isPosPositive ? '+' : ''}
                          {positionReturn.percent.toFixed(2)}%
                        </div>
                        <div
                          className={`text-xs ${isPosPositive ? 'text-success-600' : 'text-danger-600'}`}
                        >
                          {isPosPositive ? '+' : ''}
                          {formatCurrency(positionReturn.amount, position.currency)}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioDetail;
