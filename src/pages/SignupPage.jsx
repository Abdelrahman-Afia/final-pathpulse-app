import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser, setSession } from '../authStorage';
import {
  AuthHeader,
  isValidEmail,
  OutlinedField,
  SocialRow,
} from '../components/authFields';
import { useLanguage } from '../languageContext';
import './LoginPage.css';

export default function SignupPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!isValidEmail(email)) {
      setError(t('signup.err.email'));
      return;
    }
    if (password.length < 6) {
      setError(t('signup.err.passwordLen'));
      return;
    }
    if (password !== confirm) {
      setError(t('signup.err.mismatch'));
      return;
    }

    const result = registerUser(email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    setSession(email);
    navigate('/language');
  };

  return (
    <div className="page pageAuth">
      <div className="authScroll">
        <div className="authInner">
          <AuthHeader />
          <form className="authForm" onSubmit={handleSubmit}>
            {error ? <p className="authError">{error}</p> : null}
            <OutlinedField
              label={t('field.email')}
              type="email"
              value={email}
              onChange={setEmail}
              autoComplete="email"
            />
            <OutlinedField
              label={t('field.password')}
              type="password"
              value={password}
              onChange={setPassword}
              autoComplete="new-password"
              showPasswordToggle
              passwordVisible={showPassword}
              onTogglePassword={() => setShowPassword((v) => !v)}
            />
            <OutlinedField
              label={t('field.confirmPassword')}
              type="password"
              value={confirm}
              onChange={setConfirm}
              autoComplete="new-password"
              showPasswordToggle
              passwordVisible={showConfirm}
              onTogglePassword={() => setShowConfirm((v) => !v)}
            />
            <button type="submit" className="authPrimaryBtn">
              {t('signup.submit')}
            </button>
          </form>
          <SocialRow />
          <p className="authFooter">
            {t('signup.loginPrompt')}{' '}
            <button type="button" className="authLink" onClick={() => navigate('/login')}>
              {t('signup.loginLink')}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
