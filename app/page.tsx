import Link from "next/link";
import { ArrowUpRight, BookOpen, FileText, ShieldCheck } from "lucide-react";

export default function Home() {
  return <main>
    <section className="hero wrap">
      <div className="eyebrow"><span className="dot"/> INDEPENDENT AI RESEARCH ARCHIVE</div>
      <div className="hero-grid">
        <div><h1>Ideas worth<br/><em>examining.</em></h1><p className="hero-copy">A considered space for research, technical documents and thoughtful work on artificial intelligence — with safety at the centre.</p>
          <div className="actions"><Link className="button dark" href="/library">Explore the library <ArrowUpRight size={16}/></Link><Link className="text-link" href="/submit">Submit a document <span>↗</span></Link></div>
        </div>
        <div className="hero-note"><span className="note-index">FIELD NOTE / 001</span><div className="orbit"><div className="orbit-core">E</div><i/><b/><small/></div><p>Research should be open to scrutiny, clear about its limits, and honest about what it has — and has not — established.</p><span className="note-rule"/></div>
      </div>
      <div className="hero-bottom"><span>AI SAFETY&nbsp; / &nbsp;ALIGNMENT&nbsp; / &nbsp;INTERPRETABILITY</span><span>THOUGHTFUL RESEARCH. RESPONSIBLE PROGRESS.</span></div>
    </section>
    <section className="intro-band"><div className="wrap band-grid"><span className="eyebrow">THE PURPOSE</span><p>Not just a place to store documents. A place to make research <em>findable, readable, and accountable.</em></p></div></section>
    <section className="wrap pathways">
      <div className="section-heading"><div><span className="eyebrow">EXPLORE ETHRAVANE</span><h2>A growing body<br/>of work.</h2></div><p>Browse published material or contribute a document for review.</p></div>
      <div className="path-grid">
        <Link href="/library" className="path-card"><span className="path-no">01 / ARCHIVE</span><BookOpen size={25}/><h3>Research library</h3><p>Read published papers, reports and technical documents.</p><span className="card-arrow">↗</span></Link>
        <Link href="/submit" className="path-card accent-card"><span className="path-no">02 / CONTRIBUTE</span><FileText size={25}/><h3>Submit research</h3><p>Send a paper or document for editorial review.</p><span className="card-arrow">↗</span></Link>
        <div className="path-card"><span className="path-no">03 / PRINCIPLE</span><ShieldCheck size={25}/><h3>Safety first</h3><p>We aim to communicate evidence, uncertainty and limitations clearly.</p><span className="card-arrow">✳</span></div>
      </div>
    </section>
    <section className="quote-section"><div className="wrap quote-inner"><span className="eyebrow">A RESEARCH PRINCIPLE</span><blockquote>“Progress is meaningful only when we understand the responsibilities that come with it.”</blockquote><span className="quote-credit">ETHRAVANE / RESEARCH PHILOSOPHY</span></div></section>
  </main>;
}
