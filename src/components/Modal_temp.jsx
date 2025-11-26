function Modal({ isOpen, onClose, player, darkMode }) {
  if (!isOpen || !player) return null;

  const handleOverlayClick = (e) => {
    if (e.target.className.includes('modal-overlay')) {
      onClose();
    }
  };

  return (
    <div className={`modal-overlay ${darkMode ? 'dark' : ''}`} onClick={handleOverlayClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <h2>Detalles del Jugador</h2>
        
        <div className="modal-body">
          <div className="modal-field">
            <strong>Número:</strong> {player.number}
          </div>
          <div className="modal-field">
            <strong>Nombre:</strong> {player.name}
          </div>
          <div className="modal-field">
            <strong>Posición:</strong> {player.position}
          </div>
          <div className="modal-field">
            <strong>Edad:</strong> {player.age} años
          </div>
          <div className="modal-field">
            <strong>Puntos por juego:</strong> {player.points}
          </div>
          <div className="modal-field">
            <strong>Altura:</strong> {player.height}
          </div>
          <div className="modal-field">
            <strong>Equipo:</strong> {player.team}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modal;