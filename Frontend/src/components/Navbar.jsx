import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { useToast } from '../context/ToastContext';

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'success');
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/products" className="brand-lockup">
          <span className="brand-mark">VK</span>
          <span>
            <strong>VKaps Catalog</strong>
            <small>Products & Inventory</small>
          </span>
        </Link>

        <nav className="nav-links">
          {isAuthenticated ? (
            <NavLink to="/products" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Products
            </NavLink>
          ) : null}
          {isAuthenticated ? (
            <>
              <NavLink
                to="/admin/create"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                Create Product
              </NavLink>
              <div className="nav-session">
                <span className="nav-user">{user?.email || 'admin'}</span>
                <button type="button" className="button button-secondary" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </>
          ) : (
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
