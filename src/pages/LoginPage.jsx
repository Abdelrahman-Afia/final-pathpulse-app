import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setSession, verifyLogin } from '../authStorage';
import {
  AuthHeader,
  isValidEmail,
  OutlinedField,
  SocialRow,
} from '../components/authFields';
import { useLanguage } from '../languageContext';
import './LoginPage.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!isValidEmail(email)) {
      setError(t('login.err.email'));
      return;
    }
    if (!password) {
      setError(t('login.err.password'));
      return;
    }

    if (!verifyLogin(email, password)) {
      setError(t('login.err.badCredentials'));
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
              autoComplete="current-password"
              showPasswordToggle
              passwordVisible={showPassword}
              onTogglePassword={() => setShowPassword((v) => !v)}
            />
            <button type="submit" className="authPrimaryBtn">
              {t('login.submit')}
            </button>
          </form>
          <SocialRow />
          <p className="authFooter">
            {t('login.signupPrompt')}{' '}
            <button type="button" className="authLink" onClick={() => navigate('/signup')}>
              {t('login.signupLink')}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
