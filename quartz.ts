import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { componentRegistry } from "./quartz/components/registry"
import type { QuartzPluginData } from "./quartz/plugins/vfile"
import HyvorComments from "./custom/components/HyvorComments"
import SiteFooter from "./custom/components/SiteFooter"
import ExplorerChapterPages from "./custom/components/ExplorerChapterPages"

// Réglages du site qui ne s'écrivent pas en YAML.
// Le reste de la configuration est dans quartz.config.yaml.

// Pages de dossiers : pages triées par titre, dans l'ordre naturel
// (9.1, 9.2, … 9.10, 9.11), comme dans la v4 du site (Ticket 13).
const titleOf = (f: QuartzPluginData) => String(f.frontmatter?.title ?? f.slug ?? "")
componentRegistry.setOptionOverrides("@quartz-community/folder-page", {
  sort: (f1: QuartzPluginData, f2: QuartzPluginData) =>
    titleOf(f1).localeCompare(titleOf(f2), undefined, { numeric: true, sensitivity: "base" }),
})

// Menu de gauche : la rubrique « Évolutions et suivi » tout en haut, puis l'ordre
// naturel par titre (1, 2, … 10, 11). La fonction est envoyée telle quelle au
// navigateur : elle ne doit utiliser aucune variable extérieure.
componentRegistry.setOptionOverrides("@quartz-community/explorer", {
  // Écrite avec new Function pour que son texte arrive intact dans le navigateur.
  sortFn: new Function(
    "a",
    "b",
    `const rang = (n) => (n.slugSegment === "evolutions-et-suivi" ? 0 : 1)
    const d = rang(a) - rang(b)
    if (d !== 0) return d
    return (a.displayName || "").localeCompare(b.displayName || "", undefined, { numeric: true, sensitivity: "base" })`,
  ),
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout({
  defaults: {
    // Commentaires HYVOR sous chaque page (comme en v4)
    afterBody: [
      HyvorComments({ websiteId: process.env.HYVOR_WEBSITE_ID || "11990" }),
      // Pages d'introduction des chapitres remises dans le menu (voir le composant)
      ExplorerChapterPages(),
    ],
    // Pied de page « Mehdi Boukrif © année », lien vers le profil LinkedIn
    footer: [
      SiteFooter({
        text: "Mehdi Boukrif",
        url: "https://www.linkedin.com/in/mehdi-boukrif-lille/",
      }),
    ],
  },
})
