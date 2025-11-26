

function StatsPanel({ stats, darkMode }) {
  const maxCount = Math.max(...Object.values(stats.positionCounts || {}), 1);

  return (
    <div className={`stats-panel ${darkMode ? 'dark' : ''}`}>
      <div className="stat-card">
        <h3>Total Jugadores</h3>
        <p className="stat-value">{stats.total}</p>
      </div>
      
      <div className="stat-card">
        <h3>Promedio Edad</h3>
        <p className="stat-value">{stats.avgAge} años</p>
      </div>
      
      <div className="stat-card">
        <h3>Máximo Anotador</h3>
        <p className="stat-value">
          {stats.topScorer ? `${stats.topScorer.name} (${stats.topScorer.points} pts)` : 'N/A'}
        </p>
      </div>
      
      <div className="stat-card distribution">
        <h3>Distribución por Posición</h3>
        <div className="distribution-bars">
          {Object.entries(stats.positionCounts || {}).map(([position, count]) => (
            <div key={position} className="bar-item">
              <span className="bar-label">{position}</span>
              <div className="bar-container">
                <div
                  className="bar-fill"
                  style={{ width: `${(count / maxCount) * 100}%` }}
                >
                  <span className="bar-count">{count}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StatsPanel;