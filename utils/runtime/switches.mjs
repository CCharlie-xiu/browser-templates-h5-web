/**
 * 主题 / 密度 / 字体 / 语言切换
 * 枚举以 /config/project.switches.json 为准（AI 初始化 ask-checklist 确认后写入）
 */
const KEY = "browser-tpl:switches";
const CONFIG_URL = "/config/project.switches.json";
const CATALOG_URL = "/config/locales.catalog.json";

const UI_I18N = {
  "zh-CN": {
    theme: "主题",
    density: "密度",
    font: "字体",
    lang: "语言",
    light: "浅色",
    comfortable: "舒适",
    compact: "紧凑",
    ui: "界面体",
    edit: "编辑体",
    mono: "等宽体",
  },
  en: {
    theme: "Theme",
    density: "Density",
    font: "Font",
    lang: "Language",
    light: "Light",
    comfortable: "Comfort",
    compact: "Compact",
    ui: "UI",
    edit: "Editorial",
    mono: "Mono",
  },
};

const FALLBACK_CONFIG = {
  theme: "light",
  densities: ["comfortable", "compact"],
  defaultDensity: "comfortable",
  fonts: ["ui", "edit", "mono"],
  defaultFont: "ui",
  locales: ["zh-CN", "en"],
  defaultLocale: "zh-CN",
  switcher: { theme: true, density: true, font: true, lang: true },
};

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

function save(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(url);
  return res.json();
}

export async function loadConfig() {
  try {
    const [config, catalog] = await Promise.all([
      fetchJson(CONFIG_URL),
      fetchJson(CATALOG_URL),
    ]);
    return { config: { ...FALLBACK_CONFIG, ...config }, catalog };
  } catch {
    return { config: FALLBACK_CONFIG, catalog: {} };
  }
}

function uiDict(lang) {
  return UI_I18N[lang] || UI_I18N["zh-CN"] || UI_I18N.en;
}

export function applySwitches(state, config = FALLBACK_CONFIG) {
  const root = document.documentElement;
  const locales = config.locales?.length ? config.locales : FALLBACK_CONFIG.locales;
  const fonts = config.fonts?.length ? config.fonts : FALLBACK_CONFIG.fonts;
  const densities = config.densities?.length ? config.densities : FALLBACK_CONFIG.densities;

  const next = {
    theme: state.theme || config.theme || "light",
    density: densities.includes(state.density) ? state.density : config.defaultDensity,
    font: fonts.includes(state.font) ? state.font : config.defaultFont,
    lang: locales.includes(state.lang) ? state.lang : config.defaultLocale,
  };

  root.dataset.theme = next.theme;
  root.dataset.density = next.density;
  root.dataset.font = next.font;
  root.dataset.lang = next.lang;
  root.lang = next.lang;
  if (next.lang === "ar") root.dir = "rtl";
  else root.dir = "ltr";

  const dict = uiDict(next.lang);
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  save(next);
  window.dispatchEvent(new CustomEvent("tpl:switches", { detail: next }));
  return next;
}

function btn(label, kind, value, active) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = label;
  b.setAttribute("data-switch", kind);
  b.setAttribute("data-value", value);
  if (active) b.classList.add("is-active");
  return b;
}

export function renderSwitcher(rootEl, state, config, catalog = {}) {
  if (!rootEl) return;
  const sw = config.switcher || {};
  const dict = uiDict(state.lang);
  rootEl.innerHTML = "";
  rootEl.classList.add("toolbar-switches");

  const addGroup = (labelKey, kind, values, mapLabel) => {
    const lab = document.createElement("span");
    lab.setAttribute("data-i18n", labelKey);
    lab.textContent = dict[labelKey] || labelKey;
    rootEl.appendChild(lab);
    for (const v of values) {
      rootEl.appendChild(btn(mapLabel(v), kind, v, state[kind] === v));
    }
  };

  if (sw.theme !== false) {
    addGroup("theme", "theme", [config.theme || "light"], (v) => dict[v] || v);
  }
  if (sw.density !== false) {
    addGroup("density", "density", config.densities || [], (v) => dict[v] || v);
  }
  if (sw.font !== false) {
    addGroup("font", "font", config.fonts || [], (v) => dict[v] || v);
  }
  if (sw.lang !== false) {
    addGroup("lang", "lang", config.locales || [], (v) => catalog[v]?.native || v);
  }
}

export async function initSwitches(rootEl) {
  const { config, catalog } = await loadConfig();
  let state = applySwitches(
    {
      theme: config.theme,
      density: config.defaultDensity,
      font: config.defaultFont,
      lang: config.defaultLocale,
      ...loadSaved(),
    },
    config
  );

  renderSwitcher(rootEl, state, config, catalog);

  if (rootEl) {
    rootEl.addEventListener("click", (e) => {
      const el = e.target.closest("[data-switch]");
      if (!el) return;
      const kind = el.getAttribute("data-switch");
      const value = el.getAttribute("data-value");
      state = applySwitches({ ...state, [kind]: value }, config);
      renderSwitcher(rootEl, state, config, catalog);
    });
  }

  return { state, config, catalog };
}

export { UI_I18N, FALLBACK_CONFIG };
