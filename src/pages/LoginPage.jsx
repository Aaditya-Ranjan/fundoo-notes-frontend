import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/authService';
import { setToken, setUser } from '../utils/token';
import { validateLogin, extractServerMessage } from '../utils/validators';
import '../styles/Auth.css';

function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validateLogin(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      const { data } = await loginUser(formData);

      // Accept a few common response shapes so we are tolerant of small
      // backend variations.
      const token = data?.token || data?.accessToken || data?.jwt;
      const user = data?.user || data?.profile || null;

      if (!token) {
        throw new Error('Backend did not return a token.');
      }

      setToken(token);
      if (user) setUser(user);

      navigate('/dashboard', { replace: true });
    } catch (err) {
      setServerError(extractServerMessage(err, 'Invalid email or password.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h2>Log in to Fundoo Notes</h2>

        <label className="auth-field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
          />
          {errors.email && <small className="auth-error">{errors.email}</small>}
        </label>

        <label className="auth-field">
          <span>Password</span>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
          />
          {errors.password && <small className="auth-error">{errors.password}</small>}
        </label>

        {serverError && <div className="auth-banner auth-banner--error">{serverError}</div>}

        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Log in'}
        </button>

        <p className="auth-foot">
          <Link to="/forgot-password">Forgot your password?</Link>
        </p>
        <p className="auth-foot">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
