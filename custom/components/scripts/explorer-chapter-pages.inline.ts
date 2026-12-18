type IndexEntry = { title?: string; filePath?: string }
// `fetchData` : promesse de l'index du site, déclarée par Quartz dans chaque page
declare const fetchData: Promise<Record<string, IndexEntry>> | undefined
let index: Record<string, IndexEntry> | null = null

async function loadIndex(): Promise<Record<string, IndexEntry>> {
  if (index) return index
  if (typeof fetchData !== "undefined") {
    index = await fetchData
  } else {
    const base = document.body.dataset.basepath ?? ""
    index = await fetch(`${base}/static/contentIndex.json`).then((r) => r.json())
  }
  return index!
}

function currentSlug(): string {
  return document.body.dataset.slug ?? ""
}

function addChapterPages(idx: Record<string, IndexEntry>) {
  const base = document.body.dataset.basepath ?? ""
  const folders = document.querySelectorAll<HTMLElement>(".explorer-content li.nav-folder")
  for (const folder of folders) {
    const container = folder.querySelector<HTMLElement>(":scope > .folder-container")
    const list = folder.querySelector<HTMLElement>(":scope > .folder-outer > ul")
    const folderSlug = container?.dataset.folderpath
    if (!container || !list || !folderSlug) continue
    if (list.querySelector(":scope > li.chapter-page")) continue
    const entry = idx[folderSlug]
    // Dossier sans note d'introduction : Quartz génère une page de liste
    // (filePath fictif « dossier/index.md »), qu'on n'ajoute pas au menu.
    if (!entry || !entry.filePath || entry.filePath === `${folderSlug}.md`) continue

    const li = document.createElement("li")
    li.className = "tree-item nav-file chapter-page"
    const a = document.createElement("a")
    a.href = `${base}/${folderSlug.replace(/index$/, "")}`
    a.className = "nav-file-title tree-item-self tappable is-clickable"
    if (currentSlug() === folderSlug) a.classList.add("active", "is-active")
    const span = document.createElement("span")
    span.className = "tree-item-inner nav-file-title-content"
    span.textContent = entry.title ?? container.textContent ?? ""
    a.appendChild(span)
    li.appendChild(a)

    const spacer = list.querySelector(":scope > li.tree-item-spacer")
    list.insertBefore(li, spacer ? spacer.nextSibling : list.firstChild)
  }
}

let scheduled = false
function schedule() {
  if (scheduled) return
  scheduled = true
  requestAnimationFrame(async () => {
    scheduled = false
    addChapterPages(await loadIndex())
  })
}

// L'explorateur est reconstruit après chaque navigation : on observe ses changements.
const observer = new MutationObserver(schedule)
document.addEventListener("nav", () => {
  observer.disconnect()
  for (const el of document.querySelectorAll(".explorer-content")) {
    observer.observe(el, { childList: true, subtree: true })
  }
  schedule()
})
