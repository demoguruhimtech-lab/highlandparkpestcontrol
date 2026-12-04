import { Link } from 'react-router-dom';
import { Phone, ShieldCheck, MapPin, ClipboardCheck, MessageSquare, SprayCan, CalendarCheck, CheckCircle2, Search, ChevronDown } from 'lucide-react';
import { BUSINESS, SERVICES, LOCATIONS, servicePath, locationPath } from '@/data/business';
import { CallButton, CtaBanner, RatingBadge, ReviewsSection, GoogleMapSection } from '@/components/Layout';
import { useSeo, localBusinessJsonLd, breadcrumbJsonLd } from '@/lib/seo';

const FAQS = [
  {
    q: 'Do you provide residential pest control?',
    a: 'Yes. We provide residential pest control services for homes in Highland Park and the surrounding Los Angeles area. Call us to discuss your home and the pests you are seeing.',
  },
  {
    q: 'Do you offer commercial pest control?',
    a: 'We serve commercial properties as well as homes. Call our team to discuss your commercial property, the pest concerns involved, and service availability.',
  },
  {
    q: 'How do I know if I have an ant infestation?',
    a: 'Common signs include visible ant trails along baseboards, countertops, and exterior walls, small piles of debris near cracks, and repeated ant activity in kitchens and pantries. A professional inspection can confirm where ants are entering and nesting.',
  },
  {
    q: 'What are the signs of a cockroach problem?',
    a: 'Cockroach activity often shows up as droppings that resemble coffee grounds, egg cases in hidden corners, a musty odor, and nighttime sightings in kitchens and bathrooms. Early treatment makes cockroach control far easier.',
  },
  {
    q: 'I hear scratching in my attic. Could it be rodents?',
    a: 'Scratching or scurrying sounds in the attic or walls, droppings, gnaw marks, and damaged food packaging are common signs of mice or rats. A rodent inspection can identify the entry points and activity levels involved.',
  },
  {
    q: 'What should I look for with termites?',
    a: 'Watch for mud tubes on foundations, hollow-sounding wood, discarded wings near windows, and blistering or darkening paint on wooden surfaces. Termite activity is easiest to address when it is caught early.',
  },
  {
    q: 'How do I prepare for a bed bug treatment?',
    a: 'Preparation typically involves reducing clutter, laundering bedding and clothing on high heat, and giving the technician access to sleeping areas and furniture. We provide specific preparation guidance when you call to confirm service details.',
  },
  {
    q: 'What can I do to help prevent pests between treatments?',
    a: 'Sealing food in airtight containers, fixing moisture problems, trimming vegetation away from the structure, and closing obvious gaps around doors and foundations all help reduce pest pressure. Your technician can point out specific prevention steps for your property.',
  },
  {
    q: 'Will I need follow-up pest control visits?',
    a: 'It depends on the pest and the severity of the activity. Some situations are resolved with a single treatment, while ongoing issues such as cockroaches or rodents often benefit from follow-up visits. We discuss the appropriate plan before service begins.',
  },
];

export default function Home() {
  useSeo({
    title: 'Pest Control Highland Park CA | Highland Park Pest Control',
    description:
      'Professional pest control services in Highland Park, CA. Ants, roaches, rodents, termites and more. Call Highland Park Pest Control at (323) 744-7566.',
    path: '/',
    jsonLd: [localBusinessJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }])],
  });

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-700">
        <img
          src="https://images.pexels.com/photos/4176541/pexels-photo-4176541.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Pest control technician in protective gear inspecting a residential living room"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-800/85 to-navy-700/60" aria-hidden="true" />
        <div className="container-site relative flex min-h-[560px] items-center py-20">
          <div className="max-w-2xl">
            <p className="mb-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-gold-300 backdrop-blur">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Highland Park, California
              </span>
              <RatingBadge />
            </p>
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Professional Pest Control Services in Highland Park, CA
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-navy-100 sm:text-xl">
              Protect your home and property with professional pest control services from Highland Park Pest Control.
              Call our team to discuss your pest concerns and service availability.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <CallButton text={`Call ${BUSINESS.phoneDisplay}`} />
              <Link to="/services" className="btn-outline">
                Explore Pest Control Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-navy-100 bg-white py-12">
        <div className="container-site grid gap-8 sm:grid-cols-3">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-bold text-navy-700">Local Highland Park Business</h2>
              <p className="mt-1 text-sm leading-relaxed text-navy-400">
                {BUSINESS.address.full} — our home base for serving Northeast Los Angeles.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-bold text-navy-700">Professional Pest Control</h2>
              <p className="mt-1 text-sm leading-relaxed text-navy-400">
                Property-focused inspections and appropriate treatment recommendations for every service call.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Phone className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-bold text-navy-700">Speak With a Professional</h2>
              <p className="mt-1 text-sm leading-relaxed text-navy-400">
                Every call connects you directly with our team — no forms, no waiting for a callback.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-gray-50 py-20 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">Our Services</p>
            <h2 className="mt-3 text-3xl font-bold text-navy-700 sm:text-4xl">Pest Control Services in Highland Park</h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-400">
              From ants and cockroaches to rodents and termites, we handle the pests that matter most to Los Angeles
              homeowners and businesses.
            </p>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <article
                key={s.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-navy-700">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-400">{s.description}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-navy-100 pt-4">
                    <Link to={servicePath(s.slug)} className="text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700">
                      {s.shortName} Details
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

      {/* Why choose */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/19789841/pexels-photo-19789841.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Pest control specialist treating the exterior of a house"
              className="w-full rounded-2xl shadow-xl"
              loading="lazy"
            />
            <img
              src="https://images.pexels.com/photos/8293640/pexels-photo-8293640.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Technician inspecting an outlet and interior detail during a property inspection"
              className="absolute -bottom-8 -right-4 hidden w-2/5 rounded-2xl border-8 border-white shadow-xl sm:block"
              loading="lazy"
            />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">Why Choose Us</p>
            <h2 className="mt-3 text-3xl font-bold text-navy-700 sm:text-4xl">
              Why Choose Highland Park Pest Control?
            </h2>
            <ul className="mt-8 space-y-5">
              {[
                ['Professional pest control approach', 'Every service starts with understanding the pest, the property, and the level of activity before recommending treatment.'],
                ['Understanding pest problems', 'We take the time to identify what is actually happening in and around your home instead of treating symptoms blindly.'],
                ['Property-focused pest inspections', 'From foundations and crawlspaces to attics and eaves, inspections follow the way pests actually use your property.'],
                ['Appropriate treatment recommendations', 'We recommend the treatment that fits the problem — no more, no less.'],
                ['Preventive pest control information', 'You leave every conversation with practical prevention steps for keeping pests from coming back.'],
                ['Clear customer communication', 'Questions are answered in plain language, before, during, and after service.'],
              ].map(([title, body]) => (
                <li key={title} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-500" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-navy-700">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-400">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-navy-700 py-20 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-300">How It Works</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Our Pest Control Process</h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-100">
              Getting started is as simple as picking up the phone. Here is what to expect.
            </p>
          </div>
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [<MessageSquare key="i" className="h-7 w-7" aria-hidden="true" />, 'Call Highland Park Pest Control', `Pick up the phone and reach our team directly at ${BUSINESS.phoneDisplay}.`],
              [<ClipboardCheck key="i" className="h-7 w-7" aria-hidden="true" />, 'Discuss the pest problem', 'Tell us what you are seeing, where, and for how long so we understand the situation.'],
              [<Search key="i" className="h-7 w-7" aria-hidden="true" />, 'Determine service requirements', 'We identify the appropriate pest control service for the pest and the property.'],
              [<CalendarCheck key="i" className="h-7 w-7" aria-hidden="true" />, 'Confirm availability and details', 'We confirm service availability, timing, and treatment details before anything begins.'],
              [<SprayCan key="i" className="h-7 w-7" aria-hidden="true" />, 'Complete the agreed service', 'Our technician performs the agreed pest control service on your property.'],
              [<CheckCircle2 key="i" className="h-7 w-7" aria-hidden="true" />, 'Prevention and follow-up information', 'You receive relevant prevention guidance and follow-up information according to our company policy.'],
            ].map(([icon, title, body], i) => (
              <li key={i} className="rounded-2xl border border-navy-500 bg-navy-600/50 p-7 transition-colors hover:border-gold-300/50">
                <span className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-400/15 text-gold-300">{icon}</span>
                  <span className="text-3xl font-bold text-navy-500">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-200">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Service areas */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">Service Areas</p>
            <h2 className="mt-3 text-3xl font-bold text-navy-700 sm:text-4xl">Proudly Serving Greater Los Angeles</h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-400">
              From our home base on N Figueroa Street, we serve Highland Park and communities across the region.
            </p>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {LOCATIONS.map((l) => (
              <Link
                key={l.slug}
                to={locationPath(l.slug)}
                className="rounded-full border border-navy-200 bg-navy-50 px-5 py-2.5 text-sm font-semibold text-navy-700 transition-all hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700"
              >
                Pest Control in {l.shortName}
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/service-areas" className="text-base font-semibold text-brand-600 hover:text-brand-700">
              View All Service Areas
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewsSection />

      {/* Location map */}
      <GoogleMapSection />

      {/* FAQs */}
      <section className="bg-gray-50 py-20 sm:py-24">
        <div className="container-site max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">FAQs</p>
            <h2 className="mt-3 text-3xl font-bold text-navy-700 sm:text-4xl">Frequently Asked Questions</h2>
          </div>
          <div className="mt-12 space-y-4">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-navy-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-semibold text-navy-700 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-navy-400">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
