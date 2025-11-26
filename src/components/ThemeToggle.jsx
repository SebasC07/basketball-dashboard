

function ThemeToggle({ darkMode, onToggle }) {
  return (
    <div className="theme-toggle">
      <label className="toggle-switch">
        <input
          type="checkbox"
          checked={darkMode}
          onChange={onToggle}
        />
        <span className="toggle-slider"></span>
      </label>
      <span className="toggle-label">
        {darkMode ? '🌙 Modo Oscuro' : '☀️ Modo Claro'}
      </span>
    </div>
  );
}

export default ThemeToggle;