import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Layout() {
  const { user, token, logout } = useAuthStore();

  return (
    <div className="app" style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ marginBottom: '20px', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
        <nav aria-label="Main navigation" style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <Link to="/" style={{ fontWeight: 'bold', fontSize: '1.2em' }}>Recipe Collection</Link>
          <NavLink to="/recipes">Recipes</NavLink>
          {token ? (
            <>
              <span style={{ marginLeft: 'auto' }}>Hi, {user}</span>
              <NavLink to="/recipes/new">Add Recipe</NavLink>
              <button onClick={logout} style={{ cursor: 'pointer' }}>Logout</button>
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