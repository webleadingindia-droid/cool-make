def sub(f,a,b):
    s=open(f).read();assert a in s,(f,a);open(f,'w').write(s.replace(a,b,1))
f='app/industries/[slug]/page.tsx'
sub(f,'import { SITE }','import FAQAccordion from "@/components/FAQAccordion";\nimport { industrySeo } from "@/data/industry-seo";\nimport { SITE }')
sub(f,'const title = `${i.title} | COLD MAKE`;','const title = industrySeo[i.slug].metaTitle;')
sub(f,'const description = `${i.intro[0]} Discuss your requirement with COLD MAKE.`.slice(0, 300);','const description = industrySeo[i.slug].metaDescription;')
sub(f,'  return (\n    <PageShell>','''  const seo = industrySeo[ind.slug];
  return (
    <PageShell>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: seo.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />''')
sub(f,'</ul>\n        </div>','''</ul>
          <h2 className="mt-12 text-2xl font-extrabold">Recommended Temperature Ranges</h2>
          <p className="mt-4 leading-relaxed text-muted">{seo.temperature}</p>
          <h2 className="mt-12 text-2xl font-extrabold">How to Plan Your Cooling System</h2>
          <p className="mt-4 leading-relaxed text-muted">{seo.planning}</p>
          <h2 className="mb-5 mt-12 text-2xl font-extrabold">Frequently Asked Questions</h2>
          <FAQAccordion items={seo.faqs} idPrefix={ind.slug} />
        </div>''')
f='app/industries/page.tsx'
sub(f,'Industries We Serve | Refrigeration & Cooling Solutions – COLD MAKE','Industrial Refrigeration & Cold Storage by Industry | COLD MAKE')
sub(f,'title="Industries We Serve"','title="Refrigeration & Cold Storage Solutions by Industry"')
sub(f,'      <CTA />','''      <section className="bg-surface py-16"><div className="container-x max-w-4xl space-y-4 leading-relaxed text-muted">
        <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Cooling designed around your industry</h2>
        <p>A dairy, a pharmacy store and a manufacturing plant all need cooling, but not the same cooling. Temperature range, humidity, product load, door openings and running hours change the choice of cold room panels, compressors, evaporators and controls.</p>
        <p>COLD MAKE discusses cold storage, cold room installation, industrial chillers, commercial refrigeration, HVAC and annual maintenance for food processing, pharmaceutical, dairy, hospitality, retail, warehousing, logistics and manufacturing businesses.</p>
        <h2 className="pt-6 text-2xl font-extrabold text-ink">What to share for a quotation</h2>
        <p>Tell us the product you store, quantity in tonnes or litres, required temperature, available space, power supply and site location. With these details, the right system size can be discussed accurately.</p>
      </div></section>
      <CTA />''')
