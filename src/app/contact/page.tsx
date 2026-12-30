import { ContactPageContent } from "@/components/LocalizedChrome";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/config/site";

export const metadata = buildMetadata({
  title: `Contact & Report a Fee Update`,
  description: `Contact ${SITE_CONFIG.name} to report an official marketplace fee change, request a new calculator, or ask a question.`,
  path: "/contact/",
});

export default function ContactPage() {
  return <ContactPageContent />;
}
