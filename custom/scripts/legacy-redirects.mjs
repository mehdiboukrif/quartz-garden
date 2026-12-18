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

let written = 0
for (const [slug, entry] of Object.entries(index)) {
  if (!slug.endsWith("/index") || !entry.filePath) continue
  const parts = entry.filePath.replace(/\.md$/, "").split("/")
  if (parts.length < 2 || parts.at(-1) !== parts.at(-2)) continue // pas une note de dossier

  const oldPath = parts.map(v4Slug).join("/") // ex. 3-Déperditions-GV/3-Déperditions-GV
  const file = path.join(publicDir, `${oldPath}.html`)
  if (fs.existsSync(file)) continue

  const newUrl = `${"../".repeat(parts.length - 1)}${slug.replace(/index$/, "")}`
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(
    file,
    `<!DOCTYPE html>
<html lang="fr">
<head>
<title>${slug}</title>
<link rel="canonical" href="${newUrl}">
<meta name="robots" content="noindex">
<meta charset="utf-8">
<script>location.replace("${newUrl}" + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${newUrl}">
</head>
</html>
`,
  )
  written++
  console.log(`redirection : /${oldPath} → /${slug.replace(/index$/, "")}`)
}
console.log(`${written} redirection(s) ajoutée(s)`)
