// Central place for site copy. Edit text, images and contact details here.

export const site = {
  name: "MPTB Solutions",
  tagline: "Technology that works as hard as you do.",
  email: "admin@mptbsolutions.com",
  phone: "+63 976 171 0642",
  address: "Cebu City, Philippines",
};

export const navLinks = [
  { label: "One Punch", href: "/#one-punch" },
  { label: "One Patrol", href: "/#one-patrol" },
  { label: "Equipment", href: "/#equipment" },
  { label: "About", href: "/#about" },
  { label: "How to Order", href: "/#process" },
];

export const legalLinks = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund & Return Policy", href: "/refund-policy" },
  { label: "Privacy Policy", href: "/privacy" },
];

// Our own software. Feature copy should stay in line with /terms and /privacy.
export const software = {
  onePunch: {
    name: "One Punch",
    kind: "HR, timekeeping and payroll",
    icon: "/products/one-punch-icon.png",
    title: "From first punch to final payslip.",
    description:
      "One Punch keeps employee records, attendance, requests and payroll in one system, so HR isn't retyping time records every cutoff.",
    features: [
      {
        icon: "clock",
        title: "Clock in by phone or biometric device",
        description:
          "Set the rules for each work site: location, QR code, NFC tag or selfie.",
      },
      {
        icon: "calendar",
        title: "Schedules, leave and overtime",
        description:
          "Employees file requests in the app and your approvers decide on them.",
      },
      {
        icon: "wallet",
        title: "Payroll and payslips",
        description:
          "Compute pay, deductions and loans from the time records you already have.",
      },
      {
        icon: "file",
        title: "Government contributions and reports",
        description: "SSS, PhilHealth, Pag-IBIG and BIR, ready for your review.",
      },
    ],
  },
  onePatrol: {
    name: "One Patrol",
    kind: "Guard tours and incident reporting",
    icon: "/products/one-patrol-icon.png",
    title: "Know every checkpoint was actually visited.",
    description:
      "Guards check in at each checkpoint from their phone. Supervisors see completed rounds, missed checkpoints and incidents, with photos.",
    features: [
      {
        icon: "nfc",
        title: "Proof of presence",
        description:
          "Check-ins by NFC tag, QR code or location, with a photo taken on the spot.",
      },
      {
        icon: "alert",
        title: "Incident reports",
        description:
          "Guards send the type, place, description and photos while still at the scene.",
      },
      {
        icon: "offline",
        title: "Works without signal",
        description:
          "Check-ins and reports stay on the phone and upload once it reconnects.",
      },
      {
        icon: "review",
        title: "Supervisor review",
        description:
          "Mock locations, unlikely jumps and reused photos are flagged for a closer look.",
      },
    ],
  },
} as const;

export const equipment = [
  {
    title: "Biometric Devices",
    description:
      "Fingerprint and face-recognition terminals for time attendance and access control, with optional setup included with your purchase.",
    items: [
      "Fingerprint scanners",
      "Face recognition",
      "Access control",
      "RFID readers",
    ],
    image: "/products/zkteco-bio-1.jpeg",
  },
  {
    title: "CCTV Cameras & Security Systems",
    description:
      "IP and analog cameras, recorders and complete surveillance kits for homes, offices and stores.",
    items: ["IP cameras", "DVR / NVR", "Camera kits", "Storage drives"],
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1200&q=80",
  },
  {
    title: "Networking Devices & Equipment",
    description:
      "Everything needed to connect a home or office, from the router to the last cable.",
    items: ["Routers", "Switches", "Access points", "Cables & accessories"],
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1200&q=80",
  },
];

// Everything a visitor can ask about: used by the contact form and the footer.
export const productLinks = [
  { label: software.onePunch.name, href: "/#one-punch" },
  { label: software.onePatrol.name, href: "/#one-patrol" },
  ...equipment.map((e) => ({ label: e.title, href: "/#equipment" })),
];

export const productPerks = [
  {
    icon: "badge",
    title: "Genuine products",
    description: "Sourced from trusted brands",
  },
  {
    icon: "card",
    title: "Secure online payment",
    description: "Pay safely online",
  },
  {
    icon: "truck",
    title: "Delivered to you",
    description: "Shipped straight to your door",
  },
  {
    icon: "shield",
    title: "Warranty included",
    description: "With after-sales assistance",
  },
] as const;

export const stats = [
  { value: "100+", label: "Orders delivered" },
  { value: "50+", label: "Business customers" },
  { value: "4", label: "Product categories" },
  { value: "24/7", label: "Online inquiries" },
];

export const steps = [
  {
    title: "Browse",
    description:
      "Look through One Punch, One Patrol and our biometric, CCTV and networking equipment.",
  },
  {
    title: "Request a Quote",
    description:
      "Tell us the equipment and quantities, or the size of your team for software, and get a clear price.",
  },
  {
    title: "Order & Pay",
    description: "Confirm your order and pay securely online.",
  },
  {
    title: "Delivery & Activation",
    description:
      "Hardware is shipped to you; software licenses and SaaS accounts are activated online.",
  },
];
