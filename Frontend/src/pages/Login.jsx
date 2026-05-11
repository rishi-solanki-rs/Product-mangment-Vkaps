import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../auth/AuthContext';
import { useToast } from '../context/ToastContext';
import Loader from '../components/Loader';

const Login = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/products" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/login', { email, password });
      login(response.data.data);
      showToast('Login successful', 'success');
      navigate('/products', { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-layout">
      <div className="auth-card">
          <div className="hero-copy">
            <span className="eyebrow">Admin</span>
            <h1>Welcome — sign in to manage the catalog</h1>
            <p className="muted">Login to create, edit, or remove products. Public users can browse the catalog without logging in.</p>
          </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field-group">
            <span>Email</span>
            <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="admin@example.com" />
          </label>

          <label className="field-group">
            <span>Password</span>
            <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="••••••••" />
          </label>

          {error ? <p className="field-error">{error}</p> : null}

          <button type="submit" className="button button-primary" disabled={loading}>
            {loading ? <Loader label="Logging in..." /> : 'Login'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Login;
