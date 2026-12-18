// Redirections des anciennes adresses (site Quartz v4) des notes d'introduction
// de chapitre, par exemple /3-Déperditions-GV/3-Déperditions-GV.
//
// Quartz v5 publie « Dossier/Dossier.md » comme page du dossier (/dossier/) et
// génère les redirections des autres anciennes adresses, mais pas de celles-ci.
// Ce script, lancé après `npx quartz build`, écrit les pages de redirection
// manquantes dans public/. Usage : node custom/scripts/legacy-redirects.mjs
import fs from "node:fs"
import path from "node:path"

const publicDir = process.argv[2] ?? "public"
const index = JSON.parse(fs.readFileSync(path.join(publicDir, "static/contentIndex.json"), "utf8"))

// Règle d'adresse de Quartz v4 : espaces → « - », casse et accents conservés.
const v4Slug = (segment) =>
  segment
    .normalize("NFC")
    .replace(/\s/g, "-")
    .replace(/&/g, "-and-")
    .replace(/%/g, "-percent")
    .replace(/\?/g, "")
    .replace(/#/g, "")

// Page de redirection vers `newSlug`, écrite à l'adresse `oldPath` (relative à public/)
function writeRedirect(oldPath, newSlug) {
  const file = path.join(publicDir, `${oldPath}.html`)
  if (fs.existsSync(file)) return false
  const depth = oldPath.split("/").length - 1
  const newUrl = `${"../".repeat(depth)}${newSlug}`
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(
    file,
    `<!DOCTYPE html>
<html lang="fr">
<head>
<title>${newSlug}</title>
<link rel="canonical" href="${newUrl}">
<meta name="robots" content="noindex">
<meta charset="utf-8">
<script>location.replace("${newUrl}" + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${newUrl}">
</head>
</html>
`,
  )
  console.log(`redirection : /${oldPath} → /${newSlug}`)
  return true
}

let written = 0
for (const [slug, entry] of Object.entries(index)) {
  if (!slug.endsWith("/index") || !entry.filePath) continue
  const parts = entry.filePath.replace(/\.md$/, "").split("/")
  if (parts.length < 2 || parts.at(-1) !== parts.at(-2)) continue // pas une note de dossier

  const oldPath = parts.map(v4Slug).join("/") // ex. 3-Déperditions-GV/3-Déperditions-GV
  if (writeRedirect(oldPath, slug.replace(/index$/, ""))) written++
}

// Pages supprimées ou déplacées (custom/scripts/moved-pages.json) : ancienne adresse v4
// (casse et accents conservés) et ancienne adresse v5 (minuscules, sans accents).
const movedFile = new URL("./moved-pages.json", import.meta.url)
if (fs.existsSync(movedFile)) {
  const moved = JSON.parse(fs.readFileSync(movedFile, "utf8"))
  for (const [oldFile, newSlug] of Object.entries(moved)) {
    if (oldFile.startsWith("_")) continue
    const v4 = oldFile.split("/").map(v4Slug).join("/")
    const v5 = v4
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
    for (const p of new Set([v4, v5])) if (writeRedirect(p, newSlug)) written++
  }
}
console.log(`${written} redirection(s) ajoutée(s)`)
