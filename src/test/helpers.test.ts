import { confidenceHelperText, fuzzySelectHeader, resolveInboxKey } from "@/lib/helpers";

describe("helpers", () => {
  it("fuzzy selects domain header", () => {
    const result = fuzzySelectHeader(["Account", "Website_URL", "Owner"], "domain");
    expect(result).toBe("Website_URL");
  });

  it("returns confidence helper text by threshold", () => {
    expect(confidenceHelperText(90)).toContain("Tightest lead set");
    expect(confidenceHelperText(80)).toContain("Balanced volume");
    expect(confidenceHelperText(60)).toContain("Larger radar");
  });

  it("resolves inbox keyboard actions", () => {
    expect(resolveInboxKey("ArrowUp")).toBe("prev");
    expect(resolveInboxKey("ArrowDown")).toBe("next");
    expect(resolveInboxKey("a")).toBe("approve");
    expect(resolveInboxKey("R")).toBe("reject");
    expect(resolveInboxKey("x")).toBeNull();
  });
});
