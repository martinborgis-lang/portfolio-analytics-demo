/**
 * Composant AnalyticsDashboard
 * Dashboard avec métriques et graphiques d'analyse du portfolio
 */

import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { PortfolioAnalytics } from '../types/portfolio';
import { getPortfolioAnalytics } from '../services/api';

const AnalyticsDashboard = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState<PortfolioAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadAnalytics(id);
    }
  }, [id]);

  const loadAnalytics = async (portfolioId: string) => {
    try {
      setLoading(true);
      const data = await getPortfolioAnalytics(portfolioId);
      setAnalytics(data);
      setError(null);
    } catch (err) {
      setError('Impossible de charger les analytics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Couleurs pour les différents types d'actifs
  const COLORS: Record<string, string> = {
    stock: '#3b82f6',    // Bleu
    bond: '#22c55e',     // Vert
    cash: '#6b7280',     // Gris
    other: '#a855f7',    // Violet
  };

  const getAssetTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      stock: 'Actions',
      bond: 'Obligations',
      cash: 'Liquidités',
      other: 'Autres',
    };
    return labels[type] || type;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des analytics...</p>
        </div>
      </div>
    );
  }

  if (error || !analytics) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <p className="text-red-800 font-semibold">Erreur</p>
          <p className="text-red-600 mt-2">{error || 'Analytics introuvables'}</p>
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

  const { performance, allocation, topPositions } = analytics;
  const isPositive = performance.totalReturn >= 0;

  // Préparer les données pour le graphique d'allocation
  const allocationData = allocation.map((item) => ({
    name: getAssetTypeLabel(item.type),
    value: item.value,
    percentage: item.percentage,
    type: item.type,
  }));

  // Préparer les données pour le graphique des top positions
  const topPositionsData = topPositions.map((pos) => ({
    name: pos.symbol,
    value: pos.quantity * pos.currentPrice,
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Bouton retour */}
        <button
          onClick={() => navigate(`/portfolio/${id}`)}
          className="mb-6 flex items-center text-gray-600 hover:text-gray-900"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Retour au portfolio
        </button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Analytics - {analytics.portfolioName}</h1>
          <p className="mt-2 text-gray-600">
            Analyse générée le {new Date(analytics.generatedAt).toLocaleString('fr-FR')}
          </p>
        </div>

        {/* Métriques de performance */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-2">Rendement Total</p>
            <p className={`text-3xl font-bold ${isPositive ? 'text-success-600' : 'text-danger-600'}`}>
              {isPositive ? '+' : ''}
              {performance.totalReturn.toFixed(2)}%
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {isPositive ? '+' : ''}
              {formatCurrency(performance.totalReturnAmount)}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-2">Rendement YTD</p>
            <p className={`text-3xl font-bold ${performance.ytdReturn >= 0 ? 'text-success-600' : 'text-danger-600'}`}>
              {performance.ytdReturn >= 0 ? '+' : ''}
              {performance.ytdReturn.toFixed(2)}%
            </p>
            <p className="text-sm text-gray-500 mt-1">Year-to-Date</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-2">Ratio de Sharpe</p>
            <p className="text-3xl font-bold text-primary-600">{performance.sharpeRatio.toFixed(2)}</p>
            <p className="text-sm text-gray-500 mt-1">
              {performance.sharpeRatio > 1 ? 'Excellent' : performance.sharpeRatio > 0.5 ? 'Bon' : 'Moyen'}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-2">Volatilité</p>
            <p className="text-3xl font-bold text-orange-600">{performance.volatility.toFixed(2)}%</p>
            <p className="text-sm text-gray-500 mt-1">Annualisée</p>
          </div>
        </div>

        {/* Graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Graphique d'allocation */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Allocation d'Actifs</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage.toFixed(1)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.type]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>

            {/* Détails de l'allocation */}
            <div className="mt-6 space-y-2">
              {allocation.map((item) => (
                <div key={item.type} className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div
                      className="w-4 h-4 rounded mr-2"
                      style={{ backgroundColor: COLORS[item.type] }}
                    ></div>
                    <span className="text-sm text-gray-700">{getAssetTypeLabel(item.type)}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{formatCurrency(item.value)}</p>
                    <p className="text-xs text-gray-500">{item.percentage.toFixed(2)}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Graphique des top positions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Top 5 Positions</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topPositionsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`} />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                />
                <Bar dataKey="value" fill="#0ea5e9" />
              </BarChart>
            </ResponsiveContainer>

            {/* Liste des top positions */}
            <div className="mt-6 space-y-2">
              {topPositions.map((position, index) => {
                const value = position.quantity * position.currentPrice;
                const returnAmount = value - position.quantity * position.averagePrice;
                const returnPercent = (returnAmount / (position.quantity * position.averagePrice)) * 100;
                const isPosPositive = returnAmount >= 0;

                return (
                  <div key={position.id} className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {index + 1}. {position.symbol}
                      </p>
                      <p className="text-xs text-gray-500">{position.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{formatCurrency(value)}</p>
                      <p className={`text-xs ${isPosPositive ? 'text-success-600' : 'text-danger-600'}`}>
                        {isPosPositive ? '+' : ''}
                        {returnPercent.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Informations supplémentaires */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Interprétation des Métriques</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Ratio de Sharpe</h3>
              <p className="text-sm text-gray-600">
                Le ratio de Sharpe mesure le rendement ajusté au risque. Un ratio supérieur à 1 est considéré comme
                excellent, entre 0.5 et 1 comme bon, et inférieur à 0.5 comme moyen. Votre portfolio a un ratio de{' '}
                <strong>{performance.sharpeRatio.toFixed(2)}</strong>.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Volatilité</h3>
              <p className="text-sm text-gray-600">
                La volatilité mesure le risque du portfolio. Une volatilité de{' '}
                <strong>{performance.volatility.toFixed(2)}%</strong> indique les fluctuations attendues de votre
                portfolio sur une base annuelle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
