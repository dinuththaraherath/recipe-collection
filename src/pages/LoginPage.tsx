import { useState, type FormEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function LoginPage() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (username.trim().length < 2) { setError('Username must be at least 2 characters'); return; }
    if (password.length < 4) { setError('Password must be at least 4 characters'); return; }
    setError('');
    login(username.trim());
    navigate(from, { replace: true });
  }

  return (
    <section>
      <h1>Login</h1>
      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '300px' }}>
        <div>
          <label htmlFor="username" style={{ display: 'block' }}>Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        <div>
          <label htmlFor="password" style={{ display: 'block' }}>Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        {error && <p role="alert" style={{ color: 'crimson', margin: 0 }}>{error}</p>}
        <button type="submit" style={{ padding: '0.5rem', cursor: 'pointer' }}>Log in</button>
      </form>
      <p style={{ fontSize: '0.85em', opacity: 0.7, marginTop: '1rem' }}>
        Demo login — any username (min 2 chars) and password (min 4 chars) works.
      </p>
    </section>
  );
}