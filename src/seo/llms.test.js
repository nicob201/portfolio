import { test } from "node:test";
import assert from "node:assert/strict";
import educationItems from "../components/pages/education/educationData.js";
import projectsData from "../components/pages/projects/projectsData.js";
import { workItems } from "../components/pages/work/workData.js";
import { contactData } from "../data/contactData.js";
import { renderLlmsTxt } from "./llms.js";

const output = renderLlmsTxt();

test("llms.txt links every job, project and course", () => {
  const links = [
    ...workItems.map((item) => item.url),
    ...projectsData.map((project) => project.url),
    ...educationItems.map((item) => item.link),
  ];
  for (const link of links) assert.ok(output.includes(`](${link})`), `missing ${link}`);
});

test("llms.txt gives the email but not the personal phone number", () => {
  assert.ok(output.includes(contactData.email));
  assert.ok(!output.includes(contactData.whatsapp.url));
  assert.ok(!output.includes(contactData.whatsapp.handle));
});

test("llms.txt has no unresolved values", () => {
  assert.doesNotMatch(output, /undefined|\[object Object\]|NaN/);
});
