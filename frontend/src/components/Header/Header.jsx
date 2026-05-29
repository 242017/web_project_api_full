import logo from '@assets/images/Vector.svg';
import { Link, useLocation } from 'react-router-dom';

function Header({ isLoggedIn, userEmail, onSignOut }) {
  const location = useLocation();
  const authLink = location.pathname === "/signup"
    ? { to: "/signin", text: "Iniciar sesion" }
    : { to: "/signup", text: "Registrate" };

  return (
    <header className="header">
        <img src={logo} alt="logo-page" className="header__image" />
        {isLoggedIn ? (
          <div className="header__user">
            <span className="header__email">{userEmail}</span>
            <button className="header__button" type="button" onClick={onSignOut}>
              Cerrar sesion
            </button>
          </div>
        ) : (
          <Link className="header__link" to={authLink.to}>
            {authLink.text}
          </Link>
        )}
    </header>
  );
}

export default Header;
