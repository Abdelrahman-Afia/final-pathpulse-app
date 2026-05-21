import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import languageSelectionIcon from '../assets/language-selection-icon.png';
import { useLanguage } from '../languageContext';
import './LanguageSelectionPage.css';

export default function LanguageSelectionPage() {
  const navigate = useNavigate();
  const { lang, setLang, t } = useLanguage();
  const [highlight, setHighlight] = useState(lang);

  const selectEnglish = () => {
    setLang('en');
    setHighlight('en');
  };

  const selectArabic = () => {
    setLang('ar');
    setHighlight('ar');
  };

  const goNext = () => {
    navigate('/home');
  };

  return (
    <div className="page pageLanguage">
      <div className="languageScroll">
        <div className="languageInner">
          <div className="languageHeader">
            <img
              src={languageSelectionIcon}
              className="languageImg"
              alt=""
            />
          </div>

          <div className="languageTitle">
            <h2>{t('language.title')}</h2>
          </div>

          <div className="languageCards">
            <button
              className={`languageCard ${highlight === 'en' ? 'languageCardActive' : ''}`}
              type="button"
              onClick={selectEnglish}
            >
              {t('language.optionEn')}
            </button>
            <button
              className={`languageCard ${highlight === 'ar' ? 'languageCardActive' : ''}`}
              type="button"
              onClick={selectArabic}
            >
              {t('language.optionAr')}
            </button>
          </div>

          <div className="languageNav">
            <button
              className="languageNextBtn"
              type="button"
              aria-label={t('language.next')}
              onClick={goNext}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12h14M12 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
