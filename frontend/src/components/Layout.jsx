import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Layout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div>
      <nav style={{ padding: '1rem', borderBottom: '1px solid #dee2e6', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <Link to="/" style={{ marginRight: '1rem' }}>Dashboard</Link>
          <Link to="/services" style={{ marginRight: '1rem' }}>Services</Link>
          <Link to="/complaints" style={{ marginRight: '1rem' }}>Complaints</Link>
          {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
        </div>
        <div>
          {user ? <button onClick={logout}>Logout</button> : <Link to="/login">Login</Link>}
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}

export default Layout;
