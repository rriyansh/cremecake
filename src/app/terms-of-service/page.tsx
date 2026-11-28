import Legal from "@/components/Legal";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta("Terms of Service", "Terms governing use of the CRÈME Coffee & Bakery website, menu pricing, reservations and intellectual property.", "/terms-of-service");

export default function Terms() {
  return (
    <Legal
      title="Terms of Service"
      updated="1 January 2026"
      intro={`By using the ${SITE.name} website you agree to these terms. If you disagree, please do not use the site.`}
      sections={[
        { title: "Website use", body: ["You may browse this site for personal, non-commercial purposes. You agree not to misuse it, attempt unauthorised access, or submit false or harmful content."] },
        { title: "Menu and pricing", body: ["Menu items and prices are shown in Indian rupees (₹) and may change without notice. Availability varies daily. Images are illustrative. Please tell our team about allergies; we cannot guarantee that any item is free from traces of nuts, gluten, dairy or other allergens."] },
        { title: "Reservations", body: ["Reservation forms are inquiries, not confirmed bookings, until we confirm by phone or email. We may hold tables for 15 minutes past the booked time and may decline or reschedule requests during peak periods or private events."] },
        { title: "Intellectual property", body: ["The CRÈME name, logo, text, photography and design are owned by or licensed to us. You may not copy, reproduce or use them commercially without written permission."] },
        { title: "Disclaimer and liability", body: ["The site is provided as is. To the extent permitted by law, we are not liable for indirect or consequential loss arising from its use. Nothing here limits your statutory consumer rights."] },
        { title: "Third-party links", body: ["Links to services such as Google Maps are provided for convenience. We are not responsible for their content or practices."] },
        { title: "Governing law", body: ["These terms are governed by the laws of India. Courts at Mathura, Uttar Pradesh have jurisdiction, subject to applicable law."] },
        { title: "Contact", body: [`Questions? Email ${SITE.email} or call ${SITE.phone}.`] },
      ]}
    />
  );
}
