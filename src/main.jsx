import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import { languageFromPath } from "./utils/languagePath";
import "./index.scss";

const root = document.getElementById("root");
const language = languageFromPath(window.location.pathname, import.meta.env.BASE_URL);
const app = <App initialLanguage={language} />;

// The build ships every page already rendered; the dev server ships an empty root
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
