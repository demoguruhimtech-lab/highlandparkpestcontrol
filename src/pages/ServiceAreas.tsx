import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { LOCATIONS, SERVICES, locationPath, serviceLocationSlug } from '@/data/business';
import { PageHero, CtaBanner } from '@/components/Layout';
import { useSeo, breadcrumbJsonLd } from '@/lib/seo';

export default function ServiceAreas() {
  useSeo({
    title: 'Pest Control Service Areas | Highland Park Pest Control',
    description:
      'Highland Park Pest Control serves Highland Park, Eagle Rock, Glassell Park, Mount Washington, Los Angeles, Pasadena, Glendale, South Pasadena, Alhambra and Burbank, CA. Call (323) 744-7566.',
    path: '/service-areas',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Service Areas', path: '/service-areas' },
    ]),
  });

  return (
    <>
      <PageHero
        eyebrow="Service Areas"
        title="Pest Control Service Areas"
        body="From our home base on N Figueroa Street in Highland Park, we provide pest control services across Northeast Los Angeles and the surrounding communities."
        image="https://images.pexels.com/photos/17260837/pexels-photo-17260837.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Sunlit street with palm trees in Los Angeles, California"
        breadcrumb={[{ name: 'Home', path: '/' }, { name: 'Service Areas', path: '/service-areas' }]}
      />

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="container-site">
          <div className="grid gap-8 md:grid-cols-2">
            {LOCATIONS.map((l) => (
              <article
                key={l.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={l.image}
                    alt={l.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent" aria-hidden="true" />
                  <h2 className="absolute bottom-4 left-6 text-2xl font-bold text-white">
                    <Link to={locationPath(l.slug)} className="transition-colors hover:text-gold-300">
                      Pest Control in {l.shortName}
                    </Link>
                  </h2>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex-1 text-sm leading-relaxed text-navy-400">{l.description}</p>
                  <div className="mt-5 border-t border-navy-100 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-navy-300">Popular services in {l.shortName}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {SERVICES.slice(0, 3).map((s) => (
                        <Link
                          key={s.slug}
                          to={serviceLocationSlug(s.slug, l.slug)}
                          className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
                        >
                          {s.shortName} in {l.shortName}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-navy-700 p-10 text-center">
            <MapPin className="mx-auto h-10 w-10 text-gold-300" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold text-white">Don't See Your Area Listed?</h2>
            <p className="mx-auto mt-3 max-w-xl text-navy-100">
              Call us to discuss your location and service availability. We are always happy to talk through your pest
              control needs.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Call for Pest Control Service in Your Area"
        body="Call Highland Park Pest Control to confirm service availability for your neighborhood."
      />
    </>
  );
}
