const CARD_VERSION = "1.1.1";

const TRANSLATIONS = {"af":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"ar":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"bg":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"bn":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"ca":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"cs":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"cy":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"da":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"de":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"el":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"en-GB":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"en":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"eo":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"es-419":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"es":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"et":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"eu":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"fa":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"fi":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"fr":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"fy":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"ga":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"gl":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"gsw":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"he":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"hi":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"hr":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"hu":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"hy":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"id":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"is":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"it":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"ja":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"ka":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"ko":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"lb":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"lt":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"lv":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"mk":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"ml":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"nb":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"nl":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"nn":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"pl":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"pt-BR":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"pt":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"ro":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"ru":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"sk":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"sl":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"sr-Latn":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"sr":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"sv":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"ta":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"te":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"th":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"tr":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"uk":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"ur":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"vi":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"zh-Hans":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"zh-Hant":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"}};

export function localize(key, lang = "en", params = {}) {
  const raw = String(lang || "en");
  const base = raw.split("-")[0];
  const dict = TRANSLATIONS[raw] || TRANSLATIONS[base] || TRANSLATIONS.en;
  let text = dict?.[key] ?? TRANSLATIONS.en[key] ?? key;
  for (const [k, v] of Object.entries(params || {})) {
    text = text.replaceAll(`{${k}}`, String(v));
  }
  return text;
}


const FALLBACK_LANGUAGES = [
  { code: "de", nativeName: "Deutsch" },
  { code: "en", nativeName: "English" },
  { code: "id", nativeName: "Bahasa Indonesia" },
  { code: "fr", nativeName: "Français" },
  { code: "es", nativeName: "Español" },
  { code: "it", nativeName: "Italiano" },
  { code: "nl", nativeName: "Nederlands" },
];

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * Extract sorted language list from hass.translationMetadata.translations.
 * Falls back to a compact built-in list when metadata is unavailable.
 */
export function extractLanguages(hass) {
  const meta = hass?.translationMetadata?.translations;
  if (!meta || typeof meta !== "object") {
    return FALLBACK_LANGUAGES;
  }
  const list = Object.entries(meta)
    .map(([code, info]) => ({
      code,
      nativeName: info?.nativeName || code,
    }))
    .sort((a, b) => a.nativeName.localeCompare(b.nativeName));
  return list.length > 0 ? list : FALLBACK_LANGUAGES;
}

export function filterLanguages(languages, query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return languages;
  return languages.filter(
    (lang) =>
      lang.code.toLowerCase().includes(q) ||
      lang.nativeName.toLowerCase().includes(q)
  );
}

/**
 * Merge the new language code into existing frontend user language settings.
 */
export function buildLanguagePayload(existingValue, newLanguage) {
  const base = existingValue && typeof existingValue === "object" ? { ...existingValue } : {};
  return {
    ...base,
    language: newLanguage,
  };
}

export async function switchHomeAssistantLanguage(hass, language, eventTarget = null) {
  if (!hass?.callWS) {
    throw new Error("Home Assistant WebSocket API is unavailable");
  }
  let current = {};
  try {
    const res = await hass.callWS({ type: "frontend/get_user_data", key: "language" });
    current = res?.value || {};
  } catch {
    current = {};
  }
  const value = buildLanguagePayload(current, language);
  await hass.callWS({
    type: "frontend/set_user_data",
    key: "language",
    value,
  });
  if (eventTarget && typeof CustomEvent !== "undefined") {
    eventTarget.dispatchEvent(
      new CustomEvent("hass-language-selected", {
        bubbles: true,
        composed: true,
        detail: { language },
      })
    );
  }
  return value;
}

if (typeof window !== "undefined" && typeof HTMLElement !== "undefined") {
  class QuickLanguageSwitcherCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._config = {
        title: "Language",
        quick_languages: ["de", "en", "id"],
        show_search: true,
        compact: false,
      };
      this._hass = null;
      this._search = "";
      this._busy = false;
    }

    static getConfigElement() {
      return document.createElement("quick-language-switcher-card-editor");
    }

    static getStubConfig() {
      return {
        title: "Language",
        quick_languages: ["de", "en", "id"],
        show_search: true,
        compact: false,
      };
    }

    set hass(hass) { this._hass = hass; }

    setConfig(config) {
      this._config = {
        title: config?.title ?? "",
        quick_languages: Array.isArray(config?.quick_languages)
          ? config.quick_languages.map((c) => String(c).trim()).filter(Boolean)
          : ["de", "en", "id"],
        show_search: config?.show_search !== false,
        compact: Boolean(config?.compact),
      };
      this._render();
    }

    set hass(hass) {
      const prevLang = this._hass?.language;
      this._hass = hass;
      if (!this.shadowRoot.innerHTML || prevLang !== hass?.language) {
        this._render();
      }
    }

    getCardSize() {
      return this._config.compact ? 1 : 2;
    }

    async _selectLanguage(code) {
      if (!this._hass || this._busy || !code) return;
      this._busy = true;
      this._render();
      try {
        await switchHomeAssistantLanguage(this._hass, code, this);
      } finally {
        this._busy = false;
        this._render();
      }
    }

    _render() {
      const currentLang = this._hass?.locale?.language || this._hass?.language || "en";
      const allLanguages = extractLanguages(this._hass);
      const filtered = filterLanguages(allLanguages, this._search);
      const quickCodes = this._config.quick_languages;

      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; }
          ha-card {
            padding: ${this._config.compact ? "10px 12px" : "14px 16px"};
          }
          .header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 10px;
            font-weight: 600;
            font-size: 1rem;
          }
          .current-badge {
            font-size: 0.75rem;
            padding: 2px 8px;
            border-radius: 999px;
            background: var(--secondary-background-color, rgba(127,127,127,0.16));
            color: var(--primary-text-color);
            text-transform: uppercase;
          }
          .quick-row {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: ${this._config.show_search ? "10px" : "0"};
          }
          button.lang-btn {
            border: 1px solid var(--divider-color, rgba(127,127,127,0.3));
            background: var(--card-background-color, transparent);
            color: var(--primary-text-color);
            border-radius: 8px;
            padding: 6px 12px;
            font-weight: 600;
            font-size: 0.85rem;
            cursor: pointer;
            text-transform: uppercase;
          }
          button.lang-btn.active {
            background: var(--primary-color, #03a9f4);
            color: var(--text-primary-color, #fff);
            border-color: var(--primary-color, #03a9f4);
          }
          button.lang-btn:disabled { opacity: 0.6; cursor: wait; }
          .search-row {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
          }
          input, select {
            flex: 1;
            min-width: 130px;
            padding: 7px 10px;
            border-radius: 8px;
            border: 1px solid var(--divider-color, rgba(127,127,127,0.3));
            background: var(--secondary-background-color, rgba(127,127,127,0.08));
            color: var(--primary-text-color);
            font-size: 0.88rem;
          }
        </style>
        <ha-card>
          ${this._config.compact && !this._config.title ? "" : `
            <div class="header">
              <span>${escapeHtml(this._config.title || localize("title", currentLang))}</span>
              <span class="current-badge">${escapeHtml(currentLang)}</span>
            </div>
          `}
          <div class="quick-row">
            ${quickCodes.map((code) => `
              <button
                class="lang-btn ${code === currentLang ? "active" : ""}"
                data-lang="${escapeHtml(code)}"
                ${this._busy ? "disabled" : ""}
              >${escapeHtml(code)}</button>
            `).join("")}
          </div>
          ${this._config.show_search ? `
            <div class="search-row">
              <input
                id="langSearch"
                type="search"
                placeholder="${escapeHtml(localize("search_placeholder", currentLang, { count: allLanguages.length }))}"
                value="${escapeHtml(this._search)}"
              />
              <select id="langSelect" ${this._busy ? "disabled" : ""}>
                ${filtered.map((lang) => `
                  <option value="${escapeHtml(lang.code)}" ${lang.code === currentLang ? "selected" : ""}>
                    ${escapeHtml(lang.nativeName)} (${escapeHtml(lang.code)})
                  </option>
                `).join("")}
              </select>
            </div>
          ` : ""}
        </ha-card>
      `;

      this.shadowRoot.querySelectorAll("button.lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => this._selectLanguage(btn.dataset.lang));
      });

      const searchEl = this.shadowRoot.getElementById("langSearch");
      if (searchEl) {
        searchEl.addEventListener("input", (e) => {
          this._search = e.target.value;
          const pos = e.target.selectionStart;
          this._render();
          const refreshed = this.shadowRoot.getElementById("langSearch");
          if (refreshed) {
            refreshed.focus();
            if (typeof pos === "number") refreshed.setSelectionRange(pos, pos);
          }
        });
      }

      const selectEl = this.shadowRoot.getElementById("langSelect");
      if (selectEl) {
        selectEl.addEventListener("change", (e) => this._selectLanguage(e.target.value));
      }
    }
  }

  class QuickLanguageSwitcherCardEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._config = {};
      this._hass = null;
    }

    setConfig(config) {
      this._config = { ...config };
      this._render();
    }

    _emit(updated) {
      this._config = updated;
      this.dispatchEvent(
        new CustomEvent("config-changed", {
          bubbles: true,
          composed: true,
          detail: { config: this._config },
        })
      );
    }

    _render() {
      const lang = this._hass?.locale?.language || this._hass?.language || "en";
      const quickStr = (this._config.quick_languages || ["de", "en", "id"]).join(", ");
      this.shadowRoot.innerHTML = `
        <style>
          .form { display: flex; flex-direction: column; gap: 12px; padding: 8px 0; }
          label { display: flex; flex-direction: column; gap: 4px; font-size: 0.9rem; font-weight: 500; }
          label.inline { flex-direction: row; align-items: center; gap: 8px; }
          input[type="text"] {
            padding: 8px;
            border-radius: 6px;
            border: 1px solid var(--divider-color, #ccc);
            background: var(--card-background-color, transparent);
            color: var(--primary-text-color);
          }
        </style>
        <div class="form">
          <label>
            ${escapeHtml(localize("editor_title", lang))}
            <input id="title" type="text" value="${escapeHtml(this._config.title ?? "Language")}" />
          </label>
          <label>
            ${escapeHtml(localize("editor_quick", lang))}
            <input id="quick" type="text" value="${escapeHtml(quickStr)}" />
          </label>
          <label class="inline">
            <input id="showSearch" type="checkbox" ${this._config.show_search !== false ? "checked" : ""} />
            ${escapeHtml(localize("editor_show_search", lang))}
          </label>
          <label class="inline">
            <input id="compact" type="checkbox" ${this._config.compact ? "checked" : ""} />
            ${escapeHtml(localize("editor_compact", lang))}
          </label>
        </div>
      `;

      this.shadowRoot.getElementById("title").addEventListener("input", (e) => {
        this._emit({ ...this._config, title: e.target.value });
      });
      this.shadowRoot.getElementById("quick").addEventListener("change", (e) => {
        const list = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
        this._emit({ ...this._config, quick_languages: list });
      });
      this.shadowRoot.getElementById("showSearch").addEventListener("change", (e) => {
        this._emit({ ...this._config, show_search: e.target.checked });
      });
      this.shadowRoot.getElementById("compact").addEventListener("change", (e) => {
        this._emit({ ...this._config, compact: e.target.checked });
      });
    }
  }

  class QuickLanguageFloatingToggle extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._open = false;
      this._search = "";
      this._busy = false;
      this._quick = ["de", "en", "id"];
      this._onDocClick = (e) => {
        if (this._open && !e.composedPath().includes(this)) {
          this._open = false;
          this._render();
        }
      };
      this._onLangChanged = () => this._render();
    }

    connectedCallback() {
      document.addEventListener("click", this._onDocClick);
      window.addEventListener("hass-language-selected", this._onLangChanged);
      this._render();
    }

    disconnectedCallback() {
      document.removeEventListener("click", this._onDocClick);
      window.removeEventListener("hass-language-selected", this._onLangChanged);
    }

    _getHassRoot() {
      return document.querySelector("home-assistant");
    }

    async _select(code) {
      const haEl = this._getHassRoot();
      const hass = haEl?.hass;
      if (!hass || this._busy || !code) return;
      this._busy = true;
      this._render();
      try {
        await switchHomeAssistantLanguage(hass, code, haEl);
        this._open = false;
      } finally {
        this._busy = false;
        this._render();
      }
    }

    _render() {
      const haEl = this._getHassRoot();
      const hass = haEl?.hass;
      const currentLang = hass?.locale?.language || hass?.language || "de";
      const allLanguages = extractLanguages(hass);
      const filtered = filterLanguages(allLanguages, this._search);

      this.shadowRoot.innerHTML = `
        <style>
          :host {
            position: fixed;
            right: 18px;
            bottom: 18px;
            z-index: 999;
            font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
          }
          .pill {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 12px;
            border-radius: 999px;
            border: 1px solid var(--divider-color, rgba(127,127,127,0.35));
            background: var(--ha-card-background, var(--card-background-color, rgba(28,36,48,0.88)));
            color: var(--primary-text-color, #e6edf3);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            box-shadow: 0 4px 16px rgba(0,0,0,0.22);
            cursor: pointer;
            font-size: 0.84rem;
            font-weight: 700;
            text-transform: uppercase;
          }
          .pill:hover {
            border-color: var(--primary-color, #03a9f4);
          }
          .popover {
            position: absolute;
            right: 0;
            bottom: 48px;
            width: 260px;
            background: var(--ha-card-background, var(--card-background-color, #1c2430));
            color: var(--primary-text-color, #e6edf3);
            border: 1px solid var(--divider-color, rgba(127,127,127,0.35));
            border-radius: 14px;
            padding: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.35);
            display: ${this._open ? "flex" : "none"};
            flex-direction: column;
            gap: 10px;
          }
          .quick {
            display: flex;
            gap: 6px;
          }
          .quick button {
            flex: 1;
            padding: 6px 8px;
            border-radius: 8px;
            border: 1px solid var(--divider-color, rgba(127,127,127,0.3));
            background: transparent;
            color: inherit;
            font-weight: 700;
            font-size: 0.8rem;
            text-transform: uppercase;
            cursor: pointer;
          }
          .quick button.active {
            background: var(--primary-color, #03a9f4);
            border-color: var(--primary-color, #03a9f4);
            color: var(--text-primary-color, #fff);
          }
          input[type="search"] {
            width: 100%;
            box-sizing: border-box;
            padding: 7px 10px;
            border-radius: 8px;
            border: 1px solid var(--divider-color, rgba(127,127,127,0.3));
            background: var(--secondary-background-color, rgba(127,127,127,0.1));
            color: inherit;
            font-size: 0.84rem;
          }
          .list {
            max-height: 210px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 3px;
          }
          .item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 6px 8px;
            border-radius: 7px;
            border: none;
            background: transparent;
            color: inherit;
            text-align: left;
            font-size: 0.84rem;
            cursor: pointer;
          }
          .item:hover {
            background: var(--secondary-background-color, rgba(127,127,127,0.16));
          }
          .item.active {
            color: var(--primary-color, #03a9f4);
            font-weight: 700;
          }
          .code { opacity: 0.7; font-size: 0.76rem; text-transform: uppercase; }
        </style>
        <div class="popover">
          <div class="quick">
            ${this._quick.map((c) => `
              <button class="${c === currentLang ? "active" : ""}" data-lang="${escapeHtml(c)}" ${this._busy ? "disabled" : ""}>
                ${escapeHtml(c)}
              </button>
            `).join("")}
          </div>
          <input id="fltSearch" type="search" placeholder="${escapeHtml(localize("search_placeholder", currentLang, { count: allLanguages.length }))}" value="${escapeHtml(this._search)}" />
          <div class="list">
            ${filtered.map((l) => `
              <button class="item ${l.code === currentLang ? "active" : ""}" data-lang="${escapeHtml(l.code)}" ${this._busy ? "disabled" : ""}>
                <span>${escapeHtml(l.nativeName)}</span>
                <span class="code">${escapeHtml(l.code)}</span>
              </button>
            `).join("")}
          </div>
        </div>
        <button class="pill" id="toggleBtn" title="${escapeHtml(localize("switch_tooltip", currentLang))}">
          <span>🌐</span>
          <span>${escapeHtml(currentLang)}</span>
        </button>
      `;

      this.shadowRoot.getElementById("toggleBtn").addEventListener("click", (e) => {
        e.stopPropagation();
        this._open = !this._open;
        this._render();
        if (this._open) {
          this.shadowRoot.getElementById("fltSearch")?.focus();
        }
      });

      this.shadowRoot.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => this._select(btn.dataset.lang));
      });

      const s = this.shadowRoot.getElementById("fltSearch");
      if (s) {
        s.addEventListener("input", (e) => {
          this._search = e.target.value;
          const pos = e.target.selectionStart;
          this._render();
          const refreshed = this.shadowRoot.getElementById("fltSearch");
          if (refreshed) {
            refreshed.focus();
            if (typeof pos === "number") refreshed.setSelectionRange(pos, pos);
          }
        });
      }
    }
  }

  if (!customElements.get("quick-language-switcher-card")) {
    customElements.define("quick-language-switcher-card", QuickLanguageSwitcherCard);
  }
  if (!customElements.get("quick-language-switcher-card-editor")) {
    customElements.define("quick-language-switcher-card-editor", QuickLanguageSwitcherCardEditor);
  }
  if (!customElements.get("quick-language-floating-toggle")) {
    customElements.define("quick-language-floating-toggle", QuickLanguageFloatingToggle);
  }

  if (window.self === window.top && window.QUICK_LANGUAGE_FLOATING !== false) {
    const mountFloating = () => {
      if (document.body && !document.querySelector("quick-language-floating-toggle")) {
        document.body.appendChild(document.createElement("quick-language-floating-toggle"));
      }
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountFloating, { once: true });
    } else {
      mountFloating();
    }
  }

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "quick-language-switcher-card",
    name: "Quick Language Switcher",
    description: "Switch the Home Assistant UI language live across all supported languages.",
  });
  console.info(`%c QUICK-LANGUAGE-SWITCHER %c v${CARD_VERSION} `, "background:#03a9f4;color:#fff;font-weight:700", "background:#1a222d;color:#fff");
}
