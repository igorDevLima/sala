const STORAGE_PREFIX = 'sala_interativa_';

/**
 * Estado centralizado da aplicação.
 * - Preferências de projeção (tema, fonte) são persistidas no localStorage.
 * - Progresso das atividades fica em memória por sessão (ideal para lousa digital compartilhada entre turmas).
 */
class AppState {
  constructor() {
    this.subjectId = null;
    this.activityId = null;
    this.fontLarge = this._readPref('fontLarge', false);
    this.completed = new Map(); // key: bucketId (ex: 'ionic.builder') -> Set(challengeId)
  }

  _readPref(key, fallback) {
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  _writePref(key, value) {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch {
      // Ignora em contextos com storage bloqueado
    }
  }

  setFontLarge(enabled) {
    this.fontLarge = Boolean(enabled);
    this._writePref('fontLarge', this.fontLarge);
  }

  getCompletedSet(bucketId) {
    if (!this.completed.has(bucketId)) {
      this.completed.set(bucketId, new Set());
    }
    return this.completed.get(bucketId);
  }

  markCompleted(bucketId, itemId) {
    this.getCompletedSet(bucketId).add(itemId);
  }

  isCompleted(bucketId, itemId) {
    return this.getCompletedSet(bucketId).has(itemId);
  }
}

export const appState = new AppState();
