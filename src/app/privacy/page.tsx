import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${site.name}`,
  description: `How ${site.name} collects, uses and protects personal information on our website and in One Punch and One Patrol.`,
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 26, 2026"
      intro={`${site.name} respects your privacy. This policy explains what personal information we collect, how we use it, and your rights under the Data Privacy Act of 2012 (Republic Act No. 10173). It covers this website, orders placed with us, and our software products: One Punch (HR, timekeeping and payroll) and One Patrol (guard tour and incident reporting), including their web and mobile apps.`}
      sections={[
        {
          heading: "Our role and your employer's role",
          paragraphs: [
            "For website visitors, buyers and the people who open and manage a One Punch or One Patrol account, we decide how personal information is used and are the personal information controller.",
            "For employee, guard, applicant and client records kept in One Punch or One Patrol, the company that uses the product is the controller. We process those records for that company, on its instructions. The company decides which features are on, who can see the records and how long they are needed, and is responsible for informing its people and obtaining consent where the law requires it.",
          ],
        },
        {
          heading: "Information from our website and orders",
          bullets: [
            "Contact details you give us: name, email address, phone number and company name.",
            "Order details: products ordered, delivery address and billing information.",
            "Messages you send through our contact form, email or phone.",
            "Payment confirmations from our payment partner. We do not receive or store your full card or e-wallet details.",
          ],
        },
        {
          heading: "Account information for One Punch and One Patrol",
          bullets: [
            "Sign-in and profile details: name, email address, company, role and permissions.",
            "Subscription details: plan, billing history and payment status.",
            "Security and audit records: sign-ins, actions taken in the account, IP address and browser or device type.",
          ],
        },
        {
          heading: "Information processed in One Punch",
          paragraphs: ["Depending on the features a company uses, One Punch may process:"],
          bullets: [
            "Employee records: contact details, date of birth, gender, civil status, blood type, profile photo, dependents, education, work history, licenses and documents.",
            "Government and payroll details: SSS, PhilHealth, Pag-IBIG and TIN numbers, bank account, salary, deductions, loans and payslips.",
            "Attendance: time in and out, schedules, and requests such as leave, overtime, official business and pass slips, with their attachments.",
            "Mobile clock-in: your location and its accuracy, a selfie if your company requires one, the work site's QR code or NFC tag, a random ID for the app installation, your phone's platform and IP address, and whether a mock location was detected.",
            "Biometric devices: device user IDs, punches, and fingerprint or face templates synced from the company's devices.",
            "Other HR records: job applications, interviews, training, performance and disciplinary records.",
            "Client records: contact details and portal activity of a company's own clients.",
          ],
        },
        {
          heading: "Information processed in One Patrol",
          paragraphs: ["Depending on the features a company uses, One Patrol may process:"],
          bullets: [
            "Guard details: name, position, work email and mobile number, received from the company's One Punch HR records.",
            "Patrol activity: assigned shifts and checkpoints, rounds, check-in times, area condition, notes, and missed or late checkpoints.",
            "Proof of presence: NFC tag taps, QR code scans, and location and its accuracy at building entrances and checkpoints.",
            "Photos: checkpoint and incident photos, which may be marked with the guard's name, date, time and location. Other people may appear in them.",
            "Incident reports: type, description, place, location if available, photos and status history.",
            "Device and integrity checks: a random ID for the app installation, whether the phone can read NFC, and flags for review such as a mock location, an unlikely jump in location or a reused photo.",
          ],
        },
        {
          heading: "Mobile app permissions",
          paragraphs: [
            "Our mobile apps ask for these permissions. You can turn them off in your phone's settings, but check-ins that need them may not work.",
          ],
          bullets: [
            "Location: used while the app is open, to confirm you are at your work site or checkpoint and to record where an incident was reported. We do not track your location in the background.",
            "Camera: used to take clock-in selfies, checkpoint photos and incident photos, and to scan QR codes. The apps do not record audio.",
            "NFC: used to read the tag at a work site or checkpoint and, for authorized One Patrol users, to set up tags.",
            "Photos and files: used only when you choose a file or photo to attach.",
            "Offline storage: One Patrol keeps check-ins, incident reports and photos on the phone when there is no signal, then uploads them once it reconnects, which may happen in the background.",
          ],
        },
        {
          heading: "Biometric and other sensitive information",
          paragraphs: [
            "Fingerprint and face templates, government ID numbers and some HR records are sensitive personal information. We store biometric templates and move them between a company's devices only as that company instructs, and we do not use them for any other purpose.",
            "Clock-in selfies and patrol photos are kept as evidence for the company's authorized staff to review. We do not use them for facial recognition.",
          ],
        },
        {
          heading: "How we use information",
          bullets: [
            "To prepare quotations, and process and deliver your orders.",
            "To activate software licenses and SaaS accounts, and manage subscriptions.",
            "To provide One Punch: employee records, timekeeping, approvals, payroll, government contributions and reports.",
            "To provide One Patrol: patrol schedules, checkpoint verification, incident handling, supervisor alerts and reports.",
            "To keep our products secure, and to detect false check-ins and misuse.",
            "To provide warranty, support and after-sales assistance.",
            "To reply to your questions and send order, account and service updates.",
            "To meet our legal, tax and accounting obligations.",
          ],
        },
        {
          heading: "Sharing information",
          paragraphs: ["We do not sell personal information. We share it only as needed with:"],
          bullets: [
            "The company that manages your One Punch or One Patrol account, including its authorized HR staff, approvers and supervisors.",
            "That company's own clients, when it gives them access to records through the client portal.",
            "Payment processors, such as PayMongo, to handle payments securely.",
            "Service providers that run our products, such as cloud hosting, file storage, email delivery and Google Sign-In. They may store or process information outside the Philippines.",
            "Couriers, to deliver your products.",
            "Manufacturers or suppliers, when processing a warranty claim.",
            "Government authorities, when required by law.",
          ],
        },
        {
          heading: "Data security",
          paragraphs: [
            "We use reasonable organizational, physical and technical measures to protect information, including access controls based on role, encryption in transit, separation of each company's data and audit logs. When our support staff need to sign in to a customer's account to help, the access is time-limited and recorded.",
            "If a personal data breach affects you or a company that uses our products, we will give the notices the law requires.",
          ],
        },
        {
          heading: "Retention and deletion",
          paragraphs: [
            "We keep website, order and account information only as long as needed for the purposes above or as required by law.",
            "One Punch and One Patrol records are kept while the company's account is active, unless the company removes them sooner. After an account is closed, they are deleted following notice to the company, except records that must be kept by law or for a pending dispute or investigation.",
            `An account owner can ask us to delete an account or a company's data by emailing ${site.email}. If you are an employee or guard, please send your request to your employer first, because it controls your records. Uninstalling a mobile app does not delete records already sent to your company's account.`,
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "Under the Data Privacy Act, you have the right to be informed, to access, to correct, to object, to have your data erased or blocked, to data portability, to claim damages, and to file a complaint with the National Privacy Commission.",
            "For records your employer keeps in One Punch or One Patrol, please contact your employer. If you contact us, we will refer your request to them and help them respond.",
          ],
        },
        {
          heading: "Cookies and local storage",
          paragraphs: [
            "Our website may use basic cookies needed for it to work properly. One Punch and One Patrol use cookies and storage on your browser or phone to keep you signed in and remember your settings. You can disable cookies in your browser settings, but you may not be able to sign in.",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "We may update this policy as our products or the law change. The latest version is always on this page, with the date it was last updated.",
          ],
        },
        {
          heading: "Contact us",
          paragraphs: [
            `To use any of your rights or ask about this policy, email ${site.email} or call ${site.phone}.`,
          ],
        },
      ]}
    />
  );
}
