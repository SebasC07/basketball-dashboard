

function SearchBar({ value, onChange, onClear, resultsCount }) {
  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <input
          type="text"
          placeholder="🔍 Buscar por nombre del jugador..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="search-input"
        />
        {value && (
          <button onClick={onClear} className="clear-btn" aria-label="Limpiar búsqueda">
            ✕
          </button>
        )}
      </div>
      <div className="search-results">
        Mostrando {resultsCount} resultado{resultsCount !== 1 ? 's' : ''}
      </div>
    </div>
  );
}

export default SearchBar;