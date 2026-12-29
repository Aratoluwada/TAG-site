import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/legal-page";
import { contact } from "@/data/contact";

export const metadata: Metadata = { title: "Terms of service", description: "The terms for using the TAG Studio website." };

const sections = [
  { heading: "Using this site", body: ["You are welcome to browse this site and contact us through it. Please do not misuse it, try to break it, or send unlawful or harmful content through the form."] },
  { heading: "Enquiries and projects", body: ["Sending an enquiry does not create a contract. The scope, price, timeline and ownership for any project are set out in a separate written agreement between us."] },
  { heading: "Our content", body: ["The TAG name, logo, text and design of this site belong to TAG Studio. Project names, logos and images shown in our work belong to their respective owners."] },
  { heading: "Links to other sites", body: ["We link to live projects and other services. We do not control sites run by other people and are not responsible for their content."] },
  { heading: "Accuracy", body: ["We try to keep this site correct and available, but we cannot promise it will always be free of errors or interruptions."] },
  { heading: "Changes and questions", body: [`We may update these terms, and the date at the top shows the latest version. Questions can go to ${contact.email}.`] },
];

export default function TermsPage() {
  return <LegalPage id="terms-title" sections={sections} title={["Terms of", "service."]} updated="29 December 2026" />;
}
