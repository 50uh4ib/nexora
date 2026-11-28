import { NavLink } from "react-router-dom";

function Navbar({ theme, onToggleTheme }) {
  return (
    <nav style={{ display: "flex", gap: "1rem", padding: "1rem", borderBottom: "1px solid var(--border-color)" }}>
      <NavLink to="/">Discover</NavLink>
      <NavLink to="/saved">Saved</NavLink>
      <NavLink to="/applications">Applications</NavLink>
      <NavLink to="/profile">Profile</NavLink>
      <button type="button" onClick={onToggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </nav>
  );
}

export default Navbar;