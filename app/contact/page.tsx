import type { Metadata } from "next";
import ActionLink from "../components/action-link";
import FaqSection from "../components/faq-section";
import PageBanner from "../components/page-banner";
import { sectionHeading } from "../components/typography";
import { services } from "../services/data";
import { whatsapp } from "../components/navigation-links";
import QuoteDraft from "./quote-draft";

const title = "Contact AristoKraft | Request a Construction Quote in Kenya";
const description =
  "Contact AristoKraft by phone, email or WhatsApp for a construction quote in Kenya. Discuss a new build, renovation, interior fit-out or site supervision.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "AristoKraft", locale: "en_KE" },
  twitter: { card: "summary", title, description },
};

const call = "tel:+254714096160";
const email = "footprintholdings2@gmail.com";
const office = encodeURIComponent("Munyaka Building, Toll Beach Lane, Ruiru, Kenya");

export default function Contact() {
  return (
    <main className="text-primary">
      <PageBanner
        id="contact-banner"
        image="/masonry-wall-quality-inspection.webp"
        imageAlt="Site inspector using a spirit level to check the alignment of a masonry wall"
        heading="Contact"
        highlight="AristoKraft"
        edgeColor="bg-white"
        introduction="Planning a new build or a renovation in Kenya? Tell us where your site is and what you’d like to build or change."
      >
        <ActionLink href={whatsapp}>Chat on WhatsApp</ActionLink>
        <ActionLink href={call} variant="glass">Call us</ActionLink>
      </PageBanner>

      <section aria-labelledby="contact-heading" className="mx-auto w-[92%] max-w-6xl py-14 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[9fr_13fr] lg:gap-14">
          <div>
            <h2 id="contact-heading" className={sectionHeading}>Get in touch</h2>
            <p className="mt-5 leading-7">
              Call us to talk through your plans. If you have drawings, site photos or a bill of quantities, you can share them by email or WhatsApp.
            </p>
            <div id="office" className="mt-5 scroll-mt-20">
              <iframe
                title="Map of Munyaka Building, Toll Beach Lane, Ruiru"
                src={`https://www.google.com/maps?q=${office}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[3/2] min-h-56 w-full rounded-2xl border-0 bg-primary/10 sm:max-h-80"
              />
              <h3 className="mt-5 font-semibold">Our office</h3>
              <address className="mt-1 leading-7 not-italic">
                Munyaka Building, 1st Floor, Room No. 12, Toll Beach Lane, Ruiru
              </address>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${office}`}
                target="_blank" rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                Get directions
              </a>
            </div>
          </div>
          <QuoteDraft services={services.map(({ name }) => name)} email={email} whatsapp={whatsapp} />
        </div>
      </section>

      <div className="bg-surface-soft">
        <div className="mx-auto w-[92%] max-w-6xl py-14 lg:py-20">
          <FaqSection />
        </div>
      </div>
      <section aria-labelledby="call-heading" className="bg-secondary">
        <div className="mx-auto flex w-[92%] max-w-6xl flex-wrap items-center justify-between gap-6 py-10 lg:py-12">
          <h2 id="call-heading" className="text-2xl font-medium tracking-tight text-balance sm:text-3xl">Prefer to talk through your project?</h2>
          <ActionLink href={call} variant="white">Call +254 714 096 160</ActionLink>
        </div>
      </section>
    </main>
  );
}
