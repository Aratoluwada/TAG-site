import { PageLink } from "@/components/page-link";

import { BrandLogo } from "@/components/brand-logo";
import { contact, emailHref, whatsappHref } from "@/data/contact";
import { navigation } from "@/data/navigation";

const link = "underline-offset-4 hover:underline";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background-secondary">
      <div className="page-shell">
        <div className="grid gap-12 py-14 sm:py-20 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <BrandLogo size="footer" />
            <p className="mt-6 max-w-sm text-base leading-7 text-text-secondary">
              TAG Studio builds websites and web platforms for schools, churches, businesses and people.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <p className="eyebrow">Pages</p>
            <ul className="mt-5 space-y-3 text-text-primary">
              {navigation.map((item) => (
                <li key={item.href}><PageLink className={link} href={item.href}>{item.label}</PageLink></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow">Talk to us</p>
            <ul className="mt-5 space-y-3 text-text-primary">
              <li><a className={link} href={whatsappHref} rel="noopener noreferrer" target="_blank">WhatsApp</a></li>
              <li><a className={link} href={emailHref}>Email</a></li>
              <li><a className={link} href={contact.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-border py-6 text-sm text-text-secondary sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} TAG Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <PageLink className={link} href="/privacy">Privacy</PageLink>
            <PageLink className={link} href="/terms">Terms</PageLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
