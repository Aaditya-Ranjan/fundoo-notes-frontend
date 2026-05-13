import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { resetPassword } from '../services/authService';
import { validateReset, extractServerMessage } from '../utils/validators';
import '../styles/Auth.css';

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';

  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setSuccess('');

    if (!token) {
      setServerError('Reset link is missing or invalid. Please request a new one.');
      return;
    }

    const validationErrors = validateReset(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      await resetPassword({ token, password: formData.password });
      setSuccess('Password updated. Redirecting to login...');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setServerError(extractServerMessage(err, 'Could not reset password.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h2>Reset password</h2>

        <label className="auth-field">
          <span>New password</span>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="new-password"
          />
          {errors.password && <small className="auth-error">{errors.password}</small>}
        </label>

        <label className="auth-field">
          <span>Confirm new password</span>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
          />
          {errors.confirmPassword && (
            <small className="auth-error">{errors.confirmPassword}</small>
          )}
        </label>

        {serverError && <div className="auth-banner auth-banner--error">{serverError}</div>}
        {success && <div className="auth-banner auth-banner--success">{success}</div>}

        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? 'Updating...' : 'Update password'}
        </button>

        <p className="auth-foot">
          <Link to="/login">Back to login</Link>
        </p>
      </form>
    </div>
  );
}

export default ResetPasswordPage;
