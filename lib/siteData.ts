export interface Review {
  reviewer: string;
  reviewerRole?: string;
  source: string;
  platform: string;
  quote: string;
  rating?: string;
  ratingStars?: number;
  sourceUrl?: string;
  bookId: string;
}

export interface Book {
  id: string;
  title: string;
  subtitle: string;
  cover: string;
  format: string;
  pages: string;
  isbn: string;
  price: string;
  publisher: string;
  year: string;
  rating: string;
  ratingStars: number;
  blurb: string;
  highlights: string[];
  stores: { label: string; href: string; note?: string; icon?: string }[];
}

export const site = {
  name: 'Dr. Frances Gaik',
  credentials: 'Psy.D, LCPC',
  role: 'Clinical Psychologist • Author • Qigong Researcher',
  location: 'Willowbrook, Illinois',
  phone: '(630) 240-7511',
  phoneHref: 'tel:+16302407511',
  email: 'info@lifecoachdoc.net',
  sourceSite: 'https://www.lifecoachdoc.net',
  practice: 'Clinical Psychology, Life Coaching & Integrative Healing',
};

export const books: Book[] = [
  {
    id: 'managing-depression-with-qigong',
    title: 'Managing Depression with Qigong',
    subtitle: 'Rise from the darkness of depression and regain strength, motivation, and vitality.',
    cover: '/images/book-mdwq.jpg',
    format: 'Paperback & Digital Edition',
    pages: '192 pages',
    isbn: '978-1-84819-018-4',
    price: '$21.95',
    publisher: 'Singing Dragon (Jessica Kingsley Publishers)',
    year: '2009',
    rating: '5.0 ★★★★★',
    ratingStars: 5,
    blurb:
      'Based on the author’s pioneering doctoral dissertation and clinical trial at Adler University, this breakthrough guide bridges Western cognitive psychology with Traditional Chinese Medicine. Provides a drug-free, 10-week clinical protocol demonstrating significant recovery in severely depressed participants.',
    highlights: [
      'Clinically documented 10-week Qigong intervention protocol',
      'Step-by-step illustrations for meridian breathing & standing postures',
      'Two guided sitting meditations for autonomic and vagal nerve reset',
      'Extensive synthesis of Eastern meridian bio-energetics and Western neuroscience',
    ],
    stores: [
      { label: 'Amazon', href: 'https://www.amazon.com/Managing-Depression-Qigong-Fran-Gaik/dp/1848190182', note: 'Paperback & Kindle', icon: '/stores/amazon.png' },
      { label: 'Singing Dragon', href: 'https://us.singingdragon.com/products/managing-depression-with-qigong', note: 'Official Publisher', icon: '/stores/singing-dragon.png' },
      { label: 'Hachette UK', href: 'https://www.hachette.co.uk/titles/fran-gaik/managing-depression-with-qigong/9781848190184/', note: 'UK & International', icon: '/stores/hachette.png' },
      { label: 'Bookshop.org', href: 'https://uk.bookshop.org/p/books/managing-depression-with-qigong-fran-gaik/71912c22151cd04a', note: 'Support Indie Bookstores', icon: '/stores/bookshop.png' },
      { label: 'AbeBooks', href: 'https://www.abebooks.com/Managing-Depression-Qigong-Fran-Gaik-Jessica/31092988519/bd', note: 'New & Collector Copies', icon: '/stores/abebooks.png' },
      { label: 'Walmart', href: 'https://www.walmart.com/ip/Managing-Depression-with-Qigong-9781848190184/1893844672', note: 'Online Marketplace', icon: '/stores/walmart.png' },
    ],
  },
  {
    id: 'dialogues-from-beyond',
    title: 'Dialogues from Beyond',
    subtitle: 'A courageous spiritual memoir exploring grief, consciousness, and the soul’s journey.',
    cover: '/images/book-dialogues-from-beyond.jpg',
    format: 'Paperback & eBook',
    pages: '514 pages',
    isbn: '979-8-89211-284-0',
    price: '$28.00',
    publisher: 'Dorrance Publishing Company',
    year: '2025',
    rating: '5.0 ★★★★★',
    ratingStars: 5,
    blurb:
      'Drawn from over forty years of recorded deep-trance sessions and clinical explorations, Dialogues from Beyond addresses timeless questions of existence, grief, illness, free will, and spiritual transition through dialogues with a higher collective intelligence referred to as the Source.',
    highlights: [
      'Over 40 years of transcribed clinical and transpersonal sessions',
      'Thematic chapters on bereavement, karmic resilience, illness, and purpose',
      'Practical guidance for navigating personal existential crises and loss',
      'Structured as a reference volume to consult during life transitions',
    ],
    stores: [
      { label: 'Dorrance Publishing', href: 'https://bookstore.dorrancepublishing.com/products/dialogues-from-beyond', note: 'Publisher Direct', icon: '/stores/dorrance.png' },
      { label: 'Amazon Kindle', href: 'https://www.amazon.com/dp/B0F7C4541V', note: 'Instant eBook', icon: '/stores/amazon.png' },
      { label: 'Booktopia', href: 'https://www.booktopia.com.au/dialogues-from-beyond-dr-frances-gaik/ebook/9798892117821.html', note: 'Global Digital', icon: '/stores/booktopia.png' },
    ],
  },
];

export const reviews: Review[] = [
  {
    reviewer: 'Patrick Killough',
    reviewerRole: 'Counsellor, US Senior Foreign Service (1983–1991)',
    bookId: 'managing-depression-with-qigong',
    source: 'Singing Dragon Editorial Review',
    platform: 'Singing Dragon',
    sourceUrl: 'https://us.singingdragon.com/products/managing-depression-with-qigong',
    rating: '5.0 ★★★★★',
    ratingStars: 5,
    quote:
      'In a lucid, dispassionate, folksy way, Dr. Gaik tells an important story. She describes the research efforts of pioneers in America, China and Japan to rethink Western medicine in Eastern thought forms. Her aim: to make you and me healthier through an affordable combination of deep breathing, meditation, and moderate exercise.',
  },
  {
    reviewer: 'Jed Shlackman, LMHC',
    reviewerRole: 'Licensed Mental Health Counselor & Hypnotherapist',
    bookId: 'managing-depression-with-qigong',
    source: 'Professional Clinical Review',
    platform: 'Clinical Practice',
    rating: '5.0 ★★★★★',
    ratingStars: 5,
    quote:
      'Relatively short, simple to understand, and deeply practical. This book offers invaluable guidance about addressing depression that is rarely considered in conventional psychiatric sources. With growing clinical evidence for mind-body therapies, Dr. Gaik’s work is indispensable.',
  },
  {
    reviewer: 'Booknews.com',
    reviewerRole: 'Authoritative Book Trade Publication',
    bookId: 'managing-depression-with-qigong',
    source: 'Booknews Review',
    platform: 'Booknews',
    rating: '5.0 ★★★★★',
    ratingStars: 5,
    quote:
      'Dr. Gaik ably describes Western and Chinese notions of depression and treatment of stress. An appendix contains qigong exercises, including two sitting meditations, as well as a full bibliography.',
  },
  {
    reviewer: 'EGS',
    reviewerRole: 'Verified Dorrance Bookstore Reader',
    bookId: 'dialogues-from-beyond',
    source: 'Dorrance Bookstore Review',
    platform: 'Dorrance',
    rating: '5.0 ★★★★★',
    ratingStars: 5,
    quote:
      'Interesting and thought-provoking content. I really like the format because you can choose to read about a specific topic and use it like a reference book. Easy to pick up, reflect upon, and return to during difficult life moments.',
  },
  {
    reviewer: 'Foreword Clarion Reviews',
    reviewerRole: 'Independent Clarion Review',
    bookId: 'dialogues-from-beyond',
    source: 'Foreword Reviews',
    platform: 'Foreword',
    rating: 'Clarion Rated',
    quote:
      'A record of a decades-long spiritual search, Dialogues from Beyond records thoughts from a higher plane on a bevy of existential topics.',
  },
  {
    reviewer: 'Kirkus Reviews',
    reviewerRole: 'Industry Review Board',
    bookId: 'dialogues-from-beyond',
    source: 'Kirkus Review',
    platform: 'Kirkus',
    quote:
      'A ponderous but frequently perceptive document exploring the frontiers of grief, consciousness, and human soul evolution.',
  },
];

export const clinicalPillars = [
  {
    number: '01',
    title: 'Existential CBT & Present-Moment Insight',
    description: 'Dr. Gaik works with an existential focus in the here-and-now, helping identify why patterns get stuck and initiating immediate movement forward.',
    metric: { value: 'Adlerian', label: 'Psychoanalytic Rigor' },
  },
  {
    number: '02',
    title: 'Medical Qigong & Meridian Cultivation',
    description: '40 minutes of daily practice based on Traditional Chinese Medicine to restore health-giving energy movement along body meridians.',
    metric: { value: '40 Min', label: 'Daily Practice Protocol' },
  },
  {
    number: '03',
    title: 'Clinical Hypnosis & Mind-Body Relaxation',
    description: 'ASCH certified techniques utilizing relaxation and imagery to quiet the mind for stress reduction, ego strengthening, and anxiety relief.',
    metric: { value: 'ASCH', label: 'Certified Intervention' },
  },
  {
    number: '04',
    title: 'Self-Stewardship & Sustainable Life Skills',
    description: 'Rejecting long-term dependency on ongoing therapy, equipping individuals with lifelong coping mechanisms and personal autonomy.',
    metric: { value: '100%', label: 'Empowerment Focus' },
  },
];

export const practice = {
  services: [
    {
      title: 'Life Coaching',
      body: 'Personal coaching for someone frustrated with aspects of life, career path, relationship, or health. Dr. Gaik offers motivation, objective guidance, planning, and accountability so you can work with your strengths toward balance and purpose.',
    },
    {
      title: 'Collaborative Divorce Coaching',
      body: 'Helping couples separate in a peaceful, cooperative way. A certified collaborative divorce coach establishes a support structure during painful transitions, protecting privacy and facilitating growth.',
    },
    {
      title: 'Business & Performance Coaching',
      body: 'Navigating organizational change, career decisions, and performance pressure. Objective coaching, visualization, and cognitive-behavioral skills build confidence and focus.',
    },
    {
      title: 'Psychological Assessment',
      body: 'Assessment tools clarifying core issues: career values, depression and anxiety levels, personality traits, conflict patterns, and early recollections affecting the present.',
    },
    {
      title: 'Counseling & Psychotherapy',
      body: 'Intensive approach for personal growth or persistent struggles, establishing treatment plans and practical strategies for ego strength, coping, and wellbeing without perpetual dependency.',
    },
    {
      title: 'Relationship & Group Programs',
      body: 'Focusing on personal ownership and constructive relationship strategies. Group programs provide a facilitated setting for individuals and corporate teams sharing common goals.',
    },
  ],
  qigong: {
    title: 'Qigong as a Complementary Approach to Depression Care',
    intro: 'Qigong is a meditative movement practice related to Tai Chi and rooted in Traditional Chinese Medicine. Dr. Gaik’s doctoral dissertation evaluated daily Qigong practice with severely depressed subjects.',
    paragraphs: [
      'The clinical trial documented significant improvement after only a two-month period of daily practice of 40 minutes. Managing Depression with Qigong translates that landmark study into an accessible treatment plan.',
      'Qigong supports care by combining gentle circular movement, diaphragmatic breath, and focused awareness. It is offered as a complementary modality alongside standard medical and psychotherapeutic care.',
    ],
    points: [
      'Gentle circular movement and conscious breathing',
      'Structured 40-minute daily practice protocol',
      'Two sitting meditations and physical exercises detailed in the book',
      'Empirical East-West research perspective for clinicians and general readers',
    ],
  },
  hypnosis: {
    title: 'Clinical Hypnosis',
    intro: 'Hypnosis is a temporary state of focused attention where relaxation and imagery help the mind become quieter and receptive to chosen goals. Dr. Gaik is an ASCH certified practitioner.',
    paragraphs: [
      'You remain aware and in control throughout therapeutic hypnosis. Stage and television portrayals are inaccurate representations of clinical practice.',
      'As a member of the American Society of Clinical Hypnosis, Dr. Gaik utilizes hypnosis as an effective tool within a broader holistic treatment plan.',
    ],
    uses: [
      'Stress reduction and ego strengthening',
      'Phobias, anxiety, and panic management',
      'Smoking cessation and habit modification',
      'Pain management and surgical preparation',
      'Performance enhancement and focus',
      'Mind-body integration and wellness support',
    ],
  },
};

export const privacy = {
  heading: 'Consent & Privacy Practices',
  intro: 'All information is completely confidential and subject to the Health Insurance Portability and Accountability Act of 1996 (HIPAA).',
  paragraphs: [
    'Protected health information is used solely for healthcare operations, treatment planning, and billing purposes in strict compliance with federal law.',
    'As a mandated reporter under Illinois law, exceptions occur solely in circumstances involving immediate danger of self-harm, harm to others, or abuse.',
    'Clients maintain the absolute right to inspect records, request disclosure restrictions, and ensure confidential communications.',
  ],
};
