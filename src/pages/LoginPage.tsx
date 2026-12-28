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
    <section className="login-page">
      <h1>🔐 Login</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>
        {error && <p role="alert" className="field-error">{error}</p>}
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
          Log in
        </button>
      </form>
      <p style={{ fontSize: '0.82em', opacity: 0.65, marginTop: '1rem', textAlign: 'center' }}>
        Demo login — any username (≥2 chars) and password (≥4 chars) works.
      </p>
    </section>
  );
}