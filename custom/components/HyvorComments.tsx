// Commentaires HYVOR Talk (website-id 11990).
// Le plugin officiel « comments » de Quartz v5 ne gère que Giscus : ce composant
// local reprend l'intégration HYVOR du site v4, avec le correctif fourni par le
// support HYVOR (voir scripts/hyvor.inline.ts).
import {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "../../quartz/components/types"
// @ts-ignore
import script from "./scripts/hyvor.inline"

interface Options {
  websiteId: string
}

export default ((opts: Options) => {
  const HyvorComments: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    // `comments: false` dans le frontmatter d'une page masque ses commentaires
    const comments = fileData.frontmatter?.comments
    if (comments === false || comments === "false") {
      return null
    }

    // Identifiant du fil de commentaires : l'adresse de la page, figée au build.
    // Il ne dépend donc ni du domaine (production ou recette) ni du chemin de base.
    const slug = fileData.slug ?? ""
    const pageId = slug === "index" ? "/" : `/${slug.replace(/\/index$/, "/")}`

    return (
      <div
        id="hyvor-talk-container"
        class="hyvor-talk"
        data-website-id={opts.websiteId}
        data-page-id={pageId}
      ></div>
    )
  }

  HyvorComments.afterDOMLoaded = script
  return HyvorComments
}) satisfies QuartzComponentConstructor<Options>
