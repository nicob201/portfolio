// llms.txt: the whole portfolio as Markdown, for AI agents (https://llmstxt.org).
// Built from the same data files as the page, so it never needs editing by hand.
import educationItems from "../components/pages/education/educationData.js";
import { formatPeriod } from "../components/pages/education/timeline.js";
import projectsData from "../components/pages/projects/projectsData.js";
import { workItems } from "../components/pages/work/workData.js";
import { translations } from "../context/translations.js";
import { contactData } from "../data/contactData.js";
import { SITE_URL } from "../data/siteData.js";
import { languagePath } from "../utils/languagePath.js";
import { localize } from "../utils/links.js";

const LANGUAGE = "en";
const t = translations[LANGUAGE];
const text = (value) => localize(value, LANGUAGE);

const workEntry = (item) => {
  const lines = [
    `### [${text(item.title)}](${item.url})`,
    `${text(item.when)} · ${text(item.where).join(" · ")}`,
    text(item.description),
  ];

  if (item.featured) {
    const { metrics, challenge, caseStudyUrl } = item.featured;
    lines.push(
      metrics
        .map(({ label, prefix = "", value }) => `- ${text(label)}: ${prefix}${value.toLocaleString("en-US")}`)
        .join("\n"),
      `${t.work.challenge}: ${text(challenge)}`,
      `[${t.work.caseStudy}](${caseStudyUrl})`
    );
  }

  if (item.clients) {
    lines.push(`${t.work.clients}: ${item.clients.map(({ label, url }) => `[${label}](${url})`).join(", ")}`);
  }

  return lines.join("\n\n");
};

const projectEntry = ({ title, url, tag, description, partner, stack }) => {
  const credit = partner ? ` ${t.projects.partner} [${partner.name}](${partner.url}).` : "";
  return `- [${text(title)}](${url}) (${text(tag)}): ${text(description)}${credit} Stack: ${stack.join(", ")}.`;
};

const educationEntry = ({ title, school, start, end, link, linkKind }) =>
  `- ${text(title)}, ${school}, ${formatPeriod(start, end, LANGUAGE)} ([${t.education[linkKind]}](${link}))`;

export const renderLlmsTxt = () => {
  const { email, linkedin, github, whatsapp, resumeUrl } = contactData;

  const blocks = [
    "# Nicolás Boscasso",
    `> ${t.meta.description}`,
    `${t.hero.tagline} ${t.hero.available}.`,
    `## ${t.work.title}`,
    ...workItems.map(workEntry),
    `## ${t.projects.title}`,
    projectsData.map(projectEntry).join("\n"),
    `## ${t.education.title}`,
    educationItems.map(educationEntry).join("\n"),
    `## ${t.about.title}`,
    t.about.statement,
    `${t.about.body} ${t.about.story}`,
    t.about.facts.map(({ label, value }) => `- ${label}: ${value}`).join("\n"),
    "## Contact",
    [
      `- Email: ${email}`,
      `- [LinkedIn](${linkedin.url})`,
      `- [GitHub](${github.url})`,
      `- [WhatsApp](${whatsapp.url})`,
      `- [${t.contact.resume} (PDF)](${resumeUrl[LANGUAGE]})`,
    ].join("\n"),
    "## Pages",
    [
      `- [English](${SITE_URL}${languagePath("en")})`,
      `- [Español](${SITE_URL}${languagePath("es")})`,
    ].join("\n"),
  ];

  return `${blocks.join("\n\n")}\n`;
};
