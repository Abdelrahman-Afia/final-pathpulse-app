import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { LanguageContext } from './languageContext';
import { translations } from './translations';
import { AppRoutes } from './routing.jsx';

function TestProviders({ children }) {
  const [lang, setLang] = useState('en');
  const languageValue = useMemo(() => {
    const dict = translations[lang] || translations.en;
    const t = (key) => dict[key] ?? translations.en[key] ?? key;
    return { lang, setLang, t };
  }, [lang]);
  return (
    <LanguageContext.Provider value={languageValue}>{children}</LanguageContext.Provider>
  );
}

test('splash shows PathPulse brand', () => {
  render(
    <TestProviders>
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    </TestProviders>,
  );
  expect(screen.getByAltText('PathPulse')).toBeInTheDocument();
});
