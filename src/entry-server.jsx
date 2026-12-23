// Build-time entry: vite-plugin-prerender.js calls these to write the static files
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App.jsx";
import Head from "./seo/Head.jsx";

export { renderLlmsTxt } from "./seo/llms.js";

export const renderPage = (language) => ({
  head: renderToStaticMarkup(<Head language={language} />),
  body: renderToString(<App initialLanguage={language} />),
});
