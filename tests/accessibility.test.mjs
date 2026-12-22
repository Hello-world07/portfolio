import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(
  new URL("../src/components/portfolio/portfolio.css", import.meta.url),
  "utf8",
);
function luminance(hex) {
  const rgb = hex
    .match(/[a-f\d]{2}/gi)
    .map((v) => parseInt(v, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return rgb.reduce((n, v, i) => n + v * [0.2126, 0.7152, 0.0722][i], 0);
}
function ratio(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((a, b) => b - a);
  return (high + 0.05) / (low + 0.05);
}
test("all themes maintain AA contrast for text, muted labels, links, and errors on every surface", () => {
  const blocks = [
    ["green", css.match(/^\.portfolio-site\s*\{([^}]+)\}/)[1]],
    ...["amber", "light"].map((t) => [
      t,
      css.match(
        new RegExp(`\\.portfolio-site\\[data-theme="${t}"\\]\\s*\\{([^}]+)\\}`),
      )[1],
    ]),
  ];
  for (const [theme, block] of blocks) {
    const colors = Object.fromEntries(
      [...block.matchAll(/--([a-z]+):\s*#([a-f\d]{6})/gi)].map((m) => [
        m[1],
        m[2],
      ]),
    );
    for (const text of ["text", "muted", "accent", "error"])
      for (const surface of ["page", "panel", "surface"])
        assert.ok(
          ratio(colors[text], colors[surface]) >= 4.5,
          `${theme}: ${text}/${surface}`,
        );
    assert.ok(
      ratio(colors.page, colors.accent) >= 4.5,
      `${theme}: primary button`,
    );
  }
});
test("explicit text sizes never fall below 13px and controls keep 44px minimum targets", () => {
  for (const match of css.matchAll(/font(?:-size)?:\s*(\d+(?:\.\d+)?)px/g))
    assert.ok(Number(match[1]) >= 13, match[0]);
  assert.match(css, /font-size:\s*16px/);
  assert.match(css, /line-height:\s*1\.6/);
  assert.match(css, /\.theme-dot\s*\{[^}]*width:\s*44px;[^}]*height:\s*44px;/s);
  assert.match(css, /\.button\s*\{[^}]*min-height:\s*44px/s);
  assert.match(css, /:focus-visible\s*\{[^}]*outline:\s*1px/s);
});
