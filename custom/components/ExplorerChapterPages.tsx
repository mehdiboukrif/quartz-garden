// Menu de gauche : un clic sur un chapitre (dossier) le déplie ou le replie
// (`folderClickBehavior: collapse` dans quartz.config.yaml), sans ouvrir de page.
//
// Quartz v5 publie la note d'introduction d'un chapitre (« 3-Déperditions GV/
// 3-Déperditions GV.md ») comme page du dossier, et l'explorateur ne l'affiche
// plus dans la liste. Ce script la remet en tête du chapitre, comme en v4,
// pour qu'elle reste accessible depuis le menu.
import { QuartzComponent, QuartzComponentConstructor } from "../../quartz/components/types"
// @ts-ignore
import script from "./scripts/explorer-chapter-pages.inline"

export default (() => {
  const ExplorerChapterPages: QuartzComponent = () => null
  ExplorerChapterPages.afterDOMLoaded = script
  return ExplorerChapterPages
}) satisfies QuartzComponentConstructor
