/**
 * Syncs app/i18n locale files from en.ts using the DeepL API.
 *
 * Usage:
 *   npm run translate          # translate keys still in English
 *   npm run translate -- --force # re-translate all keys from English
 *
 * Requires DEEPL_API_KEY in .env (see .env.example).
 */

import { readFileSync, writeFileSync, existsSync } from "fs"
import { resolve } from "path"

import en, { type Translations } from "../app/i18n/en"

const LOCALES: Record<string, string> = {
  es: "ES",
  fr: "FR",
  de: "DE",
  pl: "PL",
}

const DEEPL_BATCH_SIZE = 50
const INLINE_MAX_LENGTH = 72

type FlatTranslations = Map<string, string>

function loadEnv(): void {
  const envPath = resolve(process.cwd(), ".env")
  if (!existsSync(envPath)) return

  for (const line of readFileSync(envPath, "utf-8").split("\n")) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const separator = trimmed.indexOf("=")
    if (separator === -1) continue
    const key = trimmed.slice(0, separator).trim()
    const value = trimmed.slice(separator + 1).trim()
    process.env[key] ??= value
  }
}

function flattenTranslations(obj: Record<string, unknown>, prefix = ""): FlatTranslations {
  const result: FlatTranslations = new Map()

  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key
    if (typeof value === "string") {
      result.set(path, value)
    } else if (value && typeof value === "object") {
      for (const [nestedKey, nestedValue] of flattenTranslations(
        value as Record<string, unknown>,
        path,
      )) {
        result.set(nestedKey, nestedValue)
      }
    }
  }

  return result
}

function unflattenTranslations(flat: FlatTranslations): Translations {
  const result: Record<string, unknown> = {}

  for (const [path, value] of flat) {
    const parts = path.split(".")
    let current = result

    for (let i = 0; i < parts.length - 1; i += 1) {
      const part = parts[i]
      if (!current[part] || typeof current[part] !== "object") {
        current[part] = {}
      }
      current = current[part] as Record<string, unknown>
    }

    current[parts[parts.length - 1]] = value
  }

  return result as Translations
}

function protectPlaceholders(text: string): { text: string; placeholders: string[] } {
  const placeholders: string[] = []
  const protectedText = text.replace(/\{\{(\w+)\}\}/g, (match) => {
    placeholders.push(match)
    return `[[[I18N${placeholders.length - 1}]]]`
  })

  return { text: protectedText, placeholders }
}

function restorePlaceholders(text: string, placeholders: string[]): string {
  return text.replace(/\[\[\[I18N(\d+)\]\]\]/g, (_, index: string) => {
    return placeholders[Number(index)] ?? _
  })
}

function getApiBaseUrl(apiKey: string): string {
  return apiKey.endsWith(":fx")
    ? "https://api-free.deepl.com/v2/translate"
    : "https://api.deepl.com/v2/translate"
}

async function translateBatch(
  texts: string[],
  targetLang: string,
  apiKey: string,
): Promise<string[]> {
  if (texts.length === 0) return []

  const protectedTexts = texts.map((text) => protectPlaceholders(text))
  const body = new URLSearchParams()
  body.set("source_lang", "EN")
  body.set("target_lang", targetLang)
  for (const item of protectedTexts) {
    body.append("text", item.text)
  }

  const response = await fetch(getApiBaseUrl(apiKey), {
    method: "POST",
    headers: {
      "Authorization": `DeepL-Auth-Key ${apiKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`DeepL API error (${response.status}): ${errorText}`)
  }

  const payload = (await response.json()) as { translations: Array<{ text: string }> }
  return payload.translations.map((item, index) =>
    restorePlaceholders(item.text, protectedTexts[index].placeholders),
  )
}

async function translateTexts(
  texts: string[],
  targetLang: string,
  apiKey: string,
): Promise<string[]> {
  const translated: string[] = []

  for (let i = 0; i < texts.length; i += DEEPL_BATCH_SIZE) {
    const batch = texts.slice(i, i + DEEPL_BATCH_SIZE)
    const batchTranslations = await translateBatch(batch, targetLang, apiKey)
    translated.push(...batchTranslations)
  }

  return translated
}

function escapeTsString(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')
}

function formatStringField(key: string, value: string, indent: number): string {
  const spaces = " ".repeat(indent)
  const escaped = escapeTsString(value)

  if (escaped.length <= INLINE_MAX_LENGTH) {
    return `${spaces}${key}: "${escaped}",`
  }

  return `${spaces}${key}:\n${spaces}  "${escaped}",`
}

function formatObject(obj: Record<string, unknown>, indent: number): string {
  const spaces = " ".repeat(indent)
  const lines: string[] = ["{"]

  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "string") {
      lines.push(formatStringField(key, value, indent + 2))
      continue
    }

    if (value && typeof value === "object") {
      lines.push(
        `${spaces}  ${key}: ${formatObject(value as Record<string, unknown>, indent + 2)},`,
      )
    }
  }

  lines.push(`${spaces}}`)
  return lines.join("\n")
}

function writeLocaleFile(locale: string, translations: Translations): void {
  const filePath = resolve(process.cwd(), `app/i18n/${locale}.ts`)
  const content = `import { Translations } from "./en"

const ${locale}: Translations = ${formatObject(translations as Record<string, unknown>, 0)}

export default ${locale}
`
  writeFileSync(filePath, content, "utf-8")
}

async function loadExistingLocale(locale: string): Promise<FlatTranslations> {
  const filePath = resolve(process.cwd(), `app/i18n/${locale}.ts`)
  if (!existsSync(filePath)) return new Map()

  const module = await import(`../app/i18n/${locale}.ts`)
  return flattenTranslations(module.default as Record<string, unknown>)
}

async function syncLocale(
  locale: string,
  deeplLang: string,
  apiKey: string,
  force: boolean,
): Promise<number> {
  const english = flattenTranslations(en as Record<string, unknown>)
  const existing = await loadExistingLocale(locale)

  const output = new Map<string, string>()
  const pendingKeys: string[] = []
  const pendingTexts: string[] = []

  for (const [key, englishValue] of english) {
    const existingValue = existing.get(key)
    const shouldTranslate = force || !existingValue || existingValue === englishValue

    if (shouldTranslate) {
      pendingKeys.push(key)
      pendingTexts.push(englishValue)
      continue
    }

    output.set(key, existingValue)
  }

  if (pendingTexts.length > 0) {
    const translated = await translateTexts(pendingTexts, deeplLang, apiKey)
    pendingKeys.forEach((key, index) => {
      output.set(key, translated[index])
    })
  }

  writeLocaleFile(locale, unflattenTranslations(output))
  return pendingTexts.length
}

async function main(): Promise<void> {
  loadEnv()

  const apiKey = process.env.DEEPL_API_KEY
  if (!apiKey) {
    console.error("Missing DEEPL_API_KEY. Copy .env.example to .env and add your key.")
    process.exit(1)
  }

  const force = process.argv.includes("--force")
  console.log(force ? "Re-translating all keys from en.ts..." : "Translating new/changed keys...")

  for (const [locale, deepl] of Object.entries(LOCALES)) {
    const translatedCount = await syncLocale(locale, deepl, apiKey, force)
    console.log(`  ${locale}.ts — ${translatedCount} string(s) updated`)
  }

  console.log("Done.")
}

main().catch((error: unknown) => {
  console.error(error)
  process.exit(1)
})
