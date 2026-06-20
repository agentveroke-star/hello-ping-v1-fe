import { useState, useEffect } from 'react';
import { pingService, type PingResponse } from './services/api';
import './App.css';

function App() {
  const [pingData, setPingData] = useState<PingResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchPingData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await pingService.getPing();
      setPingData(data);
      setLastUpdated(new Date());
    } catch (err: any) {
      console.error('Error fetching ping data:', err);
      setError(err.message || 'Failed to fetch ping data. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPingData();
  }, []);

  const handleRefresh = () => {
    fetchPingData();
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Hello Ping Service</h1>
        <p className="subtitle">A minimal full-stack demonstration</p>
      </header>

      <main className="app-main">
        <div className="ping-card">
          <div className="card-header">
            <h2>Backend Connection Status</h2>
            <button 
              onClick={handleRefresh}
              className="refresh-button"
              disabled={loading}
              aria-label="Refresh ping data"
            >
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>

          <div className="card-body">
            {loading && !pingData && (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Connecting to backend service...</p>
              </div>
            )}

            {error && (
              <div className="error-state">
                <div className="error-icon">⚠️</div>
                <h3>Connection Error</h3>
                <p>{error}</p>
                <p className="error-hint">
                  Make sure the backend server is running on http://localhost:3001
                </p>
                <button onClick={handleRefresh} className="retry-button">
                  Retry Connection
                </button>
              </div>
            )}

            {pingData && !loading && (
              <div className="success-state">
                <div className="success-icon">✅</div>
                <h3>Backend Connected Successfully!</h3>
                
                <div className="ping-data">
                  <div className="data-row">
                    <span className="data-label">Message:</span>
                    <span className="data-value message-value">{pingData.message}</span>
                  </div>
                  <div className="data-row">
                    <span className="data-label">Service:</span>
                    <span className="data-value service-value">{pingData.service}</span>
                  </div>
                  {lastUpdated && (
                    <div className="data-row">
                      <span className="data-label">Last Updated:</span>
                      <span className="data-value timestamp">
                        {lastUpdated.toLocaleTimeString()}
                      </span>
                    </div>
                  )}
                </div>

                <div className="status-badge connected">
                  Status: Connected
                </div>
              </div>
            )}

            {pingData && loading && (
              <div className="refreshing-state">
                <div className="spinner small"></div>
                <p>Updating data...</p>
              </div>
            )}
          </div>

          <div className="card-footer">
            <div className="api-info">
              <h4>API Endpoints</h4>
              <ul>
                <li>
                  <code>GET /api/ping</code> - Returns service status
                </li>
                <li>
                  <code>GET /api/health</code> - Health check endpoint
                </li>
              </ul>
            </div>
            
            <div className="connection-info">
              <h4>Connection Details</h4>
              <p>
                <strong>Frontend:</strong> http://localhost:3000
              </p>
              <p>
                <strong>Backend:</strong> http://localhost:3001
              </p>
            </div>
          </div>
        </div>

        <div className="instructions">
          <h3>How It Works</h3>
          <ol>
            <li>The React frontend (running on port 3000) sends a request to the backend API</li>
            <li>The Node.js backend (running on port 3001) processes the request</li>
            <li>The backend responds with a JSON object containing service information</li>
            <li>The frontend displays the response in the UI</li>
          </ol>
        </div>
      </main>

      <footer className="app-footer">
        <p>
          <strong>hello-ping-v1</strong> - A demonstration of full-stack connectivity
        </p>
        <p className="tech-stack">
          Built with React, TypeScript, Vite, Express, and Node.js
        </p>
      </footer>
    </div>
  );
}

export default App;
