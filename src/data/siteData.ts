export type ProgramSlug =
  | 'tribal-upliftment'
  | 'animal-welfare'
  | 'education'
  | 'chovihar'
  | 'jain-culture';

export type RouteView = 'home' | ProgramSlug;

export type PillarIconKey =
  | 'utensils'
  | 'book-open'
  | 'shirt'
  | 'home'
  | 'ambulance'
  | 'heart-handshake'
  | 'bird'
  | 'graduation-cap'
  | 'award'
  | 'sun'
  | 'smartphone'
  | 'building'
  | 'users'
  | 'sparkles';

export interface ActivityMetric {
  label: string;
  value: string;
  mobileValue?: string;
  description: string;
  mobileDescription?: string;
}

export interface ActivitySupportItem {
  icon: PillarIconKey;
  title: string;
  description: string;
  mobileDescription?: string;
}

export interface ProgramDetail {
  slug: ProgramSlug;
  group: 'compassion' | 'youth';
  shortTitle: string;
  eyebrow: string;
  mobileEyebrow: string;
  detailBadge: string;
  cardTitle: string;
  heroTitle: string;
  cardDescription: string;
  mobileCardDescription: string;
  heroDescription: string;
  mobileHeroDescription: string;
  ctaLabel: string;
  heroCtaLabel: string;
  secondaryCtaLabel: string;
  secondaryCtaPhone?: string;
  image: string;
  imageAlt: string;
  fallbackLabel: string;
  metrics: ActivityMetric[];
  supportHeading: string;
  supportSubheading: string;
  supportItems: ActivitySupportItem[];
  fieldUpdateLabel: string;
  fieldUpdateTitle: string;
  fieldUpdateBody: string;
  fieldUpdateMobileBody: string;
  supportCardTitle: string;
  supportCardBody: string;
  supportCardMobileBody: string;
  supportCardButton: string;
  supportCardMobileButton: string;
  taxBadge: string;
  contactPerson?: string;
  contactPhone?: string;
}

export const IMAGES = {
  heroCommunity: '/src/assets/images/hero_community_seva_1798358490026.jpg',
  tribalUpliftment: '/src/assets/images/program_tribal_upliftment_1798358489058.jpg',
  animalWelfare: '/src/assets/images/program_animal_welfare_1798358492256.jpg',
  chovihar: '/src/assets/images/program_chovihar_1798358492813.jpg',
  jainCulture: '/src/assets/images/program_jain_culture_1798358491537.jpg',
  // Retained from design export; wrapped in SafeImage with editorial fallback
  education:
    'https://lh3.googleusercontent.com/aida/ALJJyrCe95XWteO6lw10SpaCFp8umgwF1tivWFXv5PVfZTiCFHhGHCaP062oQcev6y__Fwt5VNemD-eTUKsOML6ZukD5_Y1VEks4kxoWt3AVh0m0VYr--F3t1NIUtoVjzMv8c2CORq9pJswIQ6Qq_NoXzjoNAjPi0izAZBLYGviSuqbezZM3dxL1rphvGRPzXYPUm_pHhT8PYMVxpyrou3Pz_iyDQnukOyIGd3dD7H-Xqtgyf1bVMW5VznnHSweBcA',
} as const;

export const TRUST_INFO = {
  name: 'Vardhman Sanskar Dham',
  regNo: 'Reg. No. E-19790',
  establishedLong: 'Est. 09 Dec 2001 · Mumbai',
  establishedShort: 'Est. 2001 · Mumbai',
  establishedDate: '09/12/2001',
  inspiration: 'P. Pu. P. Shree Chandrashekhar VijayJi M.S.',
  addressFull:
    'Bhavani Krupa Building, 1st Floor, J.S.S. Road, Opp. Girgaon Church, Opera House, Mumbai 400004.',
  addressShort: 'Bhavani Krupa Bldg, 1st Floor, Opera House, Mumbai 400004',
  email: 'vsdham@gmail.com',
  helplines: {
    animalPrimary: '+91 85911 69090',
    animalSecondary: '+91 86552 52573',
    animalShort: '85911 69090',
    chovihar: '+91 87799 10406',
    general: '+91 93231 99325',
    generalContactName: 'Ajaybhai',
  },
  kendras: [
    'Opera House',
    'Princes Street',
    'Ghatkopar',
    'Malad',
    'Kandivali',
    'Bhayander',
    'Mira Road',
    'Virar',
    'Dombivali',
    'Mulund',
    'Bhiwandi',
  ],
};

export const HOMEPAGE_IMPACT_METRICS: ActivityMetric[] = [
  {
    label: '20+ YEARS (2001–2024)',
    value: '2.30 Lakh+',
    mobileValue: '2.30L+',
    description: 'Animals rescued and sheltered in Panjrapoles through Jivdaya initiatives.',
    mobileDescription: 'Animals rescued & sheltered.',
  },
  {
    label: 'ANNUAL TREATMENT',
    value: '45,000+',
    mobileValue: '45,000+',
    description: 'Injured birds & animals treated yearly by 6 Mumbai Animal Ambulances.',
    mobileDescription: 'Birds & animals treated.',
  },
  {
    label: '2023 PARTICIPATION',
    value: '12,000+',
    mobileValue: '12,000+',
    description: 'Children joined the Chaturmasik Chovihar Scheme for sunset dining.',
    mobileDescription: 'Children in Chovihar Scheme.',
  },
  {
    label: 'ONGOING · GUJARAT',
    value: '1,400+',
    mobileValue: '1,400+',
    description: 'Adivasi students supported across 8 hostels in Chhota Udaipur & Narmada.',
    mobileDescription: 'Adivasi hostel students.',
  },
];

export const PROGRAMS: ProgramDetail[] = [
  {
    slug: 'tribal-upliftment',
    group: 'compassion',
    shortTitle: 'Tribal Upliftment',
    eyebrow: 'Tribal Upliftment · Featured Detail',
    mobileEyebrow: 'Tribal Upliftment · Featured',
    detailBadge: 'Social Upliftment · Gujarat',
    cardTitle: 'Adivasi Student & Hostel Support',
    heroTitle: 'Tribal Upliftment & Adivasi Hostel Support',
    cardDescription:
      'Providing annual food grains, school kits, tuition fees, garments, and hostel renovations for 1,400+ students in Chhota Udaipur & Narmada.',
    mobileCardDescription:
      'Food grains, school kits, tuition & hostel care across 8 Gujarat hostels.',
    heroDescription:
      "Supporting the holistic education and daily wellbeing of around 1,400 Adivasi children from underserved families across 8 hostels in Gujarat's Chhota Udaipur and Narmada districts.",
    mobileHeroDescription:
      'Supporting ~1,400 Adivasi children across 8 hostels in Chhota Udaipur & Narmada districts with food grains, school kits, tuition, and hostel infrastructure.',
    ctaLabel: 'View Activity Details',
    heroCtaLabel: 'Sponsor a Student Kit',
    secondaryCtaLabel: 'Ask Trust Office',
    image: IMAGES.tribalUpliftment,
    imageAlt: 'Smiling Adivasi students holding school kits outside a sunlit hostel in Gujarat',
    fallbackLabel: 'Adivasi Hostel Support · Gujarat',
    metrics: [
      {
        label: 'ONGOING · GUJARAT',
        value: '~1,400',
        description: 'Adivasi children supported annually with food, clothing, and education.',
        mobileDescription: 'Adivasi students supported.',
      },
      {
        label: 'DISTRICTS COVERED',
        value: '8 Hostels',
        description: 'Located across Chhota Udaipur & Narmada districts in Gujarat.',
        mobileDescription: 'Chhota Udaipur & Narmada.',
      },
      {
        label: 'SUPPORT SCOPE',
        value: '4 Pillars',
        description: 'Year-round food grains, school kits & tuition, garments, and infrastructure.',
        mobileDescription: 'Comprehensive student welfare.',
      },
    ],
    supportHeading: 'What Each Hostel Receives',
    supportSubheading:
      'Direct, practical support tailored to keep students healthy, equipped, and focused on their studies.',
    supportItems: [
      {
        icon: 'utensils',
        title: 'Year-Round Food Grains',
        description:
          'Nutritious staple food grains supplied for the entire academic year across all 8 hostels.',
        mobileDescription: 'Staple food grains supplied for the full academic year.',
      },
      {
        icon: 'book-open',
        title: 'School Kits & Tuition Fees',
        description:
          'Complete learning kits, stationery, and tuition fee coverage so families face no barrier to schooling.',
        mobileDescription: 'Notebooks, bags, and full tuition coverage for students.',
      },
      {
        icon: 'shirt',
        title: 'Readymade Garments',
        description: 'Seasonal clothing and school uniforms distributed directly to hostel students.',
        mobileDescription: 'Seasonal clothing and uniforms for hostel residents.',
      },
      {
        icon: 'home',
        title: 'School & Hostel Renovation',
        description:
          'Ongoing construction and renovation of hostel rooms, study spaces, and sanitation facilities.',
        mobileDescription: 'Safe living rooms, study halls, and clean facilities.',
      },
    ],
    fieldUpdateLabel: '[PLACEHOLDER: HOSTEL UPDATE & STORY]',
    fieldUpdateTitle: 'Chhota Udaipur & Narmada Hostel Dispatch',
    fieldUpdateBody:
      '[Placeholder: Insert verified 2026 distribution dates, specific hostel names, and a teacher or student quote once provided by the Gujarat coordination team.]',
    fieldUpdateMobileBody:
      '[Placeholder: Insert verified 2026 distribution dates and quote from Gujarat coordination team.]',
    supportCardTitle: 'Contribute to Tribal Upliftment',
    supportCardBody:
      '[Placeholder: Specify verified sponsorship tiers — e.g. annual school kit or grain contribution amount — once confirmed by trust accounts.]',
    supportCardMobileBody: '[Placeholder: Sponsorship amount details pending confirmation.]',
    supportCardButton: 'Donate to This Program',
    supportCardMobileButton: 'Donate to Program',
    taxBadge: '12A Tax Exempt',
    contactPerson: TRUST_INFO.helplines.generalContactName,
    contactPhone: TRUST_INFO.helplines.general,
  },
  {
    slug: 'animal-welfare',
    group: 'compassion',
    shortTitle: 'Animal Welfare',
    eyebrow: 'Jivdaya & Animal Welfare',
    mobileEyebrow: 'Jivdaya & Animal Welfare',
    detailBadge: 'Jivdaya · Mumbai & Panjrapoles',
    cardTitle: 'Animal Rescue & 6 Mumbai Ambulances',
    heroTitle: 'Jivdaya, Animal Rescue & Mobile Ambulances',
    cardDescription:
      'Operating Karuna Bhuvan at Ghatkopar for overnight bird care, 6 mobile ambulances across Mumbai, and Panjrapole shelter partnerships.',
    mobileCardDescription: 'Karuna Bhuvan bird care at Ghatkopar & Mumbai-wide rescue ambulances.',
    heroDescription:
      'Delivering rapid emergency treatment for injured birds and animals across Mumbai through 6 dedicated mobile ambulances, overnight bird care at Karuna Bhuvan in Ghatkopar, and lifelong Panjrapole shelter partnerships.',
    mobileHeroDescription:
      'Rapid rescue and treatment across Mumbai with 6 animal ambulances, Karuna Bhuvan bird care at Ghatkopar, and Panjrapole partnerships.',
    ctaLabel: 'Call Helpline: +91 85911 69090',
    heroCtaLabel: 'Support Animal Rescue',
    secondaryCtaLabel: 'Call Helpline',
    secondaryCtaPhone: '+918591169090',
    image: IMAGES.animalWelfare,
    imageAlt: 'Caregiver tending to rescued cows at an animal sanctuary',
    fallbackLabel: 'Jivdaya & Animal Sanctuary',
    metrics: [
      {
        label: '20+ YEARS (2001–2024)',
        value: '2.30 Lakh+',
        description: 'Animals rescued and sheltered across partnered Panjrapole sanctuaries.',
        mobileDescription: 'Animals rescued & sheltered.',
      },
      {
        label: 'ANNUAL TREATMENT',
        value: '45,000+',
        description: 'Injured birds and animals treated every year on-site and at shelters.',
        mobileDescription: 'Treated annually.',
      },
      {
        label: 'MOBILE FLEET',
        value: '6 Ambulances',
        description: 'Operating across Mumbai with rapid helpline dispatch.',
        mobileDescription: 'Active across Mumbai.',
      },
    ],
    supportHeading: 'How Our Jivdaya Network Operates',
    supportSubheading:
      'Coordinated rescue, medical care, and long-term sanctuary support guided by compassion for every living being.',
    supportItems: [
      {
        icon: 'ambulance',
        title: '6 Mobile Animal Ambulances',
        description:
          'Dispatched across Mumbai corridors to treat injured birds, cattle, and stray animals directly on location.',
        mobileDescription: 'Emergency response vehicles covering Mumbai.',
      },
      {
        icon: 'bird',
        title: 'Karuna Bhuvan · Ghatkopar',
        description:
          'Dedicated overnight bird care and recovery facility providing safe shelter, warmth, and supervised feeding.',
        mobileDescription: 'Overnight bird care and recovery centre in Ghatkopar.',
      },
      {
        icon: 'heart-handshake',
        title: 'Panjrapole Shelter Partnerships',
        description:
          'Sustained fodder, veterinary aid, and lifelong sanctuary partnerships for rescued cattle and livestock.',
        mobileDescription: 'Lifelong sanctuary care and fodder support.',
      },
      {
        icon: 'home',
        title: 'Emergency Helpline Desk',
        description:
          'Direct phone coordination at +91 85911 69090 and +91 86552 52573 for timely community rescue alerts.',
        mobileDescription: 'Direct dispatch: +91 85911 69090.',
      },
    ],
    fieldUpdateLabel: '[PLACEHOLDER: VOLUNTEER DISPATCH]',
    fieldUpdateTitle: 'On Duty with Karuna Bhuvan & Ambulance Teams',
    fieldUpdateBody:
      '[Placeholder: Add a verified field note from a Karuna Bhuvan veterinarian or ambulance volunteer in Ghatkopar with seasonal rescue highlights.]',
    fieldUpdateMobileBody: '[Placeholder: Verified Ghatkopar field note pending confirmation.]',
    supportCardTitle: 'Contribute to Jivdaya & Rescue Fleet',
    supportCardBody:
      'Help sustain daily fodder, medicines, and emergency ambulance dispatch across Mumbai. Contact the trust office to confirm current sponsorship options.',
    supportCardMobileBody: 'Support daily medical care, fodder, and ambulance operations.',
    supportCardButton: 'Donate to Animal Welfare',
    supportCardMobileButton: 'Support Jivdaya',
    taxBadge: '12A Tax Exempt',
    contactPerson: 'Animal Ambulance Desk',
    contactPhone: TRUST_INFO.helplines.animalPrimary,
  },
  {
    slug: 'education',
    group: 'youth',
    shortTitle: 'Education',
    eyebrow: 'Education',
    mobileEyebrow: 'Education',
    detailBadge: 'Education · CBSE & Tatvagyan',
    cardTitle: 'Tapovan Vidhyalay & Gyan Deepak',
    heroTitle: 'Tapovan Vidhyalay & Gyan Deepak Yojna',
    cardDescription:
      '6 CBSE branches serving 4,000+ students with moral values, alongside twice-yearly Jain Tatvagyan exams.',
    mobileCardDescription: '6 CBSE branches serving 4,000+ students with moral & cultural values.',
    heroDescription:
      'Nurturing academic excellence rooted in moral character across 6 Tapovan Vidhyalay CBSE branches serving 4,000+ students, complemented by twice-yearly Gyan Deepak Yojna Jain Tatvagyan examinations.',
    mobileHeroDescription:
      '6 CBSE branches serving 4,000+ students with strong moral foundations alongside Gyan Deepak Yojna exams.',
    ctaLabel: 'Explore Schools',
    heroCtaLabel: 'Support Student Education',
    secondaryCtaLabel: 'Ask Trust Office',
    image: IMAGES.education,
    imageAlt: 'Students learning together in a bright Tapovan Vidhyalay classroom',
    fallbackLabel: 'Tapovan Vidhyalay Classrooms',
    metrics: [
      {
        label: 'SCHOOL NETWORK',
        value: '6 Branches',
        description: 'Tapovan Vidhyalay CBSE schools blending modern curriculum with ethics.',
        mobileDescription: 'Tapovan CBSE branches.',
      },
      {
        label: 'ENROLLED LEARNERS',
        value: '4,000+',
        description: 'Students guided in academics, discipline, and value-based living.',
        mobileDescription: 'Students enrolled.',
      },
      {
        label: 'EXAMINATIONS',
        value: 'Twice Yearly',
        description: 'Gyan Deepak Yojna Tatvagyan assessments across participating centres.',
        mobileDescription: 'Gyan Deepak Yojna cycle.',
      },
    ],
    supportHeading: 'Educational Initiatives & Learning Pillars',
    supportSubheading:
      'Building lifelong character alongside rigorous academic preparation for children and youth.',
    supportItems: [
      {
        icon: 'graduation-cap',
        title: 'Tapovan Vidhyalay (CBSE)',
        description:
          'Six branches delivering structured CBSE education integrated with Indian cultural values and community empathy.',
        mobileDescription: 'Six CBSE branches focused on academics and values.',
      },
      {
        icon: 'award',
        title: 'Gyan Deepak Yojna',
        description:
          'Twice-yearly Jain Tatvagyan examinations hosted across Mumbai, Surat, Ahmedabad, and partner centres.',
        mobileDescription: 'Structured Jain philosophy and ethics exams.',
      },
      {
        icon: 'book-open',
        title: 'Study Materials & Curriculum',
        description:
          'Carefully prepared textbooks, moral stories, and exam handbooks for learners across age groups.',
        mobileDescription: 'Guided handbooks and learning resources.',
      },
      {
        icon: 'users',
        title: 'Faculty & Parent Engagement',
        description:
          'Regular mentoring sessions bringing educators and parents together to reinforce positive daily habits.',
        mobileDescription: 'Collaborative mentoring for student growth.',
      },
    ],
    fieldUpdateLabel: '[PLACEHOLDER: EXAM SCHEDULE]',
    fieldUpdateTitle: 'Next Gyan Deepak Yojna Exam Schedule',
    fieldUpdateBody:
      '[Placeholder: Insert verified exam date and Mumbai/Surat/Ahmedabad centre list before publishing.]',
    fieldUpdateMobileBody: '[Placeholder: Confirm upcoming exam dates with trust office.]',
    supportCardTitle: 'Contribute to Education Initiatives',
    supportCardBody:
      'Support value-based classroom resources, learning kits, and Gyan Deepak Yojna examination outreach.',
    supportCardMobileBody: 'Support learning kits and examination resources.',
    supportCardButton: 'Donate to Education',
    supportCardMobileButton: 'Support Education',
    taxBadge: '12A Tax Exempt',
    contactPerson: TRUST_INFO.helplines.generalContactName,
    contactPhone: TRUST_INFO.helplines.general,
  },
  {
    slug: 'chovihar',
    group: 'youth',
    shortTitle: "Children's Chovihar",
    eyebrow: "Children's Chovihar",
    mobileEyebrow: "Children's Chovihar",
    detailBadge: 'Youth Habit · Mumbai & App',
    cardTitle: 'Chaturmasik Chovihar Scheme',
    heroTitle: 'Chaturmasik Chovihar Scheme & Dining Houses',
    cardDescription:
      'App-guided sunset dining habit for kids during Chaturmas, plus 3 daily Chovihar Houses in Mumbai.',
    mobileCardDescription: 'App-based sunset dining habit for kids & 3 Mumbai Chovihar Houses.',
    heroDescription:
      'Encouraging wholesome, healthy sunset dining habits among children during Chaturmas through the guided VS Dham app and supported by 3 daily Chovihar Houses across Mumbai.',
    mobileHeroDescription:
      'App-guided sunset dining habit for children during Chaturmas, backed by 3 daily Chovihar Houses in Mumbai.',
    ctaLabel: 'Join Chovihar',
    heroCtaLabel: 'Sponsor Chovihar Meals',
    secondaryCtaLabel: 'Call Chovihar Desk',
    secondaryCtaPhone: '+918779910406',
    image: IMAGES.chovihar,
    imageAlt: 'Families sharing a wholesome vegetarian Chovihar meal before sunset',
    fallbackLabel: 'Chaturmasik Chovihar · Sunset Dining',
    metrics: [
      {
        label: '2023 PARTICIPATION',
        value: '12,000+',
        description: 'Children participated in the Chaturmasik Chovihar sunset dining pledge.',
        mobileDescription: 'Children participated (2023).',
      },
      {
        label: 'MUMBAI CENTRES',
        value: '3 Houses',
        description: 'Daily Chovihar Houses providing freshly prepared sattvik evening meals.',
        mobileDescription: 'Daily Chovihar Houses.',
      },
      {
        label: 'TRACKING & GUIDANCE',
        value: 'VS Dham App',
        description: 'Simple daily check-ins for families during the Chaturmas season.',
        mobileDescription: 'Mobile tracking & reminders.',
      },
    ],
    supportHeading: 'How Families & Children Participate',
    supportSubheading:
      'Making healthy early-evening dining joyful, consistent, and accessible for busy Mumbai households.',
    supportItems: [
      {
        icon: 'sun',
        title: 'Chaturmasik Sunset Dining',
        description:
          'Guiding children to finish their evening meal before sunset during Chaturmas for lasting wellbeing and discipline.',
        mobileDescription: 'Healthy early-evening dining habit during Chaturmas.',
      },
      {
        icon: 'smartphone',
        title: 'VS Dham Mobile App',
        description:
          'Parents and children record daily Chovihar observance with simple encouragement and seasonal milestones.',
        mobileDescription: 'Easy daily habit tracking for families.',
      },
      {
        icon: 'utensils',
        title: '3 Daily Chovihar Houses',
        description:
          'Fresh, wholesome vegetarian meals served daily before sunset across three accessible Mumbai locations.',
        mobileDescription: 'Fresh sattvik meals served before sunset.',
      },
      {
        icon: 'users',
        title: 'Kendra Family Recognition',
        description:
          'Community appreciation gatherings celebrating young participants and supportive parents across Mumbai Kendras.',
        mobileDescription: 'Celebrating participating children & families.',
      },
    ],
    fieldUpdateLabel: '[PLACEHOLDER: 2026 WINDOW]',
    fieldUpdateTitle: 'Upcoming Chaturmasik Chovihar Registration Window',
    fieldUpdateBody:
      '[Placeholder: Insert verified 2026 registration dates and VS Dham mobile app link once confirmed by the Chovihar committee (+91 87799 10406).]',
    fieldUpdateMobileBody:
      '[Placeholder: Confirm 2026 dates with Chovihar desk at +91 87799 10406.]',
    supportCardTitle: 'Support Chovihar & Khichadi Ghar',
    supportCardBody:
      'Contribute towards children’s Chaturmasik Chovihar encouragement kits or daily meals at Mahaveer Khichadi Ghar.',
    supportCardMobileBody: 'Support Chovihar meals and seasonal youth kits.',
    supportCardButton: 'Donate to Chovihar',
    supportCardMobileButton: 'Support Chovihar',
    taxBadge: '12A Tax Exempt',
    contactPerson: 'Chovihar Committee Desk',
    contactPhone: TRUST_INFO.helplines.chovihar,
  },
  {
    slug: 'jain-culture',
    group: 'youth',
    shortTitle: 'Jain Cultural Activities',
    eyebrow: 'Jain Cultural Activities',
    mobileEyebrow: 'Jain Cultural Activities',
    detailBadge: 'Heritage · Global & Mumbai',
    cardTitle: 'Bal Sanskaran & Paryushan',
    heroTitle: 'Bal Sanskaran, Paryushan & Vaiyavach Dham',
    cardDescription:
      'Sunday temple programs for 800+ children, 30+ global Paryushan teams, and 2 Vaiyavach Dham centres.',
    mobileCardDescription:
      'Sunday temple programs for 800+ kids, Paryushan teams & Vaiyavach Dham.',
    heroDescription:
      'Keeping Jain values living and joyful across generations through Sunday Bal Sanskaran sessions for 800+ children, 30+ global Paryushan outreach teams, and 2 dedicated Vaiyavach Dham centres.',
    mobileHeroDescription:
      'Sunday Bal Sanskaran for 800+ kids, 30+ global Paryushan teams, and 2 Vaiyavach Dham centres.',
    ctaLabel: 'View Cultural Events',
    heroCtaLabel: 'Support Cultural Programs',
    secondaryCtaLabel: 'Ask Trust Office',
    image: IMAGES.jainCulture,
    imageAlt: 'Bal Sanskaran cultural gathering in a peaceful Jain temple courtyard',
    fallbackLabel: 'Bal Sanskaran & Paryushan Heritage',
    metrics: [
      {
        label: 'WEEKLY ATTENDANCE',
        value: '800+ Kids',
        description: 'Children attending Sunday Bal Sanskaran temple sessions every week.',
        mobileDescription: 'Sunday Bal Sanskaran kids.',
      },
      {
        label: 'GLOBAL REACH',
        value: '30+ Teams',
        description: 'Trained Paryushan teams serving Jain communities across India and abroad.',
        mobileDescription: 'Global Paryushan teams.',
      },
      {
        label: 'SEVA CENTRES',
        value: '2 Centres',
        description: 'Vaiyavach Dham facilities supporting serene monastic service and hospitality.',
        mobileDescription: 'Vaiyavach Dham centres.',
      },
    ],
    supportHeading: 'Cultural & Heritage Pillars',
    supportSubheading:
      'Passing forward timeless principles of ahimsa, reverence, and community service in everyday language.',
    supportItems: [
      {
        icon: 'sparkles',
        title: 'Sunday Bal Sanskaran',
        description:
          'Interactive storytelling, rituals, and moral learning sessions welcoming 800+ children in temple courtyards.',
        mobileDescription: 'Weekly cultural values sessions for children.',
      },
      {
        icon: 'users',
        title: '30+ Global Paryushan Teams',
        description:
          'Coordinating scholars, singers, and youth volunteers to lead meaningful Paryushan observances worldwide.',
        mobileDescription: 'Coordinated Paryushan outreach teams.',
      },
      {
        icon: 'building',
        title: '2 Vaiyavach Dham Centres',
        description:
          'Dedicated spaces providing clean, calm accommodation and care supporting monastic service.',
        mobileDescription: 'Dedicated Vaiyavach seva centres.',
      },
      {
        icon: 'heart-handshake',
        title: '12+ Active Mumbai Kendras',
        description:
          'Neighbourhood hubs from Opera House to Virar and Dombivali connecting multi-generational families.',
        mobileDescription: 'Community hubs across Mumbai.',
      },
    ],
    fieldUpdateLabel: '[PLACEHOLDER: CULTURAL CALENDAR]',
    fieldUpdateTitle: 'Upcoming Bal Sanskaran & Paryushan Schedule',
    fieldUpdateBody:
      '[Placeholder: Insert verified seasonal Kendra timings, Paryushan team dispatch calendar, and Vaiyavach Dham contact guidelines from the trust office.]',
    fieldUpdateMobileBody: '[Placeholder: Verify seasonal Kendra timings with the trust office.]',
    supportCardTitle: 'Contribute to Cultural & Vaiyavach Seva',
    supportCardBody:
      'Help sustain weekly Bal Sanskaran learning materials, Paryushan outreach logistics, and Vaiyavach Dham upkeep.',
    supportCardMobileBody: 'Support cultural programs and Vaiyavach Dham upkeep.',
    supportCardButton: 'Donate to Cultural Seva',
    supportCardMobileButton: 'Support Seva',
    taxBadge: '12A Tax Exempt',
    contactPerson: TRUST_INFO.helplines.generalContactName,
    contactPhone: TRUST_INFO.helplines.general,
  },
];

export const ANNOUNCEMENTS = [
  {
    id: 'chovihar-2026',
    statusLabel: 'Placeholder · Date Pending',
    category: 'CHOVIHAR',
    title: '[Placeholder: Upcoming Chaturmasik Chovihar Registration Window]',
    body: '[Placeholder: Insert verified 2026 registration dates and VS Dham mobile app link once confirmed by the Chovihar committee (+91 87799 10406).]',
    mobileTitle: '[Placeholder: Chaturmasik Chovihar Registration]',
    mobileBody: '[Placeholder: Confirm 2026 dates with Chovihar desk at +91 87799 10406.]',
    contactPhone: TRUST_INFO.helplines.chovihar,
  },
  {
    id: 'gyan-deepak-2026',
    statusLabel: 'Placeholder · Date Pending',
    category: 'GYAN DEEPAK',
    title: '[Placeholder: Next Gyan Deepak Yojna Exam Schedule]',
    body: '[Placeholder: Insert verified exam date and Mumbai/Surat/Ahmedabad centre list before publishing.]',
    mobileTitle: '[Placeholder: Next Gyan Deepak Yojna Exam Schedule]',
    mobileBody: '[Placeholder: Confirm exam date & centre list before publishing.]',
    contactPhone: TRUST_INFO.helplines.general,
  },
];

export const COMMUNITY_STORIES = [
  {
    id: 'family-story',
    kicker: '[PLACEHOLDER: FAMILY STORY]',
    title: 'Chovihar & Bal Sanskaran Family Reflection',
    body: '[Placeholder: Add a verified quote from a participating parent or child, including their Mumbai Kendra name and year of participation.]',
    attribution: 'Attribution: [Parent Name, Kendra — Pending Verification]',
  },
  {
    id: 'volunteer-story',
    kicker: '[PLACEHOLDER: VOLUNTEER STORY]',
    title: 'On Duty with the Animal Ambulance',
    body: '[Placeholder: Add a verified field note from a Karuna Bhuvan veterinarian or ambulance volunteer in Ghatkopar.]',
    attribution: 'Attribution: [Volunteer Name, Karuna Bhuvan — Pending Verification]',
  },
];
