export interface GitaPath {
  id: number;
  name: string;
  range: string;
  theme: string;
}

export interface GitaChapterSummary {
  number: number;
  sanskrit: string;
  name: string;
  subtitle: string;
  slokaCount: number;
  isPublished: boolean;
  href: string;
}

export interface ChapterMovement {
  from: number;
  to: number;
  name: string;
  story: string;
  insight: string;
}

export interface LibraryDoor {
  sanskrit: string;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
}

export const GITA_PATHS: GitaPath[] = [
  {
    id: 0,
    name: "Karma Yoga",
    range: "Chapters 1–6",
    theme: "Action, duty and a steady mind",
  },
  {
    id: 1,
    name: "Bhakti Yoga",
    range: "Chapters 7–12",
    theme: "Devotion and the sacred everywhere",
  },
  {
    id: 2,
    name: "Jnana Yoga",
    range: "Chapters 13–18",
    theme: "Wisdom, the gunas and surrender",
  },
];

export const GITA_CHAPTERS: GitaChapterSummary[] = [
  {
    number: 1,
    sanskrit: "अर्जुनविषादयोगः",
    name: "Arjuna Vishada Yoga",
    subtitle: "Arjuna’s dejection",
    slokaCount: 47,
    isPublished: true,
    href: "/bhagavad-gita/chapter-1",
  },
  {
    number: 2,
    sanskrit: "साङ्ख्ययोगः",
    name: "Sankhya Yoga",
    subtitle: "Analytical knowledge",
    slokaCount: 72,
    isPublished: true,
    href: "/bhagavad-gita/chapter-2",
  },
  {
    number: 3,
    sanskrit: "कर्मयोगः",
    name: "Karma Yoga",
    subtitle: "Selfless action",
    slokaCount: 43,
    isPublished: true,
    href: "/bhagavad-gita/chapter-3",
  },
  {
    number: 4,
    sanskrit: "ज्ञानकर्मसंन्यासयोगः",
    name: "Jnana Karma Sannyasa Yoga",
    subtitle: "Wisdom in action and divine descent",
    slokaCount: 42,
    isPublished: true,
    href: "/bhagavad-gita/chapter-4",
  },
  {
    number: 5,
    sanskrit: "कर्मसंन्यासयोगः",
    name: "Karma Sannyasa Yoga",
    subtitle: "Action and inner renunciation",
    slokaCount: 29,
    isPublished: true,
    href: "/bhagavad-gita/chapter-5",
  },
  {
    number: 6,
    sanskrit: "आत्मसंयमयोगः",
    name: "Dhyana Yoga",
    subtitle: "Meditation and mastery of the mind",
    slokaCount: 47,
    isPublished: true,
    href: "/bhagavad-gita/chapter-6",
  },
  {
    number: 7,
    sanskrit: "ज्ञानविज्ञानयोगः",
    name: "Jnana Vijnana Yoga",
    subtitle: "Knowledge and realized wisdom",
    slokaCount: 30,
    isPublished: true,
    href: "/bhagavad-gita/chapter-7",
  },
  {
    number: 8,
    sanskrit: "अक्षरब्रह्मयोगः",
    name: "Akshara Brahma Yoga",
    subtitle: "The imperishable Absolute",
    slokaCount: 28,
    isPublished: true,
    href: "/bhagavad-gita/chapter-8",
  },
  {
    number: 9,
    sanskrit: "राजविद्याराजगुह्ययोगः",
    name: "Rajavidya Rajaguhya Yoga",
    subtitle: "The sovereign knowledge and secret",
    slokaCount: 34,
    isPublished: true,
    href: "/bhagavad-gita/chapter-9",
  },
  {
    number: 10,
    sanskrit: "विभूतियोगः",
    name: "Vibhuti Yoga",
    subtitle: "Divine splendours in creation",
    slokaCount: 42,
    isPublished: true,
    href: "/bhagavad-gita/chapter-10",
  },
  {
    number: 11,
    sanskrit: "विश्वरूपदर्शनयोगः",
    name: "Vishwarupa Darshana Yoga",
    subtitle: "Vision of the cosmic form",
    slokaCount: 55,
    isPublished: true,
    href: "/bhagavad-gita/chapter-11",
  },
  {
    number: 12,
    sanskrit: "भक्तियोगः",
    name: "Bhakti Yoga",
    subtitle: "The path of loving devotion",
    slokaCount: 20,
    isPublished: true,
    href: "/bhagavad-gita/chapter-12",
  },
  {
    number: 13,
    sanskrit: "क्षेत्रक्षेत्रज्ञविभागयोगः",
    name: "Kshetra Kshetrajna Vibhaga Yoga",
    subtitle: "The field and its knower",
    slokaCount: 34,
    isPublished: true,
    href: "/bhagavad-gita/chapter-13",
  },
  {
    number: 14,
    sanskrit: "गुणत्रयविभागयोगः",
    name: "Gunatraya Vibhaga Yoga",
    subtitle: "The three gunas of nature",
    slokaCount: 27,
    isPublished: true,
    href: "/bhagavad-gita/chapter-14",
  },
  {
    number: 15,
    sanskrit: "पुरुषोत्तमयोगः",
    name: "Purushottama Yoga",
    subtitle: "The Supreme Spirit and the cosmic tree",
    slokaCount: 20,
    isPublished: true,
    href: "/bhagavad-gita/chapter-15",
  },
  {
    number: 16,
    sanskrit: "दैवासुरसम्पद्विभागयोगः",
    name: "Daivasura Sampad Vibhaga Yoga",
    subtitle: "Divine and destructive tendencies",
    slokaCount: 24,
    isPublished: true,
    href: "/bhagavad-gita/chapter-16",
  },
  {
    number: 17,
    sanskrit: "श्रद्धात्रयविभागयोगः",
    name: "Shraddhatraya Vibhaga Yoga",
    subtitle: "Three expressions of faith",
    slokaCount: 28,
    isPublished: true,
    href: "/bhagavad-gita/chapter-17",
  },
  {
    number: 18,
    sanskrit: "मोक्षसंन्यासयोगः",
    name: "Moksha Sannyasa Yoga",
    subtitle: "Liberation through surrender and duty",
    slokaCount: 78,
    isPublished: true,
    href: "/bhagavad-gita/chapter-18",
  },
];

export const CHAPTER_1_MOVEMENTS: ChapterMovement[] = [
  {
    from: 1,
    to: 11,
    name: "The armies stand ready",
    story:
      "Dhritarashtra asks what happened on the field. Sanjaya describes Duryodhana approaching Drona and surveying the Pandava warriors arrayed at Kurukshetra.",
    insight:
      "Notice how bias begins inside the mind with the small word 'mine' (mamakah), long before any action occurs on the field.",
  },
  {
    from: 12,
    to: 19,
    name: "The conches sound",
    story:
      "Bhishma blows his conch, and both sides answer. Krishna and Arjuna sound their divine conches—Panchajanya and Devadatta—whose echo shakes the hearts of Dhritarashtra’s sons.",
    insight:
      "Sound in the Gita marks resolve: before a single word of teaching is spoken, conscience already responds to truth.",
  },
  {
    from: 20,
    to: 27,
    name: "Between the two armies",
    story:
      "Arjuna asks Krishna to place the chariot between the two lines, and sees teachers, grandfathers, uncles, brothers, and friends standing on both sides.",
    insight:
      "Pause and clear seeing precede crisis: Arjuna does not look away from the human cost of the moment.",
  },
  {
    from: 28,
    to: 47,
    name: "Arjuna lays down his bow",
    story:
      "Compassion and grief overwhelm Arjuna. His limbs tremble, Gandiva slips from his hand, and he sinks onto the chariot seat, unwilling to fight.",
    insight:
      "Arjuna’s collapse is not ordinary cowardice—it is the honest breaking point of a conscience searching for a higher clarity.",
  },
];

export const HOME_FAQS = [
  {
    question: "Why does ProjectPranava begin with the Bhagavad Gita?",
    answer:
      "The Bhagavad Gita is compact—700 verses across 18 chapters—and speaks directly to daily work, anxiety, conflict, duty, and peace of mind, making it an ideal starting doorway.",
  },
  {
    question: "What is included on every verse study page?",
    answer:
      "Each verse page presents the original Sanskrit in Devanagari, toggleable IAST transliteration, a four-quarter word-by-word breakdown, a detailed explanation, everyday life examples, echoes from other scriptures, and common questions.",
  },
  {
    question: "How are the verse explanations and sacred stories written?",
    answer:
      "Every verse study and sacred story is carefully researched, clearly written for modern readers, and reviewed before publication—separating what the source text states from traditional interpretation.",
  },
  {
    question: "Can I read without creating an account?",
    answer:
      "Yes. Every Bhagavad Gita study and every sacred story is completely open to read without sign-in or paywalls. Private reflection notes and reading bookmarks stay locally on your device.",
  },
];

export const LIBRARY_DOORS: LibraryDoor[] = [
  {
    sanskrit: "गीता",
    title: "Shrimad Bhagavad Gita",
    subtitle: "Complete 18 chapter study guides across Karma, Bhakti & Jnana Yoga",
    badge: "18 chapters",
    href: "/bhagavad-gita",
  },
  {
    sanskrit: "अर्जुनविषादः",
    title: "Chapter 1 · Arjuna Vishada Yoga",
    subtitle: "Four dramatic movements & complete studies of all 47 slokas (1.1 to 1.47)",
    badge: "47 studies",
    href: "/bhagavad-gita/chapter-1",
  },
  {
    sanskrit: "साङ्ख्ययोगः",
    title: "Chapter 2 · Sankhya Yoga & Gita 2.47",
    subtitle: "The eternal Self, steady mind & Nishkama Karma Yoga deep dive",
    badge: "Featured",
    href: "/bhagavad-gita/chapter-2/sloka-47",
  },
  {
    sanskrit: "पुराणकथाः",
    title: "Sacred Stories & Puranic Traditions",
    subtitle:
      "11 essays on Ganesha, Murugan, Ayyappa, Shiva–Parvati, Vishnu, Lakshmi & Devi",
    badge: "11 stories",
    href: "/blog",
  },
];
