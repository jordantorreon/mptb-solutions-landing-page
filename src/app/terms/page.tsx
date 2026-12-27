import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms & Conditions — ${site.name}`,
  description: `Terms for buying from ${site.name} and for using One Punch and One Patrol on the web and mobile.`,
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="December 27, 2026"
      intro={`These Terms & Conditions govern your use of the ${site.name} website, any purchase of products from us, and your use of our software products: One Punch (HR, timekeeping and payroll) and One Patrol (guard tour and incident reporting), including their web and mobile apps. By placing an order, opening an account or using the apps, you agree to these terms.`}
      sections={[
        {
          heading: "About us",
          paragraphs: [
            `${site.name} is an online retailer based in ${site.address}. We sell biometric devices, CCTV cameras and security systems, networking devices and equipment, and our own software and SaaS products, including One Punch and One Patrol.`,
          ],
        },
        {
          heading: "Products and pricing",
          bullets: [
            "Product descriptions, images and specifications are provided as accurately as possible. Actual products may vary slightly in appearance.",
            "All prices are in Philippine Pesos (PHP). Quoted prices are valid for the period stated in the quotation.",
            "We reserve the right to correct pricing errors and to decline or cancel orders affected by such errors, with a full refund of any amount paid.",
            "Product availability is subject to stock. If an item becomes unavailable after you pay, we will offer a replacement or a full refund.",
          ],
        },
        {
          heading: "Orders",
          bullets: [
            "An order is confirmed only after we send you an order confirmation and receive full payment.",
            "Please make sure your contact details and delivery address are correct. We are not responsible for delays caused by incorrect information.",
          ],
        },
        {
          heading: "Payment",
          paragraphs: [
            "Payments are processed securely online through our third-party payment partner. We do not store your card or e-wallet details on our servers. Your order is processed once payment is successfully completed.",
          ],
        },
        {
          heading: "Shipping and delivery",
          bullets: [
            "Hardware products are shipped to the delivery address you provide. Shipping fees and estimated delivery times are given in your quotation or order confirmation.",
            "Delivery times are estimates and may be affected by courier delays, weather or other events outside our control.",
            "Please inspect your items upon delivery and report any damage or missing items within 48 hours of receipt.",
          ],
        },
        {
          heading: "Software and SaaS products",
          bullets: [
            "Software licenses and SaaS subscriptions are delivered digitally. Access details are sent to the email address on your order.",
            "Licenses are for your own business use and may not be resold, shared or transferred without our written consent.",
            "Each plan has its own features and limits, such as the number of employees or storage. These are shown when you subscribe.",
            "If you turn on automatic renewal, you authorize us to charge your saved payment method each billing period until you turn it off. Otherwise, you pay for each new period yourself.",
            "You may cancel at any time. Your plan stays active until the end of the period you have paid for.",
          ],
        },
        {
          heading: "One Punch and One Patrol accounts",
          paragraphs: [
            "One Punch and One Patrol are offered to businesses and organizations. The company that subscribes is our customer. Its employees, guards, supervisors and clients use the products through access the company gives them.",
            "If your company accepted separate terms inside the product or signed an agreement with us, those apply first wherever they differ from this page.",
          ],
          bullets: [
            "The person who opens an account for a company confirms that they are authorized to do so.",
            "The company decides who has access, what each role can do and which features are on. It must remove access for people who leave.",
            "Keep your password private and do not let anyone else use your account. Tell your company or us right away if you think someone has.",
          ],
        },
        {
          heading: "Using One Punch",
          paragraphs: [
            "One Punch provides tools for employee records, attendance, schedules, requests and approvals, payroll and reports. The features available depend on the company's plan and settings.",
          ],
          bullets: [
            "Mobile clock-in: the company sets the rules for each work site. You may need to be within the site's area, scan its QR code, tap its NFC tag or take a selfie. Clocking in or out needs an internet connection and counts only once the app confirms it.",
            "Requests: leave, overtime, official business and pass slip requests are decided by the company's approvers, not by us. Submitting a request does not mean it is approved.",
            "Payroll: pay, deductions, contributions and taxes are computed from the records and settings the company enters. The company must review time records, payroll, payslips and government reports before releasing or filing them.",
            "Labor and tax compliance: the company is the employer and is responsible for following labor, tax, SSS, PhilHealth and Pag-IBIG rules, and for keeping its rates and tables up to date. We do not pay employees, remit contributions or file returns for it.",
            "Default settings, computations and help content are general information, not legal, tax or accounting advice.",
            "If your attendance, request or payslip looks wrong, please contact your employer. It controls those records and can correct them.",
          ],
        },
        {
          heading: "Using One Patrol",
          paragraphs: [
            "One Patrol provides tools for patrol rounds, checkpoint check-ins, incident reports and supervisor review. The features available depend on the company's plan and settings.",
          ],
          bullets: [
            "One Patrol is not an emergency service. Sending an incident report does not contact the police, fire department or medical help. In an emergency, call 911 or your local emergency hotline first, then follow your company's procedures.",
            "Checkpoint check-ins: you must be physically at the checkpoint and verify it the way your company requires, such as by NFC tag, QR code or location, with a photo taken at that time.",
            "Incident reports: report truthfully, and take only the photos needed for the report. Respect the privacy of people who may appear in them.",
            "Working offline: check-ins and incident reports saved without signal stay on the phone until they upload. Supervisors cannot see them before then. They upload only when the same guard is signed in, so do not uninstall the app or clear its data while items are waiting.",
            "Uploaded records are checked by the system. A check-in may be rejected or flagged for review by a supervisor. A flag is not proof of wrongdoing, and the company should review the facts before acting on it.",
            "Tags and QR codes: only authorized users may set up, replace or erase checkpoint tags. The company is responsible for placing them, keeping them in working order and setting correct patrol schedules.",
            "One Patrol records patrol activity. It does not provide guards, monitor a site for the company, or guarantee that incidents will be prevented or noticed.",
          ],
        },
        {
          heading: "Mobile apps",
          bullets: [
            "You may install the apps on a phone you own or are allowed to use, only for work with a company that uses our products.",
            "Some features need location, camera or NFC access, and a phone that supports them. If you turn these off, you may not be able to clock in or check in. Our Privacy Policy, available at /privacy, explains how each is used.",
            "GPS accuracy, signal, battery and phone settings can affect clock-ins and check-ins. If one does not go through, tell your supervisor or HR so it can be recorded another way.",
            "Mobile data charges from your network provider may apply.",
            "Keep the apps updated. Older versions may stop working.",
            "If you download an app from the App Store or Google Play, that store's own terms also apply. We, not Apple or Google, are responsible for the apps and their support.",
          ],
        },
        {
          heading: "Acceptable use",
          paragraphs: ["When using our products, you must not:"],
          bullets: [
            "Clock in, check in or sign in for another person, or let someone do it for you.",
            "Fake your location, time, photos or identity, or use a mock location app.",
            "Copy, move, alter or damage a work site's or checkpoint's QR codes or NFC tags without permission.",
            "Submit false requests, records or incident reports.",
            "View, copy or share other people's information without permission.",
            "Bypass security or plan limits, reverse engineer the products, upload harmful code or disrupt the service.",
            "Resell the products or give access to people outside the company, except its own clients through the client features we provide.",
            "Use the products for anything unlawful.",
          ],
        },
        {
          heading: "Company data and privacy",
          paragraphs: [
            "The company owns the records it keeps in One Punch and One Patrol, and allows us to host, process and back them up to provide the service. We own the software, design and documentation.",
            "The company is responsible for the accuracy of its records, for having a lawful basis to collect them, and for informing its people and getting their consent where the law requires it. This includes biometrics, selfies, photos and location. Our Privacy Policy, available at /privacy, explains how we handle personal information.",
          ],
        },
        {
          heading: "Non-payment, suspension and closing an account",
          bullets: [
            "If a subscription period ends unpaid, a grace period may apply. After it, the account becomes read-only: the owner and administrators can still view and export records, but other users lose access and no changes can be made.",
            "An account that stays unpaid may be suspended, and its data may later be deleted after we give notice. The dates that apply are shown on the account's Billing page.",
            "We may suspend or end access if these terms are seriously broken, if the products are used unlawfully, or if the use puts the service or other customers at risk.",
            "The company should export the records it needs before its account is closed. Before the data is deleted, it may also ask us for a copy of its records in an open format, such as CSV, at no charge.",
            "Records the law requires to be kept may be archived after an account is closed.",
          ],
        },
        {
          heading: "Availability and support",
          paragraphs: [
            "We work to keep One Punch and One Patrol available, but we do not guarantee that they will always be uninterrupted or error-free. Maintenance, internet or power outages, device problems and third-party services may affect them. Notifications and alerts may be delayed or not delivered, so do not rely on them alone for urgent matters.",
            "We may improve, change or retire features. We will not materially reduce the core features of a paid plan during a period already paid for.",
          ],
        },
        {
          heading: "Warranty",
          paragraphs: [
            "Hardware products are covered by the manufacturer's or supplier's warranty. The warranty period is shown in your quotation or on the product documentation. Warranty does not cover damage from misuse, accidents, unauthorized repairs, power surges or normal wear and tear.",
          ],
        },
        {
          heading: "Returns and refunds",
          paragraphs: [
            "Returns, replacements and refunds are handled according to our Refund & Return Policy, available at /refund-policy.",
          ],
        },
        {
          heading: "Limitation of liability",
          paragraphs: [
            `To the extent allowed by law, ${site.name}'s total liability for any claim related to a product is limited to the amount you paid for that product. For One Punch and One Patrol subscriptions, the limit is the fees paid in the 12 months before the event that led to the claim. We are not liable for indirect or consequential losses.`,
            "To the extent allowed by law, we are not liable for losses that result from a company's settings, from records entered or approved by its users, or from decisions it makes about its people using our products. Nothing in these terms limits liability that the law does not allow us to limit.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            "These terms are governed by the laws of the Republic of the Philippines, including the Consumer Act of the Philippines (RA 7394).",
          ],
        },
        {
          heading: "Changes to these terms",
          paragraphs: [
            "We may update these terms from time to time. The version posted on this page applies to orders placed after the date shown above.",
            "For One Punch and One Patrol, we will give notice of important changes in the product or by email. Continuing to use the products after a change takes effect means you accept it.",
          ],
        },
        {
          heading: "Contact us",
          paragraphs: [`Questions about these terms? Email ${site.email} or call ${site.phone}.`],
        },
      ]}
    />
  );
}
