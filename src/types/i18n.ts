import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          greeting: "Hello",
          welcome: "Welcome to our website!",
        }
      },
      'en-US': {
        translation: {
          greeting: "Hello (USA)",
          welcome: "Welcome to our website (USA)!",
        }
      },
      'en-GB': {
        translation: {
          greeting: "Hello (UK)",
          welcome: "Welcome to our website (UK)!",
        }
      },
      ko: {
        translation: {
          greeting: "안녕하세요",
          welcome: "우리 웹사이트에 오신 것을 환영합니다!",
        }
      },
      fr: {
        translation: {
          greeting: "Bonjour",
          welcome: "Bienvenue sur notre site web!",
        }
      },
      'fr-CA': {
        translation: {
          greeting: "Bonjour (Canada)",
          welcome: "Bienvenue sur notre site web (Canada)!",
        }
      }
    },
    lng: 'ko',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
