import { CourseCategoryKey, CourseProgram } from '../types/cms';

interface CourseBlueprint {
  id: string;
  slug: string;
  category: CourseCategoryKey;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  duration: string;
  level: string;
  certification: string;
  location: string;
  heroImage: string;
  summary: string;
  overview: string[];
  focusPillars: { title: string; description: string }[];
  curriculumFocus: { title: string; hours: string; description: string; topics: string[] }[];
  scheduleVariant?: 'ttc' | 'therapy' | 'online' | 'retreat';
  pricing: { name: string; price: string; deposit: string; badge?: string; features: string[] }[];
  featured?: boolean;
  sortOrder: number;
}

const STANDARD_BATCHES = [
  { id: 'b1', dates: '05 Jan – 15 Jan 2027', seatsLeft: 4, status: 'Filling Fast' as const, format: 'In-Person Himalaya' },
  { id: 'b2', dates: '01 Feb – 24 Feb 2027', seatsLeft: 8, status: 'Open' as const, format: 'In-Person Himalaya' },
  { id: 'b3', dates: '03 Mar – 26 Mar 2027', seatsLeft: 10, status: 'Open' as const, format: 'In-Person Himalaya' },
  { id: 'b4', dates: '04 Apr – 27 Apr 2027', seatsLeft: 12, status: 'Open' as const, format: 'In-Person Himalaya' },
  { id: 'b5', dates: '05 May – 28 May 2027', seatsLeft: 6, status: 'Filling Fast' as const, format: 'In-Person Himalaya' },
];

const SCHEDULES = {
  ttc: [
    { time: '05:30 AM', activity: 'Himalayan Awakening & Shatkarma', description: 'Herbal ginger-tulsi tea, Jala Neti cleansing, and silent dawn pranayama overlooking snow-dusted peaks.' },
    { time: '06:30 AM', activity: 'Traditional Hatha & Ashtanga Practice', description: 'Two hours of mindful asana, spinal alignment, bandhas, and drishti cultivation in the cedarwood shala.' },
    { time: '09:00 AM', activity: 'Sattvic Himalayan Breakfast', description: 'Nourishing seasonal organic meals prepared with Ayurvedic spices, mountain grains, and fresh herbal infusions.' },
    { time: '10:30 AM', activity: 'Yoga Philosophy, Sutras & Trauma-Informed Lens', description: 'Interactive discourse bridging Patanjali Yoga Sutras, Advaita Vedanta, and modern nervous-system science.' },
    { time: '12:00 PM', activity: 'Functional Anatomy & Alignment Lab', description: 'Hands-on biomechanics, prop adaptation, safe adjustments, and somatic cueing workshops.' },
    { time: '01:15 PM', activity: 'Ayurvedic Lunch & Silent Rest', description: 'Midday sattvic feast followed by forest walks, journaling, or quiet integration in your sanctuary room.' },
    { time: '03:45 PM', activity: 'Teaching Methodology & Practicum', description: 'Small-group peer teaching, voice modulation, sequencing, and compassionate space-holding feedback.' },
    { time: '05:30 PM', activity: 'Yin, Sound Healing & Evening Meditation', description: 'Restorative unwinding with Himalayan singing bowls, Yoga Nidra, or candlelit Trataka meditation.' },
    { time: '07:15 PM', activity: 'Community Dinner & Sacred Satsang', description: 'Warm evening soup and kirtan chanting under the crisp Himalayan starlight.' },
  ],
  therapy: [
    { time: '06:00 AM', activity: 'Therapeutic Pranayama & Dosha Balancing', description: 'Breathwork tailored to Vata, Pitta, and Kapha constitutions alongside gentle joint-freeing Sukshma Vyayama.' },
    { time: '07:30 AM', activity: 'Clinical Asana & Restorative Therapeutics', description: 'Spine decompression, pelvic stability, and prop-supported restorative postures for chronic pain and burnout.' },
    { time: '09:15 AM', activity: 'Tridoshic Herbal Breakfast', description: 'Customized warm Ayurvedic meals designed for digestive Agni and tissue rejuvenation.' },
    { time: '10:45 AM', activity: 'Ayurvedic Pathology / Polyvagal Science', description: 'Deep study of Panchamahabhutas, Nadi diagnosis, trauma physiology, and therapeutic case formulation.' },
    { time: '01:00 PM', activity: 'Wholesome Lunch & Herbal Decoction Rest', description: 'Quiet midday assimilation in the Himalayan pine courtyard.' },
    { time: '03:30 PM', activity: 'Hands-On Clinical Practicum & Bodywork', description: 'Supervised Abhyanga, Marma point therapy, posture assessment, and one-on-one therapeutic sequencing.' },
    { time: '05:30 PM', activity: 'Somatic Down-Regulation & Sound Bath', description: 'Vagus nerve toning, Yoga Nidra, and Tibetan resonance therapy.' },
    { time: '07:15 PM', activity: 'Light Sattvic Supper & Reflection Circle', description: 'Evening case discussion and mindful silence.' },
  ],
  online: [
    { time: '07:00 AM IST', activity: 'Live Morning Himalayan Shala Stream', description: 'Practice live with our Himalayan acharyas via high-definition multi-angle broadcast or replay anytime.' },
    { time: '10:00 AM IST', activity: 'Interactive Philosophy & Anatomy Module', description: 'Bite-sized, research-rich video lessons with downloadable illustrated manuals and self-study workbooks.' },
    { time: '04:00 PM IST', activity: 'Live Mentorship & Teaching Feedback Circle', description: 'Small-cohort Zoom pods for posture breakdowns, voice coaching, and trauma-informed cueing practice.' },
    { time: 'Weekend Immersion', activity: 'Live Q&A, Practicum & Certification Review', description: 'Submit teaching videos or present live sequences to senior faculty for personalized certification assessment.' },
  ],
  retreat: [
    { time: '06:30 AM', activity: 'Sunrise Mountain Breath & Gentle Flow', description: 'Awaken slowly with Himalayan morning mist, gentle stretching, and heart-opening pranayama.' },
    { time: '08:30 AM', activity: 'Organic Mountain Breakfast', description: 'Fresh seasonal fruits, herbal elixirs, millet porridge, and warm Ayurvedic teas.' },
    { time: '10:30 AM', activity: 'Sacred Circle, Ayurveda & Forest Bathing', description: 'Guided Himalayan pine trail walk, dosha nourishment workshops, and women’s or stillness circles.' },
    { time: '01:00 PM', activity: 'Nourishing Farm-to-Table Lunch', description: 'Vibrant vegetarian mountain cuisine followed by hammock rest or private Ayurveda consultation.' },
    { time: '04:00 PM', activity: 'Yin Yoga, Sound Bath & Deep Rest', description: 'Melt held tension with bolsters, warm herbal oils, and harmonic Tibetan singing bowls.' },
    { time: '07:00 PM', activity: 'Candlelit Dinner & Himalayan Fire Satsang', description: 'Warm nourishing dinner, storytelling, mantra chanting, and peaceful digital-detox evenings.' },
  ],
};

function buildCourse(bp: CourseBlueprint): CourseProgram {
  const sched = SCHEDULES[bp.scheduleVariant || 'ttc'];
  const isOnlineOnly = bp.slug.includes('online');

  return {
    id: bp.id,
    slug: bp.slug,
    category: bp.category,
    categoryLabel: bp.categoryLabel,
    title: bp.title,
    shortTitle: bp.shortTitle,
    subtitle: bp.subtitle,
    duration: bp.duration,
    level: bp.level,
    certification: bp.certification,
    location: bp.location,
    heroImage: bp.heroImage,
    summary: bp.summary,
    overview: bp.overview,
    highlights: bp.focusPillars,
    curriculum: bp.curriculumFocus.map((m, idx) => ({
      id: `${bp.id}-m${idx + 1}`,
      title: m.title,
      hours: m.hours,
      description: m.description,
      topics: m.topics,
    })),
    schedule: sched,
    batches: STANDARD_BATCHES.map((b, idx) => ({
      ...b,
      id: `${bp.id}-b${idx + 1}`,
      format: isOnlineOnly
        ? '100% Live + Self-Paced Online'
        : bp.slug.includes('hybrid')
        ? 'Online + Himalayan Ashram'
        : 'In-Person Himalayan Ashram',
    })),
    pricing: bp.pricing.map((p, idx) => ({
      id: `${bp.id}-p${idx + 1}`,
      ...p,
    })),
    included: isOnlineOnly
      ? [
          'Full Live & Recorded HD Curriculum Access (Lifetime)',
          'Printed & Digital Illustrated Himalayan Training Manuals',
          'Weekly 1-on-1 & Small-Group Faculty Mentorship',
          'Official Karuna Amrit & Yoga Alliance Eligible Certificate',
          'Private Student Sangha & Alumni Community Access',
        ]
      : [
          'Complete Training Tuition & Guided Himalayan Excursions',
          'Eco-Luxury Himalayan Accommodation (Sanctuary Rooms)',
          '3 Daily Sattvic Ayurvedic Vegetarian Meals & Herbal Teas',
          'Printed Yoga Manuals, Journal & Shatkarma Cleansing Kit',
          'Official Certification upon Successful Completion',
          'Access to Cedarwood Shala, Library & Meditation Gardens',
        ],
    notIncluded: isOnlineOnly
      ? ['Yoga Mat & Personal Props (Bolster, Blocks)', 'Optional Printed Hardcover Manual Shipping']
      : ['International / Domestic Airfare & Visa', 'Airport Pickup from Jolly Grant (Dehradun) — available on request', 'Personal Laundry & Private Spa Treatments'],
    faqs: [
      {
        question: 'Do I need prior teaching experience to join this program?',
        answer:
          bp.slug.includes('300') || bp.slug.includes('500')
            ? 'For advanced 300-hour tracks, a foundational 200-hour certification or dedicated personal practice is recommended. For 500-hour combined and all 100/200-hour, therapy, and retreat programs, sincere beginners and intermediate practitioners are warmly welcomed.'
            : 'No prior teaching experience is required. We welcome sincere beginners, dedicated practitioners, and healing professionals ready to immerse in authentic Himalayan yogic wisdom.',
      },
      {
        question: 'How is the WhatsApp booking and seat reservation handled?',
        answer:
          'Every inquiry connects directly with our Himalayan admissions team on WhatsApp (+91 9557961806). After a quick clarity call or chat, you can reserve your preferred room tier with a flexible transferable deposit.',
      },
      {
        question: 'What makes Karuna Amrit Yoga School in the Himalayas unique?',
        answer:
          'Unlike crowded commercial studios, we maintain intimate cohorts of 12–16 students nestled amidst sacred Himalayan cedar forests. Our pedagogy unites unbroken classical lineage with trauma-informed neuroscience and living Ayurveda.',
      },
      {
        question: 'Can dietary restrictions (vegan, gluten-free, allergies) be accommodated?',
        answer:
          'Yes! Our Ayurvedic kitchen prepares fresh, sattvic plant-forward meals daily and happily customizes for vegan, gluten-free, nut-free, or dosha-specific nutritional needs.',
      },
    ],
    featured: Boolean(bp.featured),
    status: 'published',
    sortOrder: bp.sortOrder,
  };
}

const BLUEPRINTS: CourseBlueprint[] = [
  // 1. TEACHER TRAINING
  {
    id: 'ttc-100',
    slug: '100-hours-yoga-ttc-program',
    category: 'teacher-training',
    categoryLabel: 'Teacher Training',
    title: '100 Hours Yoga TTC Program',
    shortTitle: '100 Hours Yoga TTC',
    subtitle: 'An unhurried 11-day Himalayan immersion blending classical Hatha-Vinyasa, nervous-system science, and sacred mountain stillness.',
    duration: '11 Days / 10 Nights',
    level: 'Beginner to Intermediate',
    certification: '100-Hr Karuna Amrit Foundation Certificate',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/hero-himalaya-shala.jpg',
    summary: 'Deepen your personal sadhana and lay an unshakeable foundation in alignment, pranayama, philosophy, and mindful guiding.',
    overview: [
      'Designed as a deliberate, deeply restorative immersion rather than a rushed summary, our 100 Hours Yoga Teacher Training in the Himalayas invites you to slow down to the rhythm of the mountains.',
      'Across eleven transformative days, you will explore foundational Hatha and Vinyasa mechanics, trauma-informed somatic awareness, classical pranayama, and Patanjali’s living philosophy — guided in intimate groups of no more than 14 students.',
      'Whether you wish to test the waters before a full 200-hour path, refine your self-practice, or earn modular credit toward 200-hour certification, this Himalayan sanctuary offers clarity, warmth, and grounded depth.',
    ],
    focusPillars: [
      { title: 'Classical Meets Neuroscience', description: 'Traditional Himalayan Hatha & Pranayama seamlessly woven with polyvagal regulation and safe biomechanics.' },
      { title: 'Intimate Cohort (Max 14)', description: 'Personal hands-on mentorship from senior acharyas rather than factory-style crowded classrooms.' },
      { title: 'Sacred Himalayan Shala', description: 'Open-air cedarwood practice hall overlooking misty pine valleys and snow-capped ridges.' },
      { title: 'Modular 200-Hr Credit', description: 'Credits directly toward completing your 200-Hour RYT Certification within 18 months.' },
    ],
    curriculumFocus: [
      {
        title: 'Module 1: Foundational Hatha & Vinyasa Asana',
        hours: '38 Hours',
        description: 'Cultivate stability, breath-led transition, and structural alignment across sun salutations, standing postures, twists, and inversions.',
        topics: ['35+ Foundational Asanas & Variations', 'Joint Safety & Prop Intelligent Support', 'Bandhas, Drishti & Energetic Alignment', 'Vinyasa Krama Sequencing Basics'],
      },
      {
        title: 'Module 2: Pranayama, Shatkarma & Silent Meditation',
        hours: '22 Hours',
        description: 'Purify the subtle body and quiet the restless mind through Himalayan breath mastery and morning contemplation.',
        topics: ['Nadi Shodhana, Bhramari, Kapalbhati & Ujjayi', 'Jala Neti & Kapal Randhra Dhauti', 'Himalayan Breath-Awareness & Trataka', 'Yoga Nidra Guided Deep Rest'],
      },
      {
        title: 'Module 3: Yoga Philosophy & Trauma-Informed Lens',
        hours: '20 Hours',
        description: 'Move beyond dry textbook lectures into heartfelt dialogue on living the Yamas, Niyamas, and compassionate space-holding.',
        topics: ['Patanjali Yoga Sutras (Ch. 1 & 2)', 'The 8 Limbs in Modern Daily Life', 'Nervous System & Co-Regulation Basics', 'Ethics of Devotion & Seva'],
      },
      {
        title: 'Module 4: Functional Anatomy & Guided Practicum',
        hours: '20 Hours',
        description: 'Understand skeletal variations and practice leading authentic 20-minute sequences with constructive faculty feedback.',
        topics: ['Spine, Hip & Shoulder Biomechanics', 'Observing Bodies & Invitational Cueing', 'Peer Teaching Practicum & Feedback', 'Building Daily Sadhana Habits'],
      },
    ],
    pricing: [
      { name: 'Triple Sanctuary Share', price: '$699 / ₹58,000', deposit: '$250 Deposit', features: ['Shared Mountain-View Room', 'All Tuition & Study Manuals', '3 Daily Ayurvedic Meals', 'Certification Included'] },
      { name: 'Twin Himalayan Room', price: '$977 / ₹81,000', deposit: '$300 Deposit', badge: 'Most Popular', features: ['Twin Private-Bath Room', 'Private Balcony Facing Pines', 'All Tuition & Study Manuals', '3 Daily Ayurvedic Meals'] },
      { name: 'Private Cedar Cottage', price: '$1,197 / ₹99,500', deposit: '$350 Deposit', features: ['Private Luxury Ashram Cottage', '1x Complimentary Abhyanga Massage', 'All Tuition & Study Manuals', 'Airport Transfer Assistance'] },
    ],
    featured: true,
    sortOrder: 1,
  },
  {
    id: 'ttc-200',
    slug: '200-hours-yoga-ttc-program',
    category: 'teacher-training',
    categoryLabel: 'Teacher Training',
    title: '200 Hours Yoga TTC Program',
    shortTitle: '200 Hours Yoga TTC',
    subtitle: 'Our flagship 24-day Yoga Alliance RYT-200 certification in the Himalayas — master Hatha, Ashtanga Vinyasa, anatomy, and authentic teaching.',
    duration: '24 Days / 23 Nights',
    level: 'All Levels Welcome',
    certification: 'Yoga Alliance RYT-200 Certified',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/ttc-practice.jpg',
    summary: 'Transform from dedicated student into a confident, trauma-informed, internationally certified yoga teacher in the birthplace of yoga.',
    overview: [
      'The 200 Hours Yoga Teacher Training at Karuna Amrit Yoga School is a comprehensive 24-day residential pilgrimage into the heart of classical Hatha, Ashtanga Vinyasa Primary Series, pranayama, philosophy, and modern teaching artistry.',
      'Rooted in authentic Himalayan guru-shishya warmth yet structured with modern anatomical precision, every morning begins with sacred pranayama as the sun rises over the Garhwal mountains.',
      'By graduation, you will have taught multiple full-length classes, mastered intelligent sequencing and hands-on assists, and forged lifelong sangha bonds.',
    ],
    focusPillars: [
      { title: 'RYT-200 Global Credential', description: 'Eligible to register immediately with Yoga Alliance International and teach anywhere worldwide.' },
      { title: 'Dual Style Mastery', description: 'Daily morning Hatha alignment + afternoon Ashtanga Vinyasa / Dynamic Flow workshops.' },
      { title: 'Full Practicum Confidence', description: 'Graduate having led 6+ peer & community classes with personalized mentor coaching.' },
      { title: 'Himalayan Excursions', description: 'Sunrise trek to Kunjapuri Temple, sacred Ganga Aarti, and silent forest meditation.' },
    ],
    curriculumFocus: [
      {
        title: 'Module 1: Hatha & Ashtanga Vinyasa Techniques',
        hours: '85 Hours',
        description: 'Comprehensive posture clinics covering 70+ classical postures, Ashtanga Primary Series foundation, and energetic transitions.',
        topics: ['Hatha Alignment & Micro-Adjustments', 'Ashtanga Primary Series Breakdown', 'Inversions, Arm Balances & Backbend Safety', 'Prop Adaptation & Restorative Assists'],
      },
      {
        title: 'Module 2: Pranayama, Kriyas & Meditation',
        hours: '35 Hours',
        description: 'Systematic breath expansion, Kumbhaka retention, mudras, bandhas, and daily silent sitting practices.',
        topics: ['8 Classical Pranayamas & Ratios', 'Pancha Prana Vayus & Chakras', 'Mantra Chanting & Nada Yoga', 'Guided Yoga Nidra & Vipassana'],
      },
      {
        title: 'Module 3: Yogic Philosophy, Bhagavad Gita & Ethics',
        hours: '30 Hours',
        description: 'Study classical texts alongside Ayurveda dosha fundamentals and ethical teacher-student boundaries.',
        topics: ['Patanjali Yoga Sutras & Hatha Pradipika', 'Bhagavad Gita Karma & Bhakti Yoga', 'Ayurveda Basics for Yoga Teachers', 'Seva & Professional Teaching Ethics'],
      },
      {
        title: 'Module 4: Applied Anatomy & Teaching Methodology',
        hours: '50 Hours',
        description: 'Learn skeletal compression vs tension, cueing psychology, trauma-sensitive space holding, and class architecture.',
        topics: ['Musculoskeletal & Respiratory Anatomy', 'Nervous System & Fascia Science', 'Peak-Pose & Thematic Sequencing', 'Final 60-Min Graduation Teaching Exam'],
      },
    ],
    pricing: [
      { name: 'Triple Sanctuary Share', price: '$1,199 / ₹98,000', deposit: '$300 Deposit', features: ['Shared Ashram Room', 'RYT-200 Certification', 'All Organic Sattvic Meals', 'Sacred Himalayan Excursions'] },
      { name: 'Twin Himalayan Room', price: '$1,450 / ₹1,19,000', deposit: '$350 Deposit', badge: 'Best Value', features: ['Twin Room with Mountain View', 'RYT-200 Certification', 'All Organic Sattvic Meals', 'Complimentary Ayurveda Consult'] },
      { name: 'Private Cedar Cottage', price: '$1,850 / ₹1,52,000', deposit: '$400 Deposit', features: ['Private Luxury Cottage', 'RYT-200 Certification', '2x Ayurveda Massage Sessions', 'Dehradun Airport Pickup'] },
    ],
    featured: true,
    sortOrder: 2,
  },
  {
    id: 'ttc-300',
    slug: '300-hours-yoga-ttc-program',
    category: 'teacher-training',
    categoryLabel: 'Teacher Training',
    title: '300 Hours Yoga TTC Program',
    shortTitle: '300 Hours Yoga TTC',
    subtitle: 'An advanced 28-day Himalayan mastery training elevating certified teachers into therapeutic sequencing, subtle body alchemy, and philosophical depth.',
    duration: '28 Days / 27 Nights',
    level: 'Intermediate / RYT-200 Graduates',
    certification: 'Yoga Alliance RYT-300 / RYT-500 Path',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/ttc-practice.jpg',
    summary: 'Refine your voice, master therapeutic sequencing and advanced pranayama, and step into senior leadership as an embodied teacher.',
    overview: [
      'Our 300 Hours Yoga Teacher Training is crafted for 200-hour graduates yearning to move beyond standard choreography into true yogic mastery.',
      'Over 28 immersive days in the Himalayas, you will explore intermediate-to-advanced Hatha & Ashtanga, therapeutic biomechanics, Kundalini & Tantra philosophy, Ayurveda integration, and deep mentoring.',
    ],
    focusPillars: [
      { title: 'Advanced Sequencing Mastery', description: 'Design multi-dimensional vinyasa, therapeutic, and energetic chakra-aligned journeys.' },
      { title: 'Subtle Body & Kundalini', description: 'Prana Vidya, Nadis, Bandha refinement, and extended Kumbhaka pranayama.' },
      { title: 'Therapeutic Injury Adaptation', description: 'Safely guide students navigating scoliosis, disc issues, anxiety, and hormonal shifts.' },
      { title: 'Senior Teaching Critique', description: 'One-on-one mentorship on workshop creation, retreat leading, and authentic voice.' },
    ],
    curriculumFocus: [
      {
        title: 'Module 1: Advanced Asana, Transitions & Assists',
        hours: '110 Hours',
        description: 'Deep backbends, inversions, arm balances, and subtle hands-on therapeutic adjustments.',
        topics: ['Advanced Hatha & Ashtanga Intermediate Concepts', 'Art of Safe Hands-On Adjustments', 'Myofascial Release & Yin Integration', 'Restorative & Prenatal Adaptations'],
      },
      {
        title: 'Module 2: Prana Vidya, Mudras & Deep Meditation',
        hours: '60 Hours',
        description: 'Subtle energetic practices from the Upanishads and Bihar/Himalayan traditions.',
        topics: ['Advanced Kumbhaka & Bandha Locks', 'Tattwa Shuddhi & Ajapa Japa', 'Yoga Nidra Script Creation', 'Sound Resonance & Mantra Sadhana'],
      },
      {
        title: 'Module 3: Upanishads, Samkhya & Ayurveda',
        hours: '60 Hours',
        description: 'Philosophical synthesis connecting classical Advaita Vedanta with tridoshic lifestyle medicine.',
        topics: ['Mandukya & Katha Upanishad', 'Samkhya Karika & Gunas', 'Ayurvedic Seasonal & Dosha Sequencing', 'Holding Space for Deep Emotional Release'],
      },
      {
        title: 'Module 4: Master Practicum & Retreat Leadership',
        hours: '70 Hours',
        description: 'Lead 90-minute masterclasses, design multi-day workshops, and refine ethical business mastery.',
        topics: ['90-Minute Masterclass Design', 'Workshop & Retreat Architecture', 'Voice, Rhythm & Energetic Presence', 'Capstone Teaching Thesis'],
      },
    ],
    pricing: [
      { name: 'Triple Sanctuary Share', price: '$1,490 / ₹1,22,000', deposit: '$350 Deposit', features: ['Shared Mountain Room', 'RYT-300 Certification', 'All Sattvic Meals', 'Study Texts & Kit'] },
      { name: 'Twin Himalayan Room', price: '$1,790 / ₹1,47,000', deposit: '$400 Deposit', badge: 'Recommended', features: ['Twin Private-Bath Room', 'RYT-300 Certification', 'Ayurveda Dosha Assessment', 'All Excursions'] },
      { name: 'Private Cedar Cottage', price: '$2,250 / ₹1,85,000', deposit: '$450 Deposit', features: ['Private Mountain Cottage', 'RYT-300 Certification', '3x Ayurvedic Therapies', 'Airport Transfers Included'] },
    ],
    featured: true,
    sortOrder: 3,
  },
  {
    id: 'ttc-500',
    slug: '500-hours-yoga-ttc-program',
    category: 'teacher-training',
    categoryLabel: 'Teacher Training',
    title: '500 Hours Yoga TTC Program',
    shortTitle: '500 Hours Yoga TTC',
    subtitle: 'A transformative 52-day complete Himalayan residential pilgrimage combining RYT-200 foundation and RYT-300 mastery in one unbroken lineage.',
    duration: '52 Days / 51 Nights',
    level: 'Beginner to Advanced',
    certification: 'Yoga Alliance RYT-500 Master Certification',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/hero-himalaya-shala.jpg',
    summary: 'Immerse fully for nearly two lunar cycles to embody the complete 500-hour Himalayan yoga lineage from foundational alignment to therapeutic mastery.',
    overview: [
      'For those answering a deep inner calling, the 500 Hours Yoga TTC seamlessly bridges our 200-Hour foundational immersion and 300-Hour advanced mastery into one uninterrupted 52-day ashram living experience.',
      'Living through two seasonal rhythms in the Himalayas allows your nervous system, posture, breath, and teaching voice to transform organically from the inside out.',
    ],
    focusPillars: [
      { title: 'Complete RYT-500 Path', description: 'Earn both 200-Hr and 300-Hr certifications consecutively with substantial tuition savings.' },
      { title: '2 Lunar Cycles in Ashram', description: 'True cellular and spiritual transformation through sustained daily Himalayan sadhana.' },
      { title: 'Holistic Lineage Immersion', description: 'Hatha, Ashtanga, Yoga Therapy, Ayurveda, Trauma-Informed & Sound Healing basics.' },
      { title: '1-on-1 Acharya Mentorship', description: 'Personal guidance throughout your 7-week journey to shape your unique teaching gift.' },
    ],
    curriculumFocus: [
      {
        title: 'Phase I (Weeks 1–3): 200-Hour Foundational Embodiment',
        hours: '200 Hours',
        description: 'Build impeccable Hatha & Vinyasa roots, pranayama habits, anatomy fluency, and initial teaching fluency.',
        topics: ['Classical Hatha & Ashtanga Primary', 'Foundational Pranayama & Shatkarma', 'Yoga Sutras & Functional Anatomy', 'Peer Teaching & Sequencing'],
      },
      {
        title: 'Phase II (Weeks 4–7): 300-Hour Therapeutic & Subtle Mastery',
        hours: '300 Hours',
        description: 'Expand into Yoga Therapy, subtle energy work, trauma-informed methodology, Upanishads, and workshop mastery.',
        topics: ['Advanced Asanas & Therapeutic Assists', 'Prana Vidya, Nadis & Yoga Nidra', 'Ayurveda & Nervous System Regulation', 'Masterclasses & Retreat Leadership'],
      },
    ],
    pricing: [
      { name: 'Triple Sanctuary Share', price: '$2,490 / ₹2,05,000', deposit: '$500 Deposit', features: ['51 Nights Shared Sanctuary', 'RYT-500 Dual Certification', 'All Meals & Herbs', 'Excursions & Laundry'] },
      { name: 'Twin Himalayan Room', price: '$2,990 / ₹2,46,000', deposit: '$500 Deposit', badge: 'Complete Immersion', features: ['51 Nights Twin Mountain Room', 'RYT-500 Dual Certification', 'Ayurveda Consult & Therapies', 'All Excursions'] },
      { name: 'Private Cedar Cottage', price: '$3,790 / ₹3,12,000', deposit: '$600 Deposit', features: ['51 Nights Private Cottage', 'RYT-500 Dual Certification', 'Weekly Ayurveda Massages', 'VIP Airport Transfers'] },
    ],
    sortOrder: 4,
  },

  // 2. THERAPY
  {
    id: 'therapy-yoga',
    slug: 'yoga-therapy-course',
    category: 'therapy',
    categoryLabel: 'Therapy',
    title: 'Yoga Therapy Course',
    shortTitle: 'Yoga Therapy Course',
    subtitle: 'Evidence-informed clinical Yoga Chikitsa blending therapeutic asana, pranayama, Ayurvedic assessment, and rehabilitative biomechanics.',
    duration: '21 Days / 20 Nights (200 Hrs)',
    level: 'Teachers, Healers & Sincere Practitioners',
    certification: '200-Hr Certified Himalayan Yoga Therapist',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/ayurveda-therapy.jpg',
    summary: 'Learn to design safe, individualized healing protocols for spinal pain, metabolic conditions, anxiety, insomnia, and chronic fatigue.',
    overview: [
      'Yoga Chikitsa treats the whole human ecosystem — Annamaya (physical), Pranamaya (vital breath), Manomaya (mind), and Vijnanamaya (wisdom) — rather than chasing isolated symptoms.',
      'In this 21-day clinical Himalayan training, doctors, physiotherapists, and yoga teachers collaborate to study functional assessments, therapeutic prop sequences, breath prescriptions, and Ayurvedic dietary companions.',
    ],
    focusPillars: [
      { title: 'Clinical Case Studies', description: 'Work with real therapeutic intakes covering sciatica, hypertension, PCOS, insomnia, and burnout.' },
      { title: 'Panchakosha Healing Model', description: 'Integrate physical rehabilitation with breath chemistry and mind-body neuroplasticity.' },
      { title: 'Prop & Wall Ropes Lab', description: 'Master bolsters, blocks, straps, and Iyengar-inspired therapeutic supports.' },
      { title: 'Ayurveda Synergy', description: 'Pair each therapeutic posture set with appropriate dinacharya and herbal wisdom.' },
    ],
    curriculumFocus: [
      {
        title: 'Module 1: Musculoskeletal & Spine Therapeutics',
        hours: '65 Hours',
        description: 'Rehabilitative protocols for cervical spondylosis, lumbar disc herniation, frozen shoulder, and knee stability.',
        topics: ['Postural & Gait Assessment', 'Decompression & Traction Sequencing', 'Sacroiliac & Pelvic Floor Health', 'Restorative Prop Engineering'],
      },
      {
        title: 'Module 2: Cardiopulmonary, Endocrine & Stress Disorders',
        hours: '60 Hours',
        description: 'Regulate blood pressure, thyroid, diabetes, asthma, and cortisol dysregulation via breath and gentle movement.',
        topics: ['CO2 Tolerance & Slow Pranayama', 'Endocrine Balancing Sequences', 'Digestive & Gut-Brain Axis Yoga', 'Sleep Architecture & Yoga Nidra'],
      },
      {
        title: 'Module 3: Panchakosha Assessment & Client Practicum',
        hours: '75 Hours',
        description: 'Conduct holistic 1-on-1 therapeutic consultations and build 6-week progressive healing plans.',
        topics: ['Client Intake & Contraindications', 'Trauma-Sensitive Therapeutic Touch', 'Live Supervised Case Consultations', 'Ethical Scope of Practice'],
      },
    ],
    scheduleVariant: 'therapy',
    pricing: [
      { name: 'Triple Sanctuary Share', price: '$1,290 / ₹1,06,000', deposit: '$300 Deposit', features: ['20 Nights Ashram Stay', 'Clinical Therapy Manual', 'All Sattvic Meals', 'Certification'] },
      { name: 'Twin Himalayan Room', price: '$1,550 / ₹1,28,000', deposit: '$350 Deposit', badge: 'Most Popular', features: ['Twin Mountain Room', '1x Private Nadi Assessment', 'Clinical Therapy Manual', 'All Sattvic Meals'] },
      { name: 'Private Cedar Cottage', price: '$1,950 / ₹1,60,000', deposit: '$400 Deposit', features: ['Private Cedar Cottage', '2x Ayurveda Treatments', 'Clinical Kit & Certification', 'Airport Pickup'] },
    ],
    featured: true,
    sortOrder: 5,
  },
  {
    id: 'therapy-ayurveda-1yr',
    slug: 'ayurveda-course-1-year',
    category: 'therapy',
    categoryLabel: 'Therapy',
    title: 'Ayurveda Course - 1 Year',
    shortTitle: 'Ayurveda Course - 1 Year',
    subtitle: 'A comprehensive 1-Year Hybrid & Residential Himalayan Diploma in Classical Ayurveda, Herbology, Panchakarma, and Pulse Diagnosis.',
    duration: '12 Months (Hybrid + 30-Day Himalayan Clinical)',
    level: 'Open to Dedicated Learners & Health Practitioners',
    certification: '1-Year Diploma in Ayurvedic Lifestyle & Panchakarma',
    location: 'Online + Upper Himalayas Clinical Residency',
    heroImage: './images/ayurveda-therapy.jpg',
    summary: 'Master the complete 5,000-year-old "Science of Life" through structured online study and immersive clinical apprenticeship in the Himalayas.',
    overview: [
      'True Ayurveda cannot be learned in a weekend. Our 1-Year Ayurveda Diploma combines nine months of live weekly Vaidya-led lectures and herbal formulation studies with a transformative 30-day clinical residency in our Himalayan Panchakarma sanctuary.',
      'You will study Charaka Samhita and Ashtanga Hridaya principles, learn Nadi Pariksha (pulse reading), prepare classical herbal decoctions, and assist in authentic detoxification therapies.',
    ],
    focusPillars: [
      { title: 'Vaidya Lineage Faculty', description: 'Taught by traditional B.A.M.S. Ayurvedic physicians and Himalayan herbalists.' },
      { title: 'Seasonal Ritucharya Mastery', description: 'Experience healing transitions across seasonal cycles with guided clinical case logs.' },
      { title: '30-Day Panchakarma Residency', description: 'Hands-on clinical immersion in Abhyanga, Shirodhara, Basti, Nasya & herbal apothecary.' },
      { title: 'Practice Launch Blueprint', description: 'Graduate ready to run Ayurvedic wellness consultations and lifestyle retreats.' },
    ],
    curriculumFocus: [
      {
        title: 'Quarter 1: Tridosha, Dhatus & Agni Foundations',
        hours: '150 Hours',
        description: 'Master Prakriti vs Vikriti analysis, digestive fire mechanics, and Ama detoxification.',
        topics: ['Panchamahabhutas & 20 Gunas', 'Vata-Pitta-Kapha Constitutional Testing', 'Saptadhatus & Ojas Immunity', 'Ayurvedic Nutrition & Spices'],
      },
      {
        title: 'Quarter 2: Dravyaguna (Herbology) & Classical Formulations',
        hours: '150 Hours',
        description: 'Study 60+ Himalayan & Ayurvedic botanicals, Rasapanchaka pharmacology, and home apothecary making.',
        topics: ['Rasa, Virya, Vipaka & Prabhava', 'Taila, Ghrita, Kwatha & Churna Prep', 'Adaptogens & Rasayana Rejuvenation', 'Women’s & Mental Health Herbs'],
      },
      {
        title: 'Quarter 3: Nadi Pariksha & Disease Pathology (Roga Nidana)',
        hours: '150 Hours',
        description: 'Learn pulse, tongue, and facial diagnosis alongside clinical consultation frameworks.',
        topics: ['Ashtavidha Pariksha Examination', 'Six Stages of Disease (Shatkriyakala)', 'Autoimmune, Gut & Skin Protocols', 'Case Writing & Ethics'],
      },
      {
        title: 'Quarter 4: 30-Day Himalayan Panchakarma Clinical',
        hours: '200 Hours',
        description: 'Residential clinical practicum performing Purvakarma, Panchakarma, and therapeutic Ayurvedic cooking.',
        topics: ['Abhyanga, Shirodhara & Swedana', 'Panchakarma Five-Fold Detoxification', 'Marma Chikitsa & Rasayana Cooking', 'Final Viva & Diploma Graduation'],
      },
    ],
    scheduleVariant: 'therapy',
    pricing: [
      { name: 'Full 1-Year Tuition (Twin Residency)', price: '$3,400 / ₹2,80,000', deposit: '$500 Deposit', badge: 'Flexible Installments', features: ['9 Months Live Online + Recordings', '30-Day Himalayan Twin Stay & Meals', 'Herbal Apothecary Kit', '1-Year Ayurveda Diploma'] },
      { name: 'Full 1-Year (Private Cottage Residency)', price: '$4,100 / ₹3,38,000', deposit: '$600 Deposit', features: ['9 Months Live Online + Recordings', '30-Day Private Cedar Cottage', 'Personal Panchakarma Detox', 'Vaidya Mentorship'] },
    ],
    sortOrder: 6,
  },
  {
    id: 'therapy-ayur-massage',
    slug: 'ayur-massage',
    category: 'therapy',
    categoryLabel: 'Therapy',
    title: 'Ayur Massage',
    shortTitle: 'Ayur Massage',
    subtitle: 'Intensive 14-day hands-on training in traditional Ayurvedic Abhyanga, Shirodhara, Marma point therapy, and herbal oil alchemy.',
    duration: '14 Days / 13 Nights (100 Hrs)',
    level: 'Beginners & Bodyworkers Welcome',
    certification: '100-Hr Certified Ayurvedic Bodywork Therapist',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/ayurveda-therapy.jpg',
    summary: 'Master rhythmic meditative strokes, warm medicated oil therapies, Kizhi poultices, and 107 sacred Marma points.',
    overview: [
      'Ayurvedic bodywork is a sacred dialogue of prana, warm herbalized oils, and rhythmic intention. Our 14-day Ayur Massage immersion trains your hands to listen deeply to tissue tension, lymphatic stagnation, and energetic blockages.',
      'Each day pairs morning dosha anatomy with three hours of guided hands-on table and floor mat practice in our copper-and-cedarwood treatment sanctuary.',
    ],
    focusPillars: [
      { title: '6 Signature Therapies', description: 'Master Abhyanga, Shirodhara, Udwarthana, Patra Pinda Sweda (Kizhi), Padabhyanga & Kati Basti.' },
      { title: 'Marma Point Mastery', description: 'Locate and gently stimulate vital energetic junctions for profound pain and emotional relief.' },
      { title: 'Herbal Oil Infusions', description: 'Brew warm sesame, Mahanarayana, and Brahmi oils fresh in our Himalayan kitchen.' },
      { title: 'Ergonomic Body Mechanics', description: 'Deliver deeply restorative sessions using breath and weight rather than strained thumbs.' },
    ],
    curriculumFocus: [
      {
        title: 'Module 1: Abhyanga & Tridoshic Oil Selection',
        hours: '35 Hours',
        description: 'Full-body synchronized and solo Abhyanga choreography tailored to Vata, Pitta, and Kapha needs.',
        topics: ['7-Posture Classical Abhyanga Flow', 'Tailoring Oil Temperature & Pressure', 'Lymphatic & Circulatory Strokes', 'Herbal Steam (Bashpa Swedana)'],
      },
      {
        title: 'Module 2: Shirodhara, Kizhi & Localized Bastis',
        hours: '35 Hours',
        description: 'Deliver soothing third-eye oil streams, warm herbal bolus massages, and spinal oil reservoirs.',
        topics: ['Shirodhara Flow & Nervous System Reset', 'Patra Pinda & Choorna Swedana Boluses', 'Kati, Janu & Greeva Basti Dough Rings', 'Padabhyanga Marma Foot Therapy'],
      },
      {
        title: 'Module 3: Marma Chikitsa & Therapist Self-Care',
        hours: '30 Hours',
        description: 'Energetic hygiene, grounding rituals, client intake, and supervised graduation bodywork clinic.',
        topics: ['Key Marma Points for Stress & Pain', 'Therapist Grounding & Breath Hygiene', 'Contra-indications & Sanitation', '90-Min Practical Massage Assessment'],
      },
    ],
    scheduleVariant: 'therapy',
    pricing: [
      { name: 'Triple Sanctuary Share', price: '$849 / ₹70,000', deposit: '$250 Deposit', features: ['13 Nights Shared Stay', 'All Oils, Herbs & Bolus Kits', '3 Daily Sattvic Meals', 'Therapist Certificate'] },
      { name: 'Twin Himalayan Room', price: '$1,090 / ₹89,500', deposit: '$300 Deposit', badge: 'Popular Choice', features: ['Twin Mountain View Room', '1x Complimentary Shirodhara', 'All Oils & Training Materials', 'Therapist Certificate'] },
      { name: 'Private Cedar Cottage', price: '$1,390 / ₹1,14,000', deposit: '$350 Deposit', features: ['Private Cedar Cottage', '2x Private Sessions', 'All Oils & Training Materials', 'Airport Pickup Help'] },
    ],
    sortOrder: 7,
  },
  {
    id: 'therapy-trauma-informed',
    slug: 'nervous-system-regulation-trauma-informed-yttc',
    category: 'therapy',
    categoryLabel: 'Therapy',
    title: 'Nervous System Regulation & Trauma-Informed Yoga Teacher Training',
    shortTitle: 'Trauma-Informed YTTC',
    subtitle: 'A groundbreaking 14-day Himalayan specialization bridging Polyvagal Theory, Somatic Experiencing principles, and invitational yoga.',
    duration: '14 Days / 13 Nights (100 Hrs)',
    level: 'Yoga Teachers, Therapists, Educators & Seekers',
    certification: '100-Hr Trauma-Informed & Nervous System Specialist (YACEP)',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/sound-healing-meditation.jpg',
    summary: 'Learn how trauma lives in the autonomic nervous system and how to hold fiercely safe, choice-centered spaces for profound somatic healing.',
    overview: [
      'Traditional yoga classes can unintentionally overwhelm dysregulated nervous systems through rigid commands, unsolicited physical assists, or intense breath holds. This specialized training transforms how you guide movement, stillness, and breath.',
      'Guided amidst the grounding quiet of the Himalayas, we weave Stephen Porges’ Polyvagal Theory, interoceptive awareness, pendulation, and yogic Kosha philosophy into practical teaching mastery.',
    ],
    focusPillars: [
      { title: 'Polyvagal & Autonomic Mapping', description: 'Recognize ventral vagal safety, sympathetic mobilization, and dorsal freeze in real time.' },
      { title: 'Invitational Language Lab', description: 'Replace command-based cueing with empowering, agency-restoring somatic invitations.' },
      { title: 'Somatic Titration & Pendulation', description: 'Help students gently release stored survival energy without emotional overwhelm.' },
      { title: 'YACEP Continuing Education', description: 'Qualifies for 100 Yoga Alliance Continuing Education hours and specialized practitioner credential.' },
    ],
    curriculumFocus: [
      {
        title: 'Module 1: Neurobiology of Stress & Polyvagal Theory',
        hours: '35 Hours',
        description: 'Understand neuroception, vagal tone, window of tolerance, and how trauma shapes fascia and breath.',
        topics: ['3 Autonomic Pathways in Asana', 'Neuroception & Environmental Safety', 'Window of Tolerance Expansion', 'Somatic Markers of Freeze & Fawn'],
      },
      {
        title: 'Module 2: Trauma-Sensitive Asana, Touch & Breath',
        hours: '35 Hours',
        description: 'Adapt postures, eye-gaze options, room setup, and safe breathwork for anxiety and PTSD recovery.',
        topics: ['Choice-Based Cueing Architecture', 'Why & When to Omit Physical Assists', 'Safe vs Triggering Pranayamas', 'Orienting, Grounding & Voo Sounding'],
      },
      {
        title: 'Module 3: Somatic Holding & Clinical Practicum',
        hours: '30 Hours',
        description: 'Co-regulation, vicarious trauma prevention for teachers, and supervised trauma-informed class delivery.',
        topics: ['Holding Tears & Emotional Release Safely', 'Scope of Practice & Referral Ethics', 'Teacher Nervous-System Hygiene', 'Capstone Trauma-Informed Class'],
      },
    ],
    scheduleVariant: 'therapy',
    pricing: [
      { name: 'Triple Sanctuary Share', price: '$899 / ₹74,000', deposit: '$250 Deposit', features: ['13 Nights Ashram Stay', 'Polyvagal Yoga Workbook', 'All Sattvic Meals', '100-Hr Specialist Certificate'] },
      { name: 'Twin Himalayan Room', price: '$1,150 / ₹94,500', deposit: '$300 Deposit', badge: 'Most Popular', features: ['Twin Mountain View Room', 'Small-Group Mentorship', 'Polyvagal Workbook', '100-Hr Specialist Certificate'] },
      { name: 'Private Cedar Cottage', price: '$1,450 / ₹1,19,000', deposit: '$350 Deposit', features: ['Private Cedar Cottage', '1-on-1 Somatic Session', 'All Meals & Materials', 'Airport Pickup Help'] },
    ],
    sortOrder: 8,
  },

  // 3. HYBRID & ONLINE
  {
    id: 'hybrid-200',
    slug: '200-hour-hybrid-yttc',
    category: 'hybrid-online',
    categoryLabel: 'Hybrid & Online',
    title: '200 Hour Hybrid YTTC',
    shortTitle: '200 Hour Hybrid YTTC',
    subtitle: 'Complete 100 hours of theory, anatomy, and philosophy from home, then join us for a soulful 12-day Himalayan shala residency.',
    duration: '8 Weeks Online + 12 Days in Himalaya',
    level: 'All Levels Welcome',
    certification: 'Yoga Alliance RYT-200 Certified',
    location: 'Global Online + Upper Himalayas Residency',
    heroImage: './images/ttc-practice.jpg',
    summary: 'Built for working professionals who want deep live Himalayan mentorship without taking a full month off work.',
    overview: [
      'Can’t step away from family or career for four consecutive weeks, yet still crave the unmistakable magic of practicing in the Himalayas? Our 200 Hour Hybrid YTTC gives you the best of both worlds.',
      'Spend 8 unhurried weeks online absorbing Yoga Sutras, functional anatomy, and sequencing methodology with weekly live faculty pods—then arrive in the Himalayas for 12 days of pure morning shala practice, hands-on adjustments, and graduation.',
    ],
    focusPillars: [
      { title: 'Only 12 Days Away From Home', description: 'Fits easily into a two-week annual leave while earning the full RYT-200 credential.' },
      { title: 'Deep Pre-Immersion Prep', description: 'Arrive in India already fluent in Sanskrit posture names, Sutras, and anatomy.' },
      { title: 'Live Weekly Coaching Pods', description: 'Never feel isolated — connect weekly with your Himalayan cohort before meeting in person.' },
      { title: 'Lifetime Replay Library', description: 'Keep permanent access to all online lectures, posture breakdowns, and PDFs.' },
    ],
    curriculumFocus: [
      {
        title: 'Part 1 (Online — 100 Hrs): Philosophy, Anatomy & Cueing Lab',
        hours: '100 Hours',
        description: 'Flexible self-paced HD modules paired with live weekend Zoom mentorship and posture feedback.',
        topics: ['Yoga Sutras & Hatha Pradipika', 'Musculoskeletal & Breath Anatomy', 'Sequencing Architecture & Sanskrit', 'Guided Home Sadhana Journal'],
      },
      {
        title: 'Part 2 (Himalayas — 100 Hrs): Shala Practice & Teaching Exam',
        hours: '100 Hours',
        description: 'Twelve concentrated days of live morning Hatha/Ashtanga, alignment assists, kirtan, and graduation practicum.',
        topics: ['Daily Himalayan Dawn Pranayama & Asana', 'Safe Hands-On Adjustments Lab', 'Peer & Community Teaching Exams', 'Sacred Ganga Aarti & Graduation Fire Ceremony'],
      },
    ],
    pricing: [
      { name: 'Online + Triple Himalayan Share', price: '$1,099 / ₹90,000', deposit: '$300 Deposit', features: ['100 Hrs Online Portal', '12 Days Triple Room & Meals', 'RYT-200 Certification', 'Lifetime Video Access'] },
      { name: 'Online + Twin Himalayan Room', price: '$1,299 / ₹1,07,000', deposit: '$350 Deposit', badge: 'Most Chosen', features: ['100 Hrs Online Portal', '12 Days Twin Mountain Room', 'RYT-200 Certification', '1-on-1 Mentorship Call'] },
      { name: 'Online + Private Cedar Cottage', price: '$1,599 / ₹1,32,000', deposit: '$400 Deposit', features: ['100 Hrs Online Portal', '12 Days Private Cottage', 'Complimentary Abhyanga', 'Dehradun Transfer Support'] },
    ],
    featured: true,
    sortOrder: 9,
  },
  {
    id: 'hybrid-300',
    slug: '300-hour-hybrid-yttc',
    category: 'hybrid-online',
    categoryLabel: 'Hybrid & Online',
    title: '300 Hour Hybrid YTTC',
    shortTitle: '300 Hour Hybrid YTTC',
    subtitle: 'Advance to RYT-500 with 150 hours of deep therapeutic & philosophical study online followed by a 16-day Himalayan residency.',
    duration: '12 Weeks Online + 16 Days in Himalaya',
    level: 'RYT-200 Certified Teachers',
    certification: 'Yoga Alliance RYT-300 / RYT-500 Certified',
    location: 'Global Online + Upper Himalayas Residency',
    heroImage: './images/hero-himalaya-shala.jpg',
    summary: 'Elevate your teaching career flexibly — absorb subtle anatomy and Upanishadic wisdom online, then refine masterclasses in person.',
    overview: [
      'Designed specifically for active yoga teachers with classes and clients at home, the 300 Hour Hybrid YTTC lets you integrate advanced therapeutic principles directly into your weekly teaching before arriving in the Himalayas.',
      'Your 16-day mountain residency focuses intensively on embodied practicum, subtle pranayama, hands-on therapeutics, and sound-assisted deep rest.',
    ],
    focusPillars: [
      { title: 'Apply As You Learn', description: 'Test therapeutic sequences with your real students at home during the 12-week online phase.' },
      { title: '16-Day Himalayan Intensive', description: 'Concentrated shala refinement, advanced assists, and mountain stillness.' },
      { title: 'RYT-500 Upgrade', description: 'Combines seamlessly with any Yoga Alliance 200-Hr certificate.' },
      { title: 'Faculty Thesis Review', description: 'Personal mentorship on your signature specialty workshop or retreat.' },
    ],
    curriculumFocus: [
      {
        title: 'Part 1 (Online — 150 Hrs): Therapeutics, Upanishads & Ayurveda',
        hours: '150 Hours',
        description: 'Deep theoretical and clinical groundwork delivered via live seminars and HD masterclasses.',
        topics: ['Upanishads & Tantra Philosophy', 'Ayurveda & Dosha Sequencing', 'Injury Modification & Polyvagal Care', '90-Min Masterclass Design'],
      },
      {
        title: 'Part 2 (Himalayas — 150 Hrs): Embodied Mastery & Practicum',
        hours: '150 Hours',
        description: 'Two weeks of high-touch shala mentorship, subtle pranayama, and final teaching evaluations.',
        topics: ['Intermediate Asana & Safe Assists', 'Advanced Kumbhaka & Mudra Sadhana', 'Sound & Yoga Nidra Facilitation', 'Final 90-Minute Masterclass Exam'],
      },
    ],
    pricing: [
      { name: 'Online + Triple Himalayan Share', price: '$1,390 / ₹1,14,000', deposit: '$350 Deposit', features: ['150 Hrs Online Mastery', '16 Days Ashram Stay & Meals', 'RYT-300 Certification', 'Lifetime Replay Library'] },
      { name: 'Online + Twin Himalayan Room', price: '$1,650 / ₹1,36,000', deposit: '$400 Deposit', badge: 'Best Value', features: ['150 Hrs Online Mastery', '16 Days Twin Mountain Room', 'RYT-300 Certification', 'Ayurveda Consultation'] },
      { name: 'Online + Private Cedar Cottage', price: '$2,050 / ₹1,68,000', deposit: '$450 Deposit', features: ['150 Hrs Online Mastery', '16 Days Private Cottage', '2x Ayurveda Massages', 'Airport Transfer Support'] },
    ],
    sortOrder: 10,
  },
  {
    id: 'online-200',
    slug: '200-hour-online-yttc',
    category: 'hybrid-online',
    categoryLabel: 'Hybrid & Online',
    title: '200 Hour Online YTTC',
    shortTitle: '200 Hour Online YTTC',
    subtitle: 'Bring the Himalayan ashram into your living room — full RYT-200 certification through live interactive streaming and lifetime HD curriculum.',
    duration: '10 Weeks Live Cohort or 6-Month Self-Paced',
    level: 'All Levels Welcome',
    certification: 'Yoga Alliance RYT-200 Online Certified',
    location: '100% Online Live from the Himalayas',
    heroImage: './images/ttc-practice.jpg',
    summary: 'Authentic Himalayan teaching, daily live practice streams, personal video posture reviews, and global sangha from anywhere on Earth.',
    overview: [
      'Experience the warmth and rigor of Karuna Amrit Yoga School without boarding a flight. Broadcast directly from our cedarwood shala in the Himalayas, our 200 Hour Online YTTC blends structured pre-recorded mastery with intimate live Zoom mentorship across multiple time zones.',
      'Every student receives individualized alignment feedback via video submissions, interactive philosophy circles, and full Yoga Alliance 200-hour certification.',
    ],
    focusPillars: [
      { title: 'Time-Zone Friendly Live Pods', description: 'Morning and evening live stream options for Americas, Europe, Asia, and Australia.' },
      { title: '1-on-1 Alignment Reviews', description: 'Submit short practice clips and receive detailed personalized biomechanics coaching.' },
      { title: 'Full Digital & Printable Kit', description: '280-page illustrated Himalayan manual, sequencing templates, and audio Yoga Nidra tracks.' },
      { title: 'Future Ashram Credit', description: 'Receive a $200 alumni voucher toward any future in-person Himalayan retreat or 300-Hr TTC.' },
    ],
    curriculumFocus: [
      {
        title: 'Module 1: Hatha & Vinyasa Posture Mechanics',
        hours: '85 Hours',
        description: 'Frame-by-frame alignment breakdowns, modifications, and home practice routines.',
        topics: ['70+ Core Postures & Contraindications', 'Breath-Synchronized Vinyasa Flows', 'Working With Props at Home', 'Camera-Friendly Teaching Presence'],
      },
      {
        title: 'Module 2: Pranayama, Meditation & Philosophy',
        hours: '65 Hours',
        description: 'Build an unshakeable home meditation habit and master Patanjali’s Sutras.',
        topics: ['Daily Guided Breathwork Sessions', 'Yoga Sutras & Eight Limbs', 'Chakra & Nadi Energetics', 'Trauma-Informed Online Space Holding'],
      },
      {
        title: 'Module 3: Anatomy, Sequencing & Live Practicum',
        hours: '50 Hours',
        description: 'Learn online and studio class architecture and lead your graduation class live.',
        topics: ['Applied Anatomy & Joint Safety', 'Thematic & Peak-Pose Templates', 'Live Group Practicum Teaching', 'Launching Online & Local Classes'],
      },
    ],
    scheduleVariant: 'online',
    pricing: [
      { name: 'Self-Paced + Group Mentorship', price: '$599 / ₹49,500', deposit: '$150 Deposit', features: ['Lifetime HD Video Portal', 'Bi-Weekly Live Mentorship', 'Video Posture Feedback', 'RYT-200 Certification'] },
      { name: '10-Week Live Himalayan Cohort', price: '$799 / ₹66,000', deposit: '$200 Deposit', badge: 'Most Interactive', features: ['Daily Live Shala Zoom Classes', 'Weekly 1-on-1 Faculty Check-in', 'Printed Manual Shipped Worldwide', 'RYT-200 Certification'] },
    ],
    sortOrder: 11,
  },

  // 4. SPECIALIZED
  {
    id: 'spec-sound-yin',
    slug: 'sound-healing-yin-yoga-ttc',
    category: 'specialized',
    categoryLabel: 'Specialized',
    title: 'Sound Healing & Yin Yoga TTC',
    shortTitle: 'Sound Healing & Yin TTC',
    subtitle: 'A deeply nourishing 12-day Himalayan synergy uniting fascia-releasing Yin Yoga, Meridian TCM theory, and Tibetan Singing Bowl healing.',
    duration: '12 Days / 11 Nights (100 Hrs)',
    level: 'All Levels & Certified Teachers',
    certification: '100-Hr Sound Healing & Yin Yoga Specialist (YACEP)',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/sound-healing-meditation.jpg',
    summary: 'Learn how acoustic harmonics and long-held Yin stillness melt deep myofascial tension and restore emotional equilibrium.',
    overview: [
      'When the quiet floor postures of Yin Yoga meet the resonant frequencies of hand-hammered Himalayan singing bowls, the nervous system drops effortlessly into theta-wave restoration.',
      'Across twelve tranquil days, you will study Traditional Chinese Medicine meridians, myofascial hydration, bowl acoustics, chakra harmonic intervals, and how to orchestrate deeply moving Yin-Sound immersions.',
    ],
    focusPillars: [
      { title: '7-Metal Himalayan Bowls', description: 'Train on authentic hand-beaten Tibetan singing bowls, tingshas, gongs, and crystal bowls.' },
      { title: 'Fascia & TCM Meridians', description: 'Target Liver, Kidney, Heart, and Lung meridians through functional Yin skeletal variation.' },
      { title: 'Sound Bath Orchestration', description: 'Master striking techniques, binaural overtones, and body-placement bowl protocols.' },
      { title: 'Ready-to-Lead Workshops', description: 'Leave with 5 complete themed Yin + Sound Healing class scripts.' },
    ],
    curriculumFocus: [
      {
        title: 'Module 1: Functional Yin Yoga & Myofascial Anatomy',
        hours: '45 Hours',
        description: 'Understand tension vs compression, connective tissue remodeling, and prop-supported Yin shapes.',
        topics: ['25 Core Yin Postures & Rebound', 'Bone-Shape Variations (Paul Grilley Lens)', '12 Organ Meridians & Emotional Flow', 'Bolster & Blanket Prop Mastery'],
      },
      {
        title: 'Module 2: Himalayan Sound Healing & Nada Yoga',
        hours: '35 Hours',
        description: 'Explore cymatics, brainwave entrainment, Tibetan bowl intervals, and chanting acoustics.',
        topics: ['Science of Frequency & Brainwaves', 'Single & Multi-Bowl Aura Cleansing', 'Body Placement Sound Massage', 'Gong, Chime & Mantra Integration'],
      },
      {
        title: 'Module 3: Designing Yin-Sound Ceremonies',
        hours: '20 Hours',
        description: 'Combine silence, poetic guidance, and harmonic layering into unforgettable 90-minute journeys.',
        topics: ['Room Acoustics & Nervous System Pacing', 'Safe Volume & Trauma Awareness', 'Peer Yin-Sound Facilitation Exam', 'Singing Bowl Care & Selection Guide'],
      },
    ],
    pricing: [
      { name: 'Triple Sanctuary Share', price: '$899 / ₹74,000', deposit: '$250 Deposit', features: ['11 Nights Ashram Stay', 'Full Sound & Yin Training', 'All Sattvic Meals', '100-Hr Specialist Certificate'] },
      { name: 'Twin Himalayan Room', price: '$1,120 / ₹92,000', deposit: '$300 Deposit', badge: 'Most Popular', features: ['Twin Mountain Room', 'Complimentary Singing Bowl Gift', 'All Sattvic Meals', '100-Hr Specialist Certificate'] },
      { name: 'Private Cedar Cottage', price: '$1,420 / ₹1,16,000', deposit: '$350 Deposit', features: ['Private Cedar Cottage', 'Private Sound Healing Session', 'Singing Bowl Starter Gift', 'Airport Transfer Help'] },
    ],
    featured: true,
    sortOrder: 12,
  },
  {
    id: 'spec-yoga-nidra',
    slug: 'yoga-nidra-meditation-ttc',
    category: 'specialized',
    categoryLabel: 'Specialized',
    title: 'Yoga Nidra & Meditation TTC',
    shortTitle: 'Yoga Nidra & Meditation TTC',
    subtitle: 'Master the art of conscious yogic sleep, Sankalpa reprogramming, Himalayan breath awareness, and silent meditation leadership.',
    duration: '10 Days / 9 Nights (80 Hrs)',
    level: 'Teachers, Coaches, Therapists & Seekers',
    certification: '80-Hr Yoga Nidra & Meditation Facilitator (YACEP)',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/sound-healing-meditation.jpg',
    summary: 'Guide profound inner journeys from beta stress into delta stillness using classical Satyananda & Himalayan Yoga Nidra lineages.',
    overview: [
      'A single hour of authentic Yoga Nidra offers restoration comparable to four hours of deep sleep — while opening the doorway to subconscious Sankalpa transformation.',
      'In this 10-day Himalayan retreat-training, you will experience twice-daily guided Yoga Nidra, learn eight traditional meditation techniques, and master the vocal cadence that effortlessly induces deep stillness.',
    ],
    focusPillars: [
      { title: 'Classical 8-Stage Yoga Nidra', description: 'Master rotation of consciousness, breath counting, opposite sensations, and chidakasha visualization.' },
      { title: 'Voice & Hypnotic Cadence', description: 'Train vocal warmth, pacing, silence pauses, and trauma-safe meditative phrasing.' },
      { title: '8 Meditation Lineages', description: 'Explore Antar Mouna, Trataka, So-Ham, Ajapa Japa, Vipassana, and Metta meditation.' },
      { title: 'Sleep & Anxiety Protocols', description: 'Create tailored audio scripts for insomnia, burnout, grief, and creative clarity.' },
    ],
    curriculumFocus: [
      {
        title: 'Module 1: Science & Stages of Yoga Nidra',
        hours: '40 Hours',
        description: 'Neuroscience of hypnagogic states, brainwaves, and the eight classical limbs of Yoga Nidra.',
        topics: ['Alpha, Theta & Delta Brainwave Shifts', 'Crafting Authentic Sankalpas', 'Body Scan & Prana Visualization', 'Adapting Nidra for Trauma & Insomnia'],
      },
      {
        title: 'Module 2: Himalayan Meditation & Vocal Mastery',
        hours: '40 Hours',
        description: 'Experience and teach seated contemplative techniques alongside live script recording practicum.',
        topics: ['Antar Mouna (Inner Silence) Stages', 'Candle Gazing (Trataka) & Nada', 'Vocal Tone, Pacing & Silence Art', 'Record Your Own Guided Nidra Track'],
      },
    ],
    pricing: [
      { name: 'Triple Sanctuary Share', price: '$749 / ₹61,500', deposit: '$200 Deposit', features: ['9 Nights Ashram Stay', 'Meditation & Nidra Manual', 'All Sattvic Meals', '80-Hr Facilitator Certificate'] },
      { name: 'Twin Himalayan Room', price: '$950 / ₹78,000', deposit: '$250 Deposit', badge: 'Best Value', features: ['Twin Mountain Room', 'Studio-Recorded Practicum Audio', 'All Sattvic Meals', '80-Hr Facilitator Certificate'] },
      { name: 'Private Cedar Cottage', price: '$1,220 / ₹1,00,000', deposit: '$300 Deposit', features: ['Private Cedar Cottage', '1-on-1 Sankalpa Coaching', 'Recorded Audio & Manual', 'Airport Transfer Help'] },
    ],
    sortOrder: 13,
  },
  {
    id: 'spec-sound-ashtanga',
    slug: 'sound-healing-ashtanga-ttc',
    category: 'specialized',
    categoryLabel: 'Specialized',
    title: 'Sound Healing & Ashtanga TTC',
    shortTitle: 'Sound Healing & Ashtanga TTC',
    subtitle: 'A rare alchemy of fiery Mysore-style Ashtanga Vinyasa discipline balanced by soothing Himalayan Sound Healing harmonics.',
    duration: '14 Days / 13 Nights (100 Hrs)',
    level: 'Intermediate Practitioners & Teachers',
    certification: '100-Hr Ashtanga & Sound Healing Specialist (YACEP)',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/ttc-practice.jpg',
    summary: 'Balance Surya-powered Ashtanga Tristhana precision each morning with Chandra-cooling singing bowl sound therapy each evening.',
    overview: [
      'Ashtanga Vinyasa builds radiant tapas, breath-synchronized strength, and laser focus; Sound Healing dissolves excess heat, softens over-efforting, and invites deep parasympathetic integration.',
      'This unique 14-day Himalayan training explores the full Primary Series mechanics alongside Tibetan bowl acoustics, chanting of the Ashtanga opening/closing mantras, and harmonic savasana orchestration.',
    ],
    focusPillars: [
      { title: 'Mysore & Led Primary Series', description: 'Receive daily individualized modifications, vinyasa counting, and jump-back mechanics.' },
      { title: 'Tristhana & Nada Harmony', description: 'Unite Ujjayi breath, Bandhas, and Drishti with sacred Sanskrit vibrational acoustics.' },
      { title: 'Harmonic Recovery Baths', description: 'Perform acoustic bowl therapy to soothe tight hips, shoulders, and athletic nervous systems.' },
      { title: 'Dual Teaching Readiness', description: 'Graduate prepared to guide dynamic Ashtanga flows crowned with live sound savasanas.' },
    ],
    curriculumFocus: [
      {
        title: 'Module 1: Ashtanga Vinyasa Primary Series Clinics',
        hours: '55 Hours',
        description: 'Counted vinyasa rhythm, bandha engagement, safe marichyasana/supta kurmasana progressions, and assists.',
        topics: ['Surya Namaskar A & B Precision', 'Standing & Seated Primary Breakdown', 'Safe Modifications for Tight Joints', 'Ashtanga Opening & Closing Mantras'],
      },
      {
        title: 'Module 2: Acoustic Healing & Savasana Sound Baths',
        hours: '45 Hours',
        description: 'Tibetan bowl pairing for energetic balancing, harmonic chanting, and restorative post-practice sound baths.',
        topics: ['7-Chakra Bowl Frequencies', 'Cooling Overactive Sympathetic Drive', 'Joint & Muscle Acoustic Vibration', 'Final Ashtanga + Sound Practicum'],
      },
    ],
    pricing: [
      { name: 'Triple Sanctuary Share', price: '$950 / ₹78,000', deposit: '$250 Deposit', features: ['13 Nights Ashram Stay', 'Full Ashtanga & Sound Training', 'All Sattvic Meals', '100-Hr Certificate'] },
      { name: 'Twin Himalayan Room', price: '$1,190 / ₹98,000', deposit: '$300 Deposit', badge: 'Popular', features: ['Twin Mountain Room', 'Complimentary Tingsha Bells', 'All Sattvic Meals', '100-Hr Certificate'] },
      { name: 'Private Cedar Cottage', price: '$1,490 / ₹1,22,000', deposit: '$350 Deposit', features: ['Private Cedar Cottage', '2x Ayurveda Recovery Massages', 'All Training Materials', 'Airport Transfer Help'] },
    ],
    sortOrder: 14,
  },
  {
    id: 'spec-nervous-system',
    slug: 'nervous-system-yttc',
    category: 'specialized',
    categoryLabel: 'Specialized',
    title: 'Nervous System YTTC',
    shortTitle: 'Nervous System YTTC',
    subtitle: 'Master vagal toning, somatic breath physiology, restorative neuro-sequencing, and burnout recovery in a 10-day mountain sanctuary.',
    duration: '10 Days / 9 Nights (80 Hrs)',
    level: 'All Levels, Coaches & Wellness Leaders',
    certification: '80-Hr Somatic & Nervous System Yoga Specialist (YACEP)',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/sound-healing-meditation.jpg',
    summary: 'A focused, science-meets-yoga training dedicated entirely to rewiring chronic stress, vagus nerve vitality, and emotional resilience.',
    overview: [
      'Modern hyper-connectivity leaves millions trapped in subtle fight-or-flight exhaustion. Nervous System YTTC focuses squarely on restoring autonomic flexibility through breath biochemistry, somatic micro-movements, ocular-vestibular resets, and restorative yoga.',
      'Unlike multi-week clinical tracks, this concise 10-day Himalayan immersion equips yoga teachers, corporate wellness coaches, and seekers with immediate daily regulation tools.',
    ],
    focusPillars: [
      { title: 'Vagus Nerve Toolkit', description: 'Master humming, extended exhale ratios, cold-water adaptability, and eye-neck vagal releases.' },
      { title: 'Breath Chemistry Lab', description: 'Explore BOLT scores, nasal nitric oxide, CO2 tolerance, and panic-reset breathing.' },
      { title: 'Somatic Micro-Movements', description: 'Pandiculation and gentle tremor release inspired by somatic movement science.' },
      { title: 'Burnout Recovery Blueprints', description: 'Design 20-minute to 75-minute sequences for high-stress professionals and caregivers.' },
    ],
    curriculumFocus: [
      {
        title: 'Module 1: Autonomic Physiology & Breath Mechanics',
        hours: '40 Hours',
        description: 'How the brainstem, diaphragm, and vagus nerve communicate safety or threat.',
        topics: ['Sympathetic vs Parasympathetic Balance', 'Heart Rate Variability (HRV) & Breath', 'Diaphragmatic Release Techniques', 'Morning vs Evening Regulation Flows'],
      },
      {
        title: 'Module 2: Somatic Restorative & Teaching Lab',
        hours: '40 Hours',
        description: 'Gentle somatic yoga sequences, weighted prop relaxation, and real-world coaching frameworks.',
        topics: ['Ocular & Jaw Tension Release', 'Somatic Pandiculation Flows', 'Restorative Nervous System Reset', 'Practical Facilitation Assessment'],
      },
    ],
    pricing: [
      { name: 'Triple Sanctuary Share', price: '$799 / ₹65,500', deposit: '$200 Deposit', features: ['9 Nights Ashram Stay', 'Nervous System Toolkit Manual', 'All Sattvic Meals', '80-Hr Specialist Certificate'] },
      { name: 'Twin Himalayan Room', price: '$999 / ₹82,000', deposit: '$250 Deposit', badge: 'Recommended', features: ['Twin Mountain View Room', '1-on-1 Breath Assessment', 'All Sattvic Meals', '80-Hr Specialist Certificate'] },
      { name: 'Private Cedar Cottage', price: '$1,299 / ₹1,07,000', deposit: '$300 Deposit', features: ['Private Cedar Cottage', 'Complimentary Sound Healing', 'All Materials & Meals', 'Airport Transfer Help'] },
    ],
    sortOrder: 15,
  },

  // 5. RETREATS
  {
    id: 'retreat-female',
    slug: 'female-wellness-retreat',
    category: 'retreats',
    categoryLabel: 'Retreats',
    title: 'Female Wellness Retreat',
    shortTitle: 'Female Wellness Retreat',
    subtitle: 'A sacred 7-day women-only Himalayan sanctuary celebrating hormonal harmony, sisterhood circles, Yin & womb wisdom, and restorative joy.',
    duration: '7 Days / 6 Nights',
    level: 'All Women Welcome (No Experience Needed)',
    certification: 'Retreat Renewal & Self-Care Toolkit',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/retreat-sanctuary.jpg',
    summary: 'Step out of caregiving and hustle into mountain cedar forests for cycle-synced yoga, Ayurvedic nourishment, sound baths, and soulful sisterhood.',
    overview: [
      'Women carry so much for others while rarely receiving uninterrupted space to replenish their own deep well. Our Female Wellness Retreat in the Himalayas is a nurturing, screen-light haven created by women, for women.',
      'Over seven peaceful days, you will experience gentle hormone-balancing yoga, lunar womb & pelvic-floor awareness, warm Ayurvedic Abhyanga massage, Himalayan waterfall walks, and deeply validating fireside sisterhood circles.',
    ],
    focusPillars: [
      { title: 'Hormonal & Cycle Harmony', description: 'Tailored practices supporting menstruation, perimenopause, fertility, and adrenal recovery.' },
      { title: 'Sacred Sisterhood Circles', description: 'Judgment-free storytelling, journaling, kirtan, and ecstatic stillness beneath Himalayan stars.' },
      { title: 'Nourishing Spa & Sound', description: 'Includes a complimentary Ayurvedic herbal massage and candlelit singing bowl immersion.' },
      { title: 'Nature & Waterfall Walks', description: 'Guided mindful hikes through pine ridges and sacred riverbanks.' },
    ],
    curriculumFocus: [
      {
        title: 'Pillar 1: Gentle Feminine Movement & Pelvic Wisdom',
        hours: 'Daily Morning & Sunset',
        description: 'Flowing Hatha, moon salutations, and deeply supported Yin postures for hip and heart softness.',
        topics: ['Chandra Namaskar & Fluid Spine', 'Pelvic Floor Relaxation & Breath', 'Restorative Hormone Balancing', 'Heart-Opening Meditation'],
      },
      {
        title: 'Pillar 2: Ayurveda, Self-Abhyanga & Sisterhood',
        hours: 'Daily Afternoon Circles',
        description: 'Learn sacred feminine nourishment, herbal teas for every phase, and rituals to carry home.',
        topics: ['Ayurvedic Herbs for Women’s Vitality', 'Warm Oil Self-Massage Ritual', 'Sound Bath & Yoga Nidra Rest', 'Himalayan Waterfall Pilgrimage'],
      },
    ],
    scheduleVariant: 'retreat',
    pricing: [
      { name: 'Twin Sanctuary Sister Room', price: '$690 / ₹56,500', deposit: '$200 Deposit', badge: 'Most Popular', features: ['6 Nights Mountain View Room', '1x Ayurvedic Massage Included', 'All Meals, Teas & Excursions', 'Retreat Welcome Gift Box'] },
      { name: 'Private Cedar Goddess Cottage', price: '$950 / ₹78,000', deposit: '$250 Deposit', features: ['6 Nights Private Cottage', '2x Ayurvedic Therapies', 'Private Dosha Consultation', 'Airport Transfer Included'] },
    ],
    featured: true,
    sortOrder: 16,
  },
  {
    id: 'retreat-ayurveda',
    slug: 'ayurveda-intro-retreat',
    category: 'retreats',
    categoryLabel: 'Retreats',
    title: 'Ayurveda Intro Retreat',
    shortTitle: 'Ayurveda Intro Retreat',
    subtitle: 'A revitalizing 7-day Himalayan reset introducing Ayurvedic dosha wisdom, daily spa therapies, sattvic cooking classes, and gentle yoga.',
    duration: '7 Days / 6 Nights',
    level: 'Open to All Seekers',
    certification: 'Personalized Dosha Blueprint & Retreat Certificate',
    location: 'Upper Himalayas, Rishikesh',
    heroImage: './images/retreat-sanctuary.jpg',
    summary: 'Discover your unique mind-body constitution (Prakriti), enjoy daily warm herbal therapies, and learn practical Ayurvedic self-care.',
    overview: [
      'Tired of one-size-fits-all wellness trends? Spend seven restorative days in the Himalayas learning how Ayurveda celebrates your singular biological and energetic blueprint.',
      'Guided by our resident Vaidya and yoga acharyas, you will receive a full pulse & dosha consultation, enjoy five authentic Ayurvedic treatments, cook digestive khichdi and herbal teas in our mountain kitchen, and practice gentle tridoshic yoga.',
    ],
    focusPillars: [
      { title: '1-on-1 Vaidya Pulse Reading', description: 'Receive a personalized 30-day nutrition, sleep, and herbal lifestyle roadmap.' },
      { title: '3 Included Ayurveda Therapies', description: 'Experience warm Abhyanga, soothing Shirodhara, and herbal steam relaxation.' },
      { title: 'Ayurvedic Kitchen Workshops', description: 'Hands-on spice alchemy, ghee making, and dosha-balancing meals you can cook at home.' },
      { title: 'Gentle Mountain Yoga', description: 'Accessible dawn breathwork, restorative stretching, and guided Himalayan silence.' },
    ],
    curriculumFocus: [
      {
        title: 'Pillar 1: Knowing Your Prakriti & Agni',
        hours: 'Daily Morning Workshops',
        description: 'Demystify Vata, Pitta, and Kapha through interactive self-assessments and mountain living.',
        topics: ['Pulse & Tongue Observation Basics', 'Eating for Your Digestive Fire', 'Morning Dinacharya Rituals', 'Herbal Teas & Spice Pharmacy'],
      },
      {
        title: 'Pillar 2: Spa Rejuvenation & Cooking Immersion',
        hours: 'Daily Afternoons',
        description: 'Receive authentic bodywork and master three nourishing Ayurvedic recipes in our ashram kitchen.',
        topics: ['Abhyanga & Shirodhara Therapies', 'Tridoshic Spice & Khichdi Workshop', 'Dosha-Tailored Gentle Yoga', 'Evening Kirtan & Sound Rest'],
      },
    ],
    scheduleVariant: 'retreat',
    pricing: [
      { name: 'Twin Himalayan Room', price: '$750 / ₹61,500', deposit: '$200 Deposit', badge: 'Includes 3 Spa Therapies', features: ['6 Nights Mountain View Room', 'Vaidya Pulse Consultation', '3x Ayurveda Spa Treatments', 'Cooking Class & All Meals'] },
      { name: 'Private Cedar Cottage', price: '$1,050 / ₹86,000', deposit: '$250 Deposit', features: ['6 Nights Private Cottage', 'Vaidya Pulse Consultation', '5x Ayurveda Spa Treatments', 'Dehradun Airport Pickup'] },
    ],
    sortOrder: 17,
  },
];

export const SEED_COURSES: CourseProgram[] = BLUEPRINTS.map(buildCourse);
