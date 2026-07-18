import React from "react";
import { createRoot } from 'react-dom/client';
import i18n from "i18next";
import arabic from "./arabic.json"
import english from "./english.json"
import { initReactI18next } from "react-i18next";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation:english
      },
      ar:{
        translation:arabic
      }
    },
    lng: "en", // if you're using a language detector, do not define the lng option
    fallbackLng: "en",

    interpolation: {
      escapeValue: false // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
    }
  });

