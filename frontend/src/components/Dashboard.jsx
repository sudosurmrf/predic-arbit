import { useState, useEffect } from 'react';
import OpportunityTable from './OpportunityTable';
import PlatformStatus from './PlatformStatus';
import { socketService } from '../services/socketService';
import { apiService } from '../services/apiService';
import './Dashboard.css';

const Dashboard = ({ setConnected }) => {
  const [opportunities, setOpportunities] = useState([]);
  const [platforms, setPlatforms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('profit');

  useEffect(() => {
    initializeDashboard();

    return () => {
      socketService.disconnect();
    };
  }, []);

  const initializeDashboard = async () => {
    try {
      const [opportunitiesData, platformsData] = await Promise.all([
        apiService.getOpportunities(),
        apiService.getPlatforms()
      ]);

      setOpportunities(opportunitiesData);
      setPlatforms(platformsData);
      setLoading(false);

      socketService.connect();
      socketService.onConnect(() => setConnected(true));
      socketService.onDisconnect(() => setConnected(false));

      socketService.subscribe('arbitrage-updates');
      socketService.onArbitrageUpdate((data) => {
        if (data.type === 'opportunities') {
          setOpportunities(data.data);
        }
      });
    } catch (error) {
      console.error('Failed to initialize dashboard:', error);
      setLoading(false);
    }
  };

  const handleExecute = async (opportunity) => {
    try {
      const result = await apiService.executeArbitrage(opportunity.id, 100);
      console.log('Execution result:', result);
      alert(`Arbitrage executed! Expected profit: $${result.expectedProfit.toFixed(2)}`);
    } catch (error) {
      console.error('Execution failed:', error);
      alert('Failed to execute arbitrage');
    }
  };

  const filteredOpportunities = opportunities.filter(opp => {
    if (filter === 'all') return true;
    if (filter === 'profitable') return opp.profitable && opp.profit > 0.02;
    return true;
  });

  const sortedOpportunities = [...filteredOpportunities].sort((a, b) => {
    switch (sortBy) {
      case 'profit':
        return b.profit - a.profit;
      case 'volume':
        return b.volume - a.volume;
      case 'priority':
        return b.priorityScore - a.priorityScore;
      default:
        return 0;
    }
  });

  if (loading) {
    return <div className="loading">Loading market data...</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-controls">
        <div className="filter-controls">
          <label>Filter:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Opportunities</option>
            <option value="profitable">Profitable Only (&gt;2%)</option>
          </select>
        </div>
        <div className="sort-controls">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="profit">Profit</option>
            <option value="volume">Volume</option>
            <option value="priority">Priority Score</option>
          </select>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="opportunities-section">
          <h2>Arbitrage Opportunities</h2>
          <OpportunityTable
            opportunities={sortedOpportunities}
            onExecute={handleExecute}
          />
        </div>

        <div className="platforms-section">
          <h2>Platform Status</h2>
          <PlatformStatus platforms={platforms} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;