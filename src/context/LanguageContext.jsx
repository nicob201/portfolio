import { useState, useEffect } from "react";
import { LanguageContext } from "./languageContextValue";
import { translations } from "./translations";
import { languageUrl } from "../utils/languagePath";

// `initialLanguage` comes from the path, so it always matches the prerendered HTML.
// Sending a visitor to their own language happens earlier, in index.html.
export const LanguageProvider = ({ initialLanguage, children }) => {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    try {
      localStorage.setItem("language", language);
    } catch {
      // Storage blocked by the browser: the choice just isn't remembered
    }
    document.documentElement.lang = language;
    document.title = translations[language].meta.title;

    // Keep the address in sync so the current view can be copy-pasted
    const url = languageUrl(window.location.href, language, import.meta.env.BASE_URL);
    window.history.replaceState({}, "", url);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "es" : "en"));
  };

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
