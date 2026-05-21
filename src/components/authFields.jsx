import { useId } from 'react';
import pathpulseBrand from '../assets/logopathpulse.svg';
import appleIcon from "../assets/apple.png";
import googleIcon from "../assets/google.png";
import facebookIcon from '../assets/facebook.png';
import { useLanguage } from '../languageContext';
import './authFields.css';

export function isValidEmail(email) {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

function EyeButton({ open, onClick, label }) {
  return (
    <button
      type="button"
      className="fieldEye"
      onClick={onClick}
      aria-label={label}
    >
      {open ? (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle
            cx="12"
            cy="12"
            r="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      ) : (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.1A10.4 10.4 0 0112 5c6 0 10 7 10 7a18.3 18.3 0 01-4.1 5.1M6.3 6.3C4 7.9 2 12 2 12s4 7 10 7a9.7 9.7 0 005.6-1.7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}

export function OutlinedField({
  label,
  type,
  value,
  onChange,
  autoComplete,
  showPasswordToggle,
  passwordVisible,
  onTogglePassword,
}) {
  const { t } = useLanguage();
  const fieldId = useId();
  const inputType = showPasswordToggle
    ? passwordVisible
      ? "text"
      : "password"
    : type;

  return (
    <div className="inputGroup">
      <input
        id={fieldId}
        className="inputGroupInput"
        type={inputType}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        required={value !== ""}
      />
      <label className="inputGroupLabel" htmlFor={fieldId}>
        {label}
      </label>
      {showPasswordToggle ? (
        <EyeButton
          open={passwordVisible}
          onClick={onTogglePassword}
          label={
            passwordVisible ? t('field.hidePassword') : t('field.showPassword')
          }
        />
      ) : null}
    </div>
  );
}

export function AuthHeader() {
  return (
    <div className="authHeader">
      <img src={pathpulseBrand} className="authHeaderBrand" alt="PathPulse" />
    </div>
  );
}

export function SocialRow() {
  const { t } = useLanguage();
  const placeholder = () => {
    window.alert(t('social.alert'));
  };

  return (
    <div className="socialBlock">
      <div className="socialDivider">
        <span className="socialDividerLine" />
        <span className="socialDividerText">{t('social.divider')}</span>
        <span className="socialDividerLine" />
      </div>
      <div className="socialIcons">
        <button type="button" className="socialBtn" onClick={placeholder}>
          <img src={appleIcon} alt="" className="socialImg" />
        </button>
        <button type="button" className="socialBtn" onClick={placeholder}>
          <img src={googleIcon} alt="" className="socialImg" />
        </button>
        <button type="button" className="socialBtn" onClick={placeholder}>
          <img src={facebookIcon} alt="" className="socialImg" />
        </button>
      </div>
    </div>
  );
}
