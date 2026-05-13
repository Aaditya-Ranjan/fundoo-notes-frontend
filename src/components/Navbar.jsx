import { useNavigate } from 'react-router-dom';
import { clearToken, getUser } from '../utils/token';

function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    clearToken();
    navigate('/login', { replace: true });
  };

  return (
    <header className="fn-navbar">
      <div className="fn-navbar__brand">
        <span className="fn-navbar__dot" />
        <span className="fn-navbar__title">Fundoo Notes</span>
      </div>

      <div className="fn-navbar__user">
        {user?.name && <span className="fn-navbar__hello">Hi, {user.name}</span>}
        <button className="fn-navbar__logout" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
}

export default Navbar;
