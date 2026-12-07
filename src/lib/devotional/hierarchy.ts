export type ScriptureStatus = 'live' | 'expanding' | 'planned';

export type HierarchyLevelId = 'collection' | 'scripture' | 'division' | 'section' | 'sloka';

export interface HierarchyLevelSpec {
  level: number;
  id: HierarchyLevelId;
  label: string;
  sanskritTerm: string;
  description: string;
  examplesByFamily: {
    gita: string;
    mahabharata: string;
    vedas: string;
    puranas: string;
  };
  urlSegmentExample: string;
}

export interface ScriptureRoadmapItem {
  slug: string;
  title: string;
  sanskritTitle: string;
  collectionSlug: string;
  collectionName: string;
  phase: string;
  status: ScriptureStatus;
  divisionUnit: string;
  totalDivisions: string;
  totalVerses: string;
  urlPattern: string;
  summary: string;
  startingFocus: string[];
  href?: string;
}

export interface ScriptureCollectionSpec {
  slug: string;
  title: string;
  sanskritSubtitle: string;
  tagline: string;
  description: string;
  accentColor: string;
  scriptures: ScriptureRoadmapItem[];
}

export interface SlokaAnatomyBlock {
  step: string;
  title: string;
  sanskritLabel: string;
  purpose: string;
}

export const DEVOTIONAL_HIERARCHY_LEVELS: HierarchyLevelSpec[] = [
  {
    level: 1,
    id: 'collection',
    label: 'Scriptural Tradition',
    sanskritTerm: 'Shastra Varga',
    description: 'Top-level canonical family separating Epics (Itihasa), Revealed Hymns (Shruti/Vedas), Philosophical Dialogues (Upanishads), and Sacred Narratives (Puranas).',
    examplesByFamily: {
      gita: 'Itihasa & Gita',
      mahabharata: 'Itihasa (Great Epics)',
      vedas: 'Vedas (Shruti)',
      puranas: 'Mahapuranas',
    },
    urlSegmentExample: 'Grouped in navigation & taxonomy (keeps URLs short)',
  },
  {
    level: 2,
    id: 'scripture',
    label: 'Scripture / Grantha',
    sanskritTerm: 'Grantha',
    description: 'The primary sacred text root. Every scripture gets a clean root URL directly under devotional.truhetu.com.',
    examplesByFamily: {
      gita: 'Shrimad Bhagavad Gita',
      mahabharata: 'Mahabharata',
      vedas: 'Rigveda',
      puranas: 'Shrimad Bhagavatam',
    },
    urlSegmentExample: '/bhagavad-gita  |  /mahabharata  |  /rigveda',
  },
  {
    level: 3,
    id: 'division',
    label: 'Major Division',
    sanskritTerm: 'Adhyaya / Parva / Mandala / Skandha',
    description: 'The canonical primary chapter or book within that scripture, using each tradition’s authentic structural unit.',
    examplesByFamily: {
      gita: 'Adhyaya 2 — Sankhya Yoga',
      mahabharata: 'Bhishma Parva / Shanti Parva',
      vedas: 'Mandala 1 — Hymns to Agni & Indra',
      puranas: 'Skandha 10 — Krishna Lila',
    },
    urlSegmentExample: '/bhagavad-gita/chapter-2  |  /mahabharata/shanti-parva',
  },
  {
    level: 4,
    id: 'section',
    label: 'Sub-Section (For Multi-Tier Texts)',
    sanskritTerm: 'Upa-Parva / Sukta / Adhyaya',
    description: 'Used in vast texts like Mahabharata, Vedas, and Puranas where a Parva or Mandala contains named sub-chapters or Suktas before reaching individual verses.',
    examplesByFamily: {
      gita: 'Direct to Sloka (3-segment clean URL)',
      mahabharata: 'Yaksha Prashna / Vidura Niti',
      vedas: 'Sukta 164 — Asya Vamiya',
      puranas: 'Adhyaya 14 — Brahma Stuti',
    },
    urlSegmentExample: '/mahabharata/vana-parva/yaksha-prashna',
  },
  {
    level: 5,
    id: 'sloka',
    label: 'Individual Sloka / Mantra Page',
    sanskritTerm: 'Sloka / Richa / Mantra',
    description: 'The atomic study page: Sanskrit original, Padaccheda word meanings, translation, detailed explanation, real-life examples, cross-references, FAQs, and seeker comments.',
    examplesByFamily: {
      gita: 'Sloka 2.47 (Karmanye Vadhikaraste)',
      mahabharata: 'Yaksha Prashna — Dharma & Patience Sloka',
      vedas: 'Gayatri Mantra (RV 3.62.10)',
      puranas: 'Gajendra Moksha Stuti — Sloka 1',
    },
    urlSegmentExample: '/bhagavad-gita/chapter-2/sloka-47',
  },
];

export const SLOKA_ANATOMY_BLOCKS: SlokaAnatomyBlock[] = [
  {
    step: '01',
    title: 'Sanskrit & Transliteration',
    sanskritLabel: 'Mula Sloka & IAST',
    purpose: 'Authentic Devanagari text paired with diacritic IAST pronunciation so every reader can chant accurately.',
  },
  {
    step: '02',
    title: 'Word-by-Word Breakdown',
    sanskritLabel: 'Padaccheda & Anvaya',
    purpose: 'Splits compound Sanskrit words into individual terms with clear grammatical meanings.',
  },
  {
    step: '03',
    title: 'Direct Translation',
    sanskritLabel: 'Saralartha',
    purpose: 'Faithful, distraction-free English rendering preserving the exact intent of the verse.',
  },
  {
    step: '04',
    title: 'Detailed Explanation',
    sanskritLabel: 'Bhavartha & Tika',
    purpose: 'Deep philosophical commentary connecting context, speaker, psychology, and classical insights.',
  },
  {
    step: '05',
    title: 'Real-Life Examples',
    sanskritLabel: 'Vyavahara Drishtanta',
    purpose: 'Relatable everyday situations—work, family, inner conflict, and leadership—showing how to live the verse.',
  },
  {
    step: '06',
    title: 'Scriptural References & FAQs',
    sanskritLabel: 'Pramana & Samshaya Nivarana',
    purpose: 'Cross-links to parallel verses in the Upanishads, Mahabharata, Vedas, and Puranas plus seeker FAQs.',
  },
  {
    step: '07',
    title: 'Seeker Comments & Reflections',
    sanskritLabel: 'Satsanga Samvada',
    purpose: 'Moderated community reflections, questions, and personal takeaways attached directly to each sloka.',
  },
];

export const SCRIPTURE_COLLECTIONS: ScriptureCollectionSpec[] = [
  {
    slug: 'itihasa-and-gita',
    title: 'Itihasa & Bhagavad Gita',
    sanskritSubtitle: 'इतिहास एवं भगवद्गीता',
    tagline: 'Phase 1 Flagship — Starting Here',
    description: 'Timeless dharma dialogues born inside life’s hardest moral crossroads, beginning with all 18 chapters of the Bhagavad Gita and expanding into the Mahabharata and Ramayana.',
    accentColor: '#C25E12',
    scriptures: [
      {
        slug: 'bhagavad-gita',
        title: 'Shrimad Bhagavad Gita',
        sanskritTitle: 'श्रीमद्भगवद्गीता',
        collectionSlug: 'itihasa-and-gita',
        collectionName: 'Itihasa & Gita',
        phase: 'Phase 1 · Live Flagship',
        status: 'live',
        divisionUnit: 'Adhyaya (Chapter)',
        totalDivisions: '18 Chapters',
        totalVerses: '700 Slokas',
        urlPattern: '/bhagavad-gita/chapter-{n}/sloka-{m}',
        summary: 'The sacred dialogue between Sri Krishna and Arjuna on Karma, Bhakti, Jnana, and inner equanimity—our first complete scripture focus.',
        startingFocus: ['Chapter 2: Sankhya Yoga', 'Chapter 4: Jnana Karma Sannyasa', 'Chapter 12: Bhakti Yoga', 'Chapter 18: Moksha Sannyasa'],
        href: '/bhagavad-gita',
      },
      {
        slug: 'mahabharata',
        title: 'Mahabharata',
        sanskritTitle: 'महाभारतम्',
        collectionSlug: 'itihasa-and-gita',
        collectionName: 'Itihasa & Gita',
        phase: 'Phase 2 · Next Expansion',
        status: 'expanding',
        divisionUnit: 'Parva → Adhyaya',
        totalDivisions: '18 Parvas',
        totalVerses: '100,000+ Slokas',
        urlPattern: '/mahabharata/{parva}/{section}/sloka-{m}',
        summary: 'Deep sloka-by-sloka commentary starting with key dharma jewels: Vidura Niti, Yaksha Prashna, Sanatsujatiya, and Bhishma’s Shanti Parva counsel.',
        startingFocus: ['Vana Parva: Yaksha Prashna', 'Udyoga Parva: Vidura Niti', 'Shanti Parva: Rajadharma'],
        href: '/mahabharata-sample',
      },
      {
        slug: 'ramayana',
        title: 'Valmiki Ramayana',
        sanskritTitle: 'वाल्मीकि रामायणम्',
        collectionSlug: 'itihasa-and-gita',
        collectionName: 'Itihasa & Gita',
        phase: 'Phase 2 · Planned',
        status: 'planned',
        divisionUnit: 'Kanda → Sarga',
        totalDivisions: '7 Kandas',
        totalVerses: '24,000 Slokas',
        urlPattern: '/ramayana/{kanda}/sarga-{n}/sloka-{m}',
        summary: 'Ideal conduct, devotion, and dharma through the seven Kandas—starting with Sundara Kanda and Ayodhya Kanda key verses.',
        startingFocus: ['Bala Kanda', 'Ayodhya Kanda', 'Sundara Kanda'],
      },
    ],
  },
  {
    slug: 'vedas',
    title: 'The Four Vedas',
    sanskritSubtitle: 'चतुर्वेदाः (श्रुतिः)',
    tagline: 'Phase 3 — Shruti Foundations',
    description: 'The foundational hymns, cosmic insights, and chants of Sanatana Dharma structured by Mandala, Sukta, and Mantra with pronunciation guides and philosophical context.',
    accentColor: '#9A3412',
    scriptures: [
      {
        slug: 'rigveda',
        title: 'Rigveda Samhita',
        sanskritTitle: 'ऋग्वेदः',
        collectionSlug: 'vedas',
        collectionName: 'Vedas',
        phase: 'Phase 3 · Planned',
        status: 'planned',
        divisionUnit: 'Mandala → Sukta → Mantra',
        totalDivisions: '10 Mandalas',
        totalVerses: '10,552 Mantras',
        urlPattern: '/rigveda/mandala-{n}/sukta-{k}/mantra-{m}',
        summary: 'Hymns of cosmic order (Rta), Nasadiya Sukta, Purusha Sukta, and Gayatri Mantra explained with Vedic meter and meaning.',
        startingFocus: ['Mandala 1.1 (Agni Sukta)', 'Mandala 3.62 (Gayatri)', 'Mandala 10.129 (Nasadiya)'],
      },
      {
        slug: 'yajurveda',
        title: 'Yajurveda (Shukla & Krishna)',
        sanskritTitle: 'यजुर्वेदः',
        collectionSlug: 'vedas',
        collectionName: 'Vedas',
        phase: 'Phase 3 · Planned',
        status: 'planned',
        divisionUnit: 'Adhyaya → Mantra',
        totalDivisions: '40 Adhyayas (Vajasaneyi)',
        totalVerses: '1,975 Mantras',
        urlPattern: '/yajurveda/adhyaya-{n}/mantra-{m}',
        summary: 'Sacred ritual wisdom, Sri Rudram, Shanti Mantras, and the Isha Upanishad embedded in the 40th Adhyaya.',
        startingFocus: ['Sri Rudram (Namakam & Chamakam)', 'Shanti Mantras', 'Purusha & Shiva Sankalpa'],
      },
      {
        slug: 'samaveda',
        title: 'Samaveda Samhita',
        sanskritTitle: 'सामवेदः',
        collectionSlug: 'vedas',
        collectionName: 'Vedas',
        phase: 'Phase 3 · Planned',
        status: 'planned',
        divisionUnit: 'Archika → Sukta',
        totalDivisions: 'Purvarchika & Uttararchika',
        totalVerses: '1,875 Mantras',
        urlPattern: '/samaveda/{archika}/mantra-{m}',
        summary: 'The Veda of sacred melody and devotional chanting, showing how rhythm elevates contemplation.',
        startingFocus: ['Agneya Parva', 'Aindra Parva', 'Pavamana Parva'],
      },
      {
        slug: 'atharvaveda',
        title: 'Atharvaveda Samhita',
        sanskritTitle: 'अथर्ववेदः',
        collectionSlug: 'vedas',
        collectionName: 'Vedas',
        phase: 'Phase 3 · Planned',
        status: 'planned',
        divisionUnit: 'Kanda → Sukta → Mantra',
        totalDivisions: '20 Kandas',
        totalVerses: '5,987 Mantras',
        urlPattern: '/atharvaveda/kanda-{n}/sukta-{k}/mantra-{m}',
        summary: 'Hymns on earth reverence (Prithvi Sukta), healing, harmony, and daily spiritual well-being.',
        startingFocus: ['Kanda 12.1 (Bhumi / Prithvi Sukta)', 'Kanda 19 (Peace & Prana)'],
      },
    ],
  },
  {
    slug: 'upanishads',
    title: 'Mukhya Upanishads',
    sanskritSubtitle: 'मुख्य उपनिषदः (वेदान्तः)',
    tagline: 'Phase 4 — Vedanta Dialogues',
    description: 'The luminous philosophical culmination of the Vedas exploring Atman, Brahman, consciousness, and fearless inquiry.',
    accentColor: '#7C2D12',
    scriptures: [
      {
        slug: 'isha-upanishad',
        title: 'Isha, Kena & Katha Upanishads',
        sanskritTitle: 'ईश · केन · कठोपनिषद्',
        collectionSlug: 'upanishads',
        collectionName: 'Upanishads',
        phase: 'Phase 4 · Planned',
        status: 'planned',
        divisionUnit: 'Valli / Khanda → Mantra',
        totalDivisions: '10 Principal Texts',
        totalVerses: '18–119 Mantras each',
        urlPattern: '/upanishads/{text}/{section}/mantra-{m}',
        summary: 'Beginning with the 18-mantra Isha Upanishad and Nachiketa’s immortal dialogue with Yama in Katha Upanishad.',
        startingFocus: ['Isha Upanishad (18 Mantras)', 'Katha Upanishad (Nachiketa)', 'Mandukya Upanishad (Om)'],
      },
      {
        slug: 'brihadaranyaka-chandogya',
        title: 'Mundaka, Taittiriya & Mandukya',
        sanskritTitle: 'मुण्डक · तैत्तिरीय · माण्डूक्य',
        collectionSlug: 'upanishads',
        collectionName: 'Upanishads',
        phase: 'Phase 4 · Planned',
        status: 'planned',
        divisionUnit: 'Mundaka / Valli → Mantra',
        totalDivisions: '3–6 Sections each',
        totalVerses: '12–64 Mantras each',
        urlPattern: '/upanishads/{text}/{section}/mantra-{m}',
        summary: 'Home of Satyameva Jayate, the Panchakosha model of human personality, and the four states of consciousness.',
        startingFocus: ['Panchakosha Inquiry', 'Satyameva Jayate', 'Turiya & AUM'],
      },
    ],
  },
  {
    slug: 'mahapuranas',
    title: 'Mahapuranas & Stotras',
    sanskritSubtitle: 'महापुराणानि स्तोत्राणि च',
    tagline: 'Phase 5 — Bhakti & Sacred Stories',
    description: 'Devotional narratives, cosmological wisdom, and beloved daily stotras that bring philosophy alive through love and remembrance.',
    accentColor: '#B45309',
    scriptures: [
      {
        slug: 'shrimad-bhagavatam',
        title: 'Shrimad Bhagavata Purana',
        sanskritTitle: 'श्रीमद्भागवत महापुराणम्',
        collectionSlug: 'mahapuranas',
        collectionName: 'Mahapuranas',
        phase: 'Phase 5 · Planned',
        status: 'planned',
        divisionUnit: 'Skandha → Adhyaya → Sloka',
        totalDivisions: '12 Skandhas',
        totalVerses: '18,000 Slokas',
        urlPattern: '/bhagavatam/skandha-{n}/adhyaya-{k}/sloka-{m}',
        summary: 'The crown jewel of Bhakti literature—Prahlada Charitra, Dhruva, Gajendra Moksha, Uddhava Gita, and Rasa Panchadhyayi.',
        startingFocus: ['Skandha 7: Prahlada’s Navadha Bhakti', 'Skandha 8: Gajendra Moksha', 'Skandha 11: Uddhava Gita'],
      },
      {
        slug: 'shiva-vishnu-puranas',
        title: 'Vishnu, Shiva & Devi Puranas',
        sanskritTitle: 'विष्णु · शिव · देवी पुराणम्',
        collectionSlug: 'mahapuranas',
        collectionName: 'Mahapuranas',
        phase: 'Phase 5 · Planned',
        status: 'planned',
        divisionUnit: 'Khanda / Samhita → Adhyaya',
        totalDivisions: '18 Mahapuranas',
        totalVerses: 'Curated Key Chapters',
        urlPattern: '/puranas/{purana}/{section}/sloka-{m}',
        summary: 'Sacred teachings on cosmic cycles, devotion, pilgrimage traditions, and Vishnu/Lalita Sahasranama commentaries.',
        startingFocus: ['Vishnu Sahasranama', 'Shiva Panchakshara & Rudra Samhita', 'Devi Mahatmyam'],
      },
    ],
  },
];

export function buildDevotionalHref(path: string, basePath: string = ''): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (!basePath || basePath === '/') {
    return cleanPath === '/' ? '/' : cleanPath;
  }
  const cleanBase = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
  return cleanPath === '/' ? cleanBase : `${cleanBase}${cleanPath}`;
}
