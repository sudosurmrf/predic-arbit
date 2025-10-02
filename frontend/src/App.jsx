import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import './App.css';

const App = () => {
  const [connected, setConnected] = useState(false);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Prediction Market Arbitrage</h1>
        <div className="connection-status">
          <span className={`status-indicator ${connected ? 'connected' : 'disconnected'}`}></span>
          {connected ? 'Connected' : 'Disconnected'}
        </div>
      </header>
      <main>
        <Dashboard setConnected={setConnected} />
      </main>
    </div>
  );
};

export default App;