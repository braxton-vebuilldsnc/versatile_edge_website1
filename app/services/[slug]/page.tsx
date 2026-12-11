import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { JsonLd } from "@/components/json-ld";
import { ResponsiveImage } from "@/components/responsive-image";
import { namedProjects, phoneDisplay, phoneHref, servicePageContent, services } from "@/lib/site-data";
import { servicePageSchema } from "@/lib/structured-data";

const serviceHeadlines: Record<string, { title: string; heading: string; description: string }> = {
  "kitchen-renovations": {
    title: "Kitchen Remodeling in Raleigh & Wake County",
    heading: "Kitchen Remodeling in Raleigh & Wake County",
    description: "Remodel your Raleigh-area kitchen with Versatile Edge. Compare same-footprint updates and full layout changes, and tour a finished Raleigh kitchen.",
  },
  "bathroom-renovations": {
    title: "Bathroom Remodeling in Raleigh & Wake County",
    heading: "Bathroom Remodeling in Raleigh & Wake County",
    description: "Plan a bathroom remodel with Versatile Edge. See finished bathrooms in Wake Forest and Cary with walk-in showers, custom vanities, and new tile.",
  },
  "porches-and-decks": {
    title: "Porch & Deck Builder in Raleigh, NC",
    heading: "Porch & Deck Builder in Raleigh, NC",
    description: "Build a covered porch, screened porch, or deck with a Raleigh contractor. See finished projects in Raleigh and Apex and compare starting prices.",
  },
  "home-additions": {
    title: "Home Addition Contractor in Raleigh, NC",
    heading: "Home Additions in Raleigh & Wake County",
    description: "Plan a bedroom, family room, or sunroom addition with Versatile Edge. See Raleigh and Apex projects and learn how we connect the new space to your home.",
  },
};

const serviceProjects: Record<string, readonly {
  slug: string;
  title: string;
  details: string;
  image?: string;
}[]> = {
  "kitchen-renovations": [
    { slug: "hutter-whole-house-remodel-addition", title: "Hutter kitchen remodel in historic Raleigh", details: "A generous work island, tailored cabinetry and a direct pantry connection anchor a kitchen remodeled as part of a larger renovation.", image: "/images/projects/hutter-kitchen-05.webp" },
  ],
  "bathroom-renovations": [
    { slug: "johnson-bathroom", title: "Primary bathroom remodel in Wake Forest", details: "A frameless shower, full-height herringbone tile, a freestanding soaking tub and a custom double vanity." },
    { slug: "mid-century-bath-renovation-cary", title: "Mid-century bathroom remodel in Cary", details: "A new walk-in shower, green vertical tile, a walnut vanity and patterned wallcovering." },
  ],
  "porches-and-decks": [
    { slug: "mazingo-covered-porch-addition", title: "Finished Mazingo covered porch in Raleigh", details: "An elevated 21-by-14-foot townhouse porch with a gable roof, finished ceiling, recessed lighting and new stairs." },
    { slug: "walsh-sunroom-deck", title: "Finished Walsh sunroom and deck in Apex", details: "A light-filled sunroom and an adjoining composite deck with cable railing and wide stairs.", image: "/images/projects/walsh-deck-cable-railing.webp" },
  ],
  "home-additions": [
    { slug: "hutter-whole-house-remodel-addition", title: "Hutter family room and bedroom addition", details: "A completed historic Raleigh remodel that added a bedroom and a family room around the original brick fireplace." },
    { slug: "janet-home-addition", title: "Five Points bedroom addition in Raleigh", details: "An active project documenting a new bedroom, bathroom and laundry, from plans through framing and enclosure.", image: "/images/projects/janet-progress-0135.webp" },
  ],
};

export const dynamicParams = false;

export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? {
    title: serviceHeadlines[slug]?.title ?? service.title,
    description: serviceHeadlines[slug]?.description ?? `${service.summary} Serving Raleigh, Wake County, and the Triangle.`,
    alternates: { canonical: `https://versatileedgellc.com/services/${service.slug}` },
  } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const service = services.find((item) => item.slug === slug); if (!service) notFound();
  const content = servicePageContent[service.slug];
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const detailImage = service.slug === "kitchen-renovations"
    ? "/images/projects/hutter-kitchen-02.webp"
    : service.slug === "bathroom-renovations"
      ? "/images/projects/bathroom-bright-utility-refined.png"
      : service.slug === "porches-and-decks"
        ? "/images/projects/walsh-deck-steps.webp"
      : service.slug === "home-additions"
        ? "/images/projects/walsh-sunroom-02.webp"
      : service.image;
  return <>
    <JsonLd data={servicePageSchema(service)} />
    <PageHero eyebrow={service.slug === "kitchen-renovations" ? "Raleigh & Wake County kitchen remodeling" : service.eyebrow} title={serviceHeadlines[slug]?.heading ?? service.title} text={service.slug === "kitchen-renovations" ? "Versatile Edge brings your ideal kitchen to life—with thoughtful layout planning, coordinated selections, and an experienced construction team to carry it through." : service.summary} image={service.image} primaryCta={service.slug === "kitchen-renovations" ? "Request your kitchen consultation" : undefined} secondaryCta={service.slug === "kitchen-renovations" ? { href: phoneHref, label: `Call ${phoneDisplay}` } : undefined} />
    {service.slug === "kitchen-renovations" && <section className="kitchen-landing-intro"><div className="site-container kitchen-landing-intro-inner"><div><span className="eyebrow">Start with a conversation</span><h2>Versatile Edge can create the kitchen you want to come home to.</h2><p>Request a kitchen consultation, and we’ll get back to you to schedule an on-site visit where we can discuss creating your dream kitchen.</p></div><div className="kitchen-landing-actions"><a href="/contact" className="kitchen-primary-cta">Request a kitchen consultation <ArrowRight size={18} /></a><a href={phoneHref} className="kitchen-phone-cta">Prefer to call? <strong>{phoneDisplay}</strong></a></div></div></section>}
    {serviceProjects[slug] && (
      <section className="section">
        <div className="site-container">
          <div className="section-heading"><h2>See our work in Raleigh and Wake County</h2></div>
          <div className="project-grid">
            {serviceProjects[slug].map((feature) => {
              const project = namedProjects.find((item) => item.slug === feature.slug);
              if (!project) return null;
              return (
                <article className="project-card" key={feature.slug}>
                  <ResponsiveImage src={feature.image ?? project.heroImage} alt={feature.title} sizes="(max-width: 760px) calc(100vw - 30px), 50vw" />
                  <div className="project-card-overlay">
                    <span>{project.status}</span>
                    <h3>{feature.title}</h3>
                    <p>{feature.details}</p>
                    <a className="project-card-link" href={`/projects/${project.slug}`}>View {project.shortTitle}</a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    )}
    {slug === "kitchen-renovations" && (
      <section className="section soft-section">
        <div className="site-container service-detail">
          <div>
            <h2>Keep the kitchen footprint or change the layout?</h2>
            <p>Keeping the sink and major appliances in place may let you focus the budget on cabinets, counters, lighting and storage. Changing the layout can create a better pantry connection or room for an island, and it may require new plumbing, electrical, ventilation or framing.</p>
            <p>On the Hutter project in Raleigh, a generous island and direct pantry connection were part of a whole-home remodel. We look at how your space works today before choosing how far to take the scope.</p>
            <a href="/service-areas/wake-forest-nc" className="text-link">Kitchen remodeling in Wake Forest <ArrowRight size={18} /></a>
          </div>
        </div>
      </section>
    )}
    {slug === "porches-and-decks" && (
      <section className="section soft-section">
        <div className="site-container">
          <div className="section-heading"><h2>Screened porches, covered porches and decks</h2></div>
          <div className="process-grid">
            <article><h3>Screened porches</h3><p>Plan for airflow, insect protection, screen doors, lighting, and a ceiling fan where it fits the space.</p></article>
            <article><h3>Covered porches</h3><p>Get shade and rain protection. We plan the roof connection, drainage, ceiling and access to the yard together.</p></article>
            <article><h3>Open decks</h3><p>Choose the footprint, decking, stairs and railing around your yard, door heights and maintenance preferences.</p></article>
          </div>
          <a href="/decks-porches-sunrooms" className="text-link">Compare Raleigh deck, porch and sunroom starting prices <ArrowRight size={18} /></a>
        </div>
      </section>
    )}
    <section className="section"><div className="site-container service-detail"><div><span className="eyebrow">Designed around your home</span><h2>A coordinated approach from first questions to final details.</h2><p className="lead">{service.intro}</p><p>Every project begins with the existing conditions. We look at how the space is built, how you want it to perform, and which decisions need to be resolved before construction begins.</p></div><div className="service-detail-panel"><h3>What the work may include</h3>{service.highlights.map((item) => <span key={item}><Check size={18} />{item}</span>)}<a href="/contact">Request a consultation <ArrowRight size={16} /></a></div></div></section>
    <section className="section soft-section"><div className="site-container service-planning"><div><span className="eyebrow">Before construction begins</span><h2>{content.planningTitle}</h2><p className="lead">{content.planningIntro}</p></div><div className="service-planning-list">{content.planningItems.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
    {service.slug === "kitchen-renovations" && <section className="section"><div className="site-container"><div className="section-heading"><div><span className="eyebrow">Kitchen design details</span><h2>Thoughtful choices make the kitchen work better.</h2></div><p>From a custom focal point to purposeful appliance placement, the best kitchens make everyday function feel considered.</p></div><div className="kitchen-design-gallery"><figure><ResponsiveImage src="/images/projects/annie-kitchen-custom-range-hood.jpg" alt="High-end custom range hood above a professional-style kitchen range" sizes="(max-width: 760px) calc(100vw - 30px), (max-width: 1240px) 50vw, 610px" /><figcaption>A high-end custom range hood creates a refined focal point while integrating ventilation into the kitchen’s overall design.</figcaption></figure><figure><ResponsiveImage src="/images/projects/annie-kitchen-island-microwave.jpg" alt="Built-in microwave at the end of a white kitchen island with seating" sizes="(max-width: 760px) calc(100vw - 30px), (max-width: 1240px) 50vw, 610px" /><figcaption>Creative kitchen design options—such as a built-in island microwave—make the layout work harder without sacrificing a clean, polished look.</figcaption></figure><figure><ResponsiveImage src="/images/projects/kitchen-modern-gas-range.webp" alt="Clean-line kitchen with crisp cabinetry, layered lighting, and durable surfaces" sizes="(max-width: 760px) calc(100vw - 30px), (max-width: 1240px) 50vw, 610px" /><figcaption>Cabinet construction, finish details, and lighting work together to give a kitchen a polished appearance built for daily use.</figcaption></figure></div></div></section>}
    {service.slug === "bathroom-renovations" && <section className="section"><div className="site-container"><div className="section-heading"><div><span className="eyebrow">Bathroom design details</span><h2>Comfort and function in every detail.</h2></div><p>From a welcoming shower to purposeful vanity storage, the best bathrooms are planned around the way you begin and end each day.</p></div><div className="bathroom-design-gallery"><figure><ResponsiveImage src="/images/projects/bathroom-classic-shower.png" alt="Bathroom with patterned tile floor, dark wood vanity, and glass shower" sizes="(max-width: 760px) calc(100vw - 30px), (max-width: 1240px) 50vw, 610px" /><figcaption>Warm finishes, a glass shower, and detailed tilework bring character and everyday function together.</figcaption></figure><figure><ResponsiveImage src="/images/projects/bathroom-double-vanity.png" alt="Bright bathroom with a white double vanity, large mirror, and tiled shower" sizes="(max-width: 760px) calc(100vw - 30px), (max-width: 1240px) 50vw, 610px" /><figcaption>A generous double vanity, layered lighting, and a clear shower enclosure create an efficient shared space.</figcaption></figure><figure><ResponsiveImage src="/images/projects/johnson-bath-02.webp" alt="Double vanity with floral wallcovering and warm metal fixtures" sizes="(max-width: 760px) calc(100vw - 30px), (max-width: 1240px) 50vw, 610px" /><figcaption>Tailored storage, a double vanity, and floral wallcovering give the room a distinctive finished character.</figcaption></figure></div></div></section>}
    <section className="section"><div className={`site-container image-text reverse${service.slug === "kitchen-renovations" ? " kitchen-construction-section" : service.slug === "bathroom-renovations" ? " bathroom-construction-section" : ""}`}>{service.slug === "kitchen-renovations" ? <div className="kitchen-construction-images"><ResponsiveImage src={detailImage} alt="Versatile Edge kitchen renovation craftsmanship" sizes="(max-width: 760px) calc(100vw - 30px), 55vw" /><figure><ResponsiveImage src="/images/projects/generated-kitchen-jk-pebble-naval-panel-drawers.png" alt="Kitchen with Pebble framed-panel perimeter cabinets, a Naval blue island, and full-overlay cabinet fronts" sizes="(max-width: 760px) calc(100vw - 30px), 55vw" /><figcaption>Design concept showing Pebble perimeter cabinets and a Naval blue island.</figcaption></figure><figure><ResponsiveImage src="/images/projects/generated-kitchen-jk-e1-dove-e2-charcoal.png" alt="Kitchen with JK E1 Dove perimeter cabinets and E2 Charcoal peninsula and pantry cabinetry" sizes="(max-width: 760px) calc(100vw - 30px), 55vw" /><figcaption>Design concept showing Dove perimeter cabinets and a Charcoal peninsula and pantry.</figcaption></figure></div> : <ResponsiveImage src={detailImage} alt={`Versatile Edge ${service.title.toLowerCase()} craftsmanship`} sizes="(max-width: 760px) calc(100vw - 30px), 55vw" />}<div className={service.slug === "kitchen-renovations" ? "kitchen-coordination-copy" : undefined}><span className="eyebrow">Why it matters</span><h2>{content.valueTitle}</h2>{content.valueParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{(slug === "home-additions" || slug === "whole-home-renovations") && <a href="/renovation-talk/why-renovations-cost-more-per-square-foot-than-new-construction" className="text-link">See what drives renovation costs <ArrowRight size={18} /></a>}{service.slug === "kitchen-renovations" && <a href="/renovation-talk/how-to-compare-kitchen-cabinet-construction" className="text-link">Read our guide to comparing kitchen cabinet construction <ArrowRight size={18} /></a>}</div></div></section>
    <section className="section"><div className="site-container faq-section"><div><span className="eyebrow">Common questions</span><h2>Before you begin.</h2></div><div>{service.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
    {service.slug === "kitchen-renovations" ? <section className="section kitchen-final-cta"><div className="site-container kitchen-final-cta-inner"><div><span className="eyebrow light">Ready when you are</span><h2>Bring us the kitchen problems. We’ll help you find the right path forward.</h2><p>Whether you are gathering ideas or ready to renovate, a clear first conversation can make the next decision easier.</p></div><div><a href="/contact" className="kitchen-primary-cta">Request your consultation <ArrowRight size={18} /></a><a href={phoneHref} className="kitchen-final-call">Call {phoneDisplay}</a></div></div></section> : <section className="section dark-section"><div className="site-container"><div className="section-heading light-heading"><div><span className="eyebrow light">Related services</span><h2>Think beyond one room.</h2></div></div><div className="related-grid">{related.map((item) => <a href={`/services/${item.slug}`} key={item.slug}><item.icon /><h3>{item.shortTitle}</h3><ArrowRight /></a>)}</div></div></section>}
  </>;
}
