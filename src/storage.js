// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'astro-test-game-theme',
  language: 'astro-test-game-language',
  questionMode: 'astro-test-game-question-mode',
  questionTopics: 'astro-test-game-question-topics',
  gameMode: 'astro-test-game-game-mode',
  timer: 'astro-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
