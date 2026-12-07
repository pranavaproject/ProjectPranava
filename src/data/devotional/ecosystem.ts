import type { SlokaDeepDive } from './bhagavad-gita';

export interface EcosystemScriptureWing {
  slug: string;
  title: string;
  sanskritTitle: string;
  category: 'Itihasa & Gita' | 'Mahapuranas' | 'Vedas' | 'Upanishads' | 'Stotras';
  status: 'Flagship Live' | 'Active Sample' | 'Cataloged';
  divisionsLabel: string;
  versesLabel: string;
  image: string;
  href: string;
  tagline: string;
  description: string;
  highlights: string[];
}

export interface PuranaEntry {
  slug: string;
  title: string;
  sanskritTitle: string;
  tradition: 'Shaiva' | 'Vaishnava' | 'Shakta' | 'Brahma / Surya';
  divisionsCount: string;
  slokasCount: string;
  featured: boolean;
  summary: string;
  keySections: string[];
  image: string;
  href: string;
}

export interface RamayanaKanda {
  number: number;
  slug: string;
  title: string;
  sanskritName: string;
  sargasCount: number;
  summary: string;
  keyEpisode: string;
}

export interface VedaOrUpanishadCard {
  slug: string;
  type: 'Veda' | 'Upanishad';
  title: string;
  sanskritTitle: string;
  structure: string;
  essence: string;
  famousMantra: string;
}

export const DIGITAL_NALANDA_WINGS: EcosystemScriptureWing[] = [
  {
    slug: 'bhagavad-gita',
    title: 'Shrimad Bhagavad Gita',
    sanskritTitle: 'श्रीमद्भगवद्गीता',
    category: 'Itihasa & Gita',
    status: 'Flagship Live',
    divisionsLabel: '18 Adhyayas',
    versesLabel: '700 Slokas',
    image: '/images/devotional/bhagavad-gita-art.jpg',
    href: '/bhagavad-gita',
    tagline: 'Karma, Bhakti & Jnana at Kurukshetra',
    description:
      'Our starting pillar—Sri Krishna’s timeless counsel to Arjuna, organized across all 18 chapters with deep word-by-word commentary and real-life application.',
    highlights: ['Gita 2.47 · Nishkama Karma', 'Gita 4.7 · Renewal of Dharma', 'Gita 18.66 · Sharanagati'],
  },
  {
    slug: 'ramayana',
    title: 'Valmiki Ramayana',
    sanskritTitle: 'वाल्मीकि रामायणम्',
    category: 'Itihasa & Gita',
    status: 'Active Sample',
    divisionsLabel: '7 Kandas',
    versesLabel: '24,000 Slokas',
    image: '/images/devotional/ramayana-art.jpg',
    href: '/ramayana',
    tagline: 'Adi Kavya · Ideal Conduct, Devotion & Dharma',
    description:
      'Explore all seven Kandas from Bala Kanda to Sundara Kanda and Yuddha Kanda—illuminating Sri Rama’s dharma, Hanuman’s bhakti, and Sita’s quiet strength.',
    highlights: ['Ayodhya Kanda · Duty & Detachment', 'Sundara Kanda · Courage & Grace', 'Yuddha Kanda · Abhaya Pradana'],
  },
  {
    slug: 'shiva-purana',
    title: 'Shiva Mahapurana',
    sanskritTitle: 'शिव महापुराणम्',
    category: 'Mahapuranas',
    status: 'Active Sample',
    divisionsLabel: '7 Samhitas',
    versesLabel: '24,000 Slokas',
    image: '/images/devotional/shiva-purana-art.jpg',
    href: '/puranas',
    tagline: 'Kailasa Wisdom, Rudra Bhakti & Non-Duality',
    description:
      'Journey through the seven Samhitas—Vidyeshvara, Rudra, Kotirudra, Kailasa, and Vayaviya—explaining Jyotirlingas, Panchakshara mantra, and Shiva-Shakti grace.',
    highlights: ['Vidyeshvara Samhita · Panchakshara', 'Rudra Samhita · Parvati & Kailasa', 'Kailasa Samhita · Jnana & Yoga'],
  },
  {
    slug: 'mahabharata',
    title: 'Mahabharata',
    sanskritTitle: 'महाभारतम्',
    category: 'Itihasa & Gita',
    status: 'Active Sample',
    divisionsLabel: '18 Parvas',
    versesLabel: '100,000+ Slokas',
    image: '/images/devotional/mahabharata-art.jpg',
    href: '/mahabharata-sample',
    tagline: 'The Fifth Veda · Dharma in Complex Times',
    description:
      'Beyond the war narrative—deep verse studies from Vidura Niti, Yaksha Prashna, Sanatsujatiya, Vishnu Sahasranama, and Bhishma’s Shanti Parva.',
    highlights: ['Vana Parva · Yaksha Prashna', 'Udyoga Parva · Vidura Niti', 'Shanti Parva · Mokshadharma'],
  },
  {
    slug: 'vedas-upanishads',
    title: 'Four Vedas & Upanishads',
    sanskritTitle: 'चतुर्वेदाः उपनिषदश्च',
    category: 'Vedas',
    status: 'Active Sample',
    divisionsLabel: '4 Vedas · 10 Upanishads',
    versesLabel: '20,000+ Mantras',
    image: '/images/devotional/vedas-puranas-art.jpg',
    href: '/vedas',
    tagline: 'Shruti Hymns & Vedanta Contemplations',
    description:
      'From Rigveda’s hymns of cosmic order (Rta) and Gayatri Mantra to the luminous dialogues of Isha, Katha, Kena, Mundaka, and Mandukya Upanishads.',
    highlights: ['Rigveda · Gayatri & Nasadiya', 'Yajurveda · Sri Rudram', 'Isha & Katha Upanishad'],
  },
  {
    slug: 'mahapuranas-collection',
    title: '18 Mahapuranas Library',
    sanskritTitle: 'अष्टादश महापुराणानि',
    category: 'Mahapuranas',
    status: 'Cataloged',
    divisionsLabel: '18 Major Puranas',
    versesLabel: '400,000+ Slokas',
    image: '/images/devotional/vedas-puranas-art.jpg',
    href: '/puranas',
    tagline: 'Bhagavatam, Vishnu, Devi, Garuda & Skanda Puranas',
    description:
      'A unified archive connecting sacred stories, cosmology, pilgrimage traditions, and devotional stotras across Shaiva, Vaishnava, and Shakta Puranas.',
    highlights: ['Shrimad Bhagavatam (12 Skandhas)', 'Devi Bhagavatam & Markandeya', 'Vishnu & Garuda Puranas'],
  },
];

export const MAHAPURANAS_CATALOG: PuranaEntry[] = [
  {
    slug: 'shiva-purana',
    title: 'Shiva Mahapurana',
    sanskritTitle: 'शिव महापुराणम्',
    tradition: 'Shaiva',
    divisionsCount: '7 Samhitas',
    slokasCount: '24,000 Slokas',
    featured: true,
    summary:
      'Celebrates Lord Shiva as both supreme stillness and compassionate grace—covering the 12 Jyotirlingas, Panchakshara meditation, and Uma-Maheshvara wisdom.',
    keySections: ['Vidyeshvara Samhita', 'Rudra Samhita', 'Kotirudra Samhita', 'Kailasa Samhita'],
    image: '/images/devotional/shiva-purana-art.jpg',
    href: '/puranas#shiva-purana-sample',
  },
  {
    slug: 'shrimad-bhagavatam',
    title: 'Shrimad Bhagavata Purana',
    sanskritTitle: 'श्रीमद्भागवत महापुराणम्',
    tradition: 'Vaishnava',
    divisionsCount: '12 Skandhas · 335 Chapters',
    slokasCount: '18,000 Slokas',
    featured: true,
    summary:
      'The crown jewel of pure Bhakti—guiding seekers through Prahlada’s nine-fold devotion, Gajendra Moksha, Krishna Lila, and the Uddhava Gita.',
    keySections: ['Skandha 7 · Prahlada Charitra', 'Skandha 8 · Gajendra Moksha', 'Skandha 10 · Krishna Lila', 'Skandha 11 · Uddhava Gita'],
    image: '/images/devotional/bhagavad-gita-art.jpg',
    href: '/puranas#bhagavatam',
  },
  {
    slug: 'vishnu-purana',
    title: 'Vishnu Purana',
    sanskritTitle: 'विष्णु पुराणम्',
    tradition: 'Vaishnava',
    divisionsCount: '6 Amshas',
    slokasCount: '23,000 Slokas',
    featured: false,
    summary:
      'Narrated by Sage Parashara to Maitreya, mapping cosmic creation, Dhruva’s steadfast tapasya, and seeing Vasudeva pervading all existence.',
    keySections: ['Amsha 1 · Dhruva & Prahlada', 'Amsha 2 · Bharata & Ribhu Gita', 'Amsha 6 · Kali Yuga & Liberation'],
    image: '/images/devotional/vedas-puranas-art.jpg',
    href: '/puranas#vishnu',
  },
  {
    slug: 'devi-bhagavatam',
    title: 'Devi Bhagavata & Markandeya Purana',
    sanskritTitle: 'देवीभागवत · मार्कण्डेय पुराणम्',
    tradition: 'Shakta',
    divisionsCount: '12 Skandhas / Devi Mahatmyam',
    slokasCount: '18,000 Slokas',
    featured: true,
    summary:
      'Honors Adi Parashakti as cosmic intelligence, compassion, and fearless strength—including Devi Gita and Durga Saptashati.',
    keySections: ['Devi Mahatmyam (700 Slokas)', 'Devi Gita', 'Gayatri & Navaratri Upasana'],
    image: '/images/devotional/vedas-puranas-art.jpg',
    href: '/puranas#shakta',
  },
  {
    slug: 'garuda-purana',
    title: 'Garuda Purana',
    sanskritTitle: 'गरुड पुराणम्',
    tradition: 'Vaishnava',
    divisionsCount: '3 Khandas',
    slokasCount: '19,000 Slokas',
    featured: false,
    summary:
      'An encyclopedic dialogue between Lord Vishnu and Garuda covering ethical living, karma, after-death contemplation, Ayurveda, and Moksha.',
    keySections: ['Achara Khanda · Dharma & Ethics', 'Preta Khanda · Journey of the Soul', 'Brahma Khanda · Vedanta Essence'],
    image: '/images/devotional/ramayana-art.jpg',
    href: '/puranas#garuda',
  },
  {
    slug: 'skanda-purana',
    title: 'Skanda Mahapurana',
    sanskritTitle: 'स्कन्द महापुराणम्',
    tradition: 'Shaiva',
    divisionsCount: '7 Khandas',
    slokasCount: '81,000+ Slokas',
    featured: false,
    summary:
      'The largest Mahapurana—a living sacred geography of India’s temples, Kashi, Kedara, Rameshwaram, Kartikeya’s grace, and Guru Gita.',
    keySections: ['Kashi Khanda', 'Kedara Khanda', 'Guru Gita (Uttarakhanda)'],
    image: '/images/devotional/shiva-purana-art.jpg',
    href: '/puranas#skanda',
  },
];

export const RAMAYANA_KANDAS: RamayanaKanda[] = [
  {
    number: 1,
    slug: 'bala-kanda',
    title: 'Bala Kanda',
    sanskritName: 'बालकाण्डम्',
    sargasCount: 77,
    summary: 'The sacred birth of Sri Rama, Vishwamitra’s gurukul protection, Ahalya’s redemption, and the joyful marriage with Mata Sita in Mithila.',
    keyEpisode: 'Breaking Shiva’s bow & receiving Gayatri-rooted wisdom from Sage Valmiki and Vishwamitra',
  },
  {
    number: 2,
    slug: 'ayodhya-kanda',
    title: 'Ayodhya Kanda',
    sanskritName: 'अयोध्याकाण्डम्',
    sargasCount: 119,
    summary: 'Equanimity in the face of sudden loss—Rama accepts exile without bitterness while Bharata places Rama’s padukas on the throne as humble steward.',
    keyEpisode: 'Rama’s serene smile moving from coronation to forest exile',
  },
  {
    number: 3,
    slug: 'aranya-kanda',
    title: 'Aranya Kanda',
    sanskritName: 'अरण्यकाण्डम्',
    sargasCount: 75,
    summary: 'Ten quiet years among forest sages in Dandakaranya, Shabari’s pure berry-offering of devotion, and Jatayu’s fearless sacrifice.',
    keyEpisode: 'Shabari’s Navadha Bhakti in the quiet hermitage by Pampa Lake',
  },
  {
    number: 4,
    slug: 'kishkindha-kanda',
    title: 'Kishkindha Kanda',
    sanskritName: 'किष्किन्धाकाण्डम्',
    sargasCount: 67,
    summary: 'The sacred friendship with Hanuman and Sugriva, and the awakening of Hanuman’s forgotten cosmic strength at the ocean shore.',
    keyEpisode: 'Jambavan reminding Hanuman of his own limitless inner power',
  },
  {
    number: 5,
    slug: 'sundara-kanda',
    title: 'Sundara Kanda',
    sanskritName: 'सुन्दरकाण्डम्',
    sargasCount: 68,
    summary: 'The heart of the Ramayana—Hanuman leaps across the ocean through selfless remembrance of Rama, consoles Sita in Ashoka Vatika, and brings back hope.',
    keyEpisode: 'Hanuman overcoming every obstacle with humility, wisdom, and Rama-nama',
  },
  {
    number: 6,
    slug: 'yuddha-kanda',
    title: 'Yuddha Kanda',
    sanskritName: 'युद्धकाण्डम्',
    sargasCount: 128,
    summary: 'Vibhishana Sharanagati, the building of Setu across the ocean, triumph of Dharma over arrogance, and Rama’s return to Ayodhya.',
    keyEpisode: 'Rama’s vow of fearless refuge (Abhaya Pradana) to all who surrender sincerely',
  },
  {
    number: 7,
    slug: 'uttara-kanda',
    title: 'Uttara Kanda',
    sanskritName: 'उत्तरकाण्डम्',
    sargasCount: 111,
    summary: 'Rama Rajya governance, Sage Valmiki’s ashram where Lava and Kusha sing the Ramayana, and reflection on duty and legacy.',
    keyEpisode: 'Lava & Kusha singing the immortal Ramayana across Ayodhya',
  },
];

export const VEDAS_AND_UPANISHADS: VedaOrUpanishadCard[] = [
  {
    slug: 'rigveda',
    type: 'Veda',
    title: 'Rigveda Samhita',
    sanskritTitle: 'ऋग्वेदः',
    structure: '10 Mandalas · 1,028 Suktas · 10,552 Mantras',
    essence: 'Hymns of cosmic harmony (Rta), inner light (Gayatri), unity of truth ("Ekam Sat Vipra Bahudha Vadanti"), and creation wonder (Nasadiya Sukta).',
    famousMantra: 'एकं सद्विप्रा बहुधा वदन्ति — Truth is One; the wise speak of It in many ways (RV 1.164.46)',
  },
  {
    slug: 'yajurveda',
    type: 'Veda',
    title: 'Yajurveda Samhita',
    sanskritTitle: 'यजुर्वेदः',
    structure: 'Shukla (40 Adhyayas) & Krishna Yajurveda',
    essence: 'Sacred liturgy transforming daily work and speech into conscious offering, housing Sri Rudram, Shanti Mantras, and the Isha Upanishad.',
    famousMantra: 'तन्मे मनः शिवसङ्कल्पमस्तु — May my mind be filled with auspicious, luminous resolve (Shiva Sankalpa Sukta)',
  },
  {
    slug: 'samaveda',
    type: 'Veda',
    title: 'Samaveda Samhita',
    sanskritTitle: 'सामवेदः',
    structure: 'Purvarchika & Uttararchika · 1,875 Mantras',
    essence: 'The Veda of sacred music and meditative chant—recognized by Sri Krishna in Gita 10.22 ("Vedanam Samavedo ’smi").',
    famousMantra: 'Sacred musical cadence elevating Vedic richas into devotional absorption',
  },
  {
    slug: 'atharvaveda',
    type: 'Veda',
    title: 'Atharvaveda Samhita',
    sanskritTitle: 'अथर्ववेदः',
    structure: '20 Kandas · 730 Suktas · 5,987 Mantras',
    essence: 'Reverence for Mother Earth (Bhumi Sukta), harmony within families and communities, healing, and inner fearlessness.',
    famousMantra: 'माता भूमिः पुत्रोऽहं पृथिव्याः — The Earth is my mother, and I am her child (AV 12.1.12)',
  },
  {
    slug: 'isha-upanishad',
    type: 'Upanishad',
    title: 'Isha, Kena & Katha Upanishads',
    sanskritTitle: 'ईश · केन · कठोपनिषद्',
    structure: 'Mukhya Upanishads · Vedanta Foundations',
    essence: 'Seeing the Divine pervading everything while acting joyously in the world, and Nachiketa’s fearless inquiry into immortality.',
    famousMantra: 'ईशावास्यमिदं सर्वम् — All that moves in this changing universe is pervaded by the Divine (Isha 1)',
  },
  {
    slug: 'mundaka-mandukya',
    type: 'Upanishad',
    title: 'Mundaka, Taittiriya & Mandukya',
    sanskritTitle: 'मुण्डक · तैत्तिरीय · माण्डूक्य',
    structure: 'Consciousness, Truth & Panchakosha',
    essence: 'Satyameva Jayate, reverence for parents and teachers ("Matri Devo Bhava"), and exploring waking, dreaming, deep sleep, and Turiya through AUM.',
    famousMantra: 'सत्यमेव जयते नानृतम् — Truth alone triumphs, never falsehood (Mundaka 3.1.6)',
  },
];

export const ECOSYSTEM_SAMPLE_SLOKAS: Record<'shiva-purana' | 'ramayana', SlokaDeepDive> = {
  'shiva-purana': {
    id: 'sp-rudra-panchakshara',
    scriptureSlug: 'mahabharata',
    scriptureName: 'Shiva Mahapurana',
    divisionLabel: 'Vidyeshvara Samhita · Panchakshara Glory',
    chapterNumber: 1,
    chapterSlug: 'vidyeshvara-samhita',
    slokaNumber: '1.18',
    slokaSlug: 'namah-shivaya-essence',
    title: 'The Five-Syllable Mantra Where All Scriptures Rest',
    speaker: 'Suta Mahamuni to the Sages of Naimisharanya',
    contextNote: 'Sample Shiva Purana sloka showing how Puranic teachings blend devotion, mantra contemplation, and daily peace.',
    devanagari: [
      'नमः शिवायेति पञ्चाक्षरो मन्त्रः सर्वपापप्रणाशनः ।',
      'यस्य स्मरणमात्रेण मुक्तिः करगता भवेत् ॥',
    ],
    iast: [
      'namaḥ śivāyeti pañcākṣaro mantraḥ sarva-pāpa-praṇāśanaḥ |',
      'yasya smaraṇa-mātreṇa muktiḥ kara-gatā bhavet ||',
    ],
    wordByWord: [
      { word: 'नमः शिवाय', transliteration: 'namaḥ śivāya', meaning: 'I bow to the Auspicious Supreme (Shiva)' },
      { word: 'पञ्चाक्षरः मन्त्रः', transliteration: 'pañcākṣaraḥ mantraḥ', meaning: 'the sacred five-syllable mantra (Na-Ma-Shi-Va-Ya)' },
      { word: 'सर्वपापप्रणाशनः', transliteration: 'sarva-pāpa-praṇāśanaḥ', meaning: 'dissolver of inner impurities and restlessness' },
      { word: 'स्मरणमात्रेण', transliteration: 'smaraṇa-mātreṇa', meaning: 'simply through sincere remembrance' },
    ],
    translation:
      'The sacred five-syllable mantra “Namah Shivaya” dissolves inner impurities; through its sincere, steady remembrance, inner freedom becomes as accessible as something held right in one’s own palm.',
    detailedExplanation: [
      'In the Shiva Mahapurana, the five syllables Na, Ma, Shi, Va, Ya represent the five cosmic elements (Earth, Water, Fire, Air, Space) bowing in harmony before pure consciousness. Chanting it slowly aligns our scattered senses back into stillness.',
      'Unlike complex rituals restricted by place or wealth, the Purana emphasizes "smarana-matrena"—remembrance available to anyone, anywhere, whether walking to work or sitting quietly at dawn.',
    ],
    examples: [
      {
        title: 'Turning Commute Stress into Quiet Japa',
        context: 'Daily Mindful Devotion',
        story: 'When stuck in noisy traffic or waiting before a difficult conversation, repeating "Om Namah Shivaya" silently with three slow breaths shifts the mind from irritation to grounded calm.',
      },
    ],
    references: [
      {
        scripture: 'Yajurveda (Sri Rudram)',
        citation: 'Chamaka / Namaka 8th Anuvaka',
        sanskritOrQuote: 'नमः शिवाय च शिवतराय च',
        connection: 'The Vedic root from which the Puranic Panchakshara glorification directly flows.',
      },
    ],
    faqs: [
      {
        question: 'How is the Shiva Purana organized on Digital Nalanda?',
        answer: 'Into its 7 canonical Samhitas (Vidyeshvara, Rudra, Shatarudra, Kotirudra, Uma, Kailasa, Vayaviya), each broken down by Adhyaya and Sloka.',
      },
    ],
    initialComments: [
      {
        id: 'sp-c1',
        author: 'Nandini Varma',
        location: 'Kashi',
        postedAt: '3 days ago',
        reflection: 'Connecting Shiva Purana directly back to Sri Rudram in Yajurveda makes the whole tradition feel like one living river!',
        upvotes: 14,
      },
    ],
  },
  ramayana: {
    id: 'vr-yuddha-abhaya',
    scriptureSlug: 'bhagavad-gita',
    scriptureName: 'Valmiki Ramayana',
    divisionLabel: 'Yuddha Kanda · Sarga 18 (Abhaya Pradana)',
    chapterNumber: 18,
    chapterSlug: 'yuddha-kanda',
    slokaNumber: '18.33',
    slokaSlug: 'sakrideva-prapannaya',
    title: 'Sri Rama’s Vow of Fearless Refuge to Every Sincere Heart',
    speaker: 'Sri Rama to Sugriva & the Vanara Council',
    contextNote: 'Spoken at the ocean shore when Vibhishana seeks refuge—one of the most cherished slokas in the Valmiki Ramayana.',
    devanagari: [
      'सकृदेव प्रपन्नाय तवास्मीति च याचते ।',
      'अभयं सर्वभूतेभ्यो ददाम्येतद् व्रतं मम ॥ ६-१८-३३ ॥',
    ],
    iast: [
      'sakṛd eva prapannāya tavāsmīti ca yācate |',
      'abhayaṁ sarva-bhūtebhyo dadāmy etad vrataṁ mama || 6.18.33 ||',
    ],
    wordByWord: [
      { word: 'सकृद् एव', transliteration: 'sakṛd eva', meaning: 'even once, wholeheartedly' },
      { word: 'प्रपन्नाय', transliteration: 'prapannāya', meaning: 'to one who comes seeking refuge' },
      { word: 'तव अस्मि इति', transliteration: 'tava asmi iti', meaning: 'saying “I belong to You”' },
      { word: 'अभयं ददामि', transliteration: 'abhayaṁ dadāmi', meaning: 'I grant complete fearlessness' },
    ],
    translation:
      'To anyone who comes to Me in sincerity even once and says, “I am Yours,” I grant absolute fearlessness from all beings—this is My sacred vow.',
    detailedExplanation: [
      'While political advisors cautioned Sri Rama against welcoming Vibhishana from the rival camp, Sri Rama revealed the higher spiritual law of Karuna (compassion) and Sharanagati.',
      'Traditional commentators often pair this verse directly with Bhagavad Gita 18.66 ("Ma Shuchah")—showing how Rama’s Abhaya Pradana and Krishna’s Charama Sloka express the exact same Divine promise.',
    ],
    examples: [
      {
        title: 'Welcoming Someone Who Honestly Turns Around',
        context: 'Compassion & Leadership',
        story: 'When a colleague or family member admits a mistake and asks for a fresh start, small-heartedness holds grudges, while noble leadership creates space for redemption.',
      },
    ],
    references: [
      {
        scripture: 'Shrimad Bhagavad Gita',
        citation: 'Chapter 18, Sloka 66',
        sanskritOrQuote: 'मामेकं शरणं व्रज ... मा शुचः',
        connection: 'Sri Krishna’s parallel assurance of liberation and fearlessness.',
      },
    ],
    faqs: [
      {
        question: 'Where does this sloka appear in Valmiki Ramayana?',
        answer: 'In Yuddha Kanda (Book 6), Sarga 18, Verse 33—known traditionally as the Abhaya Pradana Sloka.',
      },
    ],
    initialComments: [
      {
        id: 'vr-c1',
        author: 'Srinivasachari',
        location: 'Srirangam',
        postedAt: '4 days ago',
        reflection: 'This verse is considered the soul of Sharanagati in the Ramayana. Seeing it cross-linked with Gita 18.66 is wonderful.',
        upvotes: 19,
      },
    ],
  },
};
