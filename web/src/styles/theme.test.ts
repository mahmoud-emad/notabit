import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// next to this file, so the test runs from any working directory
const themeCss = readFileSync(join(import.meta.dirname, "theme.css"), "utf8");

// These opaque pairs cover the page, cards, inputs and the primary action
// as used by style.css. Overlay and image backgrounds need different checks.
const pairs = [
  ["body", "--bs-body-color", "--bs-body-bg"],
  ["headings", "--bs-emphasis-color", "--bs-body-bg"],
  ["secondary text", "--bs-secondary-color", "--bs-body-bg"],
  ["links", "--bs-link-color", "--bs-body-bg"],
  ["fields", "--bs-body-color", "--bs-secondary-bg"],
  ["card metadata", "--bs-secondary-color", "--bs-secondary-bg"],
  ["placeholders", "--bs-tertiary-color", "--bs-secondary-bg"],
  ["hovered buttons", "--bs-body-color", "--st-hover-bg"],
  ["primary buttons", "--st-on-primary", "--bs-primary"],
  ["hovered primary buttons", "--st-on-primary", "--st-primary-hover"],
  ["pressed primary buttons", "--st-on-primary", "--st-primary-pressed"],
] as const;

const minimumContrast = 4.5;

function luminance(token: string, value: string) {
  if (!/^#[0-9a-f]{6}$/i.test(value)) {
    throw new Error(`${token}: expected an opaque six-digit hex color, got "${value}"`);
  }
  function linear(offset: number) {
    const channel = Number.parseInt(value.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }
  return 0.2126 * linear(1) + 0.7152 * linear(3) + 0.0722 * linear(5);
}

describe.each(["dark", "light"])("%s theme contrast", (theme) => {
  let style: HTMLStyleElement;
  let rules: CSSStyleRule[];

  beforeAll(() => {
    style = document.createElement("style");
    style.textContent = themeCss;
    document.head.append(style);
    if (!style.sheet) throw new Error("Unable to parse theme.css");
    const root = ":root";
    const light = ':root[data-bs-theme="light"]';
    const defaults = Array.from(style.sheet.cssRules).filter(
      (rule): rule is CSSStyleRule => rule instanceof CSSStyleRule && rule.selectorText === root,
    );
    const overrides = Array.from(style.sheet.cssRules).filter(
      (rule): rule is CSSStyleRule => rule instanceof CSSStyleRule && rule.selectorText.replace(/'/g, '"') === light,
    );
    if (!defaults.length || !overrides.length) throw new Error("Missing dark or light theme rule");
    // Light overrides the defaults; the last declaration in each selector wins.
    rules = (theme === "light" ? [...defaults, ...overrides] : defaults).reverse();
  });

  afterAll(() => style.remove());

  it.each(pairs)("%s meets WCAG AA for normal text", (_use, foreground, background) => {
    function color(token: string) {
      for (const { style } of rules) {
        const value = style.getPropertyValue(token).trim();
        if (value) return value;
      }
      throw new Error(`${theme}: missing token ${token}`);
    }
    const fg = luminance(foreground, color(foreground));
    const bg = luminance(background, color(background));
    const ratio = (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
    expect(
      ratio,
      `${theme}: ${foreground} on ${background} has contrast ${ratio.toFixed(3)}:1`,
    ).toBeGreaterThanOrEqual(minimumContrast);
  });
});
