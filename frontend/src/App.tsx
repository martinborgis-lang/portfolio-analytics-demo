/**
 * Composant principal App
 * Configure le routing de l'application
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PortfolioList from './components/PortfolioList';
import PortfolioDetail from './components/PortfolioDetail';
import AnalyticsDashboard from './components/AnalyticsDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <h1 className="text-2xl font-bold text-primary-600">Portfolio Analytics</h1>
                </div>
                <p className="ml-4 text-sm text-gray-600 hidden sm:block">
                  Dashboard de gestion et analyse de portfolios
                </p>
              </div>
              <div className="text-xs text-gray-500">
                Développé avec Claude Code
              </div>
            </div>
          </div>
        </header>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<PortfolioList />} />
          <Route path="/portfolio/:id" element={<PortfolioDetail />} />
          <Route path="/analytics/:id" element={<AnalyticsDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
