import { describe, expect, it } from "vitest"

import { installPlatform } from "../installPlatform.ts"

describe("installPlatform", () => {
  it("maps user agents to install hints", () => {
    expect(installPlatform("Mozilla/5.0 (Linux; Android 14; Pixel 8)", 5)).toBe("android")
    expect(installPlatform("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)", 5)).toBe("ios")
    expect(installPlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", 5)).toBe("ios") // iPadOS
    expect(installPlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", 0)).toBe("mac")
    expect(installPlatform("Mozilla/5.0 (Windows NT 10.0; Win64; x64)", 0)).toBe("desktop")
  })
})
