import { describe, expect, it } from "vitest";
import {
  sanitizeHTML,
  sanitizeSearchQuery,
  sanitizeText,
} from "@/src/utils/sanitization";

describe("sanitization", () => {
  it("escapes HTML metacharacters", () => {
    expect(sanitizeHTML('<img src="x">')).toBe(
      "&lt;img src=&quot;x&quot;&gt;",
    );
  });

  it("strips tags from text input", () => {
    expect(sanitizeText("<script>alert('x')</script>hola")).toBe(
      "alert(&#x27;x&#x27;)hola",
    );
  });

  it("trims the search query before sanitizing", () => {
    expect(sanitizeSearchQuery("  bicicleta  ")).toBe("bicicleta");
  });
});
