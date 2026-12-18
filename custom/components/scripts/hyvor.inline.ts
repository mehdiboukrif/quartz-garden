// Chargement du widget HYVOR Talk compatible avec la navigation SPA de Quartz.
// Repris du site v4 (comments.hyvor_talk.inline.ts) et du correctif proposé par
// le support HYVOR (PR jackyzha0/quartz#2219, novembre 2025).
document.addEventListener("nav", () => {
  if (!document.getElementById("hyvor-talk-script")) {
    const script = document.createElement("script")
    script.id = "hyvor-talk-script"
    script.src = "https://talk.hyvor.com/embed/embed.js"
    script.async = true
    script.type = "module"
    document.body.appendChild(script)
  }

  const container = document.getElementById("hyvor-talk-container")
  if (!container) return

  const websiteId = container.dataset.websiteId
  if (!websiteId) return

  const comments = document.createElement("hyvor-talk-comments")
  comments.setAttribute("website-id", websiteId)
  comments.setAttribute("page-id", container.dataset.pageId ?? window.location.pathname)

  const theme = document.documentElement.getAttribute("saved-theme")
  if (theme) {
    comments.setAttribute("colors", theme === "dark" ? "dark" : "light")
  }

  // Correctif HYVOR : oublier la feuille de style de la page précédente,
  // sinon embed.js plante (NotFoundError: removeChild) après une navigation SPA.
  const w = window as unknown as { hyvorTalkStyles?: { stylesheet?: unknown } }
  if (w.hyvorTalkStyles) {
    w.hyvorTalkStyles.stylesheet = undefined
  }

  container.innerHTML = ""
  container.appendChild(comments)
})
