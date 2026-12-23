// English is served at the site root and Spanish at /es, each as its own prerendered page.
// `base` is Vite's base URL: "/" for the live site, "/v2/" for an archived build.

export const languagePath = (language, base = "/") => (language === "es" ? `${base}es` : base);

export const languageFromPath = (pathname, base = "/") =>
  pathname.replace(/\/$/, "") === languagePath("es", base) ? "es" : "en";

// Address of the current view in `language`, safe to copy and share. The root follows
// each visitor's own language (see index.html), so an English link has to say ?lang=en.
export const languageUrl = (href, language, base = "/") => {
  const url = new URL(href);
  url.pathname = languagePath(language, base);
  if (language === "en") url.searchParams.set("lang", "en");
  else url.searchParams.delete("lang");
  return url.href;
};
