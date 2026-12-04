import { Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { BUSINESS, SERVICES, servicePath } from '@/data/business';
import { PageHero, CtaBanner } from '@/components/Layout';
import { useSeo, breadcrumbJsonLd } from '@/lib/seo';

export default function Services() {
  useSeo({
    title: 'Pest Control Services | Highland Park Pest Control',
    description:
      'Explore professional pest control services in Highland Park, CA: general pest control, ants, cockroaches, spiders, rodents, termites, bed bugs and more. Call (323) 744-7566.',
    path: '/services',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Pest Control Services', path: '/services' },
    ]),
  });

  return (
    <>
      <PageHero
        eyebrow="Pest Control Services"
        title="Professional Pest Control Services"
        body="Explore our full range of pest control services for homes and businesses in Highland Park and the surrounding Los Angeles area. Call to discuss which service is right for your situation."
        image="https://images.pexels.com/photos/19789841/pexels-photo-19789841.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Pest control specialist treating the exterior of a residential property"
        breadcrumb={[{ name: 'Home', path: '/' }, { name: 'Pest Control Services', path: '/services' }]}
      />

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="container-site">
          <div className="grid gap-8 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <article
                key={s.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-row"
              >
                <div className="relative h-48 overflow-hidden sm:h-auto sm:w-2/5 shrink-0">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading={i < 2 ? 'eager' : 'lazy'}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl font-bold text-navy-700">
                    <Link to={servicePath(s.slug)} className="transition-colors hover:text-brand-600">{s.name}</Link>
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-400">{s.description}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-navy-100 pt-4">
                    <Link to={servicePath(s.slug)} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700">
                      {s.shortName} Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={BUSINESS.phoneLink}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gold-400/90 px-3.5 py-2 text-sm font-semibold text-navy-900 transition-all hover:bg-gold-300"
                      aria-label={`Call ${BUSINESS.phoneDisplay} about ${s.name}`}
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call Now
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Not Sure Which Service You Need?"
        body="Call Highland Park Pest Control and describe what you are seeing. We will help you determine the appropriate pest control service."
      />
    </>
  );
}
