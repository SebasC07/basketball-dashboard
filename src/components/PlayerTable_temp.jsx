

function PlayerRow({ player, index, onClick, isFavorite, onToggleFavorite, darkMode, colorClass }) {
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(player.id);
  };

  return (
    <tr
      className={`player-row ${colorClass} ${darkMode ? 'dark' : ''}`}
      onClick={onClick}
    >
      <td onClick={handleFavoriteClick} className="favorite-cell">
        <span className="favorite-icon">
          {isFavorite ? '★' : '☆'}
        </span>
      </td>
      <td>{player.number}</td>
      <td>{player.name}</td>
      <td>{player.position}</td>
      <td>{player.age}</td>
      <td>{player.points}</td>
    </tr>
  );
}

export default PlayerRow;