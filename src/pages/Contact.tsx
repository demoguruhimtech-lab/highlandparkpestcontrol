import { Phone, MapPin, Globe, ExternalLink, Clock } from 'lucide-react';
import { BUSINESS, LOCATIONS, locationPath } from '@/data/business';
import { PageHero } from '@/components/Layout';
import { useSeo, breadcrumbJsonLd, localBusinessJsonLd } from '@/lib/seo';
import { Link } from 'react-router-dom';

export default function Contact() {
  useSeo({
    title: 'Contact Us | Highland Park Pest Control',
    description:
      'Contact Highland Park Pest Control at (323) 744-7566. Visit us at 6060 N Figueroa St Suite F, Highland Park, CA 90042. Call to discuss pest control service.',
    path: '/contact',
    jsonLd: [
      localBusinessJsonLd(),
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Call Highland Park Pest Control"
        body="Phone calls are the fastest way to reach us. Speak directly with a pest control professional about your property, your pest concerns, and service availability."
        breadcrumb={[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-navy-700">Get in Touch</h2>
            <p className="mt-4 text-base leading-relaxed text-navy-400">
              We keep it simple: one phone number, answered by people who know pest control. Call us to discuss your
              situation — no forms, no waiting for an email reply.
            </p>

            <a
              href={BUSINESS.phoneLink}
              className="mt-8 flex items-center gap-5 rounded-2xl border-2 border-gold-300 bg-gold-50 p-6 transition-all hover:shadow-lg"
              aria-label={`Call Highland Park Pest Control at ${BUSINESS.phoneDisplay}`}
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gold-400 text-navy-900">
                <Phone className="h-7 w-7" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold uppercase tracking-wider text-navy-400">Call us directly</span>
                <span className="block text-2xl font-bold text-navy-700">{BUSINESS.phoneDisplay}</span>
              </span>
            </a>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-4 rounded-xl border border-navy-100 p-5">
                <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-brand-600" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-navy-700">Business Address</h3>
                  <address className="mt-1 text-sm not-italic leading-relaxed text-navy-400">
                    {BUSINESS.address.street}
                    <br />
                    {BUSINESS.address.city}, {BUSINESS.address.state} {BUSINESS.address.zip}
                    <br />
                    {BUSINESS.address.country}
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-navy-100 p-5">
                <Globe className="mt-0.5 h-6 w-6 shrink-0 text-brand-600" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-navy-700">Official Website</h3>
                  <a href={BUSINESS.website} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700">
                    {BUSINESS.website.replace('https://', '')}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-navy-100 p-5">
                <ExternalLink className="mt-0.5 h-6 w-6 shrink-0 text-brand-600" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-navy-700">Google Maps Listing</h3>
                  <a href={BUSINESS.mapsListing} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700">
                    View our Google Business Profile
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-navy-100 p-5">
                <Clock className="mt-0.5 h-6 w-6 shrink-0 text-brand-600" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-navy-700">Business Hours</h3>
                  <p className="mt-1 text-sm leading-relaxed text-navy-400">
                    Please call to confirm current business hours and service availability. Our phone line is the most
                    reliable source for up-to-date scheduling information.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-navy-700">Find Us on the Map</h2>
            <p className="mt-4 text-base leading-relaxed text-navy-400">
              We are located on North Figueroa Street in Highland Park, convenient to Eagle Rock, Glassell Park, Mount
              Washington, South Pasadena, and the greater Los Angeles area.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-navy-100 shadow-md">
              <div className="relative w-full" style={{ aspectRatio: '4 / 3' }}>
                <iframe
                  src={BUSINESS.mapsEmbed}
                  title="Highland Park Pest Control on Google Maps"
                  className="absolute inset-0 h-full w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-gray-50 p-6">
              <h3 className="font-semibold text-navy-700">Service Area Information</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-400">
                We serve homes and businesses across Northeast Los Angeles and nearby communities. Explore the areas we
                cover:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {LOCATIONS.map((l) => (
                  <Link
                    key={l.slug}
                    to={locationPath(l.slug)}
                    className="rounded-full border border-navy-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-700 transition-colors hover:border-brand-500 hover:text-brand-700"
                  >
                    {l.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
