import { useState } from 'react';
import { Link } from 'react-router-dom';
import { forgotPassword } from '../services/authService';
import { validateForgot, extractServerMessage } from '../utils/validators';
import '../styles/Auth.css';

function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setSuccess('');

    const validationErrors = validateForgot({ email });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      await forgotPassword(email);
      setSuccess('If that email is registered, a reset link has been sent.');
    } catch (err) {
      setServerError(extractServerMessage(err, 'Could not send reset link.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h2>Forgot password</h2>
        <p className="auth-foot" style={{ marginTop: 0 }}>
          Enter your email and we will send you a link to reset your password.
        </p>

        <label className="auth-field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          {errors.email && <small className="auth-error">{errors.email}</small>}
        </label>

        {serverError && <div className="auth-banner auth-banner--error">{serverError}</div>}
        {success && <div className="auth-banner auth-banner--success">{success}</div>}

        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? 'Sending...' : 'Send reset link'}
        </button>

        <p className="auth-foot">
          Remembered it? <Link to="/login">Back to login</Link>
        </p>
      </form>
    </div>
  );
}

export default ForgotPasswordPage;
