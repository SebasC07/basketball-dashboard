import { useState, useEffect, useMemo } from 'react';
import SearchBar from './components/SearchBar.jsx';
import PlayerTable from './components/PlayerTable.jsx';
import Pagination from './components/Pagination.jsx';
import StatsPanel from './components/StatsPanel.jsx';
import Modal from './components/Modal.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import SearchHistory from './components/SearchHistory.jsx';
import { playersData } from './data/playersData.js';
import './App.css';

function App() {
  // Estados principales
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [rowColors, setRowColors] = useState('none');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'none' });
  const [darkMode, setDarkMode] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);

  // useEffect para debounce de búsqueda
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // useEffect para cargar darkMode desde localStorage
  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved) setDarkMode(JSON.parse(saved));
  }, []);

  // useEffect para guardar darkMode
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // useEffect para cargar favoritos
  useEffect(() => {
    const saved = localStorage.getItem('favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  // useEffect para guardar favoritos
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // useEffect para cargar historial
  useEffect(() => {
    const saved = localStorage.getItem('searchHistory');
    if (saved) setSearchHistory(JSON.parse(saved));
  }, []);

  // useEffect para guardar historial
  useEffect(() => {
    if (debouncedSearch && debouncedSearch.length > 2) {
      setSearchHistory(prev => {
        const updated = [debouncedSearch, ...prev.filter(s => s !== debouncedSearch)];
        const limited = updated.slice(0, 5);
        localStorage.setItem('searchHistory', JSON.stringify(limited));
        return limited;
      });
    }
  }, [debouncedSearch]);

  // useEffect para resetear paginación cuando cambia la búsqueda
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, showOnlyFavorites]);

  // Filtrado de jugadores
  const filteredPlayers = useMemo(() => {
    let filtered = playersData;

    // Filtrar por búsqueda
    if (debouncedSearch) {
      filtered = filtered.filter(player =>
        player.name.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    // Filtrar por favoritos
    if (showOnlyFavorites) {
      filtered = filtered.filter(player => favorites.includes(player.id));
    }

    // Ordenamiento
    if (sortConfig.key && sortConfig.direction !== 'none') {
      filtered = [...filtered].sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
        }

        const aStr = String(aValue).toLowerCase();
        const bStr = String(bValue).toLowerCase();
        
        if (sortConfig.direction === 'asc') {
          return aStr < bStr ? -1 : aStr > bStr ? 1 : 0;
        } else {
          return aStr > bStr ? -1 : aStr < bStr ? 1 : 0;
        }
      });
    }

    return filtered;
  }, [debouncedSearch, sortConfig, favorites, showOnlyFavorites]);

  // Cálculo de estadísticas con useMemo
  const stats = useMemo(() => {
    const total = filteredPlayers.length;
    const avgAge = total > 0
      ? (filteredPlayers.reduce((sum, p) => sum + p.age, 0) / total).toFixed(1)
      : 0;
    
    const topScorer = filteredPlayers.length > 0
      ? filteredPlayers.reduce((max, p) => p.points > max.points ? p : max, filteredPlayers[0])
      : null;

    const positionCounts = filteredPlayers.reduce((acc, player) => {
      acc[player.position] = (acc[player.position] || 0) + 1;
      return acc;
    }, {});

    return { total, avgAge, topScorer, positionCounts };
  }, [filteredPlayers]);

  // Paginación
  const totalPages = Math.ceil(filteredPlayers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPlayers = filteredPlayers.slice(startIndex, endIndex);

  // Handlers
  const handleSort = (key) => {
    setSortConfig(prev => {
      if (prev.key === key) {
        const directions = ['asc', 'desc', 'none'];
        const currentIndex = directions.indexOf(prev.direction);
        const nextDirection = directions[(currentIndex + 1) % 3];
        return { key: nextDirection === 'none' ? null : key, direction: nextDirection };
      }
      return { key, direction: 'asc' };
    });
  };

  const handleRowClick = (player) => {
    setSelectedPlayer(player);
    setIsModalOpen(true);
  };

  const handleToggleFavorite = (playerId) => {
    setFavorites(prev =>
      prev.includes(playerId)
        ? prev.filter(id => id !== playerId)
        : [...prev, playerId]
    );
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  const handleSelectHistory = (term) => {
    setSearchTerm(term);
  };

  const handleClearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('searchHistory');
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <header className="app-header">
        <h1>🏀 Basketball Players Dashboard</h1>
        <ThemeToggle darkMode={darkMode} onToggle={() => setDarkMode(!darkMode)} />
      </header>

      <main className="app-main">
        <StatsPanel stats={stats} darkMode={darkMode} />

        <div className="controls-section">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            onClear={handleClearSearch}
            resultsCount={filteredPlayers.length}
          />

          <SearchHistory
            history={searchHistory}
            onSelectSearch={handleSelectHistory}
            onClearHistory={handleClearHistory}
          />

          <div className="action-buttons">
            <button onClick={() => setRowColors('pares')} className="btn btn-primary">
              Pintar Pares
            </button>
            <button onClick={() => setRowColors('impares')} className="btn btn-primary">
              Pintar Impares
            </button>
            <button onClick={() => setRowColors('none')} className="btn btn-secondary">
              Limpiar Colores
            </button>
            <button
              onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
              className={`btn ${showOnlyFavorites ? 'btn-warning' : 'btn-primary'}`}
            >
              {showOnlyFavorites ? '🌟 Mostrar Todos' : '⭐ Solo Favoritos'}
            </button>
          </div>

          <div className="favorites-count">
            ⭐ {favorites.length} favoritos guardados
          </div>
        </div>

        <PlayerTable
          players={currentPlayers}
          onRowClick={handleRowClick}
          onSort={handleSort}
          sortConfig={sortConfig}
          darkMode={darkMode}
          rowColors={rowColors}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={setItemsPerPage}
          totalItems={filteredPlayers.length}
          startIndex={startIndex}
          endIndex={Math.min(endIndex, filteredPlayers.length)}
        />
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        player={selectedPlayer}
        darkMode={darkMode}
      />
    </div>
  );
}

export default App;