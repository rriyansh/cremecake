import Legal from "@/components/Legal";
import { SITE, pageMeta } from "@/lib/site";

export const metadata = pageMeta("Privacy Policy", "How CRÈME Coffee & Bakery collects, uses and protects personal data, in line with India's Digital Personal Data Protection Act, 2023.", "/privacy-policy");

export default function Privacy() {
  return (
    <Legal
      title="Privacy Policy"
      updated="1 January 2026"
      intro={`${SITE.name} ("we", "us") respects your privacy. This policy explains what personal data we collect through this website, why, and the rights you have under India's Digital Personal Data Protection Act, 2023 (DPDPA).`}
      sections={[
        { title: "Data we collect", body: ["Reservation and contact inquiries: your name, phone number, email address, preferred date, time, party size and any notes you provide.", "Website analytics: anonymous technical data such as pages viewed, device type, browser and approximate region. We do not use this to identify you."] },
        { title: "Why we use it", body: ["We use inquiry data only to respond to you, confirm bookings and serve you at the cafe. We use analytics data to keep the website fast and useful."] },
        { title: "Consent and legal basis", body: ["We process personal data with your consent, given when you submit a form, or for limited legitimate uses permitted by the DPDPA. You may withdraw consent at any time by emailing us."] },
        { title: "Sharing", body: ["We do not sell personal data. We share it only with service providers who help run the website (such as hosting and analytics) under confidentiality obligations, or where law requires."] },
        { title: "Retention and security", body: ["We keep inquiry data only as long as needed to handle your request and meet legal obligations, then delete it. We use reasonable safeguards, though no online service is completely secure."] },
        { title: "Your rights", body: ["Under the DPDPA you may request access to your personal data, ask for correction or erasure, nominate another person to exercise your rights, and raise a grievance with us."] },
        { title: "Children", body: ["This website is not directed at children under 18. We do not knowingly collect their data without verifiable parental consent."] },
        { title: "Cookies", body: ["We use only essential cookies and privacy-respecting analytics. You can block cookies in your browser settings."] },
        { title: "Contact", body: [`Email ${SITE.email}, call ${SITE.phone}, or write to ${SITE.address}. We will post any policy update with a revised date above.`] },
      ]}
    />
  );
}
