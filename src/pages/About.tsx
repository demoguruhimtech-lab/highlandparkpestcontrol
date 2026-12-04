import { Link } from 'react-router-dom';
import { ShieldCheck, Home, Building2, Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { PageHero, CtaBanner } from '@/components/Layout';
import { useSeo, breadcrumbJsonLd } from '@/lib/seo';

export default function About() {
  useSeo({
    title: 'About Us | Highland Park Pest Control',
    description:
      'Learn about Highland Park Pest Control, a pest control service business located in Highland Park, CA. Call (323) 744-7566 to speak with our team.',
    path: '/about',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ]),
  });

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Highland Park Pest Control"
        body="A pest control service business located in the heart of Highland Park, California, serving homes and businesses across Northeast Los Angeles."
        image="https://images.pexels.com/photos/4176541/pexels-photo-4176541.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Pest control technician treating a residential interior"
        breadcrumb={[{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold text-navy-700">Our Company</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-navy-400">
              <p>
                Highland Park Pest Control is a pest control service business located at {BUSINESS.address.full}.
                From our location on North Figueroa Street, we provide professional pest control services to
                residential and commercial customers in Highland Park and the surrounding Los Angeles area.
              </p>
              <p>
                We understand that discovering pests in your home or business is stressful. Our approach is built on
                careful inspection, honest communication, and treatments matched to the actual pest problem — so you
                always know what was found, what we recommend, and why.
              </p>
              <p>
                Whether you are dealing with ants in the kitchen, rodents in the attic, or concerns about termites in
                an older home, our team is ready to discuss your situation and determine the appropriate service.
              </p>
            </div>
          </div>
          <img
            src="https://images.pexels.com/photos/19789841/pexels-photo-19789841.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Pest control specialist performing an exterior treatment at a home"
            className="w-full rounded-2xl shadow-xl"
            loading="lazy"
          />
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="container-site">
          <h2 className="text-center text-3xl font-bold text-navy-700">Our Pest Control Philosophy</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              [<SearchIcon key="a" className="h-7 w-7" aria-hidden="true" />, 'Identify before treating', 'We start by understanding the pest, the property, and the activity level. Accurate identification drives effective treatment.'],
              [<Home key="b" className="h-7 w-7" aria-hidden="true" />, 'Treat the property, not just the pest', 'Entry points, moisture, harborage, and construction details all matter. We look at the whole picture around your home.'],
              [<Phone key="c" className="h-7 w-7" aria-hidden="true" />, 'Communicate clearly', 'You deserve plain-language answers about what was found, what treatment involves, and what prevention steps to take next.'],
            ].map(([icon, title, body]) => (
              <div key={title as string} className="rounded-2xl border border-navy-100 bg-white p-8 shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">{icon}</span>
                <h3 className="mt-5 text-lg font-bold text-navy-700">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-400">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site max-w-4xl">
          <h2 className="text-3xl font-bold text-navy-700">Residential and Commercial Services</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div className="rounded-2xl border border-navy-100 p-8">
              <Home className="h-8 w-8 text-brand-600" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold text-navy-700">Residential Pest Control</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-400">
                Protection for houses, apartments, and condos — from common household pests to seasonal invasions.
                Call us to discuss your home and the pests you are seeing.
              </p>
              <Link to="/services" className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:text-brand-700">
                View Residential Services
              </Link>
            </div>
            <div className="rounded-2xl border border-navy-100 p-8">
              <Building2 className="h-8 w-8 text-brand-600" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold text-navy-700">Commercial Pest Control</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-400">
                Pest management for commercial properties across our service area. Call our team to discuss your
                property type and pest concerns.
              </p>
              <Link to="/contact" className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:text-brand-700">
                Call to Discuss Your Property
              </Link>
            </div>
          </div>
          <div className="mt-10 rounded-2xl bg-brand-50 p-8">
            <h3 className="flex items-center gap-2 text-lg font-bold text-navy-700">
              <ShieldCheck className="h-5 w-5 text-brand-600" aria-hidden="true" />
              Qualifications and Licensing
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-400">
              For current information about our licenses, certifications, and insurance, please call us directly
              at {BUSINESS.phoneDisplay}. We are happy to discuss our qualifications and answer your questions before
              any service is scheduled.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to Talk About Your Pest Problem?"
        body="Call Highland Park Pest Control and speak with a professional about your pest concerns and our service availability."
      />
    </>
  );
}

function SearchIcon(props: { className?: string }) {
  return (
    <svg
      className={props.className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.2-5.2M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}
