import { useEffect, useMemo, useState } from 'react';
import splashLogo from './assets/splash-logo.png';
import { LanguageContext } from './languageContext';
import { translations } from './translations';
import AppRouter from './routing.jsx';
import './App.css';

function App() {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    document.title = 'PathPulse | Application';

    let favicon = document.querySelector("link[rel~='icon']");
    if (!favicon) {
      favicon = document.createElement('link');
      favicon.rel = 'icon';
      document.head.appendChild(favicon);
    }
    favicon.href = splashLogo;
  }, []);

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    const htmlLang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', htmlLang);
  }, [lang]);

  const languageValue = useMemo(() => {
    const dict = translations[lang] || translations.en;
    const t = (key) => dict[key] ?? translations.en[key] ?? key;
    return { lang, setLang, t };
  }, [lang]);

  return (
    <div className="appRoot">
      <LanguageContext.Provider value={languageValue}>
        <AppRouter />
      </LanguageContext.Provider>
    </div>
  );
}

export default App;
