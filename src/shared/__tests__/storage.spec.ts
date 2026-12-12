import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { exportData, importData } from "../storage.ts"

class FakeStorage {
  private store = new Map<string, string>()
  get length() {
    return this.store.size
  }
  key(i: number): string | null {
    return [...this.store.keys()][i] ?? null
  }
  getItem(k: string): string | null {
    return this.store.get(k) ?? null
  }
  setItem(k: string, v: string) {
    this.store.set(k, v)
  }
  removeItem(k: string) {
    this.store.delete(k)
  }
  clear() {
    this.store.clear()
  }
}

const storage = new FakeStorage()

beforeEach(() => {
  storage.clear()
  vi.stubGlobal("localStorage", storage)
})
afterEach(() => vi.unstubAllGlobals())

describe("storage export / import", () => {
  it("exports all tmr-* keys", () => {
    storage.setItem("tmr-ant-data", JSON.stringify([{ name: "x" }]))
    storage.setItem("tmr-wo-workouts", JSON.stringify([]))
    storage.setItem("tmr-settings", JSON.stringify({ lang: "en" }))
    storage.setItem("tmr-eta-selected", JSON.stringify("a")) // exported too
    storage.setItem("app-other", "ignore") // not tmr-*

    const data = exportData()
    expect(Object.keys(data).sort()).toEqual([
      "tmr-ant-data",
      "tmr-eta-selected",
      "tmr-settings",
      "tmr-wo-workouts",
    ])
    expect(data["app-other"]).toBeUndefined()
  })

  it("import replaces all tmr-* data", () => {
    storage.setItem("tmr-ant-data", JSON.stringify([{ name: "old" }]))
    storage.setItem("tmr-wo-workouts", JSON.stringify([{ name: "w" }]))
    storage.setItem("tmr-eta-selected", JSON.stringify("keep-session"))

    importData({ "tmr-ant-data": [{ name: "new" }], "tmr-settings": { dark: true } })

    expect(JSON.parse(storage.getItem("tmr-ant-data")!)).toEqual([{ name: "new" }])
    expect(JSON.parse(storage.getItem("tmr-settings")!)).toEqual({ dark: true })
    expect(storage.getItem("tmr-wo-workouts")).toBeNull() // removed, not in import
    expect(storage.getItem("tmr-eta-selected")).toBeNull() // cleared too
  })
})
