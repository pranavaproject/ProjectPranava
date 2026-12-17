export interface ChapterTeachingPillar {
  range: string;
  title: string;
  text: string;
}

export interface ChapterKeyTerm {
  sanskrit: string;
  transliteration: string;
  meaning: string;
}

export interface ChapterDailyPractice {
  tag: string;
  title: string;
  text: string;
}

export interface ChapterFaq {
  question: string;
  answer: string;
}

export interface GitaChapterGuide {
  number: number;
  slug: string;
  urlPath: string;
  sanskrit: string;
  title: string;
  englishSubtitle: string;
  yogaPath: "Karma Yoga" | "Bhakti Yoga" | "Jnana Yoga";
  slokaCount: number;
  metaTitle: string;
  metaDescription: string;
  leadSummary: string;
  narrativeArc: string[];
  keyTeachings: ChapterTeachingPillar[];
  sanskritTerms: ChapterKeyTerm[];
  dailyPractice: ChapterDailyPractice[];
  coreInsight: string;
  faqs: ChapterFaq[];
}

export const GITA_CHAPTER_GUIDES: GitaChapterGuide[] = [
  {
    number: 3,
    slug: "chapter-3",
    urlPath: "/bhagavad-gita/chapter-3",
    sanskrit: "कर्मयोगः",
    title: "Karma Yoga",
    englishSubtitle: "The Yoga of Selfless Action",
    yogaPath: "Karma Yoga",
    slokaCount: 43,
    metaTitle: "Bhagavad Gita Chapter 3 · Karma Yoga Study Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 3 (Karma Yoga): why Krishna teaches engaged action over escape, yajna as shared reciprocity, and mastering desire and anger.",
    leadSummary:
      "Arjuna asks why he should fight if spiritual wisdom is superior to action. Krishna answers that no living being can avoid action—freedom lies not in fleeing duty, but in purifying how and why we act.",
    narrativeArc: [
      "Chapter 3 opens with an honest question from Arjuna. Having just heard Krishna praise both analytical understanding (buddhi) and steadiness in action, Arjuna wonders why he is still being urged into a difficult duty.",
      "Krishna clarifies that two paths exist for differing temperaments—contemplative inquiry (Sankhya) and active service (Karma Yoga)—yet neither leads to maturity through mere idleness. Even sitting still, the body breathes and the mind plans.",
      "To give action a sacred rhythm, Krishna introduces yajna—offering one's work in gratitude rather than hoarding every result for the ego. When work becomes an offering for the welfare of the world (lokasangraha), routine effort turns into spiritual growth.",
      "Near the end of the chapter, Arjuna asks what drives human beings to act against their own better judgement. Krishna points directly to unrestrained craving (kama) and its twin, anger (krodha), urging the seeker to steady the senses, mind, and intellect."
    ],
    keyTeachings: [
      {
        range: "Verses 3.1 – 3.9",
        title: "Action is unavoidable",
        text: "Simply stopping outer work while dwelling on desires is pretence (mithyachara). Sincere action offered without selfish clinging is far stronger than passive withdrawal."
      },
      {
        range: "Verses 3.10 – 3.24",
        title: "Yajna and Lokasangraha",
        text: "Life thrives through mutual care. Krishna urges leaders and everyday people alike to act for lokasangraha—the stability and well-being of the wider community."
      },
      {
        range: "Verses 3.25 – 3.35",
        title: "Walking one's own dharma",
        text: "Krishna reminds Arjuna that one's own authentic duty (swadharma), even if imperfect, brings deeper growth than imitating someone else's role out of envy or status."
      },
      {
        range: "Verses 3.36 – 3.43",
        title: "Taming desire and anger",
        text: "Desire clouds judgement like smoke over a fire or dust on a mirror. Grounding awareness in the higher Self steadies the restless mind before anger takes hold."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "कर्मयोग",
        transliteration: "karma-yoga",
        meaning: "Union with the Divine through conscientious, unselfish action"
      },
      {
        sanskrit: "लोकसंग्रह",
        transliteration: "loka-saṅgraha",
        meaning: "Acting for the harmony, care, and preservation of society"
      },
      {
        sanskrit: "स्वधर्म",
        transliteration: "sva-dharma",
        meaning: "One's own authentic duty aligned with nature and responsibility"
      }
    ],
    dailyPractice: [
      {
        tag: "Work & Study",
        title: "Turn routine tasks into service",
        text: "Before starting a difficult assignment or household chore, pause and ask who benefits if you do it carefully—shift attention from personal credit to genuine usefulness."
      },
      {
        tag: "Self-Mastery",
        title: "Notice the first spark of craving",
        text: "When irritation rises because things are not going your way, observe the impulse before speaking. Naming anger early prevents regret later."
      }
    ],
    coreInsight:
      "Spiritual maturity is not escaping responsibility; it is doing what is needed with a calm, unselfish heart.",
    faqs: [
      {
        question: "Does Karma Yoga mean working without goals or planning?",
        answer:
          "No. Planning and skill are essential in Karma Yoga. What is released is anxious obsession over applause, status, or outcomes beyond your control."
      },
      {
        question: "What does Krishna mean by swadharma in Chapter 3?",
        answer:
          "Swadharma refers to the path and responsibilities suited to your own nature, integrity, and moment in life, rather than copying another person's calling."
      }
    ]
  },
  {
    number: 4,
    slug: "chapter-4",
    urlPath: "/bhagavad-gita/chapter-4",
    sanskrit: "ज्ञानकर्मसंन्यासयोगः",
    title: "Jnana Karma Sannyasa Yoga",
    englishSubtitle: "Wisdom in Action & Divine Descent",
    yogaPath: "Karma Yoga",
    slokaCount: 42,
    metaTitle: "Bhagavad Gita Chapter 4 · Jnana Karma Sannyasa Yoga",
    metaDescription:
      "Study Bhagavad Gita Chapter 4: the timeless lineage of yoga, the promise of the avatar (4.7–4.8), seeing stillness in action, and approaching a teacher with humility.",
    leadSummary:
      "Krishna reveals that the yoga of selfless action is an ancient, living wisdom—and explains how insight into the true Self turns even busy work into inner freedom.",
    narrativeArc: [
      "Chapter 4 opens with Krishna tracing this teaching back through sage-kings across ages. When Arjuna wonders how Krishna could have taught Vivasvan at the dawn of time, Krishna gently reveals his divine nature and the mystery of avatara—the descent of grace whenever dharma declines.",
      "From there, the chapter examines one of the Gita's deepest paradoxes: seeing inaction within action, and action within inaction (4.18). A person free of ego-driven anxiety remains inwardly serene even in the midst of demanding responsibilities.",
      "Krishna then expands the meaning of yajna beyond ritual offerings. Restraint of the senses, sharing food, honest study, breath awareness, and quiet contemplation are all honoured as forms of sacrifice when done with wisdom.",
      "The chapter closes by praising jnana—clear spiritual knowledge received through humility, sincere inquiry, and service to awakened teachers (4.34)—as the light that burns away doubt."
    ],
    keyTeachings: [
      {
        range: "Verses 4.1 – 4.10",
        title: "The promise of dharma's renewal",
        text: "In verses 4.7–4.8, Krishna assures Arjuna that whenever righteousness fades and harm grows, the Divine manifests to protect the good and restore balance."
      },
      {
        range: "Verses 4.11 – 4.24",
        title: "Stillness inside action",
        text: "Work binds only when driven by ego and clinging. Acting with clarity, free from envy and satisfied with what comes honestly, leaves the mind untangled."
      },
      {
        range: "Verses 4.25 – 4.33",
        title: "Many forms of offering",
        text: "Different seekers offer wealth, discipline, breath, or knowledge. Every sincere offering points toward understanding—and wisdom is the highest of all."
      },
      {
        range: "Verses 4.34 – 4.42",
        title: "Learning with humility",
        text: "Truth is learned through pranipata (humility), pariprashna (honest questioning), and seva (service). Knowledge cuts through lingering doubt."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "अवतार",
        transliteration: "avatāra",
        meaning: "Divine descent to uphold righteousness and guide seekers"
      },
      {
        sanskrit: "परिप्रश्न",
        transliteration: "paripraśna",
        meaning: "Sincere, respectful inquiry to clarify truth rather than argue"
      },
      {
        sanskrit: "श्रद्धा",
        transliteration: "śraddhā",
        meaning: "Trusting attentiveness and openness that makes deep learning possible"
      }
    ],
    dailyPractice: [
      {
        tag: "Learning",
        title: "Ask questions to understand, not to win",
        text: "Inspired by verse 4.34, bring genuine curiosity and respect when learning from an elder, mentor, or colleague—listen without preparing a retort."
      },
      {
        tag: "Inner Calm",
        title: "Keep an anchor of stillness during busy hours",
        text: "Notice that your awareness stays steady even when tasks move fast around you. Do one thing cleanly at a time."
      }
    ],
    coreInsight:
      "When knowledge and selfless action meet, work ceases to be a cage and becomes an expression of freedom.",
    faqs: [
      {
        question: "What are the famous verses 4.7 and 4.8 about?",
        answer:
          "Verses 4.7–4.8 ('Yada yada hi dharmasya...') explain why the Divine manifests in the world: to safeguard goodness, counter destructive imbalance, and renew dharma."
      },
      {
        question: "Why does verse 4.34 combine humility with questioning?",
        answer:
          "Indian tradition values neither blind acceptance nor arrogant debate. Honest inquiry paired with genuine openness allows wisdom to take root."
      }
    ]
  },
  {
    number: 5,
    slug: "chapter-5",
    urlPath: "/bhagavad-gita/chapter-5",
    sanskrit: "कर्मसंन्यासयोगः",
    title: "Karma Sannyasa Yoga",
    englishSubtitle: "Action & Inner Renunciation",
    yogaPath: "Karma Yoga",
    slokaCount: 29,
    metaTitle: "Bhagavad Gita Chapter 5 · Karma Sannyasa Yoga Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 5: why true renunciation and Karma Yoga share the same goal, remaining untouched like a lotus leaf, and seeing equality in all beings.",
    leadSummary:
      "Arjuna still wonders whether outer renunciation or active Karma Yoga is better. Krishna explains that true renunciation is an inward freedom—living in the world like a lotus leaf untouched by water.",
    narrativeArc: [
      "Chapter 5 reconciles two paths that people often pit against each other: sannyasa (renunciation) and karma yoga (engaged action). Krishna replies that while both lead to the highest good, Karma Yoga is more practical and steady for most seekers.",
      "A true renunciant, Krishna notes in verse 5.3, is someone who neither hates nor craves—someone already free from inner tug-of-war, whether wearing saffron robes or caring for a household.",
      "Offering one's work without attachment is compared to a lotus petal resting on a pond: water surrounds it, yet droplets slip cleanly off without staining it (5.10). The senses do their work in the world, while inner awareness stays quiet.",
      "In the closing verses, Krishna describes the sage who sees the same divine presence in a learned scholar, a cow, an elephant, a dog, and an outcaste (5.18)—resting in equanimity and peace."
    ],
    keyTeachings: [
      {
        range: "Verses 5.1 – 5.6",
        title: "One goal, two paths",
        text: "Only immature minds divide Sankhya and Karma Yoga. Whoever sincerely follows either arrives at the peace shared by both."
      },
      {
        range: "Verses 5.7 – 5.12",
        title: "Untouched like the lotus leaf",
        text: "Acting without ego-pride frees the heart from anxiety. Results come and go while inner clarity remains unstained."
      },
      {
        range: "Verses 5.13 – 5.21",
        title: "Equal vision (Samadarshana)",
        text: "Wisdom sees one shared life across every creature and station, dissolving arrogance and needless prejudice."
      },
      {
        range: "Verses 5.22 – 5.29",
        title: "Quiet joy within",
        text: "Sensory pleasures that depend on external grasping end in restlessness. Turning inward discovers a steady, self-contained peace."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "संन्यास",
        transliteration: "sannyāsa",
        meaning: "Inner letting go of selfish craving and ego-ownership"
      },
      {
        sanskrit: "समदर्शन",
        transliteration: "sama-darśana",
        meaning: "Equal, compassionate regard that sees one consciousness in all beings"
      },
      {
        sanskrit: "अन्तर्ज्योतिः",
        transliteration: "antar-jyotiḥ",
        meaning: "The quiet inner light found within rather than chased outside"
      }
    ],
    dailyPractice: [
      {
        tag: "Detachment",
        title: "Practise the lotus-leaf pause",
        text: "At the end of a hectic day, mentally wash off praise and criticism alike. Let neither inflate nor bruise your steadiness."
      },
      {
        tag: "Compassion",
        title: "Equal respect in small interactions",
        text: "Speak with the same courtesy to a delivery worker, a junior colleague, and a senior leader—putting verse 5.18 into ordinary practice."
      }
    ],
    coreInsight:
      "True renunciation is not leaving life behind; it is leaving behind the anxious grip of 'me' and 'mine'.",
    faqs: [
      {
        question: "Why does Krishna compare a wise person to a lotus leaf?",
        answer:
          "A lotus leaf grows in water yet stays dry on its surface. Similarly, a Karma Yogi engages fully in family and work without letting greed or panic soak into the heart."
      },
      {
        question: "What does verse 5.18 teach about equality?",
        answer:
          "It teaches that a person of wisdom looks past outward status, species, or labels and recognises the same sacred consciousness everywhere."
      }
    ]
  },
  {
    number: 6,
    slug: "chapter-6",
    urlPath: "/bhagavad-gita/chapter-6",
    sanskrit: "आत्मसंयमयोगः",
    title: "Dhyana Yoga",
    englishSubtitle: "Meditation & Mastery of the Mind",
    yogaPath: "Karma Yoga",
    slokaCount: 47,
    metaTitle: "Bhagavad Gita Chapter 6 · Dhyana Yoga (Meditation) Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 6 (Dhyana Yoga): lifting oneself by the mind, moderation in food and sleep, calming a restless mind like the wind, and hope for every seeker.",
    leadSummary:
      "Closing the Karma Yoga section, Krishna offers practical guidance on meditation, balance in daily habits, and patient persistence when the mind feels as unruly as the wind.",
    narrativeArc: [
      "Chapter 6 (also called Atma Samyama Yoga) opens with one of the Gita's most empowering verses: lift yourself by your own mind; do not let the mind pull you down. The mind can be your finest friend or your fiercest obstacle (6.5–6.6).",
      "Krishna gives concrete guidance for meditation: a clean, quiet seat, an upright posture, balanced eating and rest—explicitly warning against extremes of starvation or indulgence (6.16–6.17).",
      "Arjuna replies with complete honesty in verse 6.34: the mind is restless, stubborn, and hard to tame—like trying to capture the wind. Krishna does not scold him; he agrees it is difficult, and names the two remedies: steady practice (abhyasa) and letting go (vairagya).",
      "When Arjuna asks what happens to an earnest seeker who stumbles before reaching the goal, Krishna gives a deeply reassuring answer: no sincere effort toward goodness is ever lost (6.40)."
    ],
    keyTeachings: [
      {
        range: "Verses 6.1 – 6.9",
        title: "Befriending your own mind",
        text: "Self-discipline transforms the mind into a loyal ally, bringing steadiness amid heat and cold, honour and insult."
      },
      {
        range: "Verses 6.10 – 6.23",
        title: "Moderation & steady sitting",
        text: "Yoga is not for one who overeats or starves, sleeps too much or stays awake too long. Balance in daily rhythm makes meditation natural."
      },
      {
        range: "Verses 6.24 – 6.36",
        title: "Taming the wind-like mind",
        text: "Whenever the mind wanders, gently bring it back—again and again—through patient repetition (abhyasa) and non-clinging (vairagya)."
      },
      {
        range: "Verses 6.37 – 6.47",
        title: "No effort is ever wasted",
        text: "Even an incomplete spiritual journey carries forward. Every honest step toward awareness leaves a lasting imprint."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "अभ्यास",
        transliteration: "abhyāsa",
        meaning: "Patient, repeated practice of returning attention to stillness"
      },
      {
        sanskrit: "वैराग्य",
        transliteration: "vairāgya",
        meaning: "Inner freedom from compulsive chasing of distractions"
      },
      {
        sanskrit: "युक्त",
        transliteration: "yukta",
        meaning: "Harmonised and balanced in food, rest, work, and recreation"
      }
    ],
    dailyPractice: [
      {
        tag: "Meditation",
        title: "Five unhurried minutes",
        text: "Sit upright for five minutes without checking a screen. Each time thoughts wander—even twenty times—gently return to your breath without self-criticism."
      },
      {
        tag: "Balance",
        title: "Honour moderate rhythms",
        text: "Notice one extreme in your week—overworking, late-night scrolling, or irregular meals—and bring it one step closer to steady moderation."
      }
    ],
    coreInsight:
      "You cannot force a mind into silence, but patient practice and gentle return turn restlessness into calm.",
    faqs: [
      {
        question: "Does the Gita recommend harsh fasting or sleep deprivation?",
        answer:
          "No. In verses 6.16–6.17, Krishna explicitly teaches moderation in eating, sleeping, working, and resting—avoiding both excess and severe deprivation."
      },
      {
        question: "What does Krishna say to someone who fails halfway in spiritual practice?",
        answer:
          "In verse 6.40, Krishna promises that no one who strives sincerely for the good ever comes to ruin; every step of earnest effort endures."
      }
    ]
  },
  {
    number: 7,
    slug: "chapter-7",
    urlPath: "/bhagavad-gita/chapter-7",
    sanskrit: "ज्ञानविज्ञानयोगः",
    title: "Jnana Vijnana Yoga",
    englishSubtitle: "Knowledge & Realized Wisdom",
    yogaPath: "Bhakti Yoga",
    slokaCount: 30,
    metaTitle: "Bhagavad Gita Chapter 7 · Jnana Vijnana Yoga Study Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 7: opening the Bhakti Yoga section—seeing the Divine as the thread holding pearls, the four kinds of seekers, and steady devotion.",
    leadSummary:
      "Opening the middle movement of Bhakti Yoga, Krishna shifts from training the mind to recognizing the sacred source behind all nature, intelligence, and human longing.",
    narrativeArc: [
      "Chapter 7 begins the central Bhakti Yoga movement (Chapters 7–12). Having taught how to steady the mind, Krishna now invites Arjuna to know both jnana (principled knowledge) and vijnana (lived, direct realization).",
      "In rich poetic imagery, Krishna describes the physical elements—earth, water, fire, air, space, mind, intellect, and ego—as his lower nature, and living consciousness as his higher nature. All beings rest in the Divine like pearls strung on an unseen thread (7.7).",
      "Rather than placing the Divine far away in an unreachable sky, Krishna points to ordinary wonders: the taste of pure water, the radiance of sun and moon, the sound in space, and the courage of the brave.",
      "Krishna then warmly welcomes four kinds of people who turn toward the Divine (7.16): the distressed, the curious seeker of truth, the one praying for worldly help, and the wise person who loves without condition—calling all four noble."
    ],
    keyTeachings: [
      {
        range: "Verses 7.1 – 7.12",
        title: "Pearls on a hidden thread",
        text: "Just as a thread holds a necklace together while remaining unseen, divine presence sustains every element, talent, and breath."
      },
      {
        range: "Verses 7.13 – 7.15",
        title: "Seeing past the three gunas",
        text: "Caught in shifting moods of clarity, restlessness, and inertia, we often forget the unchanging reality underlying them."
      },
      {
        range: "Verses 7.16 – 7.19",
        title: "Four kinds of devotees",
        text: "Whether you pray in crisis, out of curiosity, for daily needs, or in pure gratitude, every sincere turn toward the sacred is welcomed."
      },
      {
        range: "Verses 7.20 – 7.30",
        title: "Beyond fleeting wishes",
        text: "Praying only for passing things keeps the heart small; seeking the enduring truth brings steadiness through every season."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "ज्ञानविज्ञान",
        transliteration: "jñāna-vijñāna",
        meaning: "Understanding truth intellectually and experiencing it directly in life"
      },
      {
        sanskrit: "सूत्रमणिगणाः",
        transliteration: "sūtre maṇi-gaṇāḥ",
        meaning: "Gems strung on one thread—unity underlying diversity"
      },
      {
        sanskrit: "प्रकृति",
        transliteration: "prakṛti",
        meaning: "Creative nature in both its material forms and living awareness"
      }
    ],
    dailyPractice: [
      {
        tag: "Wonder",
        title: "Notice the sacred in ordinary elements",
        text: "When drinking cool water or stepping into morning sunlight, pause for two seconds—recall verse 7.8 and recognise the quiet life sustaining you."
      },
      {
        tag: "Prayer",
        title: "Honour where your devotion begins",
        text: "You do not have to wait until you are 'enlightened' to pray. Even calling out in worry or need is honoured as noble in verse 7.16."
      }
    ],
    coreInsight:
      "The sacred is not absent from ordinary life; it is the unseen thread holding every moment together.",
    faqs: [
      {
        question: "What is the difference between jnana and vijnana in Chapter 7?",
        answer:
          "Jnana is conceptual understanding from study and reflection, while vijnana is direct, lived realization of that truth in everyday experience."
      },
      {
        question: "Does the Gita reject praying when we are in trouble?",
        answer:
          "Not at all. In verse 7.16, Krishna explicitly calls those who pray in distress (arta) and those seeking help (artharthi) noble, while praising steady wisdom as closest to his heart."
      }
    ]
  },
  {
    number: 8,
    slug: "chapter-8",
    urlPath: "/bhagavad-gita/chapter-8",
    sanskrit: "अक्षरब्रह्मयोगः",
    title: "Akshara Brahma Yoga",
    englishSubtitle: "The Imperishable Absolute",
    yogaPath: "Bhakti Yoga",
    slokaCount: 28,
    metaTitle: "Bhagavad Gita Chapter 8 · Akshara Brahma Yoga Study Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 8: Arjuna's seven questions, the power of daily remembrance (abhyasa-yoga), the sacred syllable Om, and facing life's transitions calmly.",
    leadSummary:
      "Arjuna asks seven direct questions about Brahman, karma, and the final moment of life. Krishna answers by linking how we live and remember each day with the peace we carry at the end.",
    narrativeArc: [
      "Chapter 8 begins with Arjuna asking seven concise questions triggered by terms Krishna used at the end of Chapter 7: what is Brahman, what is adhyatma, what is karma, and how is the Divine remembered at the time of departure?",
      "Krishna answers each term clearly, calling Brahman the imperishable (akshara) and explaining that whatever fills a person's deepest habitual awareness shapes their state at life's final transition (8.5–8.6).",
      "Crucially, Krishna does not postpone remembrance to the deathbed. In verse 8.7, he gives a famous two-part instruction: 'At all times remember Me, and fight'—meaning hold inner awareness while fulfilling your active responsibilities.",
      "The chapter also reflects on cosmic cycles of creation and dissolution—days and nights of Brahma—and describes meditation on the sacred syllable Om (Pranava) as a steady anchor beyond passing time."
    ],
    keyTeachings: [
      {
        range: "Verses 8.1 – 8.8",
        title: "Remember and act",
        text: "Habitual daily attention shapes who we become. Verse 8.7 unites contemplation with courage: keep awareness anchored while doing your duty."
      },
      {
        range: "Verses 8.9 – 8.16",
        title: "The anchor of Pranava (Om)",
        text: "Gathering scattered energy within the heart and resting attention on the single syllable Om calms the mind amid impermanence."
      },
      {
        range: "Verses 8.17 – 8.22",
        title: "Beyond cosmic cycles",
        text: "Even vast ages rise and dissolve in time, yet the imperishable reality remains untouched as a quiet harbour for the seeker."
      },
      {
        range: "Verses 8.23 – 8.28",
        title: "Two paths of departure",
        text: "Traditional imagery of light and darkness reminds the yogi to walk steadily in awareness throughout life rather than leaving wisdom for later."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "अक्षर",
        transliteration: "akṣara",
        meaning: "The imperishable, unchanging reality that never fades"
      },
      {
        sanskrit: "तस्मात्सर्वेषु कालेषु",
        transliteration: "tasmāt sarveṣu kāleṣu",
        meaning: "Therefore, at all times—integrating remembrance into everyday hours"
      },
      {
        sanskrit: "प्रणव",
        transliteration: "praṇava",
        meaning: "The sacred sound Om, symbol of the infinite"
      }
    ],
    dailyPractice: [
      {
        tag: "Habit",
        title: "Check what fills your quiet moments",
        text: "Notice what your mind defaults to when waiting in traffic or before sleep. Gently seed one grateful thought or sacred word into those gaps."
      },
      {
        tag: "Perspective",
        title: "Measure today against deep time",
        text: "When a small setback feels permanent, remember how passing moods come and go inside a much larger stillness."
      }
    ],
    coreInsight:
      "How we meet our final moments is quietly rehearsed in what we choose to remember every ordinary afternoon.",
    faqs: [
      {
        question: "Why does Krishna tell Arjuna both 'remember Me' and 'fight' in 8.7?",
        answer:
          "The Gita never divides spirituality from everyday duty. Remembrance is meant to steady your character while you face real responsibilities, not excuse avoiding them."
      },
      {
        question: "What is the role of Om in Chapter 8?",
        answer:
          "In verse 8.13, Om (ekakshara, the single imperishable syllable) serves as a focused, calming focal point for meditation."
      }
    ]
  },
  {
    number: 9,
    slug: "chapter-9",
    urlPath: "/bhagavad-gita/chapter-9",
    sanskrit: "राजविद्याराजगुह्ययोगः",
    title: "Rajavidya Rajaguhya Yoga",
    englishSubtitle: "The Sovereign Knowledge & Secret",
    yogaPath: "Bhakti Yoga",
    slokaCount: 34,
    metaTitle: "Bhagavad Gita Chapter 9 · Rajavidya Rajaguhya Yoga Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 9: the royal secret of loving devotion, a leaf or cup of water offered with love (9.26), and universal welcome for every seeker.",
    leadSummary:
      "Krishna shares what he calls the 'king of knowledge' and 'king of secrets': the Divine pervades everything without being bound by anything, and welcomes even the simplest offering given with love.",
    narrativeArc: [
      "Chapter 9 speaks directly to the heart. Krishna promises to reveal a sovereign wisdom that is direct, joyful to practise, and free from exclusiveness—beginning with an uncritical, open mind (anasuyave).",
      "Using the metaphor of wind moving freely inside boundless space, Krishna explains how all creatures dwell within the Divine while the Divine remains serene and unconfined (9.6).",
      "Midway through the chapter comes one of the most beloved verses in Indian literature (9.26): 'Whoever offers Me with devotion a leaf, a flower, a fruit, or water—that offering of love from a pure heart I gladly accept.' No wealth, elaborate ritual, or status is required.",
      "Closing the chapter, Krishna affirms that no sincere seeker is excluded by birth, past mistakes, or social standing (9.30–9.32), inviting Arjuna to offer every ordinary act—eating, giving, working—as love."
    ],
    keyTeachings: [
      {
        range: "Verses 9.1 – 9.10",
        title: "Like wind in open sky",
        text: "Creation moves inside the Divine just as vast winds blow within space, without ever crowding or staining space itself."
      },
      {
        range: "Verses 9.11 – 9.25",
        title: "Worshipping with clear intent",
        text: "People worship in countless ways; what separates restless bargaining from peace is whether we love the gift or the Giver."
      },
      {
        range: "Verses 9.26 – 9.28",
        title: "A leaf, a flower, water",
        text: "Verse 9.26 democratizes devotion forever: sincerity outweighs grandeur. Even sharing a simple meal or cup of water becomes sacred when offered in love."
      },
      {
        range: "Verses 9.29 – 9.34",
        title: "Universal welcome",
        text: "The Divine holds no favourites and rejects nobody. Anyone who turns toward truth with a steady heart finds an open door."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "राजविद्या",
        transliteration: "rāja-vidyā",
        meaning: "The sovereign knowledge that is simple, direct, and transformative"
      },
      {
        sanskrit: "पत्रं पुष्पम्",
        transliteration: "patraṁ puṣpam",
        meaning: "A leaf or flower—symbol of humble, heartfelt devotion"
      },
      {
        sanskrit: "योगक्षेम",
        transliteration: "yoga-kṣema",
        meaning: "Provision and protection for those whose hearts rest in trust"
      }
    ],
    dailyPractice: [
      {
        tag: "Gratitude",
        title: "Offer the ordinary",
        text: "Before a simple meal or morning tea, pause for one quiet breath of thanks—bringing verse 9.27 into the middle of an ordinary day."
      },
      {
        tag: "Inclusion",
        title: "Look past past mistakes",
        text: "Remember verse 9.30 both for yourself and others: sincere change of direction is always respected more than perfection."
      }
    ],
    coreInsight:
      "Devotion is never measured by expense or status; a single cup of water offered with love outweighs an empire.",
    faqs: [
      {
        question: "Why is Bhagavad Gita 9.26 so famous?",
        answer:
          "Verse 9.26 assures every human being—rich or poor, scholar or beginner—that love and sincerity matter infinitely more than costly offerings."
      },
      {
        question: "Does Chapter 9 say anyone is barred from spiritual liberation?",
        answer:
          "No. Verses 9.29–9.32 explicitly emphasize that the Divine is impartial to all beings and welcomes everyone who takes refuge with sincerity."
      }
    ]
  },
  {
    number: 10,
    slug: "chapter-10",
    urlPath: "/bhagavad-gita/chapter-10",
    sanskrit: "विभूतियोगः",
    title: "Vibhuti Yoga",
    englishSubtitle: "Divine Splendours in Creation",
    yogaPath: "Bhakti Yoga",
    slokaCount: 42,
    metaTitle: "Bhagavad Gita Chapter 10 · Vibhuti Yoga Study Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 10 (Vibhuti Yoga): recognizing divine splendour in wisdom, mountains, rivers, speech, and silence—and summary verse 10.41.",
    leadSummary:
      "Arjuna asks how to recognize the Divine across the vast variety of the world. Krishna responds by naming his vibhutis—the brightest splendours of nature, mind, and character.",
    narrativeArc: [
      "Chapter 10 deepens contemplation by training our eyes to notice excellence without envy. Krishna first describes the qualities born of the Divine—clarity, truthfulness, patience, non-violence, and contentment—reminding us that inner virtues too are sacred gifts.",
      "Moved by Krishna's words, Arjuna addresses him as Parabrahman and asks him to tell of his divine manifestations (vibhutis) across the cosmos so he may meditate on him everywhere.",
      "Krishna lists unforgettable examples: among lights, the radiant sun; among mountains, the Himalayas; among trees, the sacred ashwattha; among purifying rivers, the Ganga; among letters, the sound 'A'; and among secrets, silence (10.38).",
      "Lest anyone think the list is exhaustive, Krishna concludes in verse 10.41: whatever is glorious, radiant, or full of strength anywhere in existence springs from just a spark of divine splendour."
    ],
    keyTeachings: [
      {
        range: "Verses 10.1 – 10.11",
        title: "The lamp of wisdom within",
        text: "When devotees share wisdom and delight in speaking of truth together, Krishna promises to kindle the lamp of clarity inside their hearts."
      },
      {
        range: "Verses 10.12 – 10.19",
        title: "Arjuna's awe and request",
        text: "Hearing that all virtues flow from one source, Arjuna asks for concrete landmarks in nature and culture to anchor his meditation."
      },
      {
        range: "Verses 10.20 – 10.39",
        title: "Splendour across all realms",
        text: "From the Himalaya and the Ganga to silence, intelligence, and the courage of seekers, the sacred is honoured wherever excellence shines."
      },
      {
        range: "Verses 10.40 – 10.42",
        title: "One spark holds the universe",
        text: "In 10.41–10.42, Krishna summarizes: all beauty and strength are a tiny fragment of a single sustaining presence."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "विभूति",
        transliteration: "vibhūti",
        meaning: "Manifest splendour, grace, or excellence pointing back to the Divine"
      },
      {
        sanskrit: "मौनम्",
        transliteration: "maunam",
        meaning: "Silence—named as the highest of secrets in verse 10.38"
      },
      {
        sanskrit: "तेजस्",
        transliteration: "tejas",
        meaning: "Inner radiance, moral strength, and creative brilliance"
      }
    ],
    dailyPractice: [
      {
        tag: "Appreciation",
        title: "Replace envy with wonder",
        text: "When you see extraordinary skill, beauty, or kindness in someone else, recall verse 10.41—admire it as a spark of the sacred rather than comparing yourself bitterly."
      },
      {
        tag: "Silence",
        title: "Honour quiet moments",
        text: "Protect ten minutes of calm silence during your day, remembering Krishna's words: 'Among secrets, I am silence.'"
      }
    ],
    coreInsight:
      "Everything noble, clear, and beautiful in the world is a quiet window opening onto the same infinite source.",
    faqs: [
      {
        question: "Why does Krishna name animals, rivers, and trees as vibhutis?",
        answer:
          "Rather than claiming those objects are the totality of God, Vibhuti Yoga trains human perception to look with reverence at excellence and wonder everywhere in nature."
      },
      {
        question: "What is the key summary verse of Chapter 10?",
        answer:
          "Verse 10.41 states that whatever being possesses glory, beauty, or vitality arises from a single spark of divine splendour."
      }
    ]
  },
  {
    number: 11,
    slug: "chapter-11",
    urlPath: "/bhagavad-gita/chapter-11",
    sanskrit: "विश्वरूपदर्शनयोगः",
    title: "Vishwarupa Darshana Yoga",
    englishSubtitle: "Vision of the Cosmic Form",
    yogaPath: "Bhakti Yoga",
    slokaCount: 55,
    metaTitle: "Bhagavad Gita Chapter 11 · Vishwarupa Darshana Yoga Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 11: Arjuna's vision of the Vishwarupa, the majesty of Time (Kala), moving from terror to humility, and returning to gentle friendship.",
    leadSummary:
      "Having heard of Krishna's cosmic presence, Arjuna asks to see it directly. Granted 'divine sight', he beholds the entire universe—creation, preservation, and time itself—contained within one awe-inspiring vision.",
    narrativeArc: [
      "Chapter 11 is the dramatic climax of the Bhagavad Gita. Overwhelmed with wonder, Arjuna asks to behold Krishna's universal form. Because ordinary eyes cannot take in infinity, Krishna grants him divya-chakshus—inner spiritual sight.",
      "Arjuna sees suns blazing together, gods, sages, oceans, and endless forms swirling within one boundless body. His initial awe deepens into trembling fear as he beholds Time (Kala) drawing mighty warriors swiftly toward dissolution like rivers rushing to the sea.",
      "Humbled, Arjuna apologizes for every casual word spoken earlier when he knew Krishna only as a friend and kinsman, bowing from every direction and pleading to see Krishna's gentle, familiar four-armed and human form again.",
      "Krishna tenderly returns to his comforting human presence and teaches the closing key of the chapter (11.55): whoever acts for the highest good, holds no hatred toward any creature, and loves with steadiness enters that truth."
    ],
    keyTeachings: [
      {
        range: "Verses 11.1 – 11.14",
        title: "A thousand suns at once",
        text: "Arjuna's vision reveals that all worlds, beginnings, and endings exist inside a single interconnected whole—not separate fragments."
      },
      {
        range: "Verses 11.15 – 11.34",
        title: "Humility before Time",
        text: "Seeing mighty armies swept onward by time humbles human arrogance. We are invited to become thoughtful instruments of dharma (nimitta-matram)."
      },
      {
        range: "Verses 11.35 – 11.49",
        title: "Awe meeting tenderness",
        text: "Infinite majesty can overwhelm the heart; love asks for closeness. Krishna restores his gentle form to reassure his overwhelmed friend."
      },
      {
        range: "Verses 11.50 – 11.55",
        title: "The heart without enmity",
        text: "Verse 11.55 summarizes the entire Gita according to commentators: devotion, integrity, and nirvairah sarva-bhuteshu—bearing malice toward no living being."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "विश्वरूप",
        transliteration: "viśva-rūpa",
        meaning: "The cosmic form embracing every being, time, and world"
      },
      {
        sanskrit: "दिव्यचक्षुस्",
        transliteration: "divya-cakṣus",
        meaning: "Inner vision capable of perceiving wholeness beyond ego limits"
      },
      {
        sanskrit: "निर्वैरः",
        transliteration: "nirvairaḥ",
        meaning: "Free of hatred or ill will toward any living creature"
      }
    ],
    dailyPractice: [
      {
        tag: "Perspective",
        title: "Let go of feeling all-important",
        text: "Remembering the vastness of time helps shrink personal grudges. You do not control the whole universe—only your next honest step."
      },
      {
        tag: "Goodwill",
        title: "Practise zero malice",
        text: "Inspired by verse 11.55, notice if you are secretly wishing harm on someone who annoyed you, and consciously release that wish."
      }
    ],
    coreInsight:
      "True cosmic vision does not end in terror; it returns us to everyday life humble, gentle, and free of hatred.",
    faqs: [
      {
        question: "Why couldn't Arjuna see the Vishwarupa with ordinary eyes?",
        answer:
          "Ordinary perception filters reality through personal likes, fears, and small boundaries. Seeing wholeness requires inner clarity ('divine eyes')."
      },
      {
        question: "What is the practical takeaway of Chapter 11 for daily life?",
        answer:
          "Verse 11.55 gives a crystal-clear rule: act sincerely for the good, stay free from attachment, and bear no hatred toward any creature."
      }
    ]
  },
  {
    number: 12,
    slug: "chapter-12",
    urlPath: "/bhagavad-gita/chapter-12",
    sanskrit: "भक्तियोगः",
    title: "Bhakti Yoga",
    englishSubtitle: "The Path of Loving Devotion",
    yogaPath: "Bhakti Yoga",
    slokaCount: 20,
    metaTitle: "Bhagavad Gita Chapter 12 · Bhakti Yoga Study Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 12 (Bhakti Yoga): devotion to a personal form versus the formless Absolute, practical rungs of spiritual practice, and the qualities of a dear devotee.",
    leadSummary:
      "In the Gita's shortest and tenderest chapter, Arjuna asks whether worshipping the personal Divine or meditating on the formless Absolute is better. Krishna answers gently and portraits a truly loving heart.",
    narrativeArc: [
      "Chapter 12 opens with a practical question seekers still ask today: is it better to worship the Divine with form and qualities (saguna), or contemplate the formless, unmanifest Absolute (nirguna)?",
      "Krishna affirms that both reach the same truth, yet notes candidly that focusing on the formless is steeper for embodied human beings, whereas loving devotion brings the heart quickly across the sea of anxiety.",
      "Knowing that not everyone can hold unbroken meditation right away, Krishna lays out a compassionate ladder (12.8–12.12): steady absorption; if not that, regular practice; if not that, dedicated work; and if even that feels hard, simply surrendering anxious grasping over results.",
      "The final eight verses (12.13–12.20) are cherished across traditions: a portrait of the devotee dear to the Divine—one who hates no being, is friendly and compassionate, calm in joy and sorrow, forgiving, content, and fearless."
    ],
    keyTeachings: [
      {
        range: "Verses 12.1 – 12.7",
        title: "Form and Formless lead to one goal",
        text: "Both contemplative inquiry into the unmanifest and personal bhakti reach the Divine; devotion offers a warm, accessible anchor for the human heart."
      },
      {
        range: "Verses 12.8 – 12.12",
        title: "A ladder for every stage",
        text: "If you cannot meditate effortlessly, practise consistently; if you cannot sit long, work selflessly; if overwhelmed, release clinging to results."
      },
      {
        range: "Verses 12.13 – 12.16",
        title: "Friendly and compassionate",
        text: "True bhakti shows up in character: maitrah karuna eva cha—being a friend to all, compassionate, free of 'I' and 'mine', and forgiving."
      },
      {
        range: "Verses 12.17 – 12.20",
        title: "Neither agitating nor agitated",
        text: "In verse 12.15, the true devotee neither frightens others nor is easily shaken by the world—steady in praise and blame alike."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "मैत्रः करुण एव च",
        transliteration: "maitraḥ karuṇa eva ca",
        meaning: "Friendly and compassionate toward every living being"
      },
      {
        sanskrit: "अभ्यासयोग",
        transliteration: "abhyāsa-yoga",
        meaning: "Patient, step-by-step cultivation of steady focus"
      },
      {
        sanskrit: "यस्मान्नोद्विजते लोकः",
        transliteration: "yasmān nodvijate lokaḥ",
        meaning: "One from whom the world feels no distress or agitation"
      }
    ],
    dailyPractice: [
      {
        tag: "Relationships",
        title: "Be safe to be around",
        text: "Reflect on verse 12.15: can family and coworkers relax in your presence without fearing sudden anger or mockery?"
      },
      {
        tag: "Simplicity",
        title: "Meet yourself where you are",
        text: "Use Krishna's four-rung ladder in 12.8–12.11: start with the step you can honestly sustain today rather than feeling guilty over perfection."
      }
    ],
    coreInsight:
      "Genuine devotion is visible not in how loudly we praise God, but in how gently and fearlessly we treat every creature.",
    faqs: [
      {
        question: "Does Chapter 12 reject formless meditation?",
        answer:
          "No. Verse 12.4 clearly says those who contemplate the imperishable, formless Absolute also reach the Divine—Krishna simply notes it requires greater effort for embodied minds."
      },
      {
        question: "What defines a true devotee in verses 12.13–12.19?",
        answer:
          "Friendliness, compassion, forgiveness, contentment, steadiness in praise and criticism, and causing no unnecessary distress to others."
      }
    ]
  },
  {
    number: 13,
    slug: "chapter-13",
    urlPath: "/bhagavad-gita/chapter-13",
    sanskrit: "क्षेत्रक्षेत्रज्ञविभागयोगः",
    title: "Kshetra Kshetrajna Vibhaga Yoga",
    englishSubtitle: "The Field & Its Knower",
    yogaPath: "Jnana Yoga",
    slokaCount: 34,
    metaTitle: "Bhagavad Gita Chapter 13 · Kshetra & Kshetrajna Study Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 13: opening Jnana Yoga—distinguishing the changing body-mind ('the field') from the silent witness ('the knower'), and 20 virtues of wisdom.",
    leadSummary:
      "Opening the final six chapters (Jnana Yoga), Krishna offers a clear philosophical distinction: between the changing 'field' of body, senses, and thoughts, and the quiet consciousness that observes them.",
    narrativeArc: [
      "Chapter 13 opens the third and final movement of the Gita, focused on discernment (jnana). Krishna calls the body, senses, memories, and shifting emotions kshetra—the 'field' of experience—and calls the conscious witness within kshetrajna, the 'knower of the field'.",
      "Before diving into metaphysics, Krishna lists twenty ethical and inner qualities that constitute true knowledge (13.8–13.12): humility, non-pretence, non-harm, patience, uprightness, cleanliness, steadiness, and genuine self-control. Knowledge in the Gita is never cold cleverness; it is moral clarity.",
      "Krishna then describes the supreme Reality as present in every field—closer than near yet ungrasped by physical senses, undivided among divided bodies, sustaining all things like sunlight illuminating a room without being stained by what it touches.",
      "Knowing the difference between changing nature (prakriti) and the witnessing spirit (purusha) frees the seeker from mistaking passing moods for their true identity."
    ],
    keyTeachings: [
      {
        range: "Verses 13.1 – 13.7",
        title: "Field vs. Knower",
        text: "Your body, thoughts, and emotions change daily like weather over a field; the quiet awareness noticing them remains constant."
      },
      {
        range: "Verses 13.8 – 13.12",
        title: "Wisdom is character",
        text: "Humility (amanitvam), freedom from hypocrisy (adambhitvam), ahimsa, and patience are not mere manners—they are knowledge itself."
      },
      {
        range: "Verses 13.13 – 13.19",
        title: "Undivided in all beings",
        text: "The one awareness shines through countless bodies without being split apart, just as one sky fills countless rooms."
      },
      {
        range: "Verses 13.20 – 13.35",
        title: "Seeing the witness like sunlight",
        text: "As the sun lights up the world without getting tangled in clouds or dust, the Self illuminates experience without being harmed by change."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "क्षेत्र",
        transliteration: "kṣetra",
        meaning: "The 'field': body, senses, memories, and changing mental states"
      },
      {
        sanskrit: "क्षेत्रज्ञ",
        transliteration: "kṣetrajña",
        meaning: "The conscious witness who knows and observes the field"
      },
      {
        sanskrit: "अमानित्वम्",
        transliteration: "amānitvam",
        meaning: "Humility—freedom from craving constant praise or status"
      }
    ],
    dailyPractice: [
      {
        tag: "Awareness",
        title: "Separate mood from identity",
        text: "Instead of saying 'I am anxious', try noticing 'Anxiety is passing through the field right now.' That small space restores poise."
      },
      {
        tag: "Integrity",
        title: "Check one virtue from verses 13.8–13.12",
        text: "Choose humility, non-harm, or patience as your quiet anchor for the week—treating character as the core of wisdom."
      }
    ],
    coreInsight:
      "You are not the passing weather of thought and mood; you are the quiet sky in which it appears.",
    faqs: [
      {
        question: "Why does Chapter 13 list humility and non-violence under 'knowledge'?",
        answer:
          "In Vedanta, spiritual knowledge is inseparable from inner clarity. Arrogance and cruelty distort perception, whereas humility and ahimsa allow truth to be seen clearly."
      },
      {
        question: "What is the 'field' (kshetra) in simple words?",
        answer:
          "Everything that can be observed and changes over time—your body, habits, thoughts, fears, and external roles."
      }
    ]
  },
  {
    number: 14,
    slug: "chapter-14",
    urlPath: "/bhagavad-gita/chapter-14",
    sanskrit: "गुणत्रयविभागयोगः",
    title: "Gunatraya Vibhaga Yoga",
    englishSubtitle: "The Three Gunas of Nature",
    yogaPath: "Jnana Yoga",
    slokaCount: 27,
    metaTitle: "Bhagavad Gita Chapter 14 · Three Gunas (Sattva, Rajas, Tamas)",
    metaDescription:
      "Explore Bhagavad Gita Chapter 14: understanding sattva (clarity), rajas (restless drive), and tamas (inertia), and rising above mood swings into steadiness.",
    leadSummary:
      "Why do our energy, clarity, and motivation shift so dramatically from hour to hour? Krishna explains the three gunas—sattva, rajas, and tamas—and how to step back from their endless tug-of-war.",
    narrativeArc: [
      "Chapter 14 explains the inner psychology of nature (prakriti) through three woven strands called gunas: sattva (luminosity and balance), rajas (passion, ambition, and restlessness), and tamas (heaviness, inertia, and confusion).",
      "All three operate inside every human being, taking turns leading. Even sattva, Krishna subtly notes, can bind gently if we grow proud of our own cleverness or comfort; rajas binds through endless craving and restless striving; tamas binds through neglect and sleepiness.",
      "Knowing how the gunas work frees us from shame and guesswork. When we notice restlessness or heaviness rising, we can recognize it as a temporary play of nature rather than a permanent flaw.",
      "Arjuna asks how someone who rises above the three gunas (gunatita) behaves. Krishna answers in calm, grounded terms: one who stays steady when clarity, agitation, or dullness pass by—remaining equal toward gold and stone, praise and insult."
    ],
    keyTeachings: [
      {
        range: "Verses 14.1 – 14.9",
        title: "Sattva, Rajas, and Tamas",
        text: "Sattva illuminates with peace and understanding; rajas drives restless longing and activity; tamas clouds judgement with heaviness and delay."
      },
      {
        range: "Verses 14.10 – 14.18",
        title: "The shifting tide within",
        text: "Notice which guna leads your morning: light streaming through clear thinking signals sattva; urgent craving signals rajas; sluggishness signals tamas."
      },
      {
        range: "Verses 14.19 – 14.20",
        title: "Seeing nature do its work",
        text: "When you realize the gunas—not your deepest Self—are driving the commotion, inner freedom begins."
      },
      {
        range: "Verses 14.21 – 14.27",
        title: "Stepping beyond the three",
        text: "A steady seeker neither hates agitation when it comes nor clings to calm when it passes—resting as a calm witness anchored in devotion."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "सत्त्व",
        transliteration: "sattva",
        meaning: "Clarity, lightness, harmony, and lucid understanding"
      },
      {
        sanskrit: "रजस्",
        transliteration: "rajas",
        meaning: "Dynamic energy, desire, ambition, and restless motion"
      },
      {
        sanskrit: "तमस्",
        transliteration: "tamas",
        meaning: "Inertia, heaviness, confusion, and procrastination"
      }
    ],
    dailyPractice: [
      {
        tag: "Self-Observation",
        title: "Spot the guna in real time",
        text: "At midday, ask gently: am I acting from clarity (sattva), anxious urgency (rajas), or avoidance (tamas)? Awareness alone shifts the balance."
      },
      {
        tag: "Cultivation",
        title: "Nourish sattva kindly",
        text: "Fresh food, honest speech, clean surroundings, and unhurried reading all invite sattva—helping clarity grow naturally before transcending even attachment to comfort."
      }
    ],
    coreInsight:
      "Your shifting energy is the dance of sattva, rajas, and tamas—watch the dance without mistaking yourself for the dancer.",
    faqs: [
      {
        question: "Are rajas and tamas completely bad?",
        answer:
          "Each plays a role in nature: tamas brings necessary rest, and rajas sparks action and initiative. Problems arise only when inertia or restless craving dominates without sattvic wisdom."
      },
      {
        question: "How does one recognize a person who is gunatita?",
        answer:
          "According to verses 14.22–14.25, such a person stays inwardly balanced through pleasure and pain, treats friend and critic with fairness, and acts without anxious ego."
      }
    ]
  },
  {
    number: 15,
    slug: "chapter-15",
    urlPath: "/bhagavad-gita/chapter-15",
    sanskrit: "पुरुषोत्तमयोगः",
    title: "Purushottama Yoga",
    englishSubtitle: "The Supreme Spirit & Cosmic Tree",
    yogaPath: "Jnana Yoga",
    slokaCount: 20,
    metaTitle: "Bhagavad Gita Chapter 15 · Purushottama Yoga Study Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 15: the upside-down Ashwattha tree metaphor, cutting attachment with discernment, and the three dimensions of reality (Kshara, Akshara, Purushottama).",
    leadSummary:
      "Chanted before meals in countless Indian homes, Chapter 15 depicts the cosmos as an upside-down banyan tree rooted above in the Divine—and reveals the Supreme Spirit (Purushottama) beyond both perishable forms and unmanifest stillness.",
    narrativeArc: [
      "Chapter 15 opens with a striking Vedic image: an eternal Ashwattha (peepal/banyan) tree growing upside down, with its roots high above in the unseen Divine and its branches spreading downward into thoughts, deeds, and earthly experiences.",
      "To find lasting peace, Krishna advises cutting through blind entanglement with the sturdy axe of detachment (asanga-shastra), turning upward toward the root rather than getting lost in endless leaves and twigs.",
      "In deeply poetic middle verses (15.12–15.15), Krishna reminds us how intimate that source is: it shines in the sun and moon, nourishes plants through moonlight, digests food inside every living body as vaishvanara fire, and dwells in every heart as memory, knowledge, and forgetfulness alike.",
      "The chapter concludes by naming Purushottama—the Supreme Reality that encompasses and transcends both the changing world (kshara) and the unchanging witness (akshara)."
    ],
    keyTeachings: [
      {
        range: "Verses 15.1 – 15.6",
        title: "The upside-down Ashwattha tree",
        text: "Our lives look outward into branches of roles and possessions, yet our true nourishment comes from an unseen root above."
      },
      {
        range: "Verses 15.7 – 15.11",
        title: "The quiet indweller",
        text: "Each living being carries a spark of the eternal, experiencing the world through mind and senses—recognisable only to an attentive, purified eye."
      },
      {
        range: "Verses 15.12 – 15.15",
        title: "Seated in every heart",
        text: "Verse 15.15 affirms: 'I am seated in the hearts of all'—sustaining life, memory, and understanding from within."
      },
      {
        range: "Verses 15.16 – 15.20",
        title: "Purushottama: complete wholeness",
        text: "Beyond changing matter and silent spirit stands the all-embracing Supreme Person—calling this insight the essence of scripture."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "अश्वत्थ",
        transliteration: "aśvattha",
        meaning: "The cosmic sacred fig tree rooted in the Infinite, branching into time"
      },
      {
        sanskrit: "असङ्गशस्त्र",
        transliteration: "asaṅga-śastra",
        meaning: "The weapon of non-attachment that cuts through anxious clinging"
      },
      {
        sanskrit: "पुरुषोत्तम",
        transliteration: "puruṣottama",
        meaning: "The Supreme Spirit uniting and transcending both change and stillness"
      }
    ],
    dailyPractice: [
      {
        tag: "Remembering Roots",
        title: "Look up from the branches",
        text: "When schedules, emails, and worries multiply like tangled branches, pause for a minute to reconnect with your deeper values—your root."
      },
      {
        tag: "Nourishment",
        title: "Honour mealtime gratitude",
        text: "Verse 15.14 is traditionally recited before meals to remember that even digestion and daily energy are quiet gifts of life."
      }
    ],
    coreInsight:
      "However tangled life's outer branches become, our true root never stops drawing life from the Infinite above.",
    faqs: [
      {
        question: "Why is Chapter 15 chanted before meals in many traditions?",
        answer:
          "Because verse 15.14 ('Aham vaishvanaro bhutva...') honours the sacred life-fire within every living being that transforms food into vitality."
      },
      {
        question: "What does the upside-down tree symbolize?",
        answer:
          "It symbolizes that visible creation (branches, leaves) draws its real source and sustenance from an invisible spiritual origin (the roots above)."
      }
    ]
  },
  {
    number: 16,
    slug: "chapter-16",
    urlPath: "/bhagavad-gita/chapter-16",
    sanskrit: "दैवासुरसम्पद्विभागयोगः",
    title: "Daivasura Sampad Vibhaga Yoga",
    englishSubtitle: "Divine & Destructive Tendencies",
    yogaPath: "Jnana Yoga",
    slokaCount: 24,
    metaTitle: "Bhagavad Gita Chapter 16 · Divine & Destructive Qualities",
    metaDescription:
      "Explore Bhagavad Gita Chapter 16: the 26 uplifting qualities (daivi sampad) led by fearlessness, the three gates of inner ruin (greed, anger, desire), and ethical clarity.",
    leadSummary:
      "Krishna holds up a crystal-clear moral mirror: contrasting the liberating qualities that heal a person and society with the arrogant impulses that quietly destroy peace.",
    narrativeArc: [
      "Chapter 16 turns directly to ethics and inner character. Krishna opens with twenty-six uplifting qualities (daivi sampad), placing fearlessness (abhayam) first—followed by purity of heart, generosity, truthfulness, non-anger, compassion, gentleness, modesty, and forgiveness.",
      "He then contrasts these with destructive tendencies (asuri sampad): vanity, hypocrisy, harsh speech, and an arrogant belief that the universe exists merely for one's own power and pleasure ('This I gained today; this rival I have crushed').",
      "Rather than pointing fingers at some distant group of villains, commentators note that both lists describe possibilities within every human mind. Left unchecked, selfishness locks a person inside endless anxiety.",
      "Krishna names three specific gates to self-destruction in verse 16.21—lust/greed of craving (kama), anger (krodha), and acquisitive greed (lobha)—urging every seeker to walk away from them and align choices with time-tested wisdom."
    ],
    keyTeachings: [
      {
        range: "Verses 16.1 – 16.3",
        title: "Fearlessness leads the virtues",
        text: "Abhayam—fearlessness rooted in integrity—stands at the head of 26 noble qualities alongside compassion, honesty, and forgiveness."
      },
      {
        range: "Verses 16.4 – 16.18",
        title: "The trap of arrogance",
        text: "Insatiable pride and ruthless self-importance never deliver peace; they trap the mind in suspicion and restless comparison."
      },
      {
        range: "Verses 16.19 – 16.22",
        title: "Three gates to avoid",
        text: "Verse 16.21 warns plainly: uncontrolled craving, anger, and greed ruin inner clarity. Stepping away from those three brings lasting well-being."
      },
      {
        range: "Verses 16.23 – 16.24",
        title: "Respecting wisdom over impulse",
        text: "Acting solely on passing whim leads nowhere good; letting tested ethical wisdom guide action creates steady freedom."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "अभयम्",
        transliteration: "abhayam",
        meaning: "Fearlessness—courage born of clear conscience and truth"
      },
      {
        sanskrit: "दैवी सम्पद्",
        transliteration: "daivī sampad",
        meaning: "Uplifting, liberating qualities of heart and character"
      },
      {
        sanskrit: "लोभः",
        transliteration: "lobhaḥ",
        meaning: "Greed—one of the three gates that erode inner peace"
      }
    ],
    dailyPractice: [
      {
        tag: "Character",
        title: "Guard against the three gates",
        text: "When making a consequential financial or personal decision, ask honestly: is this coming from generosity and clarity, or from greed, anger, or vanity?"
      },
      {
        tag: "Kindness",
        title: "Practise gentle speech",
        text: "Notice harshness in tone—especially online or under stress. Replacing sarcasm with steadiness builds daivi sampad daily."
      }
    ],
    coreInsight:
      "Freedom begins with character: fearlessness, truthfulness, and compassion open the mind, while greed and arrogance lock it shut.",
    faqs: [
      {
        question: "Why is fearlessness (abhayam) listed first among divine qualities?",
        answer:
          "Without inner courage, honesty and compassion collapse under pressure. Fearlessness is the soil in which every other virtue grows."
      },
      {
        question: "What are the three 'gates of darkness' in verse 16.21?",
        answer:
          "Kama (unrestrained craving), krodha (anger), and lobha (greed)—named as the three impulses that steadily undermine human peace and integrity."
      }
    ]
  },
  {
    number: 17,
    slug: "chapter-17",
    urlPath: "/bhagavad-gita/chapter-17",
    sanskrit: "श्रद्धात्रयविभागयोगः",
    title: "Shraddhatraya Vibhaga Yoga",
    englishSubtitle: "Three Expressions of Faith",
    yogaPath: "Jnana Yoga",
    slokaCount: 28,
    metaTitle: "Bhagavad Gita Chapter 17 · Shraddhatraya Vibhaga Yoga Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 17: how faith shapes who we are, sattvic food, the threefold discipline of body, speech (17.15), and mind, and Om Tat Sat.",
    leadSummary:
      "Arjuna asks about people who worship with sincere faith without knowing formal rules. Krishna explains that every human being is shaped by their deepest faith (shraddha), seen vividly in what they eat, speak, and give.",
    narrativeArc: [
      "Chapter 17 begins with a deeply practical question: what about ordinary people who act with genuine devotion even if they do not follow textbook rituals? Krishna replies with a profound insight (17.3): a person is literally made of their deepest faith (shraddhamayo 'yam purushah).",
      "Using the three gunas as a lens, Krishna shows how faith expresses itself in everyday habits—including food! Fresh, nourishing food builds vitality and calm (sattvic); overly fiery or extreme food stirs restlessness (rajasic); stale or careless food brings dullness (tamasic).",
      "Next, Krishna defines genuine discipline (tapas) across three domains: body (cleanliness, non-harm, respect), speech (words that do not agitate, are truthful, kind, and helpful—17.15), and mind (serenity, gentleness, silence, and sincerity).",
      "Even charity is examined honestly: true giving (sattvic dana) is offered at the right time and place to someone in need, without expecting applause or return. The chapter closes with the sacred triad 'Om Tat Sat'—dedicating every wholesome act beyond ego."
    ],
    keyTeachings: [
      {
        range: "Verses 17.1 – 17.10",
        title: "You become what you trust",
        text: "Our daily choices—from ideals to nourishment—reflect the kind of faith guiding our hearts."
      },
      {
        range: "Verses 17.11 – 17.13",
        title: "Respecting the body gently",
        text: "Krishna criticizes harsh self-torture done out of pride or stubbornness; true tapas honours the life within."
      },
      {
        range: "Verses 17.14 – 17.19",
        title: "The beauty of disciplined speech",
        text: "Verse 17.15 sets a gold standard for conversation: speak without provoking, stay truthful, kind, and genuinely helpful."
      },
      {
        range: "Verses 17.20 – 17.28",
        title: "Quiet generosity & Om Tat Sat",
        text: "Charity given out of duty without boasting uplifts both giver and receiver; dedicating work with 'Om Tat Sat' completes it gracefully."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "श्रद्धा",
        transliteration: "śraddhā",
        meaning: "Deep-seated conviction and trust that shapes a person's life"
      },
      {
        sanskrit: "वाङ्मयं तपः",
        transliteration: "vāṅmayaṁ tapaḥ",
        meaning: "Discipline of speech: non-agitating, true, kind, and beneficial words"
      },
      {
        sanskrit: "ॐ तत् सत्",
        transliteration: "oṁ tat sat",
        meaning: "Sacred three-fold dedication acknowledging the ultimate Reality"
      }
    ],
    dailyPractice: [
      {
        tag: "Communication",
        title: "The 17.15 speech filter",
        text: "Before sending a sharp email or message, check all four tests in verse 17.15: is it calm, truthful, kind, and genuinely useful?"
      },
      {
        tag: "Generosity",
        title: "Give quietly without scorekeeping",
        text: "Help someone anonymously or without mentioning it later—practising sattvic charity for its own sake."
      }
    ],
    coreInsight:
      "Spirituality shows up in ordinary choices: what nourishes your body, how kindly you speak, and why you give.",
    faqs: [
      {
        question: "What does Bhagavad Gita 17.15 say about speech?",
        answer:
          "Verse 17.15 defines disciplined speech as words that do not cause agitation, are truthful, pleasing/kind, and beneficial—along with regular reflective study."
      },
      {
        question: "Why does Chapter 17 talk about food?",
        answer:
          "Because mind and body influence each other closely. Fresh, wholesome food supports mental clarity and steadiness, whereas careless extremes agitate or dull the mind."
      }
    ]
  },
  {
    number: 18,
    slug: "chapter-18",
    urlPath: "/bhagavad-gita/chapter-18",
    sanskrit: "मोक्षसंन्यासयोगः",
    title: "Moksha Sannyasa Yoga",
    englishSubtitle: "Liberation Through Surrender & Duty",
    yogaPath: "Jnana Yoga",
    slokaCount: 78,
    metaTitle: "Bhagavad Gita Chapter 18 · Moksha Sannyasa Yoga Guide",
    metaDescription:
      "Explore Bhagavad Gita Chapter 18: the grand conclusion—tyaga vs sannyasa, five factors of action, working as worship (18.46), Sarva-dharman parityajya (18.66), and Arjuna's clarity.",
    leadSummary:
      "The Gita's longest and culminating chapter gathers every thread—Karma, Bhakti, and Jnana—into one living harmony, ending with Arjuna's famous words: 'My delusion is gone; I stand ready.'",
    narrativeArc: [
      "Chapter 18 opens with Arjuna asking for a crisp distinction between sannyasa (renunciation) and tyaga (relinquishment). Krishna clarifies that acts of generosity, self-discipline, and selfless service should never be abandoned—what must be dropped is selfish clinging to reward (18.5–18.6).",
      "In a remarkable psychological analysis (18.13–18.16), Krishna identifies five factors behind every outcome: the body/setting, the doer, the instruments, the effort, and unseen grace/circumstance (daivam). Remembering that 'I' am only one of five factors cures both paralyzing guilt and inflated ego.",
      "Tracing work across human temperaments, Krishna offers a luminous principle in verse 18.46: worship the Divine through your own sincere work (svakarma-na tam abhyarchya)—no honest calling is too humble to become sacred.",
      "In the tender climax (18.63–18.66), after laying out the deepest secret, Krishna honours Arjuna's freedom completely ('reflect on all this thoroughly, and do as you choose')—before offering the assurance of 18.66: release anxious over-burdening, take refuge wholeheartedly, and fear not. Arjuna replies in 18.73 that his confusion has lifted."
    ],
    keyTeachings: [
      {
        range: "Verses 18.1 – 18.18",
        title: "True letting go & five factors",
        text: "Never abandon compassion or duty—let go of selfish anxiety. Every result depends on five factors, freeing us from ego-obsession."
      },
      {
        range: "Verses 18.19 – 18.48",
        title: "Worship through your own work",
        text: "Verse 18.46 teaches that doing your authentic work wholeheartedly and conscientiously is itself a direct offering of worship."
      },
      {
        range: "Verses 18.49 – 18.66",
        title: "Reflect freely, trust deeply",
        text: "Krishna never coerces Arjuna ('Yathecchasi tatha kuru'—18.63), then promises complete peace to the heart that surrenders fear in 18.66."
      },
      {
        range: "Verses 18.67 – 18.78",
        title: "Clarity restored (18.73 & 18.78)",
        text: "Arjuna declares 'Nashto mohah'—my confusion is gone. Sanjaya closes with the timeless assurance: where clear wisdom (Krishna) and dedicated action (Arjuna) walk together, flourishing follows."
      }
    ],
    sanskritTerms: [
      {
        sanskrit: "त्याग",
        transliteration: "tyāga",
        meaning: "Relinquishing selfish attachment to the fruits of action while still serving"
      },
      {
        sanskrit: "स्वकर्मणा तमभ्यर्च्य",
        transliteration: "sva-karmaṇā tam abhyarcya",
        meaning: "Worshipping the Divine through one's own dedicated daily work"
      },
      {
        sanskrit: "नष्टो मोहः",
        transliteration: "naṣṭo mohaḥ",
        meaning: "Delusion is dispelled—Arjuna's closing clarity in verse 18.73"
      }
    ],
    dailyPractice: [
      {
        tag: "Freedom",
        title: "Honour five factors, drop sole blame",
        text: "Remember verse 18.14 when something goes right or wrong: your effort matters deeply, yet unseen circumstances also participate. Stay humble and resilient."
      },
      {
        tag: "Vocation",
        title: "Treat craft as offering",
        text: "Whether coding, teaching, parenting, or caring for elders, bring the quiet care of verse 18.46 to today's primary duty."
      }
    ],
    coreInsight:
      "Where clear wisdom and courageous, unselfish action walk side by side, confusion dissolves and steadiness begins.",
    faqs: [
      {
        question: "Does Krishna force Arjuna to obey at the end of the Gita?",
        answer:
          "No. In verse 18.63, Krishna explicitly tells Arjuna: 'Reflect carefully on everything I have shared, and then act as you freely choose.'"
      },
      {
        question: "What does the closing verse 18.78 mean?",
        answer:
          "Sanjaya states that wherever Krishna (inner wisdom and grace) and Arjuna (courageous, principled action) unite, prosperity, victory, justice, and moral clarity naturally follow."
      }
    ]
  }
];

export function getChapterGuideBySlug(slug: string): GitaChapterGuide | undefined {
  return GITA_CHAPTER_GUIDES.find((ch) => ch.slug === slug);
}
