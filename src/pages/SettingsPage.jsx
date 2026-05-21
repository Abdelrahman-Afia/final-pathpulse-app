import { useNavigate } from 'react-router-dom';
import { clearSession } from '../authStorage';
import { useLanguage } from '../languageContext';
import './SettingsPage.css';

function BackArrowIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 5L8 12L15 19"
        stroke="#0b5ba8"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RightArrowIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 5L16 12L9 19"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ToggleOn() {
  return (
    <span className="settingsToggle" aria-hidden="true">
      <span className="settingsToggleKnob" />
    </span>
  );
}

export default function SettingsPage() {
  const navigate = useNavigate();
  const { t, lang } = useLanguage();

  const languageDisplay = lang === 'ar' ? 'العربية' : 'English';

  const handleLogout = () => {
    clearSession();
    navigate('/login', { replace: true });
  };

  return (
    <div className="page pageSettings">
      <div className="settingsScroll">
        <header className="settingsHeader">
          <button
            className="settingsBackBtn"
            type="button"
            aria-label={t('settings.back')}
            onClick={() => navigate('/my-profile')}
          >
            <BackArrowIcon />
          </button>
          <h1 className="settingsTitle">{t('settings.title')}</h1>
        </header>

        <section className="settingsList">
          <article className="settingsItem">
            <div className="settingsItemText">
              <h3>{t('settings.pushTitle')}</h3>
              <p>{t('settings.pushDesc')}</p>
            </div>
            <ToggleOn />
          </article>

          <article className="settingsItem">
            <div className="settingsItemText">
              <h3>{t('settings.emailTitle')}</h3>
              <p>{t('settings.emailDesc')}</p>
            </div>
            <ToggleOn />
          </article>

          <article className="settingsItem">
            <div className="settingsItemText">
              <h3>{t('settings.suggestionsTitle')}</h3>
              <p>{t('settings.suggestionsDesc')}</p>
            </div>
            <ToggleOn />
          </article>

          <article className="settingsItem">
            <div className="settingsItemText">
              <h3>{t('settings.languageTitle')}</h3>
              <p>{languageDisplay}</p>
            </div>
            <button
              className="settingsSquareBtn"
              type="button"
              aria-label={t('settings.languageTitle')}
              onClick={() => navigate('/language')}
            >
              <RightArrowIcon />
            </button>
          </article>

          <article className="settingsItem settingsItemNoDivider">
            <div className="settingsItemText">
              <h3>{t('settings.dateTitle')}</h3>
              <p>{t('settings.dateValue')}</p>
            </div>
            <button
              className="settingsSquareBtn"
              type="button"
              aria-label={t('settings.dateTitle')}
            >
              <RightArrowIcon />
            </button>
          </article>
        </section>

        <footer className="settingsFooterActions">
          <button type="button" className="settingsActionBtn" onClick={handleLogout}>
            {t('settings.logout')}
          </button>
          <button type="button" className="settingsActionBtn settingsDeleteBtn">
            {t('settings.deleteAccount')}
          </button>
        </footer>
      </div>
    </div>
  );
}
