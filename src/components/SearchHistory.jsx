import { useState } from 'react';

function SearchHistory({ history, onSelectSearch, onClearHistory }) {
  const [isOpen, setIsOpen] = useState(false);

  if (history.length === 0) return null;

  return (
    <div className="search-history">
      <button
        className="history-toggle btn btn-secondary"
        onClick={() => setIsOpen(!isOpen)}
      >
        📜 Historial de búsquedas ({history.length})
      </button>
      
      {isOpen && (
        <div className="history-dropdown">
          <div className="history-header">
            <span>Búsquedas recientes</span>
            <button onClick={onClearHistory} className="btn-clear-history">
              Limpiar
            </button>
          </div>
          <ul className="history-list">
            {history.map((term, index) => (
              <li
                key={index}
                onClick={() => {
                  onSelectSearch(term);
                  setIsOpen(false);
                }}
                className="history-item"
              >
                🔍 {term}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default SearchHistory;