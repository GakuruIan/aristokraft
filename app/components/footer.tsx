import { Mail, MapPin, MessageCircle, Phone } from "lucide";
import Link from "next/link";
import Icon from "./lucide-icon";
import { navigationLinks, whatsapp } from "./navigation-links";

export default function Footer() {
  return (
    <footer className="mt-auto bg-white bg-linear-to-r from-white to-footer">
      <div className="text-stone-700 [&_a:hover]:text-primary [&_a:hover]:underline [&_a]:underline-offset-4">
        <div className="isolate pt-9 sm:pt-12 md:pt-16 lg:pt-20">
          <div className="mx-auto grid w-[92%] max-w-6xl grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-9 lg:grid-cols-[2fr_1fr_minmax(17rem,1fr)]">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/" className="inline-block text-primary font-heading text-2xl text-balance leading-8 font-semibold tracking-tight">
                Footprint Aristokraft Holdings Ltd
              </Link>
              <p className="mt-3 sm:mt-6 sm:max-w-sm leading-7">
                We’re a privately owned construction company. We build and renovate homes and commercial spaces, fit out interiors, and manage and supervise construction projects.
              </p>
              <p className="mt-3 font-semibold sm:mt-6 text-primary">Building Excellence, Delivering Trust.</p>
            </div>
            <nav aria-labelledby="footer-company">
              <h2 id="footer-company" className="mb-3 text-xs sm:mb-6 font-medium tracking-[0.08em] text-primary uppercase lg:mt-2">Company</h2>
              <ul className="grid gap-3 max-sm:[&_a]:inline-flex max-sm:[&_a]:min-h-8 max-sm:[&_a]:items-center">
                {navigationLinks.map(([label, href]) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
                <li><Link href="/privacy">Privacy Policy</Link></li>
              </ul>
            </nav>
            <div>
              <h2 className="mb-3 text-xs sm:mb-6 font-medium tracking-[0.08em] text-primary uppercase lg:mt-2">Stay In Touch</h2>
              <address className="flex flex-col items-start gap-3 not-italic max-sm:[&_a]:min-h-8 max-sm:[&_a]:gap-2 [&_svg]:shrink-0 [&_svg]:text-primary">
                <a href="tel:+254714096160" className="flex items-center gap-3">
                  <Icon icon={Phone} size={19} />
                  +254 714 096 160
                </a>
                <a href="mailto:footprintholdings2@gmail.com" className="flex max-w-full items-center gap-3">
                  <Icon icon={Mail} size={19} />
                  <span className="wrap-anywhere">footprintholdings2@gmail.com</span>
                </a>
                <a href={`${whatsapp}?text=Hello%20Footprint%20Aristokraft%20Holdings%20Ltd.%20I%20would%20like%20to%20enquire%20about%20your%20construction%20services.`} className="flex items-center gap-3">
                  <Icon icon={MessageCircle} size={19} />
                  WhatsApp
                </a>
                <p className="flex items-start gap-3 leading-6 max-sm:gap-2">
                  <span className="mt-0.5"><Icon icon={MapPin} size={19} /></span>
                  <span>Munyaka Building, 1st Floor, Room No. 12<br />Toll Beach Lane, Ruru</span>
                </p>
              </address>
            </div>
          </div>
          <div className="grid max-lg:mt-7">
            <div aria-hidden="true" className="pointer-events-none col-start-1 row-start-2 lg:row-start-1 -z-10 flex min-w-0 justify-center self-start overflow-clip font-heading text-[20vw] leading-[0.8] font-medium tracking-tighter whitespace-nowrap text-neutral-400/35 select-none">
              <span className="translate-y-[12%]">Footprint</span>
            </div>
            <p className="col-start-1 row-start-1 mx-auto lg:mt-10 w-[92%] max-w-6xl self-start border-t border-stone-400/50 py-5 lg:py-6 text-center text-sm text-balance">
              Copyright © 2026 Footprint Aristokraft Holdings Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
