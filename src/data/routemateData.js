export const ROUTEMATE_SERVICES = [
  {
    id: 'office-commute',
    title: 'Office Commute',
    badge: 'Individual',
    summary:
      'Daily, weekly, and monthly commute options with predictable pickup and drop-off routes.',
    benefits: [
      'Daily, weekly, and monthly commute schedules',
      'Choice of shared seats or private vehicles',
      'Regular pickup and drop-off points near home and office',
    ],
    ctaLabel: 'Explore Office Commute',
    ctaTo: '/find-a-ride',
  },
  {
    id: 'corporate-transport',
    title: 'Corporate Transportation',
    badge: 'Business',
    summary:
      'Organized employee transportation solutions tailored to office locations, shifts, and team sizes.',
    benefits: [
      'Company-specific routes and shift timings',
      'Monthly corporate transport plans',
      'Flexible company-paid, shared, or employee-paid options',
    ],
    ctaLabel: 'Corporate Solutions',
    ctaTo: '/corporate-transport',
  },
  {
    id: 'school-transport',
    title: 'School Transportation',
    badge: 'Families',
    summary:
      'Dedicated school van transportation designed around parent peace of mind and child safety.',
    benefits: [
      'Planned parent pickup and drop-off updates',
      'Driver and vehicle document verification standards',
      'Authorized child handover safety concept',
    ],
    ctaLabel: 'Review Safety Standards',
    ctaTo: '/help-and-safety',
  },
  {
    id: 'group-van-routes',
    title: 'Group Van Routes',
    badge: 'Shared Seats',
    summary:
      'Book available seats on existing van routes for cost-effective, organized daily travel.',
    benefits: [
      'Reserve open seats along recurring corridors',
      'Shared transportation with predictable schedules',
      'Ideal for regular neighborhood-to-business-park travel',
    ],
    ctaLabel: 'View Group Routes',
    ctaTo: '/bus',
  },
  {
    id: 'auto-bike-rides',
    title: 'Auto and Bike Rides',
    badge: 'Short Distance',
    summary:
      'Quick first-mile and last-mile connections for shorter urban trips.',
    benefits: [
      'Convenient short-distance neighborhood rides',
      'Pairs with longer van or carpool legs',
      'Availability subject to local regulations',
    ],
    ctaLabel: 'Check Availability',
    ctaTo: '/contact',
  },
  {
    id: 'personal-driver',
    title: 'Personal Driver',
    badge: 'On Demand',
    summary:
      'Book a vetted independent driver for your own vehicle on an hourly or daily arrangement.',
    benefits: [
      'Hourly or full-day driver bookings',
      'Travel in the comfort of your own car',
      'Ideal for multi-stop errands or executive days',
    ],
    ctaLabel: 'Inquire About Drivers',
    ctaTo: '/contact',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Enter pickup location and destination',
    desc: 'Share where your regular or one-time trip starts and ends.',
  },
  {
    step: '02',
    title: 'Select preferred travel timings',
    desc: 'Pick your departure window, shift timing, or recurring schedule.',
  },
  {
    step: '03',
    title: 'Choose shared seat or private vehicle',
    desc: 'Decide between cost-sharing seats or a dedicated car or van.',
  },
  {
    step: '04',
    title: 'Select a suitable travel plan',
    desc: 'Pick daily, weekly, or monthly commute arrangements that fit.',
  },
  {
    step: '05',
    title: 'Routemate matches your request',
    desc: 'Your route is matched with an independent driver or vehicle owner.',
  },
  {
    step: '06',
    title: 'Driver accepts the request',
    desc: 'An independent driver or owner reviews and confirms availability.',
  },
  {
    step: '07',
    title: 'Booking gets confirmed',
    desc: 'Receive clear trip details, driver info, and vehicle particulars.',
  },
  {
    step: '08',
    title: 'Complete the trip & share feedback',
    desc: 'Finish your commute and rate the experience to keep quality high.',
  },
];

export const ILLUSTRATIVE_STATS = [
  {
    value: 'Up to 40%',
    label: 'Illustrative cost savings via shared-seat commuting vs. solo driving',
  },
  {
    value: '8 Steps',
    label: 'Streamlined matching from route request to trip confirmation',
  },
  {
    value: '6 Services',
    label: 'Office, corporate, school, group van, short-distance & personal driver',
  },
  {
    value: '3 Plans',
    label: 'Flexible daily, weekly, and monthly subscription concepts',
  },
];

export const PRICING_PLANS = [
  {
    id: 'daily',
    name: 'Daily Commute',
    tag: 'Flexible',
    illustrativePrice: '$8 – $18',
    unit: 'illustrative per trip',
    description:
      'Pay-as-you-go shared seats or single-day rides for occasional office days.',
    features: [
      'Shared-seat or private car options',
      'No long-term commitment',
      'Transparent route-based quote',
    ],
  },
  {
    id: 'weekly',
    name: 'Weekly Plan',
    tag: 'Hybrid Work',
    illustrativePrice: '$35 – $75',
    unit: 'illustrative per week',
    description:
      'Structured 3-to-5-day commute bundles for hybrid schedules and recurring routes.',
    features: [
      'Reserved seat on matching corridor',
      'Consistent pickup and drop-off timings',
      'Easy schedule adjustments',
    ],
  },
  {
    id: 'monthly',
    name: 'Monthly Subscription',
    tag: 'Most Popular',
    illustrativePrice: '$120 – $260',
    unit: 'illustrative per month',
    description:
      'Predictable monthly commute plans for daily office commuters and regular riders.',
    features: [
      'Priority matching with regular drivers',
      'Dedicated route & timing consistency',
      'Lower illustrative per-trip cost',
    ],
  },
  {
    id: 'corporate',
    name: 'Corporate Agreement',
    tag: 'Teams & Shifts',
    illustrativePrice: 'Custom Quote',
    unit: 'illustrative per route / seat',
    description:
      'Tailored monthly transport agreements for startups, offices, and shift-based teams.',
    features: [
      'Company-paid, shared, or employee-paid models',
      'Multi-shift & office-park route planning',
      'Dedicated corporate consultation',
    ],
  },
];

export const CATEGORIZED_FAQS = [
  {
    category: 'Individual commuters',
    items: [
      {
        id: 'ind-1',
        question: 'How do I book a regular office commute on Routemate?',
        answer:
          'Enter your pickup location, drop location, travel date, and preferred timing in the route search preview or explore our Services page to choose between shared seats, private vehicles, or recurring plans.',
      },
      {
        id: 'ind-2',
        question: 'Can I switch between daily rides and a monthly subscription?',
        answer:
          'Yes. Routemate is designed around flexible daily, weekly, and monthly commute concepts so you can start with single trips and move to a regular plan when your route is consistent.',
      },
    ],
  },
  {
    category: 'Corporate transportation',
    items: [
      {
        id: 'corp-1',
        question: 'How does Routemate support shift-based employee transportation?',
        answer:
          'Companies can coordinate pickup and drop-off planning around office locations and shift timings, allocating shared cars or vans across employee clusters.',
      },
      {
        id: 'corp-2',
        question: 'What payment arrangements are available for businesses?',
        answer:
          'Routemate supports three flexible models: company-paid transportation, shared company and employee payment, or employee-paid subscriptions.',
      },
    ],
  },
  {
    category: 'Drivers and vehicle owners',
    items: [
      {
        id: 'drv-1',
        question: 'Who can join Routemate as an independent driver or vehicle owner?',
        answer:
          'Independent drivers and car or van owners with valid identity proof, driving licence, vehicle registration, insurance, fitness certificate, and applicable permits/pollution certificates can register their interest.',
      },
      {
        id: 'drv-2',
        question: 'Can I offer only my empty seats along a route I already drive?',
        answer:
          'Yes. You can offer available seats on existing routes or accept regular commute trip requests that fit your preferred schedule and vehicle category.',
      },
    ],
  },
  {
    category: 'School transportation',
    items: [
      {
        id: 'sch-1',
        question: 'What safety concepts are planned for school van transportation?',
        answer:
          'Our school transportation model is designed around verified drivers and vehicles, planned parent boarding and drop-off updates, and an authorized child handover concept.',
      },
    ],
  },
  {
    category: 'Shared rides',
    items: [
      {
        id: 'shr-1',
        question: 'How do Group Van Routes and shared seats work?',
        answer:
          'Commuters traveling along the same corridor can reserve available seats on shared vans or cars, reducing per-passenger costs and keeping daily routes organized.',
      },
    ],
  },
  {
    category: 'Subscriptions and payments',
    items: [
      {
        id: 'sub-1',
        question: 'Are the prices shown on the Pricing page final?',
        answer:
          'No. All prices shown are illustrative examples only. Final pricing depends on route, distance, vehicle type, number of seats, travel timings, and agreed service terms.',
      },
    ],
  },
  {
    category: 'Safety and verification',
    items: [
      {
        id: 'saf-1',
        question: 'What documents are checked during driver and vehicle onboarding?',
        answer:
          'Our verification framework covers identity proof, valid driving licence, vehicle registration, insurance, fitness certificates, and applicable permits/pollution certificates, alongside a planned document expiry monitoring concept.',
      },
    ],
  },
];
