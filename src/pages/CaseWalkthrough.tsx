import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Navigate, useParams } from 'react-router-dom'
import { caseWalkthroughs, type Walkthrough } from '../caseWalkthroughs'
import { PROJECTS } from '../data'
import { PageHead } from '../components/Chrome'
import { TLink } from '../fx/PageTransition'
import './case-walkthrough.css'

function Steps({ walkthrough }: { walkthrough: Walkthrough }) {
  const [selected, setSelected] = useState(0)
  const current = walkthrough.steps[selected]

  return <section className="walkthrough-steps" aria-labelledby="steps-heading">
    <h2 id="steps-heading">How I approached it</h2>
    <ol className="walkthrough-controls" aria-label="Walkthrough steps">
      {walkthrough.steps.map(({ title }, index) => <li key={title}>
        <button type="button" aria-pressed={selected === index} aria-controls="walkthrough-step"
          onClick={() => setSelected(index)}>
          <span className="mono">{String(index + 1).padStart(2, '0')}</span>{title}
        </button>
      </li>)}
    </ol>
    <div className="walkthrough-step" id="walkthrough-step" aria-live="polite">
      <h3>{current.title}</h3>
      <p>{current.detail}</p>
    </div>
  </section>
}

export default function CaseWalkthrough() {
  const { id } = useParams()
  const project = PROJECTS.find(item => item.id === id)
  const walkthrough = project && caseWalkthroughs[project.id]
  if (!project || !walkthrough) return <Navigate to="/projects" replace />

  const evidence = project.evidence
  return <>
    <div className="walkthrough-back wrap">
      <TLink to="/projects"><ArrowLeft size={18} aria-hidden="true" />All case studies</TLink>
    </div>
    <PageHead eyebrow={project.tag + ' · ' + project.discipline} title={project.title} lede={walkthrough.question} />
    <div className="wrap walkthrough-grid">
      <Steps walkthrough={walkthrough} />
      <aside className={'walkthrough-result tone-' + project.tone}>
        <p className="eyebrow">Outcome</p>
        <p className="walkthrough-value">{project.metrics[0][0]}</p>
        <p className="walkthrough-metric">{project.metrics[0][1]}</p>
        <p>{walkthrough.outcome}</p>
        <TLink to={project.to}>View work experience <ArrowRight size={17} aria-hidden="true" /></TLink>
      </aside>
      {evidence && <figure className="case-evidence walkthrough-evidence">
        <img src={evidence.src} alt={evidence.alt} decoding="async" />
        <figcaption>{evidence.caption}</figcaption>
      </figure>}
    </div>
  </>
}
