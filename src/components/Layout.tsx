import { Link } from 'react-router-dom';
import { Phone, ArrowRight, Star, ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS, REVIEWS, RATING } from '@/data/business';

export function CallButton({
  text = `Call ${BUSINESS.phoneDisplay}`,
  className = 'btn-call',
}: {
  text?: string;
  className?: string;
}) {
  return (
    <a href={BUSINESS.phoneLink} className={className} aria-label={`Call Highland Park Pest Control at ${BUSINESS.phoneDisplay}`}>
      <Phone className="h-5 w-5" aria-hidden="true" />
      {text}
    </a>
  );
}

export function CtaBanner({
  title = 'Need Professional Pest Control?',
  body = 'Call Highland Park Pest Control today to discuss your pest concern and service availability.',
  location,
}: {
  title?: string;
  body?: string;
  location?: string;
}) {
  return (
    <section className="bg-navy-700 py-16 sm:py-20">
      <div className="container-site text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-navy-100">
          {body}
          {location ? ` We proudly serve ${location}.` : ''}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <CallButton text="Call (323) 744-7566" />
          <Link to="/services" className="btn-outline">
            Explore Pest Control Services
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  body,
  image,
  imageAlt,
  breadcrumb,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  image?: string;
  imageAlt?: string;
  breadcrumb?: { name: string; path: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-navy-700">
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt || ''}
            className="absolute inset-0 h-full w-full object-cover opacity-25"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-800 via-navy-700/90 to-navy-700/60" aria-hidden="true" />
        </>
      )}
      <div className="container-site relative py-16 sm:py-24">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-navy-100">
              {breadcrumb.map((item, i) => (
                <li key={item.path} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true" className="text-navy-300">/</span>}
                  {i === breadcrumb.length - 1 ? (
                    <span className="text-gold-300" aria-current="page">{item.name}</span>
                  ) : (
                    <Link to={item.path} className="hover:text-white transition-colors">{item.name}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold-300">{eyebrow}</p>
        )}
        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl">{title}</h1>
        {body && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-100">{body}</p>}
        <div className="mt-8">
          <CallButton text="Call (323) 744-7566" />
        </div>
      </div>
    </section>
  );
}

export function RatingBadge({ className = '' }: { className?: string }) {
  return (
    <a
      href={BUSINESS.mapsListing}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-gold-300 backdrop-blur transition-colors hover:bg-white/15 ${className}`}
      aria-label={`${RATING.score} star rating on Google, based on ${RATING.count} reviews`}
    >
      <Star className="h-4 w-4 fill-current" aria-hidden="true" />
      {RATING.score.toFixed(1)} · {RATING.count} Google Reviews
      <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
    </a>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`h-4 w-4 ${n <= rating ? 'fill-gold-400 text-gold-400' : 'text-navy-200'}`} aria-hidden="true" />
      ))}
    </span>
  );
}

export function ReviewsSection() {
  return (
    <section className="bg-gray-50 py-16 sm:py-20" aria-labelledby="reviews-heading">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">Customer Reviews</p>
          <h2 id="reviews-heading" className="mt-3 text-3xl font-bold text-navy-700 sm:text-4xl">
            {RATING.score.toFixed(1)} Stars on Google
          </h2>
          <p className="mt-3 flex items-center justify-center gap-2 text-navy-400">
            <Stars rating={5} />
            <span>Based on {RATING.count} Google reviews</span>
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((r) => (
            <figure key={r.author + r.date} className="flex flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
              <Stars rating={r.rating} />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-navy-400">
                &ldquo;{r.text}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-navy-100 pt-4">
                <span className="block font-semibold text-navy-700">{r.author}</span>
                <span className="block text-xs text-navy-300">{r.date} · Google review</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href={BUSINESS.mapsListing}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-base font-semibold text-brand-600 hover:text-brand-700"
          >
            Read or write a review on Google
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function GoogleMapSection() {
  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="map-heading">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">Find Us</p>
          <h2 id="map-heading" className="mt-3 text-3xl font-bold text-navy-700 sm:text-4xl">
            Highland Park Pest Control on the Map
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-navy-400">
            Find our Highland Park location at {BUSINESS.address.street}, {BUSINESS.address.city}, CA {BUSINESS.address.zip}.
            Call us to discuss service availability for your home or business.
          </p>
          <a
            href={BUSINESS.mapsListing}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
          >
            <MapPin className="h-5 w-5" aria-hidden="true" />
            Open in Google Maps
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="overflow-hidden rounded-2xl border border-navy-100 shadow-md">
          <div className="relative w-full" style={{ aspectRatio: '4 / 3' }}>
            <iframe
              src={BUSINESS.mapsEmbed}
              title="Highland Park Pest Control location on Google Maps"
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function StickyMobileCall() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-navy-100 bg-white/95 p-3 shadow-[0_-4px_16px_rgba(23,40,61,0.12)] backdrop-blur sm:hidden">
      <a
        href={BUSINESS.phoneLink}
        className="btn-call w-full !py-3 text-base"
        aria-label={`Call Highland Park Pest Control at ${BUSINESS.phoneDisplay}`}
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        Call (323) 744-7566
      </a>
    </div>
  );
}
