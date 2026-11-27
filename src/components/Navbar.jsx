import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-content">
        <NavLink to="/" className="logo">
          &lt;JoséManfrim /&gt;
        </NavLink>
        <nav>
          <ul className="nav-links">
            <li>
              <NavLink to="/" end>
                Início
              </NavLink>
            </li>
            <li>
              <NavLink to="/projetos">
                Projetos
              </NavLink>
            </li>
            <li>
              <NavLink to="/contato">
                Contato
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar