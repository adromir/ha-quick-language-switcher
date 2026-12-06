import assert from "node:assert/strict";
import test from "node:test";

import {
  buildLanguagePayload,
  extractLanguages,
  filterLanguages,
  switchHomeAssistantLanguage,
} from "../quick-language-switcher.js";

test("extractLanguages sorts translationMetadata and falls back cleanly", () => {
  const fallback = extractLanguages(null);
  assert.ok(fallback.some((l) => l.code === "de"));

  const hass = {
    translationMetadata: {
      translations: {
        en: { nativeName: "English" },
        de: { nativeName: "Deutsch" },
        id: { nativeName: "Bahasa Indonesia" },
      },
    },
  };
  const list = extractLanguages(hass);
  assert.deepEqual(
    list.map((l) => l.code),
    ["id", "de", "en"]
  );
});

test("filterLanguages matches code and nativeName case-insensitively", () => {
  const langs = [
    { code: "de", nativeName: "Deutsch" },
    { code: "en", nativeName: "English" },
    { code: "ja", nativeName: "日本語" },
  ];
  assert.equal(filterLanguages(langs, "deu").length, 1);
  assert.equal(filterLanguages(langs, "EN").length, 1);
  assert.equal(filterLanguages(langs, "").length, 3);
});

test("switchHomeAssistantLanguage preserves existing locale keys and fires event", async () => {
  const calls = [];
  const dispatched = [];
  const fakeHass = {
    async callWS(msg) {
      calls.push(msg);
      if (msg.type === "frontend/get_user_data") {
        return { value: { language: "en", number_format: "comma_decimal" } };
      }
      return null;
    },
  };
  const fakeTarget = {
    dispatchEvent(evt) {
      dispatched.push(evt);
    },
  };

  const result = await switchHomeAssistantLanguage(fakeHass, "de", fakeTarget);
  assert.deepEqual(result, { language: "de", number_format: "comma_decimal" });
  assert.equal(calls.length, 2);
  assert.equal(calls[1].type, "frontend/set_user_data");
  assert.equal(calls[1].value.language, "de");
  assert.equal(dispatched.length, 1);
  assert.equal(dispatched[0].detail.language, "de");
});

test("buildLanguagePayload handles null existing value", () => {
  assert.deepEqual(buildLanguagePayload(null, "fr"), { language: "fr" });
});
