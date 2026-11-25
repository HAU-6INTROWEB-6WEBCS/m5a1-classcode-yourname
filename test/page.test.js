// Adapted from the course engine's INTROWEB m1a1 Vitest/jsdom checks.
// See NOTICE for source attribution and license information.
import { describe, expect, it } from "vitest"
import { existsSync, readFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { JSDOM } from "jsdom"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "src")
const identity = JSON.parse(readFileSync(new URL("../student.json", import.meta.url), "utf8"))
const html = readFileSync(resolve(root, "index.html"), "utf8")
const dom = new JSDOM(html)
const doc = dom.window.document
const href = doc.querySelector("link[rel~=stylesheet]")?.getAttribute("href") ?? ""
const cssPath = href && !/^(https?:)?\/\//.test(href) ? resolve(root, href) : ""
const css = cssPath && existsSync(cssPath) ? readFileSync(cssPath, "utf8") : ""
const style = doc.createElement("style")
style.textContent = css
doc.head.append(style)
const win = dom.window
const get = (selector, prop) => win.getComputedStyle(doc.querySelector(selector)).getPropertyValue(prop)
const rules = () => [...doc.styleSheets].flatMap((s) => [...s.cssRules]).filter((r) => r.selectorText)
// The value of a property from the last rule that matches the element, for properties jsdom does not expand.
const declared = (selector, prop) => {
  const el = doc.querySelector(selector)
  let value = ""
  for (const r of rules()) {
    if (el.matches(r.selectorText) && r.style.getPropertyValue(prop)) value = r.style.getPropertyValue(prop)
  }
  return value
}
const px = (v) => parseFloat(v) || 0

describe("M5A1: Styling the Recipe", () => {
  it("keeps the markup that was given and links one style sheet", () => {
    expect(href, "Keep the <link rel=\"stylesheet\"> in index.html.").not.toBe("")
    expect(existsSync(cssPath), `Create ${href || "the style sheet"} next to index.html.`).toBe(true)
    expect(rules().length, "Write at least eight style rules.").toBeGreaterThanOrEqual(8)
  })

  it("sets a font stack and a text color on the body", () => {
    expect(get("body", "font-family"), "Give the body a font-family that ends in a generic family such as sans-serif or serif.").toMatch(/,\s*["']?(sans-serif|serif|monospace)["']?\s*$/)
    expect(get("body", "color"), "Set a text color on the body that is not the default black.").not.toBe("rgb(0, 0, 0)")
    expect(get("body", "color"), "Set a text color on the body.").not.toBe("")
  })

  it("styles the headings with an element selector", () => {
    expect(get("h1", "color"), "Give the h1 its own color.").not.toBe(get("body", "color"))
    expect(px(get("h1", "font-size")), "Make the h1 larger than 32px.").toBeGreaterThan(32)
    expect(get("h2", "color"), "Give the h2 a color that is not the default black.").not.toBe("rgb(0, 0, 0)")
  })

  it("turns each section into a card with a class selector", () => {
    expect(px(get(".card", "padding-top")), "Give .card at least 12px of padding.").toBeGreaterThanOrEqual(12)
    expect(get(".card", "background-color"), "Give .card a background color.").not.toMatch(/^(|transparent|rgba\(0, 0, 0, 0\))$/)
    expect(px(get(".card", "border-top-width")) > 0 || get(".card", "box-shadow") !== "", "Give .card a border or a box shadow.").toBe(true)
    expect(px(get(".card", "margin-bottom")), "Space the cards apart with margin.").toBeGreaterThan(0)
  })

  it("styles the masthead with an id selector", () => {
    const rule = rules().find((r) => r.selectorText.trim() === "#masthead")
    expect(rule, "Write a rule whose selector is #masthead.").toBeDefined()
    expect(rule?.style.length ?? 0, "Give #masthead at least two declarations.").toBeGreaterThanOrEqual(2)
  })

  it("formats the lists with a descendant selector", () => {
    const type = declared("ul.ingredients", "list-style-type") || declared("ul.ingredients", "list-style")
    expect(type, "Change the ingredient list markers away from the default disc.").not.toMatch(/^(|disc)$/)
    expect(rules().some((r) => /\S\s+\S/.test(r.selectorText.trim()) && !/,/.test(r.selectorText) && doc.querySelector(r.selectorText)),
      "Write one descendant selector such as .card li that matches something on the page.").toBe(true)
    expect(px(get(".card li", "margin-bottom")) + px(get(".card li", "padding-bottom")), "Space the list items apart with margin or padding.").toBeGreaterThan(0)
  })
})

describe("Student identity in your private copy", () => {
  it("contains the required details as non-empty text", () => {
    for (const field of ["fullName", "studentNumber", "studentEmail", "classCode", "githubAccount", "room", "pcNumber"]) {
      expect(typeof identity[field], `Keep ${field} as text.`).toBe("string")
      expect(identity[field]?.trim(), `Fill in ${field} in student.json.`).toBeTruthy()
    }
  })

  it("uses class code 2006", () => {
    expect(identity.classCode).toBe("2006")
  })
})
