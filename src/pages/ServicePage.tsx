import { Link, useParams, Navigate } from 'react-router-dom';
import { Phone, CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES, LOCATIONS, BUSINESS, getService, servicePath, serviceLocationSlug } from '@/data/business';
import { SERVICE_CONTENT } from '@/data/serviceContent';
import { CallButton, CtaBanner } from '@/components/Layout';
import { useSeo, breadcrumbJsonLd, serviceJsonLd } from '@/lib/seo';

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getService(slug || '');
  const content = service ? SERVICE_CONTENT[service.slug] : undefined;

  if (!service || !content) {
    return <Navigate to="/404" replace />;
  }

  return <ServicePageBody service={service} content={content} />;
}

function ServicePageBody({
  service,
  content,
}: {
  service: NonNullable<ReturnType<typeof getService>>;
  content: (typeof SERVICE_CONTENT)[string];
}) {
  const path = servicePath(service.slug);
  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  useSeo({
    title: `${service.name} Los Angeles CA | Highland Park Pest Control`,
    description: `${service.name} in Los Angeles, CA. ${service.tagline}. Call Highland Park Pest Control at (323) 744-7566 for professional service.`,
    path,
    ogType: 'website',
    jsonLd: [
      serviceJsonLd(service.name, service.description, path),
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Pest Control Services', path: '/services' },
        { name: service.name, path },
      ]),
    ],
  });

  return (
    <>
      <section className="relative overflow-hidden bg-navy-700">
        <img src={service.image} alt={service.imageAlt} className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-800 via-navy-700/90 to-navy-700/60" aria-hidden="true" />
        <div className="container-site relative py-16 sm:py-24">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-navy-100">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true" className="text-navy-300">/</li>
              <li><Link to="/services" className="hover:text-white">Pest Control Services</Link></li>
              <li aria-hidden="true" className="text-navy-300">/</li>
              <li className="text-gold-300" aria-current="page">{service.name}</li>
            </ol>
          </nav>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl">
            {service.name} in Los Angeles, CA
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-100">{service.tagline}. Call our team to discuss your pest concern and service availability.</p>
          <div className="mt-8">
            <CallButton text={`Call ${BUSINESS.phoneDisplay}`} />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site grid gap-14 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-navy-700">Understanding the Problem</h2>
            <p className="mt-5 text-base leading-relaxed text-navy-400">{content.intro}</p>
            <p className="mt-4 text-base leading-relaxed text-navy-400">{content.problem}</p>

            <h2 className="mt-12 text-3xl font-bold text-navy-700">Signs You May Notice</h2>
            <ul className="mt-5 space-y-3">
              {content.signs.map((sign) => (
                <li key={sign} className="flex gap-3 text-base text-navy-400">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden="true" />
                  {sign}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-3xl font-bold text-navy-700">What the Service Covers</h2>
            <ul className="mt-5 space-y-3">
              {content.covers.map((item) => (
                <li key={item} className="flex gap-3 text-base text-navy-400">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-3xl font-bold text-navy-700">Who May Need This Service</h2>
            <p className="mt-5 text-base leading-relaxed text-navy-400">{content.whoNeeds}</p>

            <h2 className="mt-12 text-3xl font-bold text-navy-700">What to Expect</h2>
            <p className="mt-5 text-base leading-relaxed text-navy-400">{content.expect}</p>

            <div className="mt-12 rounded-2xl border-l-4 border-gold-400 bg-gold-50 p-6">
              <h3 className="font-bold text-navy-700">Treatment Limitations and Disclaimers</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-400">{content.disclaimer}</p>
            </div>
          </div>

          <aside className="space-y-8">
            <div className="rounded-2xl bg-navy-700 p-8 text-center">
              <h3 className="text-xl font-bold text-white">Call to Get Started</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-200">
                Speak with a pest control professional about {service.name.toLowerCase()} for your property.
              </p>
              <div className="mt-6">
                <CallButton text="Call Now" className="btn-call w-full" />
              </div>
            </div>

            <div className="rounded-2xl border border-navy-100 p-6">
              <h3 className="font-bold text-navy-700">Service Available In</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {LOCATIONS.map((l) => (
                  <li key={l.slug}>
                    <Link
                      to={serviceLocationSlug(service.slug, l.slug)}
                      className="inline-flex items-center gap-1 text-brand-600 transition-colors hover:text-brand-700"
                    >
                      {service.shortName} in {l.name}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-navy-100 p-6">
              <h3 className="font-bold text-navy-700">Related Pest Control Services</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link to={servicePath(s.slug)} className="text-brand-600 transition-colors hover:text-brand-700">{s.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="container-site max-w-4xl">
          <h2 className="text-3xl font-bold text-navy-700">{service.name} FAQs</h2>
          <div className="mt-10 space-y-4">
            {content.faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-navy-100 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-navy-700 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="shrink-0 text-brand-600 transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-navy-400">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <a
              href={BUSINESS.phoneLink}
              className="btn-call"
              aria-label={`Call Highland Park Pest Control at ${BUSINESS.phoneDisplay}`}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call to Discuss Your Pest Problem
            </a>
          </div>
        </div>
      </section>

      <CtaBanner
        title={`Need ${service.name}?`}
        body="Call Highland Park Pest Control today to discuss your pest concern and service availability."
      />
    </>
  );
}
