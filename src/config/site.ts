// ============================================================
// SITE CONFIGURATION — Edit this file to customize the website
// ============================================================

export const siteConfig = {
  doctor: {
    name: "Dr. Kisan Nepali",
    credentials: "MD, MS (Orthopaedics), FIOS",
    specialization: "Orthopaedic Surgery",
    tagline: "Dedicated to Evidence-Based Patient Care",
    bio: `Dr. Kisan Nepali is a board-certified orthopaedic surgeon with over 15 years of experience in diagnosing and treating complex musculoskeletal conditions. He received his medical degree from the Institute of Medicine, Tribhuvan University, and completed his MS in Orthopaedics at AIIMS New Delhi. Dr. Nepali is committed to providing compassionate, evidence-based care tailored to each patient's unique needs.`,
    photo: "/images/doctor.svg",
    email: "dr.nepali@example.com",
  },
  contact: {
    email: "appointment@drkisannepali.gov.np",
    phone: "+977-01-XXXXXXX",
    phone2: "+977-98XXXXXXXX",
    address: "Clinic Name, Street Address, Kathmandu, Nepal",
    workingHours: {
      weekdays: "9:00 AM – 5:00 PM",
      saturday: "9:00 AM – 1:00 PM",
      sunday: "Closed",
    },
    // Emergency notice — update the number
    emergencyNote:
      "For medical emergencies, call 102 or visit your nearest emergency room. This website is not for emergency consultations.",
    // Paste your Google Maps embed URL here
    mapEmbedUrl: "",
  },
  social: {
    facebook: "",
    twitter: "",
    linkedin: "",
    youtube: "",
    instagram: "",
  },
  seo: {
    // Update this after domain is confirmed
    siteUrl: "https://www.drkisannepali.gov.np",
    siteName: "Dr. Kisan Nepali — Orthopaedic Surgeon",
    defaultDescription:
      "Dr. Kisan Nepali is a board-certified orthopaedic surgeon based in Kathmandu, Nepal. Providing evidence-based orthopaedic care, medical education, and patient resources.",
    twitterHandle: "@DrKisanNepali",
  },
  // Numbers shown on the homepage — update with real values
  stats: {
    yearsExperience: 15,
    patientsTreated: 10000,
    publications: 25,
    awards: 8,
  },
  // Homepage service cards — add or remove entries as needed
  services: [
    {
      icon: "Activity",
      title: "Joint Replacement",
      description:
        "Advanced total and partial joint replacement surgery for knee, hip, and shoulder to restore mobility and relieve pain.",
    },
    {
      icon: "Stethoscope",
      title: "Fracture Care",
      description:
        "Expert management of acute fractures — from closed reduction to complex surgical fixation — ensuring optimal healing.",
    },
    {
      icon: "ClipboardList",
      title: "Spine Surgery",
      description:
        "Surgical and non-surgical treatment of spinal disorders including disc herniation, spinal stenosis, and deformity correction.",
    },
    {
      icon: "Heart",
      title: "Sports Medicine",
      description:
        "Diagnosis and treatment of sports-related injuries including ligament tears, tendon injuries, and cartilage damage.",
    },
    {
      icon: "BookOpen",
      title: "Patient Education",
      description:
        "Empowering patients with knowledge about their conditions, rehabilitation, and self-care strategies.",
    },
    {
      icon: "Users",
      title: "Second Opinion",
      description:
        "Expert second opinions on complex orthopaedic cases, helping patients and families make informed decisions.",
    },
  ],
  // Homepage testimonials
  testimonials: [
    {
      quote:
        "Dr. Nepali's thorough approach and clear explanations helped me understand my condition and feel confident in my treatment plan. Exceptional care.",
      initials: "R.K.",
      role: "Patient",
      rating: 5,
    },
    {
      quote:
        "After years of knee pain, Dr. Nepali's joint replacement surgery gave me my life back. The recovery was smooth and the follow-up care outstanding.",
      initials: "S.T.",
      role: "Patient",
      rating: 5,
    },
    {
      quote:
        "The most attentive orthopaedic surgeon I have visited. He takes time to answer every question and never rushes through the consultation.",
      initials: "M.P.",
      role: "Patient",
      rating: 5,
    },
    {
      quote:
        "Dr. Nepali repaired my ligament injury with great skill. I was back on the field within the expected recovery window — truly excellent surgeon.",
      initials: "B.R.",
      role: "Patient",
      rating: 5,
    },
  ],
  // Hospital affiliations shown on homepage
  affiliations: [
    { name: "Tribhuvan University Teaching Hospital", short: "TUTH" },
    { name: "B&B Hospital, Lalitpur", short: "B&B" },
    { name: "Nepal Orthopaedic Association", short: "NOA" },
    { name: "Fellow, Indian Orthopaedic Society", short: "FIOS" },
  ],
  // Formspree form endpoint — replace with your own from formspree.io
  formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
};

export type SiteConfig = typeof siteConfig;
