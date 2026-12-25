import {
  AirVent,
  Wrench,
  CalendarCheck,
  Gauge,
  Sparkles,
  Wind,
  Building2,
  Siren,
  BadgeCheck,
  IndianRupee,
  Zap,
  Cog,
  ThumbsUp,
  ShieldCheck,
  PhoneCall,
  CalendarClock,
  SearchCheck,
  CheckCircle2,
} from 'lucide-react';

export const MEDIA_URLS = {
  hero: '/images/hero.jpg',
  about: '/images/repair.jpg',
};

export const COMPANY_INFO = {
  name: 'Bharti Services',
  tagline: 'AC Repair & HVAC Specialists',
  phoneDisplay: '+91 96367 88540',
  phoneRaw: '9636788540',
  email: 'info@bhartiservices.in',
  address: 'Shop No. 14, Main Market Road, Vaishali Nagar, Jaipur, Rajasthan 302021',
  hours: 'Mon – Sun: 7:00 AM – 10:00 PM (24/7 Emergency Support)',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    id: 'ac-installation',
    title: 'AC Installation',
    shortDescription:
      'Precision split, window, and inverter AC mounting with clean concealed piping and complete performance checks.',
    icon: AirVent,
    startingPrice: '₹1,199',
    duration: '60 – 90 mins',
    warranty: '90-Day Installation Warranty',
    highlights: [
      'Laser-leveled indoor unit mounting and heavy-duty bracket fitting',
      'Copper tubing flaring, vacuuming, and pressure leak testing',
      'Drain pipe alignment to prevent future water leakage',
      'Full electrical safety & cooling output verification',
    ],
  },
  {
    id: 'ac-repair',
    title: 'AC Repair',
    shortDescription:
      'Fast diagnostics and lasting repairs for low cooling, noise, water leaks, PCB faults, and compressor issues.',
    icon: Wrench,
    startingPrice: '₹399',
    duration: '45 – 90 mins',
    warranty: '60-Day Repair Warranty',
    highlights: [
      'Accurate electrical, thermostat, and sensor fault diagnosis',
      'Genuine capacitor, fan motor, and PCB replacement options',
      'Upfront estimate before starting any repair work',
      'Post-repair cooling temperature & amp draw testing',
    ],
  },
  {
    id: 'ac-maintenance',
    title: 'AC Maintenance',
    shortDescription:
      'Scheduled preventive tune-ups and AMC plans designed to boost cooling efficiency and lower electricity bills.',
    icon: CalendarCheck,
    startingPrice: '₹499',
    duration: '45 – 60 mins',
    warranty: '30-Day Service Guarantee',
    highlights: [
      'Comprehensive 24-point mechanical and electrical inspection',
      'Air filter, louver, and evaporator fin maintenance',
      'Refrigerant pressure & outdoor condenser airflow check',
      'Early wear detection to prevent peak-summer breakdowns',
    ],
  },
  {
    id: 'ac-gas-refilling',
    title: 'AC Gas Refilling',
    shortDescription:
      'Safe refrigerant top-up and complete R32/R410A/R22 refilling paired with thorough leak detection and sealing.',
    icon: Gauge,
    startingPrice: '₹1,899',
    duration: '60 – 75 mins',
    warranty: '90-Day Leak & Gas Warranty',
    highlights: [
      'Nitrogen pressure & soap-bubble leak detection before charging',
      'Brazing repair of pinhole leaks on copper coils and joints',
      '100% pure brand-grade R32, R410A, or R22 refrigerant',
      'Optimal PSI calibration for instant rapid cooling',
    ],
  },
  {
    id: 'ac-cleaning',
    title: 'AC Cleaning',
    shortDescription:
      'Mess-free high-pressure foam-jet deep cleaning that eliminates dust, mold, and odors for healthier indoor air.',
    icon: Sparkles,
    startingPrice: '₹599',
    duration: '45 – 60 mins',
    warranty: '30-Day Hygiene Guarantee',
    highlights: [
      'Waterproof spill-proof jacket keeps your walls spotless',
      'Foam-jet wash for indoor coils, blower wheel, and drain tray',
      'High-pressure outdoor condenser fin dust removal',
      'Antibacterial treatment for fresher, allergen-free airflow',
    ],
  },
  {
    id: 'hvac-system-repair',
    title: 'HVAC System Repair',
    shortDescription:
      'End-to-end diagnostics and repair for ducted, cassette, VRF, and central air conditioning systems.',
    icon: Wind,
    startingPrice: '₹999',
    duration: '90 – 180 mins',
    warranty: '90-Day Workmanship Warranty',
    highlights: [
      'Duct balancing, damper checks, and airflow optimization',
      'Multi-zone controller and inverter board troubleshooting',
      'Expansion valve, compressor, and chiller component repair',
      'Energy efficiency audit for consistent room comfort',
    ],
  },
  {
    id: 'commercial-ac-services',
    title: 'Commercial AC Services',
    shortDescription:
      'Dedicated installation, repair, and annual maintenance contracts for offices, retail stores, clinics, and hotels.',
    icon: Building2,
    startingPrice: 'Custom Quote',
    duration: 'Flexible Scheduling',
    warranty: 'Dedicated AMC SLA Coverage',
    highlights: [
      'Minimal downtime with off-hours & weekend servicing',
      'VRF/VRV, ductable split, tower, and cassette AC expertise',
      'Priority breakdown response with assigned account technician',
      'Quarterly service logs and GST-ready corporate billing',
    ],
  },
  {
    id: 'emergency-ac-repair',
    title: 'Emergency AC Repair',
    shortDescription:
      'Rapid-dispatch 24/7 emergency cooling repair when your AC breaks down during extreme heatwaves or critical hours.',
    icon: Siren,
    startingPrice: '₹599',
    duration: '60-Min Express Arrival',
    warranty: '60-Day Repair Warranty',
    highlights: [
      'Direct hotline dispatch on +91 96367 88540',
      'Well-stocked service vans carrying common spare parts',
      'Same-day fault recovery for homes, offices, and server rooms',
      'Transparent emergency visit pricing with zero hidden fees',
    ],
  },
];

export const STATS = [
  { value: '10+', label: 'Years Experience' },
  { value: '5000+', label: 'Happy Customers' },
  { value: '24/7', label: 'Support' },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Certified Technicians',
    description:
      'Background-verified, factory-trained specialists skilled in all major AC brands including Daikin, Voltas, LG, Blue Star, and Hitachi.',
    icon: BadgeCheck,
  },
  {
    title: 'Affordable Pricing',
    description:
      'Clear, upfront rate cards approved before any work begins — no surprise charges or unnecessary part replacements.',
    icon: IndianRupee,
  },
  {
    title: 'Quick Response',
    description:
      'Same-day doorstep service with flexible time slots and rapid dispatch across your neighborhood.',
    icon: Zap,
  },
  {
    title: 'Quality Parts',
    description:
      'Genuine OEM-grade spare parts, copper piping, and pure refrigerants backed by written service warranties.',
    icon: Cog,
  },
  {
    title: 'Customer Satisfaction',
    description:
      'Clean workspaces, polite technicians, and dedicated post-service follow-up to ensure lasting comfort.',
    icon: ThumbsUp,
  },
  {
    title: 'Professional Service',
    description:
      'Standardized inspection checklists, digital service summaries, and reliable support whenever you need us.',
    icon: ShieldCheck,
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Contact Us',
    description: 'Call +91 96367 88540 or submit a quick booking request online with your AC issue.',
    icon: PhoneCall,
  },
  {
    step: '02',
    title: 'Schedule a Visit',
    description: 'Pick a convenient date and time slot that fits your home or office schedule.',
    icon: CalendarClock,
  },
  {
    step: '03',
    title: 'Expert Inspection',
    description: 'Our certified technician thoroughly diagnoses the unit and shares a clear upfront quote.',
    icon: SearchCheck,
  },
  {
    step: '04',
    title: 'Repair Completed',
    description: 'Work is completed cleanly, tested for peak cooling, and covered by our warranty.',
    icon: CheckCircle2,
  },
];

export const PRICING_PLANS = [
  {
    id: 'basic-ac-service',
    name: 'Basic AC Service',
    subtitle: 'Ideal for routine seasonal tune-ups & light cleaning.',
    price: '₹499',
    unit: 'per unit',
    popular: false,
    serviceValue: 'AC Maintenance',
    ctaLabel: 'Book Now',
    features: [
      'Indoor air filter & panel cleaning',
      'Evaporator coil dry dust brushing',
      'Outdoor condenser visual & rinse check',
      'Drain pipe flush to prevent dripping',
      'Cooling temperature & airflow check',
      '30-day service warranty',
    ],
  },
  {
    id: 'standard-ac-repair',
    name: 'Standard AC Repair',
    subtitle: 'Complete deep cleaning plus full fault diagnostics.',
    price: '₹899',
    unit: 'per visit',
    popular: true,
    serviceValue: 'AC Repair',
    ctaLabel: 'Book Now',
    features: [
      'Full diagnostic inspection & error check',
      'Minor electrical & wiring repair included',
      'Foam-jet coil cleaning (mess-free jacket)',
      'Capacitor, thermostat & sensor testing',
      'Gas pressure check (top-up charged extra)',
      '60-day repair workmanship warranty',
    ],
  },
  {
    id: 'premium-ac-maintenance',
    name: 'Premium AC Maintenance',
    subtitle: 'Year-round peace of mind with priority AMC care.',
    price: '₹2,499',
    unit: 'per year / unit',
    popular: false,
    serviceValue: 'AC Maintenance',
    ctaLabel: 'Book Now',
    features: [
      '2 foam-jet deep cleaning services / year',
      '1 preventive peak-summer checkup',
      'Free minor electrical & leak adjustments',
      'Priority 4-hour emergency breakdown visit',
      '15% discount on spare parts & gas refilling',
      '90-day warranty after every service visit',
    ],
  },
];

export const GALLERY_PROJECTS = [
  {
    id: 1,
    title: 'Split AC Precision Installation',
    category: 'Installation',
    location: 'Modern Residence, Vaishali Nagar',
    description:
      'Concealed copper piping installation of a 1.5 Ton inverter split AC with spotless finish and zero visible wiring.',
    image: '/images/install.jpg',
  },
  {
    id: 2,
    title: 'Outdoor Condenser Gas Refilling',
    category: 'Repair',
    location: 'Residential Terrace Unit',
    description:
      'Complete nitrogen leak test, flare-nut resealing, and precision R32 refrigerant charging using manifold gauges.',
    image: '/images/repair.jpg',
  },
  {
    id: 3,
    title: 'Preventive Pressure Diagnostics',
    category: 'Maintenance',
    location: 'Villa Rooftop Unit',
    description:
      'Scheduled AC health check with manifold gauge balancing, electrical inspection, and coil efficiency testing.',
    image: '/images/hero.jpg',
  },
  {
    id: 4,
    title: 'Commercial Rooftop HVAC Units',
    category: 'Commercial',
    location: 'Corporate Office Complex',
    description:
      'Multi-unit VRF chiller servicing, condenser fan balancing, and preventive maintenance for uninterrupted cooling.',
    image: '/images/commercial.jpg',
  },
  {
    id: 5,
    title: 'Central HVAC Ductwork System',
    category: 'Commercial',
    location: 'Commercial Mall Facility',
    description:
      'Full-scale rooftop galvanized ductwork inspection, sealing, and airflow optimization for lower energy loss.',
    image: '/images/commercial2.jpg',
  },
  {
    id: 6,
    title: 'Industrial Air Intake Installation',
    category: 'Installation',
    location: 'Business Park Exterior',
    description:
      'Custom high-capacity exterior ventilation stack installation engineered for balanced building air exchange.',
    image: '/images/ventilation.jpg',
  },
];

export const GALLERY_CATEGORIES = ['All', 'Installation', 'Repair', 'Maintenance', 'Commercial'];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    role: 'Homeowner',
    rating: 5,
    service: 'AC Repair & Gas Refilling',
    feedback:
      'Our split AC stopped cooling right in the middle of May. Bharti Services sent a technician within two hours, fixed the minor leak, refilled the gas cleanly, and charged exactly what they quoted upfront.',
  },
  {
    id: 2,
    name: 'Priya Verma',
    role: 'Interior Studio Owner',
    rating: 5,
    service: 'Commercial AC Services',
    feedback:
      'We signed an annual maintenance contract with Bharti Services for four cassette ACs in our studio. Their team is punctual, leaves zero mess behind, and keeps every room whisper-quiet and cool.',
  },
  {
    id: 3,
    name: 'Ankit Mehta',
    role: 'IT Manager',
    rating: 5,
    service: 'AC Deep Cleaning',
    feedback:
      'Booked their foam-jet deep cleaning after noticing weak airflow. The cooling improved immediately and the waterproof jacket kept our freshly painted wall completely dry. Highly recommended!',
  },
  {
    id: 4,
    name: 'Sunita Agarwal',
    role: 'Homeowner',
    rating: 5,
    service: 'AC Installation',
    feedback:
      'Very polite and skilled team. They installed two new inverter ACs with neat piping and explained how to keep electricity usage low. Easily the most reliable AC service in town.',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    role: 'Restaurant Manager',
    rating: 5,
    service: 'Emergency AC Repair',
    feedback:
      'Our dining area AC tripped during a packed Friday evening. One call to 9636788540 and their emergency technician arrived promptly, replaced the faulty capacitor, and saved the night.',
  },
  {
    id: 6,
    name: 'Neha Joshi',
    role: 'Clinic Administrator',
    rating: 5,
    service: 'Premium AC Maintenance',
    feedback:
      'Professional invoicing, transparent pricing, and courteous staff. Since switching to their Premium Maintenance plan, our clinic ACs run noticeably smoother with far fewer surprises.',
  },
];

export const FAQS = [
  {
    question: 'How quickly can a technician arrive after I book a service?',
    answer:
      'For regular bookings, we offer same-day and next-day doorstep visits in convenient 2-hour windows. For urgent breakdowns, our Emergency AC Repair team aims to reach you within 60 minutes — call +91 96367 88540 directly for fastest dispatch.',
  },
  {
    question: 'How often should I get my air conditioner serviced?',
    answer:
      'We recommend servicing residential ACs twice a year — once before peak summer and once after the monsoon season. High-usage offices, shops, and commercial HVAC units benefit from quarterly maintenance.',
  },
  {
    question: 'Are there any hidden charges beyond the listed pricing?',
    answer:
      'Never. The prices listed cover the service or diagnostic visit described. If a spare part replacement or gas refilling is required, our technician provides a clear upfront quote and only proceeds after your approval.',
  },
  {
    question: 'Do you provide a warranty on repairs and spare parts?',
    answer:
      'Yes! We offer a 30-day guarantee on routine cleaning/maintenance, a 60-day warranty on repairs, and a 90-day warranty on AC installations and gas refilling jobs.',
  },
  {
    question: 'Which AC brands and types do Bharti Services support?',
    answer:
      'Our certified technicians service all major brands — including Daikin, Voltas, LG, Blue Star, Hitachi, Carrier, Samsung, O General, Panasonic, and Mitsubishi — across split, window, inverter, cassette, tower, and VRF/ductable HVAC systems.',
  },
  {
    question: 'How do I book, reschedule, or cancel a service appointment?',
    answer:
      'You can book directly through the "Book a Service" button on this website, use our Contact form, or call us at +91 96367 88540. Rescheduling is completely free up to 2 hours before your slot.',
  },
];

export const TIME_SLOTS = [
  '08:00 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 02:00 PM',
  '02:00 PM – 04:00 PM',
  '04:00 PM – 06:00 PM',
  '06:00 PM – 08:00 PM',
];

export const AC_TYPES = [
  'Split AC',
  'Window AC',
  'Inverter Split AC',
  'Cassette / Commercial AC',
  'Ductable / Central HVAC',
];
