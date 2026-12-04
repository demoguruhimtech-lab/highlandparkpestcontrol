import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ChevronDown, ShieldCheck } from 'lucide-react';
import { SERVICES, LOCATIONS, BUSINESS, servicePath, locationPath } from '@/data/business';

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Highland Park Pest Control home">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500 shadow-sm">
        <ShieldCheck className="h-6 w-6 text-white" aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className="block text-base font-bold text-white">Highland Park</span>
        <span className="block text-xs font-semibold uppercase tracking-widest text-gold-300">Pest Control</span>
      </span>
    </Link>
  );
}

function Dropdown({ label, items, base }: { label: string; items: { to: string; label: string }[]; base: string }) {
  return (
    <div className="group relative">
      <Link
        to={base}
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-navy-100 transition-colors hover:text-white lg:text-navy-100"
      >
        {label}
        <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" aria-hidden="true" />
      </Link>
      <div className="invisible absolute left-0 top-full z-50 w-72 rounded-xl border border-navy-100 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="block rounded-lg px-3 py-2 text-sm font-medium text-navy-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const serviceItems = SERVICES.map((s) => ({ to: servicePath(s.slug), label: s.name }));
  const locationItems = LOCATIONS.map((l) => ({ to: locationPath(l.slug), label: l.shortName }));

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 text-sm font-medium transition-colors hover:text-white ${isActive ? 'text-gold-300' : 'text-navy-100'}`;

  return (
    <header className="sticky top-0 z-40 bg-navy-700 shadow-lg">
      <div className="container-site flex h-18 items-center justify-between py-3">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/about" className={navLinkClass}>About Us</NavLink>
          <Dropdown label="Pest Control Services" items={serviceItems} base="/services" />
          <Dropdown label="Service Areas" items={locationItems} base="/service-areas" />
          <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          <a
            href={BUSINESS.phoneLink}
            className="ml-3 inline-flex items-center gap-2 rounded-lg bg-gold-400 px-5 py-2.5 text-sm font-bold text-navy-900 shadow-md transition-all hover:bg-gold-300 hover:shadow-lg"
            aria-label={`Call Highland Park Pest Control at ${BUSINESS.phoneDisplay}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Now
          </a>
        </nav>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-navy-600 bg-navy-800 pb-6 lg:hidden" aria-label="Mobile navigation">
          <div className="container-site space-y-1 pt-3">
            <Link to="/" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-navy-100 hover:bg-white/5 hover:text-white">Home</Link>
            <Link to="/about" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-navy-100 hover:bg-white/5 hover:text-white">About Us</Link>
            <Link to="/services" className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-gold-300 hover:bg-white/5">Pest Control Services</Link>
            {serviceItems.map((item) => (
              <Link key={item.to} to={item.to} className="block rounded-lg px-6 py-2 text-sm text-navy-100 hover:bg-white/5 hover:text-white">{item.label}</Link>
            ))}
            <Link to="/service-areas" className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-gold-300 hover:bg-white/5">Service Areas</Link>
            {locationItems.map((item) => (
              <Link key={item.to} to={item.to} className="block rounded-lg px-6 py-2 text-sm text-navy-100 hover:bg-white/5 hover:text-white">{item.label}</Link>
            ))}
            <Link to="/contact" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-navy-100 hover:bg-white/5 hover:text-white">Contact</Link>
            <a href={BUSINESS.phoneLink} className="btn-call mt-3 w-full" aria-label={`Call Highland Park Pest Control at ${BUSINESS.phoneDisplay}`}>
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call (323) 744-7566
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-800 pb-24 pt-16 text-navy-100 sm:pb-16">
      <div className="container-site">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500">
                <ShieldCheck className="h-6 w-6 text-white" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-base font-bold text-white">Highland Park</span>
                <span className="block text-xs font-semibold uppercase tracking-widest text-gold-300">Pest Control</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-navy-200">
              Professional pest control services for homes and businesses in Highland Park and the surrounding Los Angeles area.
            </p>
            <a href={BUSINESS.phoneLink} className="mt-5 inline-flex items-center gap-2 text-lg font-bold text-gold-300 hover:text-gold-200" aria-label={`Call ${BUSINESS.phoneDisplay}`}>
              <Phone className="h-5 w-5" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Pest Control Services</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={servicePath(s.slug)} className="transition-colors hover:text-gold-300">{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Service Areas</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {LOCATIONS.map((l) => (
                <li key={l.slug}>
                  <Link to={locationPath(l.slug)} className="transition-colors hover:text-gold-300">Pest Control in {l.shortName}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Company</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/about" className="transition-colors hover:text-gold-300">About Us</Link></li>
              <li><Link to="/services" className="transition-colors hover:text-gold-300">All Services</Link></li>
              <li><Link to="/service-areas" className="transition-colors hover:text-gold-300">All Service Areas</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-gold-300">Contact</Link></li>
              <li><Link to="/privacy-policy" className="transition-colors hover:text-gold-300">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="transition-colors hover:text-gold-300">Terms and Conditions</Link></li>
            </ul>
            <address className="mt-5 text-sm not-italic leading-relaxed text-navy-200">
              {BUSINESS.address.street}
              <br />
              {BUSINESS.address.city}, {BUSINESS.address.state} {BUSINESS.address.zip}
              <br />
              <a href={BUSINESS.mapsListing} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-gold-300 hover:text-gold-200">
                View on Google Maps
              </a>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-navy-600 pt-6 text-center text-xs text-navy-300">
          &copy; {new Date().getFullYear()} Highland Park Pest Control. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
