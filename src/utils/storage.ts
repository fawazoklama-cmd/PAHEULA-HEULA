export interface SavedSession {
  roomId: string;
  roomCode: string;
  playerId: string;
  playerName: string;
  isAdmin: boolean;
}

const SESSION_KEY = 'paheula_session';
const SOUND_KEY = 'paheula_sound_enabled';
const VIBRATE_KEY = 'paheula_vibrate_enabled';
const THEME_KEY = 'paheula_theme';

export const getSavedSession = (): SavedSession | null => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const saveSession = (session: SavedSession) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // ignore
  }
};

export const clearSession = () => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
};

export const getSoundEnabled = (): boolean => {
  if (typeof window === 'undefined') return true;
  const val = localStorage.getItem(SOUND_KEY);
  return val === null ? true : val === 'true';
};

export const setSoundEnabled = (enabled: boolean) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SOUND_KEY, String(enabled));
};

export const getVibrationEnabled = (): boolean => {
  if (typeof window === 'undefined') return true;
  const val = localStorage.getItem(VIBRATE_KEY);
  return val === null ? true : val === 'true';
};

export const setVibrationEnabled = (enabled: boolean) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(VIBRATE_KEY, String(enabled));
};

export const getTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'light';
  const val = localStorage.getItem(THEME_KEY);
  return val === 'dark' ? 'dark' : 'light';
};

export const setTheme = (theme: 'light' | 'dark') => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(THEME_KEY, theme);
};
