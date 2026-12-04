import { Link, useParams, Navigate } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { SERVICES, LOCATIONS, BUSINESS, getLocation, servicePath, locationPath, serviceLocationSlug } from '@/data/business';
import { CallButton, CtaBanner } from '@/components/Layout';
import { useSeo, breadcrumbJsonLd, serviceJsonLd } from '@/lib/seo';

export default function LocationPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = getLocation(slug || '');

  if (!location) {
    return <Navigate to="/404" replace />;
  }

  return <LocationPageBody location={location} />;
}

function LocationPageBody({
  location,
}: {
  location: NonNullable<ReturnType<typeof getLocation>>;
}) {
  const path = locationPath(location.slug);
  const otherLocations = LOCATIONS.filter((l) => l.slug !== location.slug).slice(0, 5);
  const featured = SERVICES.slice(0, 6);

  useSeo({
    title: `Pest Control ${location.name} | Highland Park Pest Control`,
    description: `Professional pest control in ${location.name}. Ants, roaches, rodents, termites and more. Call Highland Park Pest Control at (323) 744-7566.`,
    path,
    jsonLd: [
      serviceJsonLd(`Pest Control in ${location.name}`, location.description, path),
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Service Areas', path: '/service-areas' },
        { name: `Pest Control in ${location.name}`, path },
      ]),
    ],
  });

  return (
    <>
      <section className="relative overflow-hidden bg-navy-700">
        <img src={location.image} alt={location.imageAlt} className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-800 via-navy-700/90 to-navy-700/60" aria-hidden="true" />
        <div className="container-site relative py-16 sm:py-24">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-navy-100">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true" className="text-navy-300">/</li>
              <li><Link to="/service-areas" className="hover:text-white">Service Areas</Link></li>
              <li aria-hidden="true" className="text-navy-300">/</li>
              <li className="text-gold-300" aria-current="page">{location.name}</li>
            </ol>
          </nav>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl">
            Pest Control in {location.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-100">
            Professional pest control services for homes and businesses in {location.shortName}. Call our team to
            discuss your pest concerns and service availability.
          </p>
          <div className="mt-8">
            <CallButton text={`Call ${BUSINESS.phoneDisplay}`} />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site grid gap-14 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-navy-700">Pest Control Tailored to {location.shortName}</h2>
            <p className="mt-5 text-base leading-relaxed text-navy-400">{location.context}</p>

            <h3 className="mt-10 text-xl font-bold text-navy-700">Areas We Serve Near {location.shortName}</h3>
            <p className="mt-3 text-base leading-relaxed text-navy-400">
              In and around {location.shortName}, we serve properties in and near:
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {location.neighborhoods.map((n) => (
                <li key={n} className="flex items-center gap-2 text-sm text-navy-400">
                  <MapPin className="h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                  {n}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-3xl font-bold text-navy-700">Pest Control Services in {location.shortName}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  to={serviceLocationSlug(s.slug, location.slug)}
                  className="group flex items-center justify-between rounded-xl border border-navy-100 p-4 transition-all hover:border-brand-500 hover:shadow-md"
                >
                  <span>
                    <span className="block font-semibold text-navy-700 group-hover:text-brand-700">{s.name}</span>
                    <span className="block text-xs text-navy-400">in {location.name}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-brand-500 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <aside className="space-y-8">
            <div className="rounded-2xl bg-navy-700 p-8 text-center">
              <h3 className="text-xl font-bold text-white">Call for Service in {location.shortName}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-200">
                Speak with a pest control professional about your {location.shortName} property.
              </p>
              <div className="mt-6">
                <CallButton text="Call Now" className="btn-call w-full" />
              </div>
            </div>

            <div className="rounded-2xl border border-navy-100 p-6">
              <h3 className="font-bold text-navy-700">Other Service Areas</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {otherLocations.map((l) => (
                  <li key={l.slug}>
                    <Link to={locationPath(l.slug)} className="inline-flex items-center gap-1 text-brand-600 transition-colors hover:text-brand-700">
                      Pest Control in {l.name}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/service-areas" className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:text-brand-700">
                View All Service Areas
              </Link>
            </div>

            <div className="rounded-2xl border border-navy-100 p-6">
              <h3 className="font-bold text-navy-700">Popular Services</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {featured.slice(0, 5).map((s) => (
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
          <h2 className="text-3xl font-bold text-navy-700">{location.shortName} Pest Control FAQs</h2>
          <div className="mt-10 space-y-4">
            {[
              {
                q: `Do you provide pest control in ${location.name}?`,
                a: `Yes. ${location.shortName} is part of our service area. Call us at ${BUSINESS.phoneDisplay} to confirm availability for your specific address and discuss your pest control needs.`,
              },
              {
                q: `What pests are most common in ${location.shortName}?`,
                a: `Ants, cockroaches, spiders, and rodents are among the most common pest concerns we address in ${location.shortName}. Seasonal pests such as wasps and mosquitoes also become active at certain times of year.`,
              },
              {
                q: `Do you offer commercial pest control in ${location.shortName}?`,
                a: `Yes, we serve commercial properties as well as homes. Call our team to discuss your commercial property type and the pest concerns involved.`,
              },
              {
                q: `How do I schedule pest control service in ${location.shortName}?`,
                a: `Simply call us at ${BUSINESS.phoneDisplay}. We will discuss your pest problem, determine the appropriate service, and confirm availability and treatment details.`,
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

      <CtaBanner
        title={`Need Pest Control in ${location.shortName}?`}
        body="Call Highland Park Pest Control today to discuss your pest concern and service availability."
        location={location.name}
      />
    </>
  );
}
