const STORAGE_KEY = "fc-completions";

export function createCompletion({ challenge_id }: { challenge_id: number; user_id?: string }) {
  if (typeof window === "undefined") return Promise.resolve({ success: false });
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const ids: number[] = raw ? JSON.parse(raw) : [];
    if (!ids.includes(challenge_id)) {
      ids.push(challenge_id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    }
  } catch {
    // localStorage is unavailable (e.g. blocked by the browser); keep going without saving.
  }
  return Promise.resolve({ success: true });
}
