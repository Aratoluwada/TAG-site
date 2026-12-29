import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/legal-page";
import { contact } from "@/data/contact";

export const metadata: Metadata = { title: "Privacy policy", description: "What TAG Studio collects through this website, why, and how to have it removed." };

const sections = [
  {
    heading: "What we collect",
    body: [
      "When you use the contact form, we receive what you type into it: your name, email address, organization if you add one, the services you pick, and your message.",
      "We do not ask you to create an account, and we do not add analytics or advertising trackers to this site.",
    ],
  },
  { heading: "Why we collect it", body: ["We use your details to read your enquiry, reply to you, and plan the work if we go ahead together. We do not sell them or use them for unrelated marketing."] },
  {
    heading: "Who handles it",
    body: [
      "The form is delivered to our email inbox by Resend, an email service. Our website host and email provider also process data as part of running those services, including basic technical logs such as IP addresses.",
      "Our heading font loads from Fontshare, so your browser connects to their servers when you open the site.",
      "If you contact us on WhatsApp or LinkedIn, their own privacy policies apply to that conversation.",
    ],
  },
  { heading: "How long we keep it", body: ["We keep enquiries for as long as we need them to reply, work with you, or meet a legal duty. You can ask us to delete yours sooner."] },
  { heading: "Your choices", body: [`You can ask to see, correct or delete the details we hold about you. Data protection law where you live, such as the Nigeria Data Protection Act, may give you further rights. Write to ${contact.email}.`] },
];

export default function PrivacyPage() {
  return <LegalPage id="privacy-title" sections={sections} title={["Privacy", "policy."]} updated="29 December 2026" />;
}
