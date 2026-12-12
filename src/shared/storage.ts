import * as Sentry from "@sentry/vue"

// localStorage can throw (private mode, quota) or hold corrupt JSON: fall back / skip, report to Sentry
export function readJson<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key)
    return stored == null ? fallback : JSON.parse(stored)
  } catch (e) {
    Sentry.captureException(e)
    return fallback
  }
}

// null removes the key; returns false if storage is unavailable
export function writeJson(key: string, value: unknown): boolean {
  try {
    if (value == null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (e) {
    Sentry.captureException(e) // not persisted
    return false
  }
}

// all persistent tmr-* data
export function exportData(): Record<string, unknown> {
  const data: Record<string, unknown> = {}
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key == null || !key.startsWith("tmr-")) continue
    data[key] = readJson(key, null)
  }
  return data
}

// replace all tmr-* data with the imported object
// preserves previous data and returns false if replacement writes fail
export function importData(data: Record<string, unknown>): boolean {
  const previous = exportData()
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i)
    if (key != null && key.startsWith("tmr-")) localStorage.removeItem(key)
  }
  let ok = true
  for (const [key, value] of Object.entries(data)) {
    if (key.startsWith("tmr-") && !writeJson(key, value)) ok = false
  }
  if (!ok) {
    for (const [key, value] of Object.entries(previous)) writeJson(key, value)
  }
  return ok
}

const KEY_SETTINGS = "tmr-settings"

export interface Settings {
  dark?: boolean
  lang?: "en" | "de"
}

// dark + lang share one key
export const readSettings = () => readJson<Settings>(KEY_SETTINGS, {})
export const updateSettings = (patch: Settings) =>
  writeJson(KEY_SETTINGS, { ...readSettings(), ...patch })
