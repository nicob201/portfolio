import { translations } from "../context/translations";
import { SITE_URL } from "../data/siteData";
import { languagePath } from "../utils/languagePath";

const SHARE_IMAGE =
  "https://res.cloudinary.com/dl73hi4ir/image/upload/c_fill,g_face,w_1200,h_630,q_auto,f_auto/v1731873474/20240423_170639_1_qji49v.jpg";

const pageUrl = (language) => `${SITE_URL}${languagePath(language)}`;

// Per-language tags, written into <head> by the build
const Head = ({ language }) => {
  const { title, description } = translations[language].meta;
  const url = pageUrl(language);

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="en" href={pageUrl("en")} />
      <link rel="alternate" hrefLang="es" href={pageUrl("es")} />
      <link rel="alternate" hrefLang="x-default" href={pageUrl("en")} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={SHARE_IMAGE} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SHARE_IMAGE} />
    </>
  );
};

export default Head;
