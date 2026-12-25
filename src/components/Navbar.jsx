import { Link, NavLink } from 'react-router-dom';

const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="container navbar-inner" aria-label="Main">
        <Link to="/" className="brand">
          <span aria-hidden="true">&lt;/&gt;</span> Campus Tech Events
        </Link>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={linkClass}>
              Events
            </NavLink>
          </li>
          <li>
            <NavLink to="/create" className={linkClass}>
              Create Event
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
