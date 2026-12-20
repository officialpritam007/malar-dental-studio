export type ServiceCategory = "Preventive" | "Restorative" | "Cosmetic" | "Braces & Implants";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  price: string;
  duration: string;
  blurb: string;
  note: string;
}

export const categories: Array<"All" | ServiceCategory> = [
  "All",
  "Preventive",
  "Restorative",
  "Cosmetic",
  "Braces & Implants",
];

export const services: Service[] = [
  {
    id: "cleaning",
    name: "Scaling & polishing",
    category: "Preventive",
    price: "₹999–₹1,499",
    duration: "40–50 min",
    blurb: "Ultrasonic cleaning for tartar and tea or coffee stains, finished with a gentle polish. Most people book this every six months.",
    note: "Includes gum-health check",
  },
  {
    id: "checkup",
    name: "Check-up with digital X-ray",
    category: "Preventive",
    price: "₹499",
    duration: "30 min",
    blurb: "A full look at teeth, gums and old fillings, with low-radiation digital X-rays only where they will change the plan.",
    note: "Treatment plan explained in writing",
  },
  {
    id: "kids",
    name: "Children's dentistry",
    category: "Preventive",
    price: "₹699 onwards",
    duration: "30 min",
    blurb: "Unhurried first visits, fluoride application and sealants for molars — parents stay in the room, and we stop whenever a child needs a break.",
    note: "Ages 3 and above",
  },
  {
    id: "filling",
    name: "Tooth-coloured filling",
    category: "Restorative",
    price: "₹1,200–₹2,500",
    duration: "45 min",
    blurb: "Composite filling matched to your tooth shade, shaped to the bite so it does not feel high the next morning.",
    note: "Single visit in most cases",
  },
  {
    id: "root-canal",
    name: "Root canal treatment",
    category: "Restorative",
    price: "₹4,500–₹7,000",
    duration: "60–90 min",
    blurb: "Microscope-assisted cleaning of the infected nerve under local anaesthesia, usually finished in one sitting for front teeth and premolars.",
    note: "Crown estimate given before we start",
  },
  {
    id: "crown",
    name: "Zirconia crown",
    category: "Restorative",
    price: "₹8,500–₹12,000",
    duration: "2 visits",
    blurb: "A metal-free crown milled to fit the prepared tooth, shade-checked in daylight before it is cemented — not under surgery lights alone.",
    note: "5-year lab warranty",
  },
  {
    id: "wisdom",
    name: "Wisdom tooth removal",
    category: "Restorative",
    price: "₹3,500–₹6,000",
    duration: "45–60 min",
    blurb: "Surgical removal after a 3D assessment where needed, with written aftercare in Malayalam and English and a next-day review call.",
    note: "CBCT referral only if indicated",
  },
  {
    id: "whitening",
    name: "Teeth whitening",
    category: "Cosmetic",
    price: "₹7,999–₹11,999",
    duration: "75 min",
    blurb: "In-clinic whitening with gum protection and a desensitising gel afterwards. We will tell you honestly if your shade will not move much.",
    note: "Cleaning included before whitening",
  },
  {
    id: "veneers",
    name: "Smile design & veneers",
    category: "Cosmetic",
    price: "₹9,000–₹14,000 / tooth",
    duration: "2–3 visits",
    blurb: "A trial smile in temporary material first, so you approve the shape and length before anything permanent is made.",
    note: "Digital mock-up at consultation",
  },
  {
    id: "aligners",
    name: "Clear aligners",
    category: "Braces & Implants",
    price: "₹65,000–₹1,20,000",
    duration: "6–14 months",
    blurb: "Removable trays planned from a 3D scan, reviewed every six weeks in clinic. Monthly instalments available at no extra charge.",
    note: "Retainers included in the quote",
  },
  {
    id: "braces",
    name: "Braces (metal / ceramic)",
    category: "Braces & Implants",
    price: "₹28,000–₹45,000",
    duration: "12–20 months",
    blurb: "Fixed braces for teens and adults, with the full fee — adjustments, retainers and reviews — written down before bonding day.",
    note: "Ceramic brackets ₹8,000 extra",
  },
  {
    id: "implant",
    name: "Dental implant",
    category: "Braces & Implants",
    price: "₹28,000–₹42,000",
    duration: "3–4 months",
    blurb: "A titanium implant with a zirconia crown, placed after bone assessment. One missing tooth, replaced without grinding the neighbours.",
    note: "Includes crown, not just the screw",
  },
];

export interface Dentist {
  initials: string;
  name: string;
  role: string;
  credentials: string;
  languages: string;
  detail: string;
  days: string;
}

export const dentists: Dentist[] = [
  {
    initials: "AM",
    name: "Dr Anjali Menon",
    role: "Founder · Prosthodontist",
    credentials: "BDS, MDS (Prosthodontics) · 11 years in practice",
    languages: "Malayalam · English · Hindi",
    detail:
      "Anjali plans crowns, implants and full-mouth work. She is the dentist who will show you the X-ray, draw the options on paper, and talk you out of treatment you do not need.",
    days: "Mon–Sat",
  },
  {
    initials: "RN",
    name: "Dr Rahul Nair",
    role: "Endodontist",
    credentials: "BDS, MDS (Conservative Dentistry & Endodontics) · 8 years",
    languages: "Malayalam · English",
    detail:
      "Rahul does our root canals under a microscope, mostly in a single visit. Patients who arrive expecting a painful afternoon usually leave surprised it is already over.",
    days: "Tue, Thu, Sat",
  },
  {
    initials: "ST",
    name: "Dr Sara Thomas",
    role: "General & children's dentist",
    credentials: "BDS · Certified in paediatric dentistry · 6 years",
    languages: "Malayalam · English · Hindi",
    detail:
      "Sara looks after children and nervous adults. First visits with her are deliberately slow — a ride in the chair, a count of the teeth, and only then any treatment.",
    days: "Mon, Wed, Fri, Sun",
  },
];

export interface Story {
  quote: string;
  name: string;
  treatment: string;
}

export const stories: Story[] = [
  {
    quote:
      "I had put off a root canal for two years because of stories from colleagues. Dr Rahul finished it in one sitting, and I was back at my desk in Infopark the next morning. The bill was exactly what they quoted.",
    name: "Deepa",
    treatment: "Root canal · Kakkanad",
  },
  {
    quote:
      "My six-year-old used to cry at the word dentist. Dr Sara let her hold the mirror and count her own teeth first. By the third visit she was asking when we were going back.",
    name: "Arun",
    treatment: "Children's dentistry · Thrikkakara",
  },
  {
    quote:
      "They cleaned my teeth before my wedding and talked me out of whitening I did not need — my shade was already light, they said. That honesty is why my whole family comes here now.",
    name: "Meera",
    treatment: "Cleaning & polish · Edappally",
  },
  {
    quote:
      "Aligners at 34 felt vain, but the crooked front tooth was chipping. Fourteen trays later it sits straight, and nobody at work noticed I was wearing them.",
    name: "Vishnu",
    treatment: "Clear aligners · Kalamassery",
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "Do I need an appointment, or can I walk in?",
    answer:
      "Walk-ins are welcome for pain and emergencies — we keep two slots a day unbooked for exactly that. For cleaning, whitening and consultations, booking ahead means you will not wait behind a longer procedure.",
  },
  {
    question: "Will the price change after you look at my teeth?",
    answer:
      "The ranges on this page cover most cases. After your check-up we give you a written estimate before treatment starts, and we do not begin until you have approved it. If something unexpected appears mid-treatment, we stop and discuss it first.",
  },
  {
    question: "Is treatment painful?",
    answer:
      "We use a numbing gel before the injection, so most people feel pressure rather than pain. For root canals and extractions we check numbness properly before starting, and you can raise a hand at any point to pause.",
  },
  {
    question: "Do you treat children?",
    answer:
      "Yes, from age three. Dr Sara Thomas handles children's visits on Monday, Wednesday, Friday and Sunday mornings, and parents are welcome in the treatment room throughout.",
  },
  {
    question: "What payment options do you accept?",
    answer:
      "UPI, cards and net banking. Aligners, braces and implants can be split into monthly instalments at no extra charge — the total stays the same as paying upfront.",
  },
  {
    question: "Where do I park?",
    answer:
      "There is visitor parking in front of the clinic on Seaport–Airport Road, and the Kakkanad bus stop is a two-minute walk. The nearest metro station is Kalamassery, about 15 minutes by auto.",
  },
];

export const timeSlots: string[] = [
  "9:30 AM",
  "10:30 AM",
  "11:30 AM",
  "12:30 PM",
  "2:30 PM",
  "3:30 PM",
  "4:30 PM",
  "5:30 PM",
  "6:30 PM",
  "7:30 PM",
];
