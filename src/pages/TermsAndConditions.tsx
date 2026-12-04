import { BUSINESS } from '@/data/business';
import { PageHero, CallButton } from '@/components/Layout';
import { useSeo, breadcrumbJsonLd } from '@/lib/seo';

export default function TermsAndConditions() {
  useSeo({
    title: 'Terms and Conditions | Highland Park Pest Control',
    description:
      'Terms and Conditions for the Highland Park Pest Control website, including service information, disclaimers, and limitations of liability.',
    path: '/terms-and-conditions',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Terms and Conditions', path: '/terms-and-conditions' },
    ]),
  });

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        body="The terms that govern your use of this website and the information it contains."
        breadcrumb={[{ name: 'Home', path: '/' }, { name: 'Terms and Conditions', path: '/terms-and-conditions' }]}
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site max-w-3xl space-y-8 text-base leading-relaxed text-navy-400">
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Acceptance of Terms</h2>
            <p className="mt-3">
              By accessing or using this website, you agree to be bound by these Terms and Conditions. If you do not
              agree with any part of these terms, please do not use the website.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Purpose of This Website</h2>
            <p className="mt-3">
              This website provides information about the pest control services of Highland Park Pest Control, a pest
              control service business located in Highland Park, California. The website presents business information
              and service descriptions for general informational purposes. It does not include online booking, quoting,
              or scheduling, and all inquiries are handled by phone at {BUSINESS.phoneDisplay}.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">No Professional Advice</h2>
            <p className="mt-3">
              Content on this website, including pest descriptions, prevention tips, and service explanations, is
              provided for general information only. It is not a substitute for a professional inspection or
              individualized pest control advice. Pest identification, treatment recommendations, and expected outcomes
              can only be determined for a specific property through direct consultation and inspection.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Service Information and Availability</h2>
            <p className="mt-3">
              Service descriptions on this website describe the types of pest control work we discuss with customers.
              Specific treatments, methods, availability, scheduling, and pricing are confirmed by phone and may vary
              based on the property, the pest involved, and applicable regulations. Nothing on this website constitutes
              an offer, warranty, or guarantee of any particular result.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Intellectual Property</h2>
            <p className="mt-3">
              The content, design, and organization of this website are the property of Highland Park Pest Control. You
              may not reproduce, republish, or distribute website content for commercial purposes without our prior
              written consent.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Limitation of Liability</h2>
            <p className="mt-3">
              To the fullest extent permitted by law, Highland Park Pest Control is not liable for any indirect,
              incidental, or consequential damages arising from the use of, or inability to use, this website or from
              reliance on any information contained on it.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Governing Law</h2>
            <p className="mt-3">
              These Terms and Conditions are governed by the laws of the State of California and applicable federal law.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Contact</h2>
            <p className="mt-3">
              Questions about these terms? Call us at {BUSINESS.phoneDisplay} or write to us at {BUSINESS.address.full}.
            </p>
          </div>
          <p className="text-sm text-navy-300">Effective date: December 2026</p>
          <div className="pt-4">
            <CallButton text={`Call ${BUSINESS.phoneDisplay}`} />
          </div>
        </div>
      </section>
    </>
  );
}
