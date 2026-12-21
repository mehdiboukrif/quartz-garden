// Pied de page « Nom © année », avec lien optionnel (profil LinkedIn), sans mention de Quartz.
// Le plugin « footer » de Quartz v5 affiche toujours « Créé avec Quartz » :
// on le remplace par ce composant local.
import {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "../../quartz/components/types"

interface Options {
  text: string
  /** Lien optionnel sur le nom (ex. profil LinkedIn) */
  url?: string
}

export default ((opts: Options) => {
  const SiteFooter: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
    const year = new Date().getFullYear()
    return (
      <footer class={displayClass ?? ""}>
        <p>
          {opts.url ? (
            <a href={opts.url} target="_blank" rel="noopener noreferrer">
              {opts.text}
            </a>
          ) : (
            opts.text
          )}{" "}
          © {year}
        </p>
      </footer>
    )
  }

  // Style du pied de page de Quartz v4
  SiteFooter.css = `
footer {
  text-align: left;
  margin-bottom: 4rem;
  opacity: 0.7;
}
`
  return SiteFooter
}) satisfies QuartzComponentConstructor<Options>
