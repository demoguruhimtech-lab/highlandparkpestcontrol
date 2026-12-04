import { Link } from 'react-router-dom';
import { Home as HomeIcon, Phone } from 'lucide-react';
import { BUSINESS, SERVICES, LOCATIONS, servicePath, locationPath } from '@/data/business';
import { useSeo } from '@/lib/seo';

export default function NotFound() {
  useSeo({
    title: 'Page Not Found | Highland Park Pest Control',
    description:
      'The page you were looking for could not be found. Call Highland Park Pest Control at (323) 744-7566 for pest control service in Highland Park, CA.',
    path: '/404',
  });

  return (
    <section className="bg-navy-700 py-24 sm:py-32">
      <div className="container-site text-center">
        <p className="text-7xl font-bold text-gold-300 sm:text-8xl">404</p>
        <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl">Page Not Found</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-navy-100">
          The page you were looking for doesn't exist. Explore our pest control services or call us to discuss your
          pest control needs.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link to="/" className="btn-outline">
            <HomeIcon className="h-5 w-5" aria-hidden="true" />
            Back to Home
          </Link>
          <a
            href={BUSINESS.phoneLink}
            className="btn-call"
            aria-label={`Call Highland Park Pest Control at ${BUSINESS.phoneDisplay}`}
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call (323) 744-7566
          </a>
        </div>

        <div className="mx-auto mt-14 max-w-3xl rounded-2xl bg-navy-600/50 p-8 text-left">
          <h2 className="text-center text-lg font-bold text-white">Popular Pages</h2>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <Link to="/services" className="rounded-lg px-4 py-2 text-sm font-semibold text-gold-300 hover:bg-white/5">
              All Pest Control Services
            </Link>
            <Link to="/service-areas" className="rounded-lg px-4 py-2 text-sm font-semibold text-gold-300 hover:bg-white/5">
              All Service Areas
            </Link>
            {SERVICES.slice(0, 5).map((s) => (
              <Link key={s.slug} to={servicePath(s.slug)} className="rounded-lg px-4 py-2 text-sm text-navy-100 hover:bg-white/5">
                {s.name}
              </Link>
            ))}
            {LOCATIONS.slice(0, 5).map((l) => (
              <Link key={l.slug} to={locationPath(l.slug)} className="rounded-lg px-4 py-2 text-sm text-navy-100 hover:bg-white/5">
                Pest Control in {l.shortName}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
