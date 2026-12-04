import { Link, useParams, Navigate } from 'react-router-dom';
import { CheckCircle2, MapPin, ArrowRight } from 'lucide-react';
import { SERVICES, LOCATIONS, BUSINESS, getService, getLocation, servicePath, locationPath, serviceLocationSlug } from '@/data/business';
import { SERVICE_CONTENT } from '@/data/serviceContent';
import { CallButton, CtaBanner } from '@/components/Layout';
import { useSeo, breadcrumbJsonLd, serviceJsonLd } from '@/lib/seo';

export default function ServiceLocationPage() {
  const { slug } = useParams<{ slug: string }>();
  const raw = slug || '';

  let service: string | undefined;
  let location: string | undefined;

  const exactService = getService(raw);
  const exactLocation = getLocation(raw);
  if (exactService || exactLocation) {
    return <Navigate to="/404" replace />;
  }

  for (const loc of LOCATIONS) {
    if (raw.endsWith(`-${loc.slug}`)) {
      const prefix = raw.slice(0, raw.length - loc.slug.length - 1);
      const matchingService = getService(prefix);
      if (matchingService) {
        service = matchingService.slug;
        location = loc.slug;
        break;
      }
    }
  }

  const s = service ? getService(service) : undefined;
  const l = location ? getLocation(location) : undefined;

  if (!s || !l || !service || !location) {
    return <Navigate to="/404" replace />;
  }

  const content = SERVICE_CONTENT[service];
  const path = serviceLocationSlug(s.slug, l.slug);
  if (raw !== path.slice(1)) return <Navigate to={path} replace />;

  return <ServiceLocationBody key={path} s={s} l={l} content={content} />;
}

function ServiceLocationBody({
  s,
  l,
  content,
}: {
  s: NonNullable<ReturnType<typeof getService>>;
  l: NonNullable<ReturnType<typeof getLocation>>;
  content: (typeof SERVICE_CONTENT)[string];
}) {
  const path = serviceLocationSlug(s.slug, l.slug);

  useSeo({
    title: `${s.name} ${l.name} | Highland Park Pest Control`,
    description: `${s.name} in ${l.name}. ${s.tagline}. Call Highland Park Pest Control at (323) 744-7566 for professional pest control service.`,
    path,
    jsonLd: [
      serviceJsonLd(`${s.name} in ${l.name}`, `${s.description} Serving ${l.name} and surrounding areas.`, path),
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Pest Control Services', path: '/services' },
        { name: s.name, path: servicePath(s.slug) },
        { name: `${s.name} in ${l.name}`, path },
      ]),
    ],
  });

  const otherLocations = LOCATIONS.filter((x) => x.slug !== l.slug).slice(0, 5);
  const relatedServices = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-700">
        <img src={s.image} alt={s.imageAlt} className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-800 via-navy-700/90 to-navy-700/60" aria-hidden="true" />
        <div className="container-site relative py-16 sm:py-24">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-navy-100">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true" className="text-navy-300">/</li>
              <li><Link to={servicePath(s.slug)} className="hover:text-white">{s.name}</Link></li>
              <li aria-hidden="true" className="text-navy-300">/</li>
              <li className="text-gold-300" aria-current="page">{l.name}</li>
            </ol>
          </nav>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl">
            {s.name} in {l.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-100">
            {s.tagline} — professional {s.name.toLowerCase()} for homes and businesses in {l.shortName}. Call to discuss
            your pest concern and service availability.
          </p>
          <div className="mt-8">
            <CallButton text={`Call ${BUSINESS.phoneDisplay}`} />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site grid gap-14 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-navy-700">
              {s.name} for {l.shortName} Properties
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-400">{content.intro}</p>
            <p className="mt-4 text-base leading-relaxed text-navy-400">{l.context}</p>
            <p className="mt-4 text-base leading-relaxed text-navy-400">
              If you are seeing {s.name.toLowerCase().replace(' control', '')} activity at a home or commercial property
              in {l.shortName}, call us. We will discuss what you are noticing, determine the appropriate service for
              the situation, and confirm availability and treatment details before any work begins.
            </p>

            <h2 className="mt-12 text-3xl font-bold text-navy-700">Signs to Watch For</h2>
            <ul className="mt-5 space-y-3">
              {content.signs.map((sign) => (
                <li key={sign} className="flex gap-3 text-base text-navy-400">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden="true" />
                  {sign}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-3xl font-bold text-navy-700">What This Service Covers</h2>
            <ul className="mt-5 space-y-3">
              {content.covers.map((item) => (
                <li key={item} className="flex gap-3 text-base text-navy-400">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-12 rounded-2xl border-l-4 border-gold-400 bg-gold-50 p-6">
              <h3 className="font-bold text-navy-700">Treatment Limitations and Disclaimers</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-400">{content.disclaimer}</p>
            </div>
          </div>

          <aside className="space-y-8">
            <div className="rounded-2xl bg-navy-700 p-8 text-center">
              <h3 className="text-xl font-bold text-white">Call for {s.shortName} in {l.shortName}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-200">
                Speak with a pest control professional about your {l.shortName} property.
              </p>
              <div className="mt-6">
                <CallButton text="Call Now" className="btn-call w-full" />
              </div>
            </div>

            <div className="rounded-2xl border border-navy-100 p-6">
              <h3 className="font-bold text-navy-700">More Services in {l.shortName}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {SERVICES.filter((x) => x.slug !== s.slug).slice(0, 5).map((x) => (
                  <li key={x.slug}>
                    <Link to={serviceLocationSlug(x.slug, l.slug)} className="inline-flex items-center gap-1 text-brand-600 transition-colors hover:text-brand-700">
                      {x.shortName} in {l.shortName}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to={locationPath(l.slug)} className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:text-brand-700">
                All pest control services in {l.shortName}
              </Link>
            </div>

            <div className="rounded-2xl border border-navy-100 p-6">
              <h3 className="font-bold text-navy-700">{s.shortName} Nearby</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {otherLocations.map((x) => (
                  <li key={x.slug}>
                    <Link to={serviceLocationSlug(s.slug, x.slug)} className="text-brand-600 transition-colors hover:text-brand-700">
                      {s.shortName} in {x.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-navy-100 p-6">
              <h3 className="font-bold text-navy-700">Related Services</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {relatedServices.map((x) => (
                  <li key={x.slug}>
                    <Link to={servicePath(x.slug)} className="text-brand-600 transition-colors hover:text-brand-700">{x.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="container-site max-w-4xl">
          <h2 className="text-3xl font-bold text-navy-700">
            {s.name} in {l.shortName} — FAQs
          </h2>
          <div className="mt-10 space-y-4">
            {[
              ...content.faqs,
              {
                q: `Do you serve ${l.name}?`,
                a: `Yes, ${l.shortName} is part of our service area. Call ${BUSINESS.phoneDisplay} to confirm availability for your address and discuss your pest control needs.`,
              },
              {
                q: `How do I schedule ${s.name.toLowerCase()} in ${l.shortName}?`,
                a: `Call us at ${BUSINESS.phoneDisplay}. We will discuss the pest problem, determine the appropriate service requirements, and confirm service availability and treatment details with you directly.`,
              },
            ].map((f) => (
              <details key={f.q} className="group rounded-xl border border-navy-100 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-navy-700 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="shrink-0 text-brand-600 transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-navy-400">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white pb-16 sm:pb-20">
        <div className="container-site">
          <div className="rounded-2xl bg-gray-50 p-8">
            <h2 className="flex items-center gap-2 text-xl font-bold text-navy-700">
              <MapPin className="h-5 w-5 text-brand-600" aria-hidden="true" />
              Also Serving Near {l.shortName}
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {otherLocations.map((x) => (
                <Link
                  key={x.slug}
                  to={locationPath(x.slug)}
                  className="rounded-full border border-navy-200 bg-white px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:border-brand-500 hover:text-brand-700"
                >
                  Pest Control in {x.shortName}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title={`Need ${s.name} in ${l.shortName}?`}
        body="Call Highland Park Pest Control today to discuss your pest concern and service availability."
        location={l.name}
      />
    </>
  );
}
