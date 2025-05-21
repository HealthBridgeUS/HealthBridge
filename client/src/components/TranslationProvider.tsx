import React, { Suspense, ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '../lib/i18n';

interface TranslationProviderProps {
  children: ReactNode;
}

// This component ensures i18n is properly set up before any translation hooks are used
export default function TranslationProvider({ children }: TranslationProviderProps) {
  return (
    <Suspense fallback={<div>Loading translations...</div>}>
      <I18nextProvider i18n={i18n}>
        {children}
      </I18nextProvider>
    </Suspense>
  );
}