export type YogaPath = 'Karma Yoga' | 'Bhakti Yoga' | 'Jnana Yoga';

export interface GitaChapter {
  number: number;
  slug: string;
  sanskritName: string;
  transliteration: string;
  englishTitle: string;
  yogaPath: YogaPath;
  verseCount: number;
  summary: string;
  keyTakeaway: string;
  featuredSlokaNumber?: number;
}

export interface WordMeaning {
  word: string;
  transliteration: string;
  meaning: string;
}

export interface SlokaExample {
  title: string;
  context: string;
  story: string;
}

export interface ScripturalReference {
  scripture: string;
  citation: string;
  sanskritOrQuote: string;
  connection: string;
}

export interface SlokaFaq {
  question: string;
  answer: string;
}

export interface SlokaComment {
  id: string;
  author: string;
  location: string;
  postedAt: string;
  reflection: string;
  upvotes: number;
}

export interface SlokaDeepDive {
  id: string;
  scriptureSlug: 'bhagavad-gita' | 'mahabharata';
  scriptureName: string;
  divisionLabel: string;
  chapterNumber: number;
  chapterSlug: string;
  slokaNumber: string;
  slokaSlug: string;
  title: string;
  speaker: string;
  contextNote: string;
  devanagari: string[];
  iast: string[];
  wordByWord: WordMeaning[];
  translation: string;
  detailedExplanation: string[];
  examples: SlokaExample[];
  references: ScripturalReference[];
  faqs: SlokaFaq[];
  initialComments: SlokaComment[];
}

export const GITA_CHAPTERS: GitaChapter[] = [
  {
    number: 1,
    slug: 'chapter-1',
    sanskritName: 'अर्जुनविषादयोगः',
    transliteration: 'Arjuna Vishada Yoga',
    englishTitle: 'The Yoga of Arjuna’s Dejection',
    yogaPath: 'Karma Yoga',
    verseCount: 47,
    summary: 'Standing between the two armies at Kurukshetra, Arjuna is overwhelmed by grief and moral confusion before Krishna’s teaching begins.',
    keyTakeaway: 'Honest recognition of inner conflict is the doorway to spiritual wisdom.',
  },
  {
    number: 2,
    slug: 'chapter-2',
    sanskritName: 'साङ्ख्ययोगः',
    transliteration: 'Sankhya Yoga',
    englishTitle: 'The Yoga of Analytical Knowledge',
    yogaPath: 'Karma Yoga',
    verseCount: 72,
    summary: 'The foundational summary of the entire Gita—distinguishing the immortal Atman from the perishable body and introducing Karma Yoga.',
    keyTakeaway: 'Act with full dedication while remaining unshaken by gain or loss.',
    featuredSlokaNumber: 47,
  },
  {
    number: 3,
    slug: 'chapter-3',
    sanskritName: 'कर्मयोगः',
    transliteration: 'Karma Yoga',
    englishTitle: 'The Yoga of Selfless Action',
    yogaPath: 'Karma Yoga',
    verseCount: 43,
    summary: 'Why action is unavoidable and how transforming daily duty into an offering (Yajna) purifies the mind without escaping society.',
    keyTakeaway: 'Worldly responsibility performed selflessly becomes spiritual practice.',
  },
  {
    number: 4,
    slug: 'chapter-4',
    sanskritName: 'ज्ञानकर्मसंन्यासयोगः',
    transliteration: 'Jnana Karma Sannyasa Yoga',
    englishTitle: 'Wisdom in Action & Divine Descent',
    yogaPath: 'Karma Yoga',
    verseCount: 42,
    summary: 'Reveals the ancient lineage of Yoga, the mystery of Avatara whenever Dharma declines, and how wisdom burns away karma.',
    keyTakeaway: 'True renunciation is inner detachment while remaining fully engaged in Dharma.',
    featuredSlokaNumber: 7,
  },
  {
    number: 5,
    slug: 'chapter-5',
    sanskritName: 'कर्मसंन्यासयोगः',
    transliteration: 'Karma Sannyasa Yoga',
    englishTitle: 'Action and Inner Renunciation',
    yogaPath: 'Karma Yoga',
    verseCount: 29,
    summary: 'Resolves the tension between outward renunciation and active Karma Yoga, celebrating the serene sage who sees the Divine in all beings.',
    keyTakeaway: 'Like a lotus leaf untouched by water, act in the world without clinging.',
  },
  {
    number: 6,
    slug: 'chapter-6',
    sanskritName: 'आत्मसंयमयोगः',
    transliteration: 'Dhyana Yoga',
    englishTitle: 'The Yoga of Meditation & Mind Mastery',
    yogaPath: 'Karma Yoga',
    verseCount: 47,
    summary: 'Practical instruction on posture, moderation, steadying the restless mind through Abhyasa and Vairagya, and assurance for earnest seekers.',
    keyTakeaway: 'Lift the self by the self; no sincere spiritual effort is ever lost.',
  },
  {
    number: 7,
    slug: 'chapter-7',
    sanskritName: 'ज्ञानविज्ञानयोगः',
    transliteration: 'Jnana Vijnana Yoga',
    englishTitle: 'Knowledge & Realized Wisdom',
    yogaPath: 'Bhakti Yoga',
    verseCount: 30,
    summary: 'Explains both Paraprakriti (higher consciousness) and Aparaprakriti (material nature), and the four kinds of devotees who seek the Divine.',
    keyTakeaway: 'Everything rests in the Divine like pearls strung upon a single thread.',
  },
  {
    number: 8,
    slug: 'chapter-8',
    sanskritName: 'अक्षरब्रह्मयोगः',
    transliteration: 'Akshara Brahma Yoga',
    englishTitle: 'The Imperishable Absolute',
    yogaPath: 'Bhakti Yoga',
    verseCount: 28,
    summary: 'Answers Arjuna’s seven questions on Brahman, Karma, and how steady remembrance at every moment shapes consciousness.',
    keyTakeaway: 'Remember the Divine throughout daily life, not only in crisis.',
  },
  {
    number: 9,
    slug: 'chapter-9',
    sanskritName: 'राजविद्याराजगुह्ययोगः',
    transliteration: 'Rajavidya Rajaguhya Yoga',
    englishTitle: 'The Sovereign Knowledge & Secret',
    yogaPath: 'Bhakti Yoga',
    verseCount: 34,
    summary: 'Presents the joyful, accessible path of devotion where even a leaf, flower, fruit, or drop of water offered with love is accepted.',
    keyTakeaway: 'Purity of love outweighs ritual grandeur.',
  },
  {
    number: 10,
    slug: 'chapter-10',
    sanskritName: 'विभूतियोगः',
    transliteration: 'Vibhuti Yoga',
    englishTitle: 'Divine Splendors in Creation',
    yogaPath: 'Bhakti Yoga',
    verseCount: 42,
    summary: 'Sri Krishna reveals how every extraordinary beauty, strength, and virtue across the cosmos reflects a spark of Divine glory.',
    keyTakeaway: 'Learn to witness sacredness inside excellence, nature, and human goodness.',
  },
  {
    number: 11,
    slug: 'chapter-11',
    sanskritName: 'विश्वरूपदर्शनयोगः',
    transliteration: 'Vishwarupa Darshana Yoga',
    englishTitle: 'Vision of the Cosmic Form',
    yogaPath: 'Bhakti Yoga',
    verseCount: 55,
    summary: 'Arjuna beholds the awe-inspiring Universal Form encompassing all time, worlds, and beings before requesting Krishna’s gentle form.',
    keyTakeaway: 'Awe awakens humility; become a conscious instrument of Dharma.',
  },
  {
    number: 12,
    slug: 'chapter-12',
    sanskritName: 'भक्तियोगः',
    transliteration: 'Bhakti Yoga',
    englishTitle: 'The Path of Loving Devotion',
    yogaPath: 'Bhakti Yoga',
    verseCount: 20,
    summary: 'Compares meditating on the unmanifest with loving devotion and concludes with the 35 luminous virtues of a true devotee.',
    keyTakeaway: 'Compassion, non-hatred, patience, and steadiness define genuine Bhakti.',
    featuredSlokaNumber: 13,
  },
  {
    number: 13,
    slug: 'chapter-13',
    sanskritName: 'क्षेत्रक्षेत्रज्ञविभागयोगः',
    transliteration: 'Kshetra Kshetrajna Vibhaga Yoga',
    englishTitle: 'The Field & The Knower of the Field',
    yogaPath: 'Jnana Yoga',
    verseCount: 35,
    summary: 'Separates the changing body-mind apparatus (Kshetra) from the silent witnessing consciousness (Kshetrajna) and lists 20 virtues of Jnana.',
    keyTakeaway: 'True knowledge begins when we stop confusing our changing thoughts with who we are.',
  },
  {
    number: 14,
    slug: 'chapter-14',
    sanskritName: 'गुणत्रयविभागयोगः',
    transliteration: 'Gunatraya Vibhaga Yoga',
    englishTitle: 'The Three Gunas of Nature',
    yogaPath: 'Jnana Yoga',
    verseCount: 27,
    summary: 'Explains how Sattva (clarity), Rajas (restless drive), and Tamas (inertia) bind the mind—and how a witness rises beyond them.',
    keyTakeaway: 'Cultivate Sattva consciously so clarity can lead you beyond restlessness.',
  },
  {
    number: 15,
    slug: 'chapter-15',
    sanskritName: 'पुरुषोत्तमयोगः',
    transliteration: 'Purushottama Yoga',
    englishTitle: 'The Supreme Spirit & Cosmic Tree',
    yogaPath: 'Jnana Yoga',
    verseCount: 20,
    summary: 'Uses the inverted Ashvattha tree metaphor to map conditioned existence and reveals the Supreme Person transcending perishable and imperishable.',
    keyTakeaway: 'Sever attachment to fleeting appearances and anchor in the eternal source.',
  },
  {
    number: 16,
    slug: 'chapter-16',
    sanskritName: 'दैवासुरसम्पद्विभागयोगः',
    transliteration: 'Daivasura Sampad Vibhaga Yoga',
    englishTitle: 'Divine and Destructive Tendencies',
    yogaPath: 'Jnana Yoga',
    verseCount: 24,
    summary: 'Contrasts fearlessness, truthfulness, and compassion (Daivi Sampad) against arrogance and greed, naming lust, anger, and greed as the three gates to ruin.',
    keyTakeaway: 'Self-examination guards character against subtle ego and entitlement.',
  },
  {
    number: 17,
    slug: 'chapter-17',
    sanskritName: 'श्रद्धात्रयविभागयोगः',
    transliteration: 'Shraddhatraya Vibhaga Yoga',
    englishTitle: 'The Three Expressions of Faith',
    yogaPath: 'Jnana Yoga',
    verseCount: 28,
    summary: 'Shows how Sattva, Rajas, and Tamas color even our food, worship, charity, and speech—concluding with Om Tat Sat.',
    keyTakeaway: 'Everyday habits reveal the quality of our inner faith.',
  },
  {
    number: 18,
    slug: 'chapter-18',
    sanskritName: 'मोक्षसंन्यासयोगः',
    transliteration: 'Moksha Sannyasa Yoga',
    englishTitle: 'Liberation Through Surrender & Duty',
    yogaPath: 'Jnana Yoga',
    verseCount: 78,
    summary: 'The grand synthesis of the Gita: Tyaga vs Sannyasa, Svadharma according to one’s nature, culminating in total trust and Arjuna’s clarity.',
    keyTakeaway: 'Where clarity and devotion walk together, fear disappears and steady action begins.',
    featuredSlokaNumber: 66,
  },
];

export const SLOKA_DEEP_DIVES: SlokaDeepDive[] = [
  {
    id: 'bg-2-47',
    scriptureSlug: 'bhagavad-gita',
    scriptureName: 'Shrimad Bhagavad Gita',
    divisionLabel: 'Chapter 2 · Sankhya Yoga',
    chapterNumber: 2,
    chapterSlug: 'chapter-2',
    slokaNumber: '47',
    slokaSlug: 'sloka-47',
    title: 'Your Right Is to Action Alone, Never to Its Fruits',
    speaker: 'Sri Krishna to Arjuna',
    contextNote: 'Spoken on the battlefield of Kurukshetra right as Krishna shifts Arjuna from paralysis to Nishkama Karma Yoga.',
    devanagari: [
      'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।',
      'मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥ २-४७ ॥',
    ],
    iast: [
      'karmaṇy evādhikāras te mā phaleṣu kadācana |',
      'mā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi || 2.47 ||',
    ],
    wordByWord: [
      { word: 'कर्मणि', transliteration: 'karmaṇi', meaning: 'in performing prescribed duty / action' },
      { word: 'एव', transliteration: 'eva', meaning: 'only, exclusively' },
      { word: 'अधिकारः', transliteration: 'adhikāraḥ', meaning: 'right, jurisdiction, responsibility' },
      { word: 'ते', transliteration: 'te', meaning: 'your' },
      { word: 'मा', transliteration: 'mā', meaning: 'never, do not' },
      { word: 'फलेषु', transliteration: 'phaleṣu', meaning: 'in the fruits or outcomes' },
      { word: 'कदाचन', transliteration: 'kadācana', meaning: 'at any time' },
      { word: 'मा कर्मफलहेतुः भूः', transliteration: 'mā karma-phala-hetuḥ bhūḥ', meaning: 'do not make results your sole motive' },
      { word: 'मा ते सङ्गः अस्तु अकर्मणि', transliteration: 'mā te saṅgo ’stu akarmaṇi', meaning: 'nor become attached to inaction' },
    ],
    translation:
      'You have a right to action alone, never to its fruits at any time. Never let the reward of action be your driving motive, and never let yourself fall into attachment to inaction.',
    detailedExplanation: [
      'Most human anxiety does not come from effort itself—it comes from trying to control what sits outside our control. In this four-part verse, Sri Krishna draws a crisp boundary around our true jurisdiction (adhikara): effort, intention, integrity, and presence belong to us; the final harvest depends on countless cosmic, social, and temporal factors.',
      'Crucially, Krishna adds two safeguards so the teaching is never misunderstood. First, "ma karma-phala-hetur bhuh" warns against working purely for applause, ego, or transactional reward—because anxiety about results fractures focus right in the middle of action. Second, "ma te sango ’stv akarmani" shuts the door on laziness or escapism: letting go of anxiety over outcomes does not mean abandoning responsibility.',
      'When action is offered wholeheartedly without obsessing over the scoreboard, work itself becomes meditation (Karma Yoga). Ironically, people who master this inner steadiness produce far higher excellence because their full energy flows into the craft rather than fear.',
    ],
    examples: [
      {
        title: 'A Student Preparing for a Tough Exam',
        context: 'Daily Study & Performance',
        story: 'Instead of spending half the night worrying "What if the rank isn’t high enough?", a Karma Yogi gives 100% sincerity to understanding each chapter, practicing mock problems, and resting calmly—leaving exam difficulty and rankings out of mental obsession.',
      },
      {
        title: 'Building a Project or Serving Family',
        context: 'Work & Relationships',
        story: 'A doctor treats a patient with utmost skill and compassion, or a parent guides a child patiently, without demanding instant praise. Their peace stays intact whether appreciation comes today or years later.',
      },
    ],
    references: [
      {
        scripture: 'Isha Upanishad',
        citation: 'Mantra 2',
        sanskritOrQuote: 'कुर्वन्नेवेह कर्माणि जिजीविषेच्छतं समाः',
        connection: 'Affirms living a full, active life of Dharma while remaining unstained by clinging to results.',
      },
      {
        scripture: 'Shrimad Bhagavad Gita',
        citation: 'Chapter 3, Sloka 19',
        sanskritOrQuote: 'तस्मादसक्तः सततं कार्यं कर्म समाचर',
        connection: 'Reiterates performing necessary duty continuously without selfish attachment.',
      },
      {
        scripture: 'Mahabharata (Shanti Parva)',
        citation: '12.174 / Mokshadharma',
        sanskritOrQuote: 'Action done with equanimity frees the mind from the fever of expectation.',
        connection: 'Echoes Bhishma’s counsel to Yudhishthira on steady duty amid uncertain political outcomes.',
      },
    ],
    faqs: [
      {
        question: 'Does this mean we should not set goals or plan for success?',
        answer: 'No. Setting clear goals guides what action to take—that is part of intelligent karma. This verse asks us not to let emotional anxiety over whether we get the reward dictate our peace or compromise our ethics.',
      },
      {
        question: 'If I do not care about fruits, won’t I lose motivation?',
        answer: 'Ego-driven fear is exhausting motivation; purpose-driven dedication is sustainable motivation. Caring deeply about doing the right thing well—without demanding guaranteed applause—actually unlocks steadier focus and courage.',
      },
      {
        question: 'Why does Krishna specifically warn against "inaction" at the end?',
        answer: 'Arjuna wanted to drop his bow and walk away from responsibility under the guise of detachment. Krishna clarifies that avoiding difficult duty out of fear or lethargy is NOT spirituality.',
      },
    ],
    initialComments: [
      {
        id: 'c1',
        author: 'Raghavendra Rao',
        location: 'Bengaluru',
        postedAt: '2 days ago',
        reflection: 'The distinction between having a clear goal and obsessing over the outcome really clicked for me. The fourth quarter of the verse ("never cling to inaction") is what most summaries leave out!',
        upvotes: 18,
      },
      {
        id: 'c2',
        author: 'Meera Iyer',
        location: 'Chennai',
        postedAt: '5 days ago',
        reflection: 'I read this verse every morning before starting work. It removes half the stress of meetings and deadlines because my job is sincere preparation, not controlling everyone’s reaction.',
        upvotes: 12,
      },
    ],
  },
  {
    id: 'bg-2-20',
    scriptureSlug: 'bhagavad-gita',
    scriptureName: 'Shrimad Bhagavad Gita',
    divisionLabel: 'Chapter 2 · Sankhya Yoga',
    chapterNumber: 2,
    chapterSlug: 'chapter-2',
    slokaNumber: '20',
    slokaSlug: 'sloka-20',
    title: 'The Soul Is Never Born, Nor Does It Ever Die',
    speaker: 'Sri Krishna to Arjuna',
    contextNote: 'Krishna comforts Arjuna’s fear of mortality by revealing the timeless, indestructible nature of the Atman.',
    devanagari: [
      'न जायते म्रियते वा कदाचिन्नायं भूत्वा भविता वा न भूयः ।',
      'अजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे ॥ २-२० ॥',
    ],
    iast: [
      'na jāyate mriyate vā kadācin nāyaṁ bhūtvā bhavitā vā na bhūyaḥ |',
      'ajo nityaḥ śāśvato ’yaṁ purāṇo na hanyate hanyamāne śarīre || 2.20 ||',
    ],
    wordByWord: [
      { word: 'न जायते', transliteration: 'na jāyate', meaning: 'never takes birth' },
      { word: 'म्रियते वा', transliteration: 'mriyate vā', meaning: 'nor dies' },
      { word: 'कदाचित्', transliteration: 'kadācit', meaning: 'at any point in time' },
      { word: 'अजः', transliteration: 'ajaḥ', meaning: 'unborn' },
      { word: 'नित्यः', transliteration: 'nityaḥ', meaning: 'eternal' },
      { word: 'शाश्वतः', transliteration: 'śāśvataḥ', meaning: 'unchanging / permanent' },
      { word: 'पुराणः', transliteration: 'purāṇaḥ', meaning: 'ancient yet ever-fresh' },
      { word: 'न हन्यते हन्यमाने शरीरे', transliteration: 'na hanyate hanyamāne śarīre', meaning: 'is not slain when the body is slain' },
    ],
    translation:
      'The Soul is never born, nor does it ever die; having come into being, it does not cease to be again. Unborn, eternal, changeless, and primeval, it is not slain when the physical body is slain.',
    detailedExplanation: [
      'Classical Vedanta notes six stages of bodily change (shad-bhava-vikara): birth, existence, growth, transformation, decay, and death. Krishna systematically removes all six from the true Self (Atman).',
      'Notice the subtle pair of adjectives: "nityah" (continuous across time) and "shashvatah" (free from decay), alongside "puranah" (ancient, meaning it never grows old or worn out). Only the outer garment—the physical body—changes.',
    ],
    examples: [
      {
        title: 'The Actor and Changing Costumes',
        context: 'Everyday Analogy',
        story: 'When an actor removes a king’s robe or a soldier’s armor at the end of a play, the person inside is untouched. Similarly, changing seasons of youth, age, and bodily life do not wound witnessing consciousness.',
      },
    ],
    references: [
      {
        scripture: 'Katha Upanishad',
        citation: '1.2.18',
        sanskritOrQuote: 'न जायते म्रियते वा विपश्चिन्',
        connection: 'Almost word-for-word parallel spoken by Yama to young Nachiketa, showing the Gita’s direct Upanishadic roots.',
      },
    ],
    faqs: [
      {
        question: 'If the soul is never slain, does the Gita encourage indifference toward harm?',
        answer: 'Not at all. The Gita insists on protecting Dharma and minimizing suffering (Ahimsa and Karuna). Understanding immortality removes paralyzing grief and selfish fear so one can uphold justice courageously.',
      },
    ],
    initialComments: [
      {
        id: 'c3',
        author: 'Ananya Deshmukh',
        location: 'Pune',
        postedAt: '4 days ago',
        reflection: 'Seeing how closely this verse matches Katha Upanishad 1.2.18 helps connect the Upanishads and Bhagavad Gita together.',
        upvotes: 9,
      },
    ],
  },
  {
    id: 'bg-4-7',
    scriptureSlug: 'bhagavad-gita',
    scriptureName: 'Shrimad Bhagavad Gita',
    divisionLabel: 'Chapter 4 · Jnana Karma Sannyasa Yoga',
    chapterNumber: 4,
    chapterSlug: 'chapter-4',
    slokaNumber: '7',
    slokaSlug: 'sloka-7',
    title: 'Whenever Dharma Declines, the Divine Manifests',
    speaker: 'Sri Krishna to Arjuna',
    contextNote: 'Explaining why the timeless Divine enters human history to restore moral balance.',
    devanagari: [
      'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।',
      'अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥ ४-७ ॥',
    ],
    iast: [
      'yadā yadā hi dharmasya glānir bhavati bhārata |',
      'abhyutthānam adharmasya tadātmānaṁ sṛjāmy aham || 4.7 ||',
    ],
    wordByWord: [
      { word: 'यदा यदा', transliteration: 'yadā yadā', meaning: 'whenever, at whatever time' },
      { word: 'धर्मस्य ग्लानिः', transliteration: 'dharmasya glāniḥ', meaning: 'decay or weakening of righteousness' },
      { word: 'अभ्युत्थानम् अधर्मस्य', transliteration: 'abhyutthānam adharmasya', meaning: 'upsurge of unrighteousness' },
      { word: 'तदा आत्मानम् सृजामि अहम्', transliteration: 'tadā ātmānam sṛjāmi aham', meaning: 'then I manifest Myself' },
    ],
    translation:
      'Whenever there is a decline of Dharma, O descendant of Bharata, and an upsurge of Adharma, at that time I manifest Myself.',
    detailedExplanation: [
      'Dharma here does not mean sectarian dogma—it means cosmic harmony, truthfulness, justice, and mutual care that sustain society. Whenever selfishness and cruelty threaten to overwhelm goodness, Divine grace intervenes.',
      'This verse gives seekers deep spiritual hope: dark eras are never permanent, and standing up for truth aligns us with a power larger than ourselves.',
    ],
    examples: [
      {
        title: 'Healing Response in the Human Body',
        context: 'Living Metaphor',
        story: 'Just as the body’s immune intelligence awakens when infection spreads, cosmic consciousness responds whenever moral imbalance threatens humanity—often working through courageous, compassionate human beings.',
      },
    ],
    references: [
      {
        scripture: 'Shrimad Bhagavatam',
        citation: 'Skandha 1, Chapter 3',
        sanskritOrQuote: 'अवतारा ह्यसङ्ख्येया हरेः सत्त्वनिधेर्द्विजाः',
        connection: 'Celebrates the countless manifestations of Sri Hari across yugas to uphold Dharma.',
      },
    ],
    faqs: [
      {
        question: 'Should we just wait passively for an Avatara to fix injustice?',
        answer: 'Verse 4.8 pairs with 4.7, and the entire Gita urges Arjuna to act as an instrument ("nimitta-matram"). Faith in Divine justice inspires fearless effort, never passivity.',
      },
    ],
    initialComments: [
      {
        id: 'c4',
        author: 'Sandeep Kulkarni',
        location: 'Hyderabad',
        postedAt: '6 days ago',
        reflection: 'This sloka always gives reassurance during difficult times—truth may be tested, never defeated.',
        upvotes: 14,
      },
    ],
  },
  {
    id: 'bg-12-13',
    scriptureSlug: 'bhagavad-gita',
    scriptureName: 'Shrimad Bhagavad Gita',
    divisionLabel: 'Chapter 12 · Bhakti Yoga',
    chapterNumber: 12,
    chapterSlug: 'chapter-12',
    slokaNumber: '13',
    slokaSlug: 'sloka-13',
    title: 'Friendly & Compassionate Toward All Beings',
    speaker: 'Sri Krishna to Arjuna',
    contextNote: 'The opening verse of Krishna’s portrait of a devotee who is deeply dear to Him.',
    devanagari: [
      'अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च ।',
      'निर्ममो निरहङ्कारः समदुःखसुखः क्षमी ॥ १२-१३ ॥',
    ],
    iast: [
      'adveṣṭā sarva-bhūtānāṁ maitraḥ karuṇa eva ca |',
      'nirmamo nirahaṅkāraḥ sama-duḥkha-sukhaḥ kṣamī || 12.13 ||',
    ],
    wordByWord: [
      { word: 'अद्वेष्टा सर्वभूतानाम्', transliteration: 'adveṣṭā sarva-bhūtānām', meaning: 'free from malice toward any living being' },
      { word: 'मैत्रः करुणः', transliteration: 'maitraḥ karuṇaḥ', meaning: 'friendly and compassionate' },
      { word: 'निर्ममः निरहङ्कारः', transliteration: 'nirmamaḥ nirahaṅkāraḥ', meaning: 'free from possessiveness and ego' },
      { word: 'समदुःखसुखः क्षमी', transliteration: 'sama-duḥkha-sukhaḥ kṣamī', meaning: 'even-minded in joy and sorrow, forgiving' },
    ],
    translation:
      'One who bears no ill will toward any being, who is friendly and compassionate, free from possessiveness and ego, balanced in pleasure and pain, and ever forgiving—such a devotee is dear to Me.',
    detailedExplanation: [
      'Notice that Krishna does not begin the description of a great devotee with external displays. He starts with character: zero hatred ("adveshta"), warmth ("maitrah"), and active compassion ("karunah").',
      'True devotion softens the heart toward every creature while strengthening inner resilience during life’s ups and downs.',
    ],
    examples: [
      {
        title: 'Responding Without Bitterness',
        context: 'Daily Relationships',
        story: 'When someone speaks harshly out of stress, a devotee sets healthy boundaries if needed yet refuses to harbor lingering hatred or spite.',
      },
    ],
    references: [
      {
        scripture: 'Mahabharata (Anushasana Parva)',
        citation: 'Ahimsa & Maitri Teachings',
        sanskritOrQuote: 'अहिंसा परमो धर्मः',
        connection: 'Connects non-hatred and universal friendliness as the root of higher Dharma.',
      },
    ],
    faqs: [
      {
        question: 'Does being "kshami" (forgiving) mean tolerating abuse?',
        answer: 'Forgiveness is letting go of vengeful poison in your own heart. Upholding boundaries and protecting the innocent remains Dharma.',
      },
    ],
    initialComments: [
      {
        id: 'c5',
        author: 'Lakshmi Narayanan',
        location: 'Mysuru',
        postedAt: '1 week ago',
        reflection: 'Chapter 12 verses 13–20 are a complete checklist for how devotion should transform our daily behavior.',
        upvotes: 11,
      },
    ],
  },
  {
    id: 'bg-18-66',
    scriptureSlug: 'bhagavad-gita',
    scriptureName: 'Shrimad Bhagavad Gita',
    divisionLabel: 'Chapter 18 · Moksha Sannyasa Yoga',
    chapterNumber: 18,
    chapterSlug: 'chapter-18',
    slokaNumber: '66',
    slokaSlug: 'sloka-66',
    title: 'The Charama Sloka — Surrender Without Fear',
    speaker: 'Sri Krishna to Arjuna',
    contextNote: 'The crowning assurance at the close of the Bhagavad Gita.',
    devanagari: [
      'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।',
      'अहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥ १८-६६ ॥',
    ],
    iast: [
      'sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja |',
      'ahaṁ tvāṁ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ || 18.66 ||',
    ],
    wordByWord: [
      { word: 'सर्वधर्मान् परित्यज्य', transliteration: 'sarva-dharmān parityajya', meaning: 'relinquishing all rigid anxieties & self-reliant clinging' },
      { word: 'माम् एकम् शरणम् व्रज', transliteration: 'mām ekaṁ śaraṇaṁ vraja', meaning: 'take refuge in Me alone' },
      { word: 'अहम् त्वाम् सर्वपापेभ्यः', transliteration: 'ahaṁ tvāṁ sarva-pāpebhyaḥ', meaning: 'I shall free you from all karmic burdens' },
      { word: 'मोक्षयिष्यामि मा शुचः', transliteration: 'mokṣayiṣyāmi mā śucaḥ', meaning: 'I will liberate you; grieve not' },
    ],
    translation:
      'Setting aside all anxious reliance on lesser supports, take refuge in Me alone. I shall liberate you from all karmic sorrow—do not grieve.',
    detailedExplanation: [
      'Traditional Acharyas call this the Charama Sloka—the concluding crest-jewel of the Gita. After explaining Karma, Jnana, and Dhyana, Krishna addresses the human fear of falling short despite sincere effort.',
      'Surrender (Sharanagati) does not mean giving up ethics; it means releasing the heavy illusion that our tiny ego must carry the universe alone. Its final two words—"ma shuchah" ("grieve not")—bookend the Gita, healing the very grief with which Chapter 1 began.',
    ],
    examples: [
      {
        title: 'A Child Holding a Parent’s Hand in a Crowd',
        context: 'Trust & Peace',
        story: 'Walking beside a trusted parent, the child still takes each step, yet anxiety vanishes because they know who holds their hand.',
      },
    ],
    references: [
      {
        scripture: 'Valmiki Ramayana (Yuddha Kanda)',
        citation: '18.33 (Abhaya Pradana)',
        sanskritOrQuote: 'सकृदेव प्रपन्नाय तवास्मीति च याचते',
        connection: 'Sri Rama’s parallel vow of fearless protection to anyone who seeks refuge with sincerity.',
      },
    ],
    faqs: [
      {
        question: 'Does "sarva-dharman parityajya" mean abandoning moral duties?',
        answer: 'No—right after hearing this, Arjuna picks up his bow to perform his duty! Commentators explain it means surrendering the pride of doership ("I am doing everything") and anxious reliance on ritual bargaining.',
      },
    ],
    initialComments: [
      {
        id: 'c6',
        author: 'Padmavathi K',
        location: 'Tirupati',
        postedAt: '3 days ago',
        reflection: 'Love how the Gita starts with Arjuna grieving in Ch 1 and ends with Krishna saying "Ma Shuchah — do not grieve."',
        upvotes: 22,
      },
    ],
  },
  {
    id: 'mb-yaksha-prashna',
    scriptureSlug: 'mahabharata',
    scriptureName: 'Mahabharata',
    divisionLabel: 'Vana Parva · Yaksha Prashna (3.313)',
    chapterNumber: 313,
    chapterSlug: 'vana-parva',
    slokaNumber: '313.60',
    slokaSlug: 'yaksha-prashna-mind-and-dharma',
    title: 'What Is Swifter Than the Wind? What Outnumbers Grass?',
    speaker: 'Yaksha & Yudhishthira (Mahabharata)',
    contextNote: 'Example Mahabharata sloka showing how Epics fit into the exact same detailed study + comment template.',
    devanagari: [
      'किंस्विद् गुरुतरं भूमेः किंस्विदुच्चतरं च खात् ।',
      'किंस्विच्छीघ्रतरं वातात् किंस्विद् बहुतरं तृणात् ॥ ३-३१३-५९ ॥',
      'माता गुरुतरा भूमेः खात् पितोच्चतरस्तथा ।',
      'मनः शीघ्रतरं वाताच्चिन्ता बहुतरी तृणात् ॥ ३-३१३-६० ॥',
    ],
    iast: [
      'kiṁsvid gurutaraṁ bhūmeḥ kiṁsvid uccataraṁ ca khāt |',
      'kiṁsvic chīghrataraṁ vātāt kiṁsvid bahutaraṁ tṛṇāt ||',
      'mātā gurutarā bhūmeḥ khāt pitoccataras tathā |',
      'manaḥ śīghrataraṁ vātāc cintā bahutarī tṛṇāt ||',
    ],
    wordByWord: [
      { word: 'माता गुरुतरा भूमेः', transliteration: 'mātā gurutarā bhūmeḥ', meaning: 'a mother is heavier (more sacred/sustaining) than the earth' },
      { word: 'खात् पिता उच्चतरः', transliteration: 'khāt pitā uccataraḥ', meaning: 'a father is loftier than the sky' },
      { word: 'मनः शीघ्रतरं वातात्', transliteration: 'manaḥ śīghrataraṁ vātāt', meaning: 'the mind travels faster than the wind' },
      { word: 'चिन्ता बहुतरी तृणात्', transliteration: 'cintā bahutarī tṛṇāt', meaning: 'anxious thoughts are more numerous than blades of grass' },
    ],
    translation:
      'Question: What is weightier than the earth, higher than the sky, swifter than the wind, and more numerous than blades of grass? Yudhishthira answered: A mother is weightier than the earth; a father is higher than the sky; the mind is swifter than the wind; and endless worries outnumber blades of grass.',
    detailedExplanation: [
      'At the enchanted lake in Vana Parva, Yudhishthira faces life-or-death riddles from the Yaksha (Dharma in disguise). Unlike dry textbook definitions, every single answer blends gratitude for family with sharp human psychology.',
      'Calling anxious worry ("chinta") more numerous than grass captures why modern minds feel exhausted: one quiet trigger can sprout thousands of "what if" thoughts in seconds. Observing this truth is the first step to calming the mind.',
    ],
    examples: [
      {
        title: 'Stopping the "Blades of Grass" Spiral',
        context: 'Mindfulness in Daily Life',
        story: 'Before a big family event or career shift, our mind multiplies dozens of worst-case scenarios. Remembering Yudhishthira’s answer helps us smile at overthinking and return to one calm, present step.',
      },
    ],
    references: [
      {
        scripture: 'Shrimad Bhagavad Gita',
        citation: 'Chapter 6, Sloka 34',
        sanskritOrQuote: 'चञ्चलं हि मनः कृष्ण प्रमाथि बलवद्दृढम्',
        connection: 'Arjuna likewise compares controlling the restless mind to trying to capture the wind.',
      },
      {
        scripture: 'Taittiriya Upanishad',
        citation: '1.11.2 (Shikshavalli)',
        sanskritOrQuote: 'मातृदेवो भव । पितृदेवो भव ।',
        connection: 'Reverence for mother and father as living embodiments of sacred support.',
      },
    ],
    faqs: [
      {
        question: 'Where in the Mahabharata does Yaksha Prashna appear?',
        answer: 'Near the conclusion of Vana Parva (Book 3, Chapter 313 in the traditional numbering), right before the Pandavas enter their year of incognito exile.',
      },
      {
        question: 'Why did Dharma test Yudhishthira with questions instead of a battle?',
        answer: 'To show that spiritual strength is ultimately tested by clarity of values, self-restraint, and impartial compassion—not physical weapons alone.',
      },
    ],
    initialComments: [
      {
        id: 'c7',
        author: 'Karthik Subramanian',
        location: 'Coimbatore',
        postedAt: '1 day ago',
        reflection: 'This is exactly the style I love—taking a Mahabharata verse, breaking down each Sanskrit phrase, and connecting it to everyday overthinking and the Gita!',
        upvotes: 16,
      },
    ],
  },
];

export interface SacredConcept {
  term: string;
  sanskrit: string;
  meaning: string;
  exampleRef: string;
}

export const SACRED_CONCEPTS: SacredConcept[] = [
  {
    term: 'Dharma',
    sanskrit: 'धर्म',
    meaning: 'The sustaining order of truth, duty, compassion, and inner integrity that keeps life and society in harmony.',
    exampleRef: 'Bhagavad Gita 4.7 · Mahabharata',
  },
  {
    term: 'Nishkama Karma',
    sanskrit: 'निष्काम कर्म',
    meaning: 'Dedicated, wholehearted action performed without anxious attachment to personal reward or applause.',
    exampleRef: 'Bhagavad Gita 2.47 · Ch. 3',
  },
  {
    term: 'Atman',
    sanskrit: 'आत्मन्',
    meaning: 'The unborn, unchanging conscious Self within all beings—distinct from the changing body and fleeting thoughts.',
    exampleRef: 'Bhagavad Gita 2.20 · Katha Upanishad',
  },
  {
    term: 'Bhakti',
    sanskrit: 'भक्ति',
    meaning: 'Wholehearted loving devotion expressed through remembrance, humility, kindness, and seeing the Divine everywhere.',
    exampleRef: 'Bhagavad Gita 12.13 · Bhagavatam',
  },
  {
    term: 'Sattva · Rajas · Tamas',
    sanskrit: 'सत्त्व · रजस् · तमस्',
    meaning: 'The three subtle qualities of nature—clarity, restless drive, and inertia—whose balance shapes our habits and peace.',
    exampleRef: 'Bhagavad Gita Ch. 14 & 17',
  },
  {
    term: 'Sharanagati',
    sanskrit: 'शरणागति',
    meaning: 'Fearless trust and inner surrender to the Supreme, releasing ego-anxiety while continuing righteous effort.',
    exampleRef: 'Bhagavad Gita 18.66 · Ramayana',
  },
];

export const DEVOTIONAL_PLATFORM_FAQS: SlokaFaq[] = [
  {
    question: 'Why is devotional.truhetu.com starting with the Bhagavad Gita?',
    answer: 'The Shrimad Bhagavad Gita distills the essence of the Upanishads, Vedas, and Yoga traditions inside 18 crisp chapters (700 slokas). Starting here builds a clear spiritual foundation before expanding verse-by-verse into Mahabharata, Vedas, Upanishads, and Puranas.',
  },
  {
    question: 'What will every individual Sloka page include?',
    answer: 'Each sloka page follows our standardized 7-block format: Devanagari Sanskrit, IAST transliteration, word-by-word Padaccheda meanings, clear translation, detailed Bhavartha commentary, practical real-life examples, cross-scripture references, verse FAQs, and community comments.',
  },
  {
    question: 'How is the hierarchy organized so vast texts like Mahabharata and Vedas stay easy to browse?',
    answer: 'We use a 5-level canonical tree (Tradition → Scripture → Major Division such as Adhyaya/Parva/Mandala → Optional Sub-Section → Sloka) while keeping URLs short and readable, such as devotional.truhetu.com/bhagavad-gita/chapter-2/sloka-47.',
  },
  {
    question: 'Can readers comment and share reflections on individual slokas?',
    answer: 'Yes! Every sloka page includes a dedicated Satsanga Reflections & Comments section where seekers can share personal takeaways, ask questions about meanings, and engage respectfully with fellow readers.',
  },
  {
    question: 'Which scriptures are coming after the Bhagavad Gita?',
    answer: 'Phase 2 expands into Mahabharata key discourses (Yaksha Prashna, Vidura Niti, Shanti Parva) and Valmiki Ramayana, followed by the Four Vedas, the Principal Upanishads, and the Mahapuranas (starting with Shrimad Bhagavatam).',
  },
];

export function getGitaChapterBySlug(slug: string): GitaChapter | undefined {
  return GITA_CHAPTERS.find((c) => c.slug === slug || String(c.number) === slug);
}

export function getSlokasForChapter(chapterSlug: string): SlokaDeepDive[] {
  return SLOKA_DEEP_DIVES.filter(
    (s) => s.scriptureSlug === 'bhagavad-gita' && s.chapterSlug === chapterSlug
  );
}

export function getSlokaBySlugs(
  scriptureSlug: string,
  chapterSlug: string,
  slokaSlug: string
): SlokaDeepDive | undefined {
  return SLOKA_DEEP_DIVES.find(
    (s) =>
      s.scriptureSlug === scriptureSlug &&
      s.chapterSlug === chapterSlug &&
      (s.slokaSlug === slokaSlug || `sloka-${s.slokaNumber}` === slokaSlug)
  );
}
