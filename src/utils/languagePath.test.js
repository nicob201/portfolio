import { test } from "node:test";
import assert from "node:assert/strict";
import { languageFromPath, languagePath, languageUrl } from "./languagePath.js";

test("each language has its own path", () => {
  assert.equal(languagePath("en"), "/");
  assert.equal(languagePath("es"), "/es");
  assert.equal(languagePath("es", "/v2/"), "/v2/es");
});

test("the path decides the language, with or without a trailing slash", () => {
  assert.equal(languageFromPath("/"), "en");
  assert.equal(languageFromPath("/es"), "es");
  assert.equal(languageFromPath("/es/"), "es");
  assert.equal(languageFromPath("/v2/es", "/v2/"), "es");
  assert.equal(languageFromPath("/v2/", "/v2/"), "en");
});

test("the Spanish address drops ?lang= and keeps the rest", () => {
  assert.equal(
    languageUrl("https://site.test/?lang=en&ref=cv#contacto", "es"),
    "https://site.test/es?ref=cv#contacto"
  );
});

test("the English address says so, because the root follows the visitor", () => {
  assert.equal(languageUrl("https://site.test/es#trabajo", "en"), "https://site.test/?lang=en#trabajo");
});
