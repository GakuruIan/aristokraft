import type { Metadata } from "next";
import PolicyNavigation from "./policy-navigation";

export const metadata: Metadata = {
  title: "Privacy Policy | Footprint",
  description: "How Footprint handles construction enquiries, project photographs and information shared through WhatsApp, email and Google Maps.",
};

const sections = [
  {
    id: "requesting-a-quote",
    title: "Requesting a quote",
    content: (
      <>
        <p>
          The form builds a draft in your browser using your town or county, chosen service
          and project description. The website does not save your draft in a database.
          Please leave out exact access instructions, ID numbers and financial information.
        </p>
        <p>
          Choosing WhatsApp puts the draft in a link sent to WhatsApp, even if you close the
          chat without sending the message. The link may remain in your browser history.
          Choosing email passes the draft to your email app. You can also call us
          on <a href="tel:+254714096160">+254 714 096 160</a>.
        </p>
        <p>
          When you send an enquiry, we use your contact details, message and any attachments
          to reply, prepare a quote and discuss your project. Messages and files may remain
          in the relevant email or messaging account. Only send files you have permission to share.
        </p>
      </>
    ),
  },
  {
    id: "browsing",
    title: "Browsing the website",
    content: (
      <>
        <p>
          Our hosting provider may process your IP address, browser information, requested
          pages and request times to deliver and protect the website. The website itself
          does not set advertising cookies or run third-party analytics.
        </p>
        <p>
          When the office map loads, your browser connects to Google Maps. Google receives
          technical information such as your IP address and may use cookies. Google, WhatsApp
          and your email provider may process data outside Kenya under their own policies.
          See the <a href="https://policies.google.com/privacy">Google privacy policy</a> and
          the <a href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp privacy policy</a>.
        </p>
      </>
    ),
  },
  {
    id: "photographs",
    title: "Project photographs",
    content: (
      <p>
        Visitors can view and download published project photos. If a photo identifies you
        or shows private details of your property, contact us with the page link so we can
        review your concern.
      </p>
    ),
  },
  {
    id: "retention",
    title: "Data retention",
    content: (
      <p>
        How long we need your messages depends on the enquiry, any project that follows
        and applicable record-keeping obligations. Ask us about a specific record using the email below. External services have their own
        retention periods.
      </p>
    ),
  },
  {
    id: "your-choices",
    title: "Your rights and choices",
    content: (
      <p>
        To ask about your information, request access, correction or deletion, or object
        to its use, email <a href="mailto:footprintholdings2@gmail.com">footprintholdings2@gmail.com</a>.
        We may need to confirm your identity before responding. You can also contact
        Kenya’s <a href="https://odpc.go.ke/rights-of-a-data-subject/">Office of the Data Protection Commissioner</a>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className="text-primary">
      <header id="privacy-banner" className="bg-primary text-white">
        <div className="mx-auto w-[92%] max-w-6xl pt-32 pb-14 lg:pt-40 lg:pb-20">
          <h1 className="text-5xl leading-tight font-medium tracking-tight md:text-6xl lg:text-7xl">
            Privacy <span className="text-secondary">policy</span>
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-white/90">
            Footprint Aristokraft Holdings Ltd operates this website. This policy explains
            what happens when you browse our work, ask for a quote or contact us about a project.
          </p>
        </div>
      </header>
      <div className="mx-auto w-[92%] max-w-6xl pb-16 lg:grid lg:grid-cols-[18rem_1fr] lg:items-start lg:gap-20 lg:pt-20 lg:pb-0">
        <PolicyNavigation sections={sections.map(({ id, title }) => ({ id, title }))} />
        <div className="min-w-0 max-w-3xl divide-y divide-primary/15 max-lg:mx-auto lg:pb-20">
          {sections.map(({ id, title, content }) => (
            <section key={id} id={id} aria-labelledby={id + "-heading"}
              className="scroll-mt-36 py-9 last:pb-0 lg:scroll-mt-28 lg:py-11 lg:first:pt-0">
              <h2 id={id + "-heading"} className="text-2xl font-medium tracking-tight text-balance md:text-3xl">
                {title}
              </h2>
              <div className="mt-5 space-y-4 leading-7 wrap-anywhere text-neutral-700 [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4">
                {content}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
