function DarkModeToggle({ isDarkMode, onToggleDarkMode }) {
  return (
    <button
      className="dark-mode-toggle"
      onClick={onToggleDarkMode}
      type="button"
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDarkMode ? "☀️" : "🌙"}
    </button>
  );
}

export default DarkModeToggle;
