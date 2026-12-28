import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Leaf, ShieldCheck } from 'lucide-react';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Dilane ESSOH — Cybersécurité & Réseaux' },
    { name: 'description', content: 'Deux parcours pour découvrir Dilane ESSOH, étudiant à Paris Ynov Campus à la recherche d’une alternance.' },
    { property: 'og:title', content: 'Dilane ESSOH — Cybersécurité & Réseaux' },
    { property: 'og:description', content: 'Découvrez mon parcours et mon univers technique.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Home,
});

function Home() {
  const navigate = useNavigate();
  const [entering, setEntering] = useState<'rh' | 'technique' | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  useEffect(() => {
    if (!entering) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeout = window.setTimeout(() => { void navigate({ to: entering === 'rh' ? '/rh' : '/technique' }); }, reduced ? 0 : 1000);
    return () => window.clearTimeout(timeout);
  }, [entering, navigate]);
  return <div className={`landing ${entering ? `traversing entering-${entering}` : ''}`}>
    <header className="landing-header">
      <Link to="/" className="identity" aria-label="Dilane ESSOH — Accueil"><span className="brand-symbol">d<span>.</span></span><span>DILANE ESSOH<span className="identity-sub">CYBERSÉCURITÉ & RÉSEAUX</span></span></Link>
      <span className="availability"><i /> À la recherche d’une alternance</span>
      <a className="header-contact" href="mailto:akpasamessoh@gmail.com">Échangeons <ArrowUpRight size={15} /></a>
    </header>
    <main>
      <section className="landing-intro">
        <div className="eyebrow"><span /> UN PROFIL, DEUX PERSPECTIVES</div>
        <h1>Entrez dans<br />mon <span>univers.</span></h1>
        <p>Moi, c’est Dilane. Étudiant en cybersécurité & réseaux.<br className="desktop-break" /> Choisissez votre porte d’entrée, je vous guide.</p>
      </section>
      <section className="portal-scene" aria-label="Choisir un parcours">
        <div className="scene-grid" aria-hidden="true" /><span className="scene-cross cross-left" aria-hidden="true">+</span><span className="scene-cross cross-right" aria-hidden="true">+</span>
        <div className="portal-pair">
          <button className="portal portal-rh" onClick={() => setEntering('rh')} disabled={!ready || !!entering} aria-label="Entrer dans le parcours Recrutement">
            <span className="portal-id">01 / PARCOURS RH</span>
            <span className="portal-structure"><span className="portal-inner"><span className="portal-topline">L’HUMAIN AVANT TOUT</span><span className="portal-icon"><BriefcaseBusiness strokeWidth={1.4} size={34} /></span><span className="portal-title">Recrutement</span><span className="portal-description">Mon parcours.<br />Votre futur alternant.</span><span className="portal-enter">Découvrir mon profil <ArrowRight size={17} /></span></span></span>
            <span className="portal-caption">PARCOURS · MOTIVATION · ALTERNANCE</span>
          </button>
          <div className="portal-between" aria-hidden="true"><span /> OU <span /></div>
          <button className="portal portal-tech" onClick={() => setEntering('technique')} disabled={!ready || !!entering} aria-label="Entrer dans le parcours Technique">
            <span className="portal-id">02 / PARCOURS TECHNIQUE</span>
            <span className="portal-structure"><span className="portal-inner"><span className="portal-topline">SOUS LE CAPOT</span><span className="portal-icon"><Code2 strokeWidth={1.4} size={38} /></span><span className="portal-title">Technique</span><span className="portal-description">Mes compétences.<br />Mon approche de la sécurité.</span><span className="portal-enter">Explorer mes projets <ArrowRight size={17} /></span></span></span>
            <span className="portal-caption">RÉSEAUX · SYSTÈMES · SÉCURITÉ</span>
          </button>
        </div>
        <span className="scene-coordinate" aria-hidden="true">48°51′ N — 2°21′ E / PARIS</span>
      </section>
      <div className="skip-area"><span>Vous préférez aller à l’essentiel ?</span><Link to="/rh">Passer à mon profil <ArrowRight size={15} /></Link></div>
      <div className="landing-bottom"><span><ShieldCheck size={15} /> Bachelor 3 · Paris Ynov Campus</span><span className="tiny-square" /><span>La curiosité comme point de départ.</span></div>
    </main>
    <footer className="landing-footer"><span>© {new Date().getFullYear()} Dilane ESSOH</span><span><Leaf size={13} /> Site pensé pour rester léger : peu d’images, peu de scripts, animations limitées.</span><a href="https://github.com/idlane-max" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a></footer>
    {entering && <div className="transition-message" role="status">{entering === 'rh' ? 'Bienvenue dans mon parcours.' : 'Explorons mon univers technique.'}</div>}
  </div>;
}
