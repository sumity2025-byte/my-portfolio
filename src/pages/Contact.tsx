import { CvLink } from '../components/CvViewer'
import { ArrowUpRight, Mail, MessageSquare, Phone, UserRound } from 'lucide-react'
import { SITE } from '../data'
import { BlockReveal } from '../fx/Text'
import './contact.css'

const channels = [
  { label: 'Email me', detail: SITE.email, href: 'mailto:' + SITE.email, icon: Mail },
  { label: 'Message me', detail: 'SMS · ' + SITE.phoneLabel, href: 'sms:' + SITE.phone, icon: MessageSquare },
  { label: 'Call me', detail: SITE.phoneLabel, href: 'tel:' + SITE.phone, icon: Phone },
  { label: 'Connect on LinkedIn', detail: 'linkedin.com/in/sumit-yadav1', href: SITE.linkedin, icon: UserRound, external: true },
]

export default function Contact() {
  return <section className="contact-layout wrap" aria-labelledby="contact-title">
    <header>
      <p className="eyebrow">Sumit Yadav</p>
      <BlockReveal onScroll={false}><h1 className="display" id="contact-title">Get in <br />touch<span className="o">.</span></h1></BlockReveal>
      <p className="contact-note">I’m looking for opportunities in strategy consulting, growth and product. If your team is hiring, I’d love to hear about the role.</p>
      <CvLink className="btn btn-ghost" cv="strategy">Read my Strategy CV <ArrowUpRight size={17} aria-hidden="true" /></CvLink>
    </header>
    <ul className="contact-channels">{channels.map(({label,detail,href,icon: Icon,external}) =>
      <li key={label}><a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
        <span className="channel-icon"><Icon size={23} strokeWidth={1.6} aria-hidden="true" /></span>
        <div><h2>{label}</h2><p>{detail}</p></div>
        <ArrowUpRight className="channel-arrow" size={21} aria-hidden="true" />
      </a></li>
    )}</ul>
  </section>
}
