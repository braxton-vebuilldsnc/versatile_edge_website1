import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, ClipboardCheck, MapPin, MessageSquareText, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { processSteps, serviceAreaPages, serviceAreas, services } from "@/lib/site-data";
import { OwnerIntroduction } from "@/components/owner-introduction";
import { JsonLd } from "@/components/json-ld";
import { ResponsiveImage } from "@/components/responsive-image";
import { serviceCatalogSchema } from "@/lib/structured-data";

const homepageTitle = "Home Remodeling in Raleigh, NC | Versatile Edge LLC";
const homepageDescription = "Licensed Raleigh remodeling contractor for kitchens, bathrooms, home additions, screened porches and decks. See completed Wake County projects and request a consultation.";

export const metadata: Metadata = {
  title: { absolute: homepageTitle },
  description: homepageDescription,
  alternates: { canonical: "https://versatileedgellc.com/" },
  openGraph: {
    title: homepageTitle,
    description: homepageDescription,
    url: "https://versatileedgellc.com/",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Versatile Edge — Quality Renovations and Builds. Improving the Way You Live." }],
  },
  twitter: {
    card: "summary_large_image",
    title: homepageTitle,
    description: homepageDescription,
    images: ["/og.png"],
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={serviceCatalogSchema()} />
      <section className="home-hero">
        <ResponsiveImage src="/images/projects/hutter-kitchen-04.webp" alt="Completed Versatile Edge Hutter kitchen renovation with white cabinetry and an open dining connection" sizes="100vw" priority />
        <div className="home-hero-overlay" />
        <div className="site-container home-hero-content">
          <span className="eyebrow light">Raleigh · Wake County · The Triangle</span>
          <h1>Home Remodeling in Raleigh, NC</h1>
          <p>Quality Renovations and Builds. From kitchens and bathrooms to home additions and screened porches, Versatile Edge plans and builds around the way you live.</p>
          <div className="hero-actions"><a href="/contact" className={buttonVariants({ size: "lg" })}>Request a consultation <ArrowRight size={18} /></a><a href="/projects" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "light")}>Explore our work</a></div>
        </div>
        <div className="hero-proof"><div><strong>20+</strong><span>Years of construction experience</span></div><div><strong>#107393</strong><span>NC General Contractor license</span></div><div><strong>Local</strong><span>Wake County permitting expertise</span></div></div>
      </section>

      <section className="intro-band section"><div className="site-container split-intro"><div><span className="eyebrow">A licensed residential general contractor</span><h2>Remodeling projects we build in Raleigh and Wake County</h2></div><div><p className="lead">Versatile Edge handles the planning and construction for <a href="/services/kitchen-renovations">kitchen remodeling</a>, <a href="/services/bathroom-renovations">bathroom renovations</a>, <a href="/services/home-additions">home additions</a>, and <a href="/services/porches-and-decks">porches and decks</a>.</p><p>See a <a href="/projects/hutter-whole-house-remodel-addition">historic Raleigh home with a remodeled kitchen and new family room</a>, a <a href="/projects/mazingo-covered-porch-addition">finished covered porch on a Raleigh townhouse</a>, and a <a href="/projects/johnson-bathroom">primary bathroom remodel in Wake Forest</a>.</p><a href="/service-areas/raleigh-nc" className="text-link">Explore our Raleigh remodeling projects <ArrowRight size={18} /></a></div></div></section>

      <section className="section realistic-budget"><div className="site-container realistic-budget-grid"><div><span className="eyebrow light">A clearer investment from the start</span><h2>We treat a renovation as an upgrade to your home.</h2></div><div><p className="lead">A proposal can look less expensive when it is built around builder-grade fixtures, tile, cabinets, or other low allowances. But when those placeholders do not reflect what you actually want in your home, the cost rises as selections are made.</p><p>Versatile Edge builds allowances around realistic upgrade-level selections and the scope needed to install them well. That gives you a clearer expectation of the final investment from the beginning—rather than a low initial number that grows once you choose the products you want.</p><p>In the end, a low allowance does not make the finished renovation less expensive. It can simply delay the honest conversation about cost.</p></div></div></section>

      <OwnerIntroduction showAboutLink />

      <section className="section services-section"><div className="site-container"><div className="section-heading"><div><span className="eyebrow">What we build</span><h2>One trusted partner.<br />Seven ways to improve home.</h2></div><p>From kitchen and bathroom renovations to home additions, screened porches, decks, window replacement, and whole-home remodeling, every Versatile Edge project starts with the same fundamentals: a clear scope, solid construction, and respect for your home.</p></div><div className="services-grid">{services.map((service, index) => <a href={`/services/${service.slug}`} className="service-tile" key={service.slug}><span className="service-number">0{index + 1}</span><service.icon size={26} /><h3>{service.shortTitle}</h3><p>{service.summary}</p><span className="service-arrow"><ArrowRight /></span></a>)}</div></div></section>

      <section className="feature-project section dark-section"><div className="site-container feature-project-grid"><div className="feature-image"><ResponsiveImage src="/images/projects/hutter-living-01-corrected.webp" alt="Hutter family room addition in historic Raleigh with a vaulted ceiling, exposed beams, and the original brick fireplace" sizes="(max-width: 760px) calc(100vw - 30px), 55vw" /></div><div className="feature-copy"><span className="eyebrow light">Completed in historic Raleigh</span><h2>A whole-home renovation and family room addition</h2><p>The Hutter remodel paired a new kitchen and pantry with a family room, bedroom and bathroom work. The family room kept the home’s original brick fireplace and added a vaulted ceiling and broad windows.</p><a href="/projects/hutter-whole-house-remodel-addition" className="text-link light">Tour the finished Raleigh remodel <ArrowRight size={18} /></a></div></div></section>

      <section className="section process-preview"><div className="site-container"><div className="section-heading"><div><span className="eyebrow">A clear path forward</span><h2>Built around fewer surprises.</h2></div><p>Good remodeling starts before demolition. Our process creates alignment early and keeps communication active through the final walkthrough.</p></div><div className="process-grid">{processSteps.map((step) => <article key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div><a href="/process" className="text-link">See how we work <ArrowRight size={18} /></a></div></section>

      <section className="trust-section section"><div className="site-container trust-grid"><div><span className="eyebrow light">Why Versatile Edge</span><h2>Professional oversight. Personal accountability.</h2><p>Your project is managed with the standards we would expect in our own homes.</p></div><div className="trust-points"><article><ShieldCheck /><h3>Licensed & insured</h3><p>Professional oversight and code-conscious execution from day one.</p></article><article><MessageSquareText /><h3>Clear communication</h3><p>Direct updates, understandable decisions, and no disappearing act.</p></article><article><ClipboardCheck /><h3>Detailed planning</h3><p>A defined scope and practical sequence before construction accelerates.</p></article><article><BadgeCheck /><h3>Experienced trades</h3><p>Longstanding trade relationships and a consistent quality expectation.</p></article></div></div></section>

      <section className="section area-section"><div className="site-container area-grid"><div><span className="eyebrow">Close to home</span><h2>Built for Raleigh and Wake County Homes.</h2><p>Local knowledge matters—from permit expectations and inspections to the materials that perform in North Carolina’s climate.</p><div className="area-list">{serviceAreas.map((area) => { const page = serviceAreaPages.find((item) => item.city === area); return page ? <a href={`/service-areas/${page.slug}`} key={area}><MapPin size={15} />{area}</a> : <span key={area}><MapPin size={15} />{area}</span>; })}</div></div><div className="area-image"><ResponsiveImage src="/images/projects/walsh-sunroom-03.webp" alt="Completed Versatile Edge Walsh sunroom with abundant windows and comfortable seating" sizes="(max-width: 760px) calc(100vw - 30px), 50vw" /></div></div></section>
    </>
  );
}
