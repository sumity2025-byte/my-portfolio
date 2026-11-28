import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { SITE } from '../data'
import { lockScroll } from '../lib/gsap'
import pages from '../documentPages.json'
import './cv-viewer.css'

type Cv = 'strategy' | 'product'
const documents = {
  strategy: { title: 'Strategy CV', pdf: SITE.resume, preview: '/docs/strategy-preview.webp' },
  product: { title: 'Product & Growth CV', pdf: SITE.productCv, preview: '/docs/product-preview.webp' },
}

export function CvLink({ cv, children, className }: { cv: Cv; children: ReactNode; className?: string }) {
  const location = useLocation()
  const search = new URLSearchParams(location.search)
  search.set('cv', cv)
  return <Link className={className} to={{ pathname: location.pathname, hash: location.hash, search: search.toString() }} state={{ cvFromPortfolio: true }}>{children}</Link>
}

export function AssetLink({ href, label, children, ...props }: {
  href: string; label: string; children: ReactNode; className?: string; 'aria-label'?: string
}) {
  const location = useLocation()
  const search = new URLSearchParams(location.search)
  search.set('file', href.replace(/^\.\//, '/'))
  return <Link {...props} to={{ pathname: location.pathname, hash: location.hash, search: search.toString() }}
    state={{ cvFromPortfolio: true, fileLabel: label }}>{children}</Link>
}

const pageCounts: Record<string, number> = pages

export default function CvViewer() {
  const location = useLocation()
  const search = new URLSearchParams(location.search)
  const cv = search.get('cv')
  if (cv === 'strategy' || cv === 'product') {
    const doc = documents[cv]
    return <Viewer key={cv} title={doc.title} href={doc.pdf} preview={doc.preview} cv={cv} />
  }
  const file = search.get('file') ?? ''
  const [href, fragment] = file.split('#')
  const count = pageCounts[href]
  if (!count && !/^\/(docs|work)\/(?:evidence\/)?[\w.-]+\.(webp|jpe?g|png)$/i.test(href)) return null
  const filename = href.split('/').pop()!
  const requested = Number(new URLSearchParams(fragment).get('page'))
  const initial = Number.isInteger(requested) ? Math.min(count || 1, Math.max(1, requested)) : 1
  return <Viewer key={file} title={location.state?.fileLabel || filename} href={href}
    preview={count ? '/document-pages/' + filename.slice(0,-4) : href} count={count} initial={initial} />
}

function Viewer({ title, href, preview, cv, count, initial = 1 }: {
  title: string; href: string; preview: string; cv?: Cv; count?: number; initial?: number
}) {
  const [page, setPage] = useState(initial)
  const paper = useRef<HTMLDivElement>(null)
  useEffect(() => { paper.current?.scrollTo(0, 0) }, [page])
  const dialog = useRef<HTMLDialogElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const [textMode, setTextMode] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    lockScroll(true)
    return () => { element.close(); lockScroll(false) }
  }, [])
  function close() {
    if (location.state?.cvFromPortfolio) { navigate(-1); return }
    const search = new URLSearchParams(location.search)
    search.delete('cv')
    search.delete('file')
    navigate({ pathname: location.pathname, hash: location.hash, search: search.toString() }, { replace: true })
  }
  return <dialog ref={dialog} className="cv-viewer" aria-labelledby="cv-title" onCancel={event => { event.preventDefault(); close() }}>
    <header><h2 id="cv-title">{title}</h2><a href={href} download>Download {cv || count ? 'PDF' : 'image'}</a><button type="button" aria-label={cv ? 'Close CV' : 'Close preview'} onClick={close} autoFocus><X /></button></header>
    {count && <nav className="document-pagination" aria-label="Document pages"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button><span aria-live="polite">Page {page} of {count}</span><button disabled={page === count} onClick={() => setPage(page + 1)}>Next</button></nav>}
    {cv && <button type="button" className="cv-view-mode" onClick={() => setTextMode(value => !value)}>{textMode ? 'View original layout' : 'Read as text'}</button>}
    {textMode ? <iframe className="cv-text" title={title + ' text'} src={'/docs/' + cv + '-text.txt'} /> : <div ref={paper} className="cv-paper" data-lenis-prevent>
      <button className="cv-page" type="button" aria-label={zoomed ? 'Fit to screen' : 'Zoom in'} aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}>
        <img src={count ? preview + '/' + page + '.webp' : preview} alt={count ? title + ', page ' + page : title} />
      </button>
    </div>}
  </dialog>
}
