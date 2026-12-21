import { ChevronDown, FileText } from 'lucide-react'
import { EMPLOYERS, HERO_STATS, ROLES } from '../data'
import CaseCarousel from '../components/CaseCarousel'
import { CvLink } from '../components/CvViewer'
import { TLink } from '../fx/PageTransition'
import './home.css'

const featuredRoles = ['blinkit', 'shopdeck', 'accenture'].map(id => ROLES.find(role => role.id === id)!)

export default function Home() {
  return <>
    <section className="home-hero wrap" aria-labelledby="home-title">
      <div className="home-intro">
        <p className="home-eyebrow">Strategy · Consulting · Growth · Product</p>
        <div className="home-identity">
          <h1 className="display home-name" id="home-title"><span>Sumit</span> <span>Yadav<span className="o">.</span></span></h1>
          <img className="home-crest" src="/logos/iim-calcutta.png" alt="IIM Calcutta" width="88" height="88" />
        </div>
        <p className="home-lede">I tested a store rollout at Blinkit, traced merchant margin losses at Shopdeck, and evaluated drilling bids at Accenture Strategy.</p>
        <div className="home-cv-actions">
          <CvLink className="home-cv-link" cv="strategy"><FileText size={16} aria-hidden="true" />Strategy CV</CvLink>
          <CvLink className="home-cv-link" cv="product"><FileText size={16} aria-hidden="true" />Product &amp; Growth CV</CvLink>
        </div>
        <ul className="employers" aria-label="Organisations I have worked with">{EMPLOYERS.map(employer =>
          <li key={employer.name}>{employer.src
            ? <img src={employer.src} alt={employer.name} width={employer.width} height={employer.height} />
            : <span className="employer-wordmark">{employer.name.toLowerCase()}</span>}</li>
        )}</ul>
      </div>
      <dl className="home-stats">{HERO_STATS.map(([value, label]) =>
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      )}</dl>
    </section>

    <CaseCarousel />

    <section className="home-experience wrap" aria-labelledby="experience-title">
      <div className="home-section-head">
        <h2 id="experience-title">Experience</h2>
        <TLink to="/work">All work experience</TLink>
      </div>
      <div className="role-rows">{featuredRoles.map(role =>
        <details key={role.id}>
          <summary>
            <span className="role-main">
              <b>{role.short ?? role.company}</b>
              <span className="role-period">{role.period}</span>
              <span className="role-name">{role.title}</span>
            </span>
            <span className="role-key"><b>{role.key}</b><small>{role.keyLabel}</small></span>
            <ChevronDown className="role-chevron" size={18} aria-hidden="true" />
          </summary>
          <ul>{role.points.slice(0, 3).map(point => <li key={point}>{point}</li>)}</ul>
          <TLink className="role-more" to={'/work#' + role.id}>Full role details →</TLink>
        </details>
      )}</div>
    </section>

    <section className="home-education wrap" aria-labelledby="education-title">
      <div className="home-section-head">
        <h2 id="education-title">Education</h2>
        <TLink to="/education">All results</TLink>
      </div>
      <div className="education-cards">
        <div><b>IIM Calcutta</b><span>MBA · 2023–25</span></div>
        <div><b>NIT Kurukshetra</b><span>B.Tech, Mechanical · 8.36 CGPA</span></div>
      </div>
    </section>
  </>
}
