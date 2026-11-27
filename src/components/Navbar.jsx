import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-conteudo">
        <Link to="/pontos" className="navbar-marca">
          GeoPoint
        </Link>
        <div className="navbar-links">
          <NavLink to="/pontos" end>
            Lista
          </NavLink>
          <NavLink to="/pontos/novo">Cadastrar</NavLink>
        </div>
      </nav>
    </header>
  );
}