import logo from "../images/logo.png";
import DarkModeToggle from "./DarkModeToggle";

function NavigationBar({
  onNavigateFavorites,
  onNavigateHome,
  isDarkMode,
  onToggleDarkMode,
}) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          <img className="brand-logo" src={logo} alt="Context English" />
        </span>
        <span className="sr-only">Context English</span>
      </div>

      <nav className="nav" aria-label="Primary">
        <button className="nav-button" onClick={onNavigateHome} type="button">
          Home
        </button>
        <button
          className="nav-button"
          onClick={onNavigateFavorites}
          type="button"
        >
          Favorites
        </button>
        <DarkModeToggle
          isDarkMode={isDarkMode}
          onToggleDarkMode={onToggleDarkMode}
        />
      </nav>
    </header>
  );
}

export default NavigationBar;
