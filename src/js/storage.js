const FAVORITES_KEY = 'carExplorer:favorites';
const COMPARE_KEY = 'carExplorer:compare';
const THEME_KEY = 'carExplorer:theme';

const readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
  
  }
};

export const getFavorites = () => readJson(FAVORITES_KEY, []);
export const getCompareList = () => readJson(COMPARE_KEY, []);
export const getTheme = () => localStorage.getItem(THEME_KEY) || 'dark';

export function setTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

export function toggleFavorite(id) {
  const current = new Set(getFavorites());
  const key = String(id);
  if (current.has(key)) {
    current.delete(key);
  } else {
    current.add(key);
  }
  const arr = Array.from(current);
  writeJson(FAVORITES_KEY, arr);
  return arr;
}

export function isFavorite(id) {
  const current = getFavorites();
  return current.includes(String(id));
}

export function setCompareList(ids) {
  writeJson(COMPARE_KEY, ids.map(String));
}
