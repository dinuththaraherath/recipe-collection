import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Layout() {
  const { user, token, logout } = useAuthStore();

  return (
    <div className="app">
      <header>
        <nav aria-label="Main navigation">
          <Link to="/" style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Recipe Collection</Link>
          <NavLink to="/recipes">Recipes</NavLink>
          {token ? (
            <>
              <span style={{ marginLeft: 'auto', color: '#64748b' }}>Hi, {user}</span>
              <NavLink to="/recipes/new">Add Recipe</NavLink>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <NavLink to="/login" style={{ marginLeft: 'auto' }}>Login</NavLink>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
