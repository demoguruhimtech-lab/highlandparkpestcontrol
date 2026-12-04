import { BUSINESS } from '@/data/business';
import { PageHero, CallButton } from '@/components/Layout';
import { useSeo, breadcrumbJsonLd } from '@/lib/seo';

export default function PrivacyPolicy() {
  useSeo({
    title: 'Privacy Policy | Highland Park Pest Control',
    description:
      'Privacy Policy for Highland Park Pest Control. Learn how we handle information when you visit our website or call us.',
    path: '/privacy-policy',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ]),
  });

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        body="How Highland Park Pest Control handles information when you use this website or contact us by phone."
        breadcrumb={[{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy-policy' }]}
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site max-w-3xl space-y-8 text-base leading-relaxed text-navy-400">
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Overview</h2>
            <p className="mt-3">
              This Privacy Policy describes how Highland Park Pest Control ("we", "us", "our") handles information in
              connection with this website. We keep things simple: this website does not include contact forms, booking
              forms, or account registration, and we do not collect information through the website itself.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Information We Do Not Collect</h2>
            <p className="mt-3">
              Because this website offers phone calls as the only method of contact, we do not collect names, email
              addresses, phone numbers, payment details, or any other personal information through this website. There
              are no forms on this site, and we do not ask you to create an account.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Automatic Data</h2>
            <p className="mt-3">
              Like most websites, our hosting provider may automatically log standard technical information such as your
              browser type, device type, pages visited, and the date and time of your visit. This information is used
              only to maintain and improve the website and is not used to personally identify you.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Cookies</h2>
            <p className="mt-3">
              This website does not use tracking cookies or advertising cookies of its own. Embedded content, such as
              the Google Maps display on our Contact page, is provided by third parties and may be subject to their own
              privacy policies. We encourage you to review Google's privacy policy for details on how Google handles
              data when maps are displayed.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Phone Calls</h2>
            <p className="mt-3">
              When you call us at {BUSINESS.phoneDisplay}, we may ask for details about your property and pest concern
              in order to determine the appropriate service and confirm availability. Any information you share by
              phone is used solely to provide pest control services and is handled in accordance with applicable law.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Third-Party Links</h2>
            <p className="mt-3">
              This website links to third-party properties, including our Google Maps listing. We are not responsible
              for the content or privacy practices of third-party sites.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Changes to This Policy</h2>
            <p className="mt-3">
              We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated
              effective date.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-700">Contact</h2>
            <p className="mt-3">
              Questions about this policy? Call us at {BUSINESS.phoneDisplay} or write to us at {BUSINESS.address.full}.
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
