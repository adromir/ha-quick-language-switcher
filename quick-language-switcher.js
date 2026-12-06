const CARD_VERSION = "1.0.0";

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

    setConfig(config) {
      this._config = {
        title: config?.title ?? "Language",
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
              <span>${escapeHtml(this._config.title)}</span>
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
                placeholder="Search ${allLanguages.length} languages..."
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
            Title
            <input id="title" type="text" value="${escapeHtml(this._config.title ?? "Language")}" />
          </label>
          <label>
            Quick Languages (comma-separated codes)
            <input id="quick" type="text" value="${escapeHtml(quickStr)}" />
          </label>
          <label class="inline">
            <input id="showSearch" type="checkbox" ${this._config.show_search !== false ? "checked" : ""} />
            Show search &amp; all-languages dropdown
          </label>
          <label class="inline">
            <input id="compact" type="checkbox" ${this._config.compact ? "checked" : ""} />
            Compact layout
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

  if (!customElements.get("quick-language-switcher-card")) {
    customElements.define("quick-language-switcher-card", QuickLanguageSwitcherCard);
  }
  if (!customElements.get("quick-language-switcher-card-editor")) {
    customElements.define("quick-language-switcher-card-editor", QuickLanguageSwitcherCardEditor);
  }

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "quick-language-switcher-card",
    name: "Quick Language Switcher",
    description: "Switch the Home Assistant UI language live across all supported languages.",
  });
  console.info(`%c QUICK-LANGUAGE-SWITCHER %c v${CARD_VERSION} `, "background:#03a9f4;color:#fff;font-weight:700", "background:#1a222d;color:#fff");
}
