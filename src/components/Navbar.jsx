/* -------------------------------------------------------
   Navbar — page title, student count and mobile menu button
------------------------------------------------------- */
function Navbar({ title, subtitle, studentCount, onMenuToggle }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        {/* Hamburger button (only visible on small screens) */}
        <button type="button" className="menu-btn" onClick={onMenuToggle} aria-label="Toggle menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <div className="navbar-title">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="navbar-right">
        <span className="count-pill">
          {studentCount} {studentCount === 1 ? 'Student' : 'Students'}
        </span>
        <div className="admin-avatar" title="Administrator">
          AD
        </div>
      </div>
    </header>
  )
}

export default Navbar
