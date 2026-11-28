
import { useState } from "react";

function Navbar({ dark, onDarkToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function logout() {
    alert("Logged out");
    setMenuOpen(false);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">

      <div className="logo">
        Logo
      </div>

      <input
        type="text"
        placeholder="Search here..."
        className="search"
      />

      {/* Desktop links */}
      <div className="desktop-links">
        <a href="#link1">Link1</a>
        <a href="#link2">Link2</a>
        <a href="#link3">Link3</a>

        <button onClick={onDarkToggle}>
          {dark ? "Light" : "Dark"}
        </button>

        <button onClick={logout}>
          Logout
        </button>
      </div>

      {/* Mobile menu */}
      <div className="menu-container">

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          Menu
        </button>

        {menuOpen && (
          <div className="dropdown">

            <a href="#link1" onClick={closeMenu}>
              Link1
            </a>

            <a href="#link2" onClick={closeMenu}>
              Link2
            </a>

            <a href="#link3" onClick={closeMenu}>
              Link3
            </a>

            <button onClick={() => {
              onDarkToggle();
              closeMenu();
            }}>
              {dark ? "Light" : "Dark"}
            </button>

            <button onClick={logout}>
              Logout
            </button>

          </div>
        )}

      </div>

    </nav>
  );
}

export default Navbar;
