export const siteConfig = {
  name: "Lumière Aesthetic & Dermatology",
  shortName: "Lumière",
  description:
    "A boutique aesthetic and dermatology clinic combining clinical precision with quiet luxury — advanced skin science, board-certified expertise, and an unhurried, personal experience.",
  url: "https://lumiere-clinic.example.com",
  phone: "+1 (212) 555-0148",
  email: "hello@lumiereclinic.example.com",
  address: {
    line1: "412 Madison Avenue, Suite 9",
    line2: "New York, NY 10017",
  },
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
    { day: "Saturday", time: "10:00 AM – 4:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
  },
  doctor: {
    name: "Dr. Eleanor Vance, MD",
    title: "Board-Certified Dermatologist & Medical Director",
  },
  nav: [
    { label: "Treatments", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  stats: [
    { value: 10000, suffix: "+", label: "Satisfied Patients" },
    { value: 15, suffix: "+", label: "Years of Experience" },
    { value: 98, suffix: "%", label: "Success Rate" },
  ],
} as const;
