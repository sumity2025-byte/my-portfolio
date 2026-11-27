import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { SITE } from '../data'
import { lockScroll } from '../lib/gsap'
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

export default function CvViewer() {
  const location = useLocation()
  const cv = new URLSearchParams(location.search).get('cv')
  return cv === 'strategy' || cv === 'product' ? <Viewer key={cv} cv={cv} /> : null
}

function Viewer({ cv }: { cv: Cv }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const [textMode, setTextMode] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const doc = documents[cv]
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
    navigate({ pathname: location.pathname, hash: location.hash, search: search.toString() }, { replace: true })
  }
  return <dialog ref={dialog} className="cv-viewer" aria-labelledby="cv-title" onCancel={event => { event.preventDefault(); close() }}>
    <header><h2 id="cv-title">{doc.title}</h2><a href={doc.pdf} download>Download PDF</a><button type="button" aria-label="Close CV" onClick={close} autoFocus><X /></button></header>
    <button type="button" className="cv-view-mode" onClick={() => setTextMode(value => !value)}>{textMode ? 'View original layout' : 'Read as text'}</button>
    {textMode ? <iframe className="cv-text" title={doc.title + ' text'} src={'/docs/' + cv + '-text.txt'} /> : <div className="cv-paper" data-lenis-prevent>
      <button className="cv-page" type="button" aria-label={zoomed ? 'Fit CV to screen' : 'Zoom in on CV'} aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}>
        <img src={doc.preview} alt={doc.title + ' for Sumit Yadav'} />
      </button>
    </div>}
  </dialog>
}
