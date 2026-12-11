export interface WordMeaning {
  sanskrit: string;
  transliteration: string;
  meaning: string;
}

export interface SlokaPada {
  num: string;
  sanskrit: string;
  gist: string;
  words: WordMeaning[];
}

export interface SlokaDayExample {
  tag: string;
  title: string;
  text: string;
}

export interface SlokaEcho {
  source: string;
  sanskrit: string;
  meaning: string;
}

export interface SlokaFaq {
  question: string;
  answer: string;
}

export interface SlokaNavLink {
  label: string;
  href: string;
}

export interface SlokaEntry {
  id: string;
  chapter: number;
  slokaNumber: number;
  slug: string;
  urlPath: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  chapterTitle: string;
  speaker: string;
  sanskrit: string;
  transliteration: string;
  heading: string;
  translation: string;
  translationSource: string;
  sceneContext: string;
  padas: SlokaPada[];
  meaningLead: string;
  meaningParagraphs: string[];
  inYourDay: SlokaDayExample[];
  pausePrompt: string;
  echoes: SlokaEcho[];
  faqs: SlokaFaq[];
  prevLink: SlokaNavLink | null;
  nextLink: SlokaNavLink | null;
  chapterHubLink: SlokaNavLink;
  relatedRefs: SlokaNavLink[];
  wordCount: number;
}

export const SLOKAS: SlokaEntry[] = [
  {
    "id": "BG 1.1",
    "chapter": 1,
    "slokaNumber": 1,
    "slug": "sloka-1",
    "urlPath": "/bhagavad-gita/chapter-1/sloka-1",
    "metaTitle": "Bhagavad Gita 1.1 Meaning: Dharmakshetra Kurukshetra | Project Pranava",
    "metaDescription": "Read Bhagavad Gita 1.1 with Sanskrit, transliteration, word meanings and a clear explanation of Dhritarashtra's question and the danger of 'mine'.",
    "keywords": [
      "bhagavad gita 1.1",
      "dharmakshetre kurukshetre meaning"
    ],
    "chapterTitle": "Arjuna Vishada Yoga",
    "speaker": "धृतराष्ट्र उवाच",
    "sanskrit": "धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः ।\nमामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ॥ १-१ ॥",
    "transliteration": "dharma-kṣetre kuru-kṣetre samavetā yuyutsavaḥ\nmāmakāḥ pāṇḍavāś caiva kim akurvata sañjaya",
    "heading": "The question that opens the Gita",
    "translation": "Dhritarashtra said: Gathered on the field of dharma, the field of the Kurus, eager for battle, what did my sons and the sons of Pandu do, O Sanjaya?",
    "translationSource": "ProjectPranava Editorial Translation",
    "sceneContext": "King Dhritarashtra, blind from birth, asks Sanjaya, who has been granted divine sight by the sage Vyasa, to tell him what is happening at Kurukshetra.",
    "padas": [
      {
        "num": "First",
        "sanskrit": "धर्मक्षेत्रे कुरुक्षेत्रे",
        "gist": "On the field of dharma, at Kurukshetra",
        "words": [
          {
            "sanskrit": "धर्मक्षेत्रे",
            "transliteration": "dharma-kṣetre",
            "meaning": "on the field of dharma"
          },
          {
            "sanskrit": "कुरुक्षेत्रे",
            "transliteration": "kuru-kṣetre",
            "meaning": "at Kurukshetra, the field of the Kurus"
          }
        ]
      },
      {
        "num": "Second",
        "sanskrit": "समवेता युयुत्सवः",
        "gist": "Assembled and eager to fight",
        "words": [
          {
            "sanskrit": "समवेताः",
            "transliteration": "samavetāḥ",
            "meaning": "assembled together"
          },
          {
            "sanskrit": "युयुत्सवः",
            "transliteration": "yuyutsavaḥ",
            "meaning": "wishing to fight"
          }
        ]
      },
      {
        "num": "Third",
        "sanskrit": "मामकाः पाण्डवाश्चैव",
        "gist": "Mine, and the sons of Pandu",
        "words": [
          {
            "sanskrit": "मामकाः",
            "transliteration": "māmakāḥ",
            "meaning": "those who are mine"
          },
          {
            "sanskrit": "पाण्डवाः",
            "transliteration": "pāṇḍavāḥ",
            "meaning": "the sons of Pandu"
          },
          {
            "sanskrit": "च एव",
            "transliteration": "ca eva",
            "meaning": "and also"
          }
        ]
      },
      {
        "num": "Fourth",
        "sanskrit": "किमकुर्वत सञ्जय",
        "gist": "What did they do, Sanjaya?",
        "words": [
          {
            "sanskrit": "किम्",
            "transliteration": "kim",
            "meaning": "what"
          },
          {
            "sanskrit": "अकुर्वत",
            "transliteration": "akurvata",
            "meaning": "did they do"
          },
          {
            "sanskrit": "सञ्जय",
            "transliteration": "sañjaya",
            "meaning": "O Sanjaya"
          }
        ]
      }
    ],
    "meaningLead": "The Gita does not begin with an answer. It begins with a worried father asking a question he is almost afraid to hear answered.",
    "meaningParagraphs": [
      "The first voice we hear in the Bhagavad Gita is not Krishna's. It belongs to Dhritarashtra, a king who cannot see the battlefield with his eyes and, in many ways, has refused to see it with his judgement. For years he watched injustice grow inside his own house. He knew the game of dice was wrong. He knew his nephews had been denied what was theirs. Yet affection for his son kept him silent again and again.",
      "Notice the first word he uses for the place: dharma-kshetra, the field of dharma. Kurukshetra was already honoured as sacred ground, where sacrifices and austerities had been performed. A thoughtful reader can sense the unease behind the word. Would the holiness of the land change the hearts of those standing on it? Would his sons hesitate? Would righteousness itself tilt the outcome against them?",
      "Then comes the word that reveals the root of the whole conflict: mamakah, meaning mine. Duryodhana and his brothers are mine. The Pandavas are the sons of Pandu. These young men grew up under his protection, and Pandu was his own younger brother, yet in a single breath the king draws a line through his family. Long before any arrow is released, the division has already happened inside one mind.",
      "This is why the verse speaks far beyond its moment in history. Each of us has a Kurukshetra, a place where choices must be made and where what is right stands facing what we are attached to. The trouble usually begins with the same small word. My side, my child, my opinion, my loss. When the sense of mine grows too strong, fairness quietly leaves the room.",
      "The Gita will spend eighteen chapters healing confusion. It opens by showing us where confusion is born, so that we can recognise it in ourselves before we look for it in others."
    ],
    "inYourDay": [
      {
        "tag": "Family",
        "title": "When two children disagree",
        "text": "A parent hears of a quarrel and has already decided who is right, because one child is closer to the heart. Pause before judging. Ask each to speak, and weigh the act rather than the person who did it."
      },
      {
        "tag": "Work",
        "title": "My team and their team",
        "text": "A manager defends every mistake made by their own team and notices every mistake made by another. Try one honest test: if the names were exchanged, would the judgement remain the same?"
      }
    ],
    "pausePrompt": "Pause. Where in your life are you dividing people into mine and theirs before hearing the whole truth?",
    "echoes": [
      {
        "source": "Maha Upanishad · Chapter 6",
        "sanskrit": "अयं निजः परो वेति गणना लघुचेतसाम्",
        "meaning": "Counting one person as ours and another as a stranger is the habit of a narrow mind. The generous heart sees the whole earth as one family."
      },
      {
        "source": "Bhagavad Gita · 12.13",
        "sanskrit": "निर्ममो निरहङ्कारः समदुःखसुखः क्षमी",
        "meaning": "The devotee dear to the Lord is free from possessiveness and pride, steady in sorrow and joy, and ready to forgive."
      },
      {
        "source": "Jabala Upanishad · 1",
        "sanskrit": "यदनु कुरुक्षेत्रं देवानां देवयजनम्",
        "meaning": "Kurukshetra is remembered as a place of worship for the gods, which helps explain why it is called the field of dharma."
      }
    ],
    "faqs": [
      {
        "question": "Why is Kurukshetra called dharma-kshetra?",
        "answer": "The region was revered as a place of sacrifice and spiritual practice long before the war. The name also carries an inner meaning that many teachers draw out: it is the ground where dharma is tested. Both the literal and the reflective readings can be held together."
      },
      {
        "question": "Why does the Gita begin with Dhritarashtra and not Krishna?",
        "answer": "The Gita is part of the Bhishma Parva of the Mahabharata and is narrated by Sanjaya to the king. Beginning with his question shows the anxiety and partiality that surround the conflict, and prepares us to understand why clear guidance is needed."
      },
      {
        "question": "What is the one lesson to take from this first verse?",
        "answer": "Watch the word mine. Love for our own people is natural and good. It becomes harmful when it stops us from being just to others, which is exactly the weakness that Dhritarashtra could not overcome."
      }
    ],
    "prevLink": null,
    "nextLink": {
      "label": "Gita 1.2 →",
      "href": "/bhagavad-gita/chapter-1/sloka-2"
    },
    "chapterHubLink": {
      "label": "All of Chapter 1",
      "href": "/bhagavad-gita/chapter-1"
    },
    "relatedRefs": [
      {
        "label": "freedom from the sense of mine (Gita 12.13)",
        "href": "/bhagavad-gita/chapter-12/sloka-13"
      },
      {
        "label": "your right is to action alone (Gita 2.47)",
        "href": "/bhagavad-gita/chapter-2/sloka-47"
      }
    ],
    "wordCount": 749
  },
  {
    "id": "BG 1.2",
    "chapter": 1,
    "slokaNumber": 2,
    "slug": "sloka-2",
    "urlPath": "/bhagavad-gita/chapter-1/sloka-2",
    "metaTitle": "Bhagavad Gita 1.2 Meaning: Duryodhana Approaches Drona | Project Pranava",
    "metaDescription": "Understand Bhagavad Gita 1.2 with Sanskrit, word meanings and insight into why Duryodhana went to Drona after seeing the Pandava army.",
    "keywords": [
      "bhagavad gita 1.2",
      "duryodhana drona sloka meaning"
    ],
    "chapterTitle": "Arjuna Vishada Yoga",
    "speaker": "सञ्जय उवाच",
    "sanskrit": "दृष्ट्वा तु पाण्डवानीकं व्यूढं दुर्योधनस्तदा ।\nआचार्यमुपसङ्गम्य राजा वचनमब्रवीत् ॥ १-२ ॥",
    "transliteration": "dṛṣṭvā tu pāṇḍavānīkaṁ vyūḍhaṁ duryodhanas tadā\nācāryam upasaṅgamya rājā vacanam abravīt",
    "heading": "When Duryodhana saw what stood before him",
    "translation": "Sanjaya said: Seeing the army of the Pandavas drawn up in battle formation, King Duryodhana then went to his teacher and spoke these words.",
    "translationSource": "ProjectPranava Editorial Translation",
    "sceneContext": "Sanjaya begins his account. Before any conch is sounded, Duryodhana looks across the field and walks to Drona, the master who taught the princes of both sides.",
    "padas": [
      {
        "num": "First",
        "sanskrit": "दृष्ट्वा तु पाण्डवानीकं",
        "gist": "But seeing the Pandava army",
        "words": [
          {
            "sanskrit": "दृष्ट्वा",
            "transliteration": "dṛṣṭvā",
            "meaning": "having seen"
          },
          {
            "sanskrit": "तु",
            "transliteration": "tu",
            "meaning": "but, indeed"
          },
          {
            "sanskrit": "पाण्डव-अनीकम्",
            "transliteration": "pāṇḍava-anīkam",
            "meaning": "the army of the Pandavas"
          }
        ]
      },
      {
        "num": "Second",
        "sanskrit": "व्यूढं दुर्योधनस्तदा",
        "gist": "Arrayed, Duryodhana then",
        "words": [
          {
            "sanskrit": "व्यूढम्",
            "transliteration": "vyūḍham",
            "meaning": "arranged in formation"
          },
          {
            "sanskrit": "दुर्योधनः",
            "transliteration": "duryodhanaḥ",
            "meaning": "Duryodhana"
          },
          {
            "sanskrit": "तदा",
            "transliteration": "tadā",
            "meaning": "then, at that time"
          }
        ]
      },
      {
        "num": "Third",
        "sanskrit": "आचार्यमुपसङ्गम्य",
        "gist": "Approaching the teacher",
        "words": [
          {
            "sanskrit": "आचार्यम्",
            "transliteration": "ācāryam",
            "meaning": "the teacher, Drona"
          },
          {
            "sanskrit": "उपसङ्गम्य",
            "transliteration": "upasaṅgamya",
            "meaning": "having approached"
          }
        ]
      },
      {
        "num": "Fourth",
        "sanskrit": "राजा वचनमब्रवीत्",
        "gist": "The king spoke these words",
        "words": [
          {
            "sanskrit": "राजा",
            "transliteration": "rājā",
            "meaning": "the king"
          },
          {
            "sanskrit": "वचनम्",
            "transliteration": "vacanam",
            "meaning": "words"
          },
          {
            "sanskrit": "अब्रवीत्",
            "transliteration": "abravīt",
            "meaning": "spoke"
          }
        ]
      }
    ],
    "meaningLead": "What we do immediately after seeing a challenge often tells more about our state of mind than anything we say.",
    "meaningParagraphs": [
      "Sanjaya answers the king's question by turning our eyes to Duryodhana. The prince had gathered the larger army. He had great warriors such as Bhishma, Drona and Karna on his side. On paper there was little reason to worry. Yet the moment he sees the Pandava forces standing in careful order, something moves inside him and he goes to find his teacher.",
      "The word vyudham matters. The Pandava army was not a crowd. It was arranged with thought, each part supporting another. A smaller force that is disciplined and united can disturb a larger one, and Duryodhana seems to feel this at once.",
      "Sanjaya calls him raja, the king. Dhritarashtra still held the throne, but the real direction of the kingdom had long passed into his son's hands. A single title quietly shows who had been making the decisions that led here.",
      "He then approaches the acharya. An acharya is one who teaches through conduct as well as words. Going to a teacher in a difficult hour is a fine instinct. The question is what we carry with us when we go. One person approaches in order to understand. Another approaches to be reassured, to press an argument, or to remind the elder of a duty. The verses that follow show that Duryodhana has come to speak, not to learn. Arjuna too will turn to a guide, and he will finally say that he is confused and ask to be taught. The contrast between these two approaches is one of the most instructive in the whole scripture.",
      "There is no need to look down on Duryodhana for feeling unsettled. Anyone may feel it. His difficulty is that he cannot admit it, even to himself. Fear that is not acknowledged does not disappear. It changes its clothes and appears as sharpness, pride or hurried talk. Honest self-observation begins when we can say quietly, I am worried, and then ask what the worry is trying to show us."
    ],
    "inYourDay": [
      {
        "tag": "Study",
        "title": "Seeing a strong classmate prepare",
        "text": "A student feels confident until they see how well another has organised their notes. Instead of mocking the effort, admit the worry, learn from the method and return to your own preparation with a clearer plan."
      },
      {
        "tag": "Work",
        "title": "Before an important meeting",
        "text": "You feel uneasy and rush to a senior only to hear that you are right. Try going with one real question instead. A question opens a door that a request for praise keeps closed."
      }
    ],
    "pausePrompt": "Pause. The last time you sought advice, did you want to understand or only to be agreed with?",
    "echoes": [
      {
        "source": "Mundaka Upanishad · 1.2.12",
        "sanskrit": "तद्विज्ञानार्थं स गुरुमेवाभिगच्छेत्",
        "meaning": "To know the highest truth, the seeker should approach a teacher who is learned and firmly established in it, and come with humility."
      },
      {
        "source": "Bhagavad Gita · 4.34",
        "sanskrit": "तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया",
        "meaning": "Learn it through respect, sincere questioning and service. The wise who see the truth will then share their knowledge."
      },
      {
        "source": "Bhagavad Gita · 2.7",
        "sanskrit": "पृच्छामि त्वां धर्मसम्मूढचेताः",
        "meaning": "Arjuna openly says that his mind is confused about duty and asks Krishna to teach him. This is the posture of a true learner."
      }
    ],
    "faqs": [
      {
        "question": "Who is the acharya mentioned in this verse?",
        "answer": "He is Drona, the great teacher of arms who trained both the Kauravas and the Pandavas. In this war he stands with the Kauravas, while remaining the guru of many warriors facing him from the other side."
      },
      {
        "question": "Why is Duryodhana called king when Dhritarashtra is alive?",
        "answer": "Sanjaya uses the title for the prince who is leading the Kaurava side and who held real influence over the kingdom. It reflects his position on this field, and it also hints at how far the old king had given way to him."
      },
      {
        "question": "Was Duryodhana afraid?",
        "answer": "The verse does not state it directly. His movement towards Drona and the pointed words that follow have led many readers to sense anxiety beneath his confidence. We may hold that as a thoughtful reading rather than a stated fact."
      }
    ],
    "prevLink": {
      "label": "← Gita 1.1",
      "href": "/bhagavad-gita/chapter-1/sloka-1"
    },
    "nextLink": {
      "label": "Gita 1.3 →",
      "href": "/bhagavad-gita/chapter-1/sloka-3"
    },
    "chapterHubLink": {
      "label": "All of Chapter 1",
      "href": "/bhagavad-gita/chapter-1"
    },
    "relatedRefs": [
      {
        "label": "learning with humility and questions (Gita 4.34)",
        "href": "/bhagavad-gita/chapter-4/sloka-34"
      },
      {
        "label": "Arjuna asks to be taught (Gita 2.7)",
        "href": "/bhagavad-gita/chapter-2/sloka-7"
      }
    ],
    "wordCount": 738
  },
  {
    "id": "BG 1.3",
    "chapter": 1,
    "slokaNumber": 3,
    "slug": "sloka-3",
    "urlPath": "/bhagavad-gita/chapter-1/sloka-3",
    "metaTitle": "Bhagavad Gita 1.3 Meaning: Drupada's Son and Drona | Project Pranava",
    "metaDescription": "Bhagavad Gita 1.3 explained with Sanskrit and word meanings: why Duryodhana reminded Drona of Dhrishtadyumna, and what it teaches about speech.",
    "keywords": [
      "bhagavad gita 1.3",
      "pasyaitam pandu putranam meaning"
    ],
    "chapterTitle": "Arjuna Vishada Yoga",
    "speaker": "दुर्योधन उवाच (within Sanjaya's narration)",
    "sanskrit": "पश्यैतां पाण्डुपुत्राणामाचार्य महतीं चमूम् ।\nव्यूढां द्रुपदपुत्रेण तव शिष्येण धीमता ॥ १-३ ॥",
    "transliteration": "paśyaitāṁ pāṇḍu-putrāṇām ācārya mahatīṁ camūm\nvyūḍhāṁ drupada-putreṇa tava śiṣyeṇa dhīmatā",
    "heading": "A reminder with a sharp edge",
    "translation": "Behold, O teacher, this mighty army of the sons of Pandu, drawn up by the son of Drupada, your own intelligent disciple.",
    "translationSource": "ProjectPranava Editorial Translation",
    "sceneContext": "Duryodhana now speaks to Drona. He points to the Pandava army and reminds him that its commander, Dhrishtadyumna, once learnt from Drona himself.",
    "padas": [
      {
        "num": "First",
        "sanskrit": "पश्यैतां पाण्डुपुत्राणाम्",
        "gist": "See this, of the sons of Pandu",
        "words": [
          {
            "sanskrit": "पश्य",
            "transliteration": "paśya",
            "meaning": "behold"
          },
          {
            "sanskrit": "एताम्",
            "transliteration": "etām",
            "meaning": "this"
          },
          {
            "sanskrit": "पाण्डु-पुत्राणाम्",
            "transliteration": "pāṇḍu-putrāṇām",
            "meaning": "of the sons of Pandu"
          }
        ]
      },
      {
        "num": "Second",
        "sanskrit": "आचार्य महतीं चमूम्",
        "gist": "O teacher, the great army",
        "words": [
          {
            "sanskrit": "आचार्य",
            "transliteration": "ācārya",
            "meaning": "O teacher"
          },
          {
            "sanskrit": "महतीम्",
            "transliteration": "mahatīm",
            "meaning": "great, mighty"
          },
          {
            "sanskrit": "चमूम्",
            "transliteration": "camūm",
            "meaning": "army"
          }
        ]
      },
      {
        "num": "Third",
        "sanskrit": "व्यूढां द्रुपदपुत्रेण",
        "gist": "Arrayed by Drupada's son",
        "words": [
          {
            "sanskrit": "व्यूढाम्",
            "transliteration": "vyūḍhām",
            "meaning": "arranged in formation"
          },
          {
            "sanskrit": "द्रुपद-पुत्रेण",
            "transliteration": "drupada-putreṇa",
            "meaning": "by the son of Drupada"
          }
        ]
      },
      {
        "num": "Fourth",
        "sanskrit": "तव शिष्येण धीमता",
        "gist": "Your own gifted disciple",
        "words": [
          {
            "sanskrit": "तव",
            "transliteration": "tava",
            "meaning": "your"
          },
          {
            "sanskrit": "शिष्येण",
            "transliteration": "śiṣyeṇa",
            "meaning": "by the disciple"
          },
          {
            "sanskrit": "धीमता",
            "transliteration": "dhīmatā",
            "meaning": "intelligent"
          }
        ]
      }
    ],
    "meaningLead": "Words can be polite on the surface and still carry a thorn. This verse teaches us to listen to what lies underneath.",
    "meaningParagraphs": [
      "Duryodhana begins respectfully enough. He addresses Drona as acharya and asks him to look at the army opposite. But he chooses his next words with care. He does not name the commander as Dhrishtadyumna. He calls him the son of Drupada, and then your own intelligent disciple.",
      "Both phrases reach into Drona's past. Drupada and Drona had been friends as students. Later Drupada, now a king, slighted that friendship, and Drona answered the insult by having his pupils defeat him. Drupada then sought a son who would bring about Drona's end, and Dhrishtadyumna was born for that purpose. Knowing this, Drona still accepted the young man and taught him the science of arms.",
      "So Duryodhana's sentence says several things at once. Your old rival's son leads them. You trained him yourself. See what your generosity has produced. He is trying to stir his teacher so that Drona will fight without hesitation, because he fears that affection for the Pandavas may soften him.",
      "Here the Gita shows a very human habit. When we are anxious about someone's loyalty, we are tempted to prod an old wound. It can produce quick action, but it rarely produces clear action. A mind that has been provoked sees less than a calm one.",
      "Drona's side of the story deserves attention too. A teacher gave knowledge to a student even though that student's birth was linked to his own death. Whatever else one may say about him, he did not withhold learning from fear. That is a demanding ideal for anyone who guides others.",
      "For the seeker, the verse offers two practices. When speaking, ask whether you are informing the other person or trying to inflame them. When listening, notice when someone is pressing an old hurt, and give yourself a little time before you respond. That small gap protects your judgement."
    ],
    "inYourDay": [
      {
        "tag": "Work",
        "title": "The pointed reminder",
        "text": "A colleague says, your favourite trainee is now competing with you. The words are meant to sting. Take a breath, separate the fact from the tone, and respond only to the fact."
      },
      {
        "tag": "Family",
        "title": "Bringing up the past",
        "text": "In an argument it is easy to say, remember what they once did to you. Before saying it, ask whether it will help the person decide well or only make them angry."
      }
    ],
    "pausePrompt": "Pause. Think of a recent sentence you spoke. Was it meant to explain, or to provoke?",
    "echoes": [
      {
        "source": "Taittiriya Upanishad · Peace Mantra",
        "sanskrit": "सह नाववतु सह नौ भुनक्तु",
        "meaning": "Teacher and student pray to be protected and nourished together, and never to hold hostility towards one another."
      },
      {
        "source": "Bhagavad Gita · 17.15",
        "sanskrit": "अनुद्वेगकरं वाक्यं सत्यं प्रियहितं च यत्",
        "meaning": "Discipline of speech means words that do not agitate, that are truthful, kind and beneficial, along with regular sacred study."
      },
      {
        "source": "Bhagavad Gita · 2.63",
        "sanskrit": "क्रोधाद्भवति सम्मोहः सम्मोहात्स्मृतिविभ्रमः",
        "meaning": "From anger comes delusion and from delusion the loss of memory. A provoked mind forgets what it already knows."
      }
    ],
    "faqs": [
      {
        "question": "Who arranged the Pandava army?",
        "answer": "Dhrishtadyumna, son of King Drupada and brother of Draupadi, served as the commander of the Pandava forces. This verse credits him with the battle formation that caught Duryodhana's attention."
      },
      {
        "question": "Why would Drona teach someone destined to oppose him?",
        "answer": "The Mahabharata presents Drona as accepting Dhrishtadyumna as a student although he knew of the circumstances of his birth. He regarded destiny as something that could not be avoided and did not refuse to teach."
      },
      {
        "question": "Is this verse about disrespect to the guru?",
        "answer": "The address itself is respectful. The sharpness lies in the choice of reminders. It invites us to see that courtesy of language and goodwill of heart are not always the same thing."
      }
    ],
    "prevLink": {
      "label": "← Gita 1.2",
      "href": "/bhagavad-gita/chapter-1/sloka-2"
    },
    "nextLink": {
      "label": "Gita 1.4 →",
      "href": "/bhagavad-gita/chapter-1/sloka-4"
    },
    "chapterHubLink": {
      "label": "All of Chapter 1",
      "href": "/bhagavad-gita/chapter-1"
    },
    "relatedRefs": [
      {
        "label": "how anger clouds judgement (Gita 2.63)",
        "href": "/bhagavad-gita/chapter-2/sloka-63"
      },
      {
        "label": "the discipline of speech (Gita 17.15)",
        "href": "/bhagavad-gita/chapter-17/sloka-15"
      }
    ],
    "wordCount": 676
  },
  {
    "id": "BG 1.4",
    "chapter": 1,
    "slokaNumber": 4,
    "slug": "sloka-4",
    "urlPath": "/bhagavad-gita/chapter-1/sloka-4",
    "metaTitle": "Bhagavad Gita 1.4 Meaning: The Pandava Heroes | Project Pranava",
    "metaDescription": "Bhagavad Gita 1.4 with Sanskrit, word meanings and the stories of Yuyudhana, Virata and Drupada, plus a lesson on strength and comparison.",
    "keywords": [
      "bhagavad gita 1.4",
      "atra sura mahesvasa meaning"
    ],
    "chapterTitle": "Arjuna Vishada Yoga",
    "speaker": "दुर्योधन उवाच (within Sanjaya's narration)",
    "sanskrit": "अत्र शूरा महेष्वासा भीमार्जुनसमा युधि ।\nयुयुधानो विराटश्च द्रुपदश्च महारथः ॥ १-४ ॥",
    "transliteration": "atra śūrā maheṣvāsā bhīmārjuna-samā yudhi\nyuyudhāno virāṭaś ca drupadaś ca mahārathaḥ",
    "heading": "Counting the strength on the other side",
    "translation": "Here are heroes and great archers, equal in battle to Bhima and Arjuna: Yuyudhana, Virata and the great chariot warrior Drupada.",
    "translationSource": "ProjectPranava Editorial Translation",
    "sceneContext": "Duryodhana continues speaking to Drona and starts naming the leading warriors of the Pandava army.",
    "padas": [
      {
        "num": "First",
        "sanskrit": "अत्र शूरा महेष्वासा",
        "gist": "Here are heroes and mighty archers",
        "words": [
          {
            "sanskrit": "अत्र",
            "transliteration": "atra",
            "meaning": "here"
          },
          {
            "sanskrit": "शूराः",
            "transliteration": "śūrāḥ",
            "meaning": "heroes"
          },
          {
            "sanskrit": "महा-इष्वासाः",
            "transliteration": "mahā-iṣvāsāḥ",
            "meaning": "great bowmen"
          }
        ]
      },
      {
        "num": "Second",
        "sanskrit": "भीमार्जुनसमा युधि",
        "gist": "Equal to Bhima and Arjuna in battle",
        "words": [
          {
            "sanskrit": "भीम-अर्जुन-समाः",
            "transliteration": "bhīma-arjuna-samāḥ",
            "meaning": "equal to Bhima and Arjuna"
          },
          {
            "sanskrit": "युधि",
            "transliteration": "yudhi",
            "meaning": "in battle"
          }
        ]
      },
      {
        "num": "Third",
        "sanskrit": "युयुधानो विराटश्च",
        "gist": "Yuyudhana and Virata",
        "words": [
          {
            "sanskrit": "युयुधानः",
            "transliteration": "yuyudhānaḥ",
            "meaning": "Yuyudhana, also called Satyaki"
          },
          {
            "sanskrit": "विराटः च",
            "transliteration": "virāṭaḥ ca",
            "meaning": "and Virata"
          }
        ]
      },
      {
        "num": "Fourth",
        "sanskrit": "द्रुपदश्च महारथः",
        "gist": "And Drupada, the great chariot warrior",
        "words": [
          {
            "sanskrit": "द्रुपदः च",
            "transliteration": "drupadaḥ ca",
            "meaning": "and Drupada"
          },
          {
            "sanskrit": "महारथः",
            "transliteration": "mahārathaḥ",
            "meaning": "great chariot warrior"
          }
        ]
      }
    ],
    "meaningLead": "A worried mind counts again and again what stands against it. A steady mind also remembers what it stands for.",
    "meaningParagraphs": [
      "Duryodhana now begins a list. He tells Drona that the opposing army holds heroes and great bowmen who are a match for Bhima and Arjuna. These two names are his measure of danger. Bhima's strength had troubled him since childhood, and Arjuna's skill was known to everyone who had studied under Drona.",
      "The first name is Yuyudhana, better known as Satyaki, a warrior of the Vrishni line and a devoted student of Arjuna. The second is Virata, king of Matsya, in whose court the Pandavas lived unrecognised during the last year of their exile. The third is Drupada, king of Panchala and father of Draupadi. Each name carries a relationship. One stands there out of discipleship, one out of friendship that grew during hardship, and one through the bond of family.",
      "This is worth noticing. Duryodhana counts bows and chariots. Behind them are loyalties that were earned over many years. The Pandavas had lost their kingdom, their comfort and their home, yet they had not lost the goodwill of those who knew them well. Strength of this kind does not appear overnight, and it cannot easily be measured from across a field.",
      "There is also wisdom in the way he looks at the situation. Seeing an opponent clearly is not weakness. Ignoring real difficulties would be foolish. The question is whether the assessment leads to calm preparation or to restless comparison. When every glance outward increases agitation, we have stopped studying the problem and started feeding the fear.",
      "A seeker can use this verse as a mirror. Make your list if you must: the hurdles, the competitors, the risks. Then make a second list of what is sound in your own conduct and who has trusted you. Finally ask the deeper question that Duryodhana did not ask. Is my cause right? Courage that rests on a just purpose is steadier than confidence that rests only on numbers."
    ],
    "inYourDay": [
      {
        "tag": "Career",
        "title": "Preparing for a selection",
        "text": "You keep checking how qualified the other applicants are. Note their strengths once, use them to find your gaps, and then give your hours to closing those gaps."
      },
      {
        "tag": "Life",
        "title": "Who stands with you",
        "text": "In a hard season, remember the friend who stayed when there was nothing to gain. Be that person for someone else, because such trust is built in ordinary days."
      }
    ],
    "pausePrompt": "Pause. Name one strength you have earned through honest conduct that no comparison can remove.",
    "echoes": [
      {
        "source": "Mundaka Upanishad · 3.2.4",
        "sanskrit": "नायमात्मा बलहीनेन लभ्यः",
        "meaning": "The Self is not attained by one who lacks strength. The teaching points to inner firmness, supported by attention and discipline."
      },
      {
        "source": "Bhagavad Gita · 7.11",
        "sanskrit": "बलं बलवतां चाहं कामरागविवर्जितम्",
        "meaning": "Krishna says that he is the strength of the strong when that strength is free from selfish desire and attachment."
      },
      {
        "source": "Bhagavad Gita · 18.78",
        "sanskrit": "यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः",
        "meaning": "Where there is Krishna, the master of yoga, and Arjuna with his bow, Sanjaya sees prosperity, victory and firm justice."
      }
    ],
    "faqs": [
      {
        "question": "What does maharatha mean?",
        "answer": "It is a title for a chariot warrior of the highest ability, one able to face a very large number of fighters. In this verse it honours Drupada, and some readers apply it to the others named as well."
      },
      {
        "question": "Who is Yuyudhana?",
        "answer": "Yuyudhana is the personal name of Satyaki, a Vrishni hero and kinsman of Krishna. He learnt archery from Arjuna and chose to fight on the side of the Pandavas."
      },
      {
        "question": "Why should a spiritual seeker read a list of warriors?",
        "answer": "The names are part of a living history, and the way they are spoken reveals the speaker. Reading with attention shows us how a mind behaves under pressure, which is where the Gita's teaching will soon be applied."
      }
    ],
    "prevLink": {
      "label": "← Gita 1.3",
      "href": "/bhagavad-gita/chapter-1/sloka-3"
    },
    "nextLink": {
      "label": "Gita 1.5 →",
      "href": "/bhagavad-gita/chapter-1/sloka-5"
    },
    "chapterHubLink": {
      "label": "All of Chapter 1",
      "href": "/bhagavad-gita/chapter-1"
    },
    "relatedRefs": [
      {
        "label": "the nature of true strength (Gita 7.11)",
        "href": "/bhagavad-gita/chapter-7/sloka-11"
      },
      {
        "label": "where victory and justice stand (Gita 18.78)",
        "href": "/bhagavad-gita/chapter-18/sloka-78"
      }
    ],
    "wordCount": 681
  },
  {
    "id": "BG 1.5",
    "chapter": 1,
    "slokaNumber": 5,
    "slug": "sloka-5",
    "urlPath": "/bhagavad-gita/chapter-1/sloka-5",
    "metaTitle": "Bhagavad Gita 1.5 Meaning: Warriors of the Pandavas | Project Pranava",
    "metaDescription": "Bhagavad Gita 1.5 with Sanskrit, word meanings, the warriors named by Duryodhana and a lesson on respecting the good in an opponent.",
    "keywords": [
      "bhagavad gita 1.5",
      "dhrishtaketu chekitana sloka meaning"
    ],
    "chapterTitle": "Arjuna Vishada Yoga",
    "speaker": "दुर्योधन उवाच (within Sanjaya's narration)",
    "sanskrit": "धृष्टकेतुश्चेकितानः काशिराजश्च वीर्यवान् ।\nपुरुजित्कुन्तिभोजश्च शैब्यश्च नरपुङ्गवः ॥ १-५ ॥",
    "transliteration": "dhṛṣṭaketuś cekitānaḥ kāśirājaś ca vīryavān\npurujit kuntibhojaś ca śaibyaś ca narapuṅgavaḥ",
    "heading": "Even an opponent's greatness is real",
    "translation": "There are also Dhrishtaketu, Chekitana and the valiant king of Kashi, Purujit and Kuntibhoja, and Shaibya, the best among men.",
    "translationSource": "ProjectPranava Editorial Translation",
    "sceneContext": "Duryodhana carries on with his account of the Pandava side, naming more kings and warriors to Drona.",
    "padas": [
      {
        "num": "First",
        "sanskrit": "धृष्टकेतुश्चेकितानः",
        "gist": "Dhrishtaketu and Chekitana",
        "words": [
          {
            "sanskrit": "धृष्टकेतुः",
            "transliteration": "dhṛṣṭaketuḥ",
            "meaning": "Dhrishtaketu"
          },
          {
            "sanskrit": "चेकितानः",
            "transliteration": "cekitānaḥ",
            "meaning": "Chekitana"
          }
        ]
      },
      {
        "num": "Second",
        "sanskrit": "काशिराजश्च वीर्यवान्",
        "gist": "And the valiant king of Kashi",
        "words": [
          {
            "sanskrit": "काशिराजः च",
            "transliteration": "kāśirājaḥ ca",
            "meaning": "and the king of Kashi"
          },
          {
            "sanskrit": "वीर्यवान्",
            "transliteration": "vīryavān",
            "meaning": "full of valour"
          }
        ]
      },
      {
        "num": "Third",
        "sanskrit": "पुरुजित्कुन्तिभोजश्च",
        "gist": "Purujit and Kuntibhoja",
        "words": [
          {
            "sanskrit": "पुरुजित्",
            "transliteration": "purujit",
            "meaning": "Purujit"
          },
          {
            "sanskrit": "कुन्तिभोजः च",
            "transliteration": "kuntibhojaḥ ca",
            "meaning": "and Kuntibhoja"
          }
        ]
      },
      {
        "num": "Fourth",
        "sanskrit": "शैब्यश्च नरपुङ्गवः",
        "gist": "And Shaibya, foremost among men",
        "words": [
          {
            "sanskrit": "शैब्यः च",
            "transliteration": "śaibyaḥ ca",
            "meaning": "and Shaibya"
          },
          {
            "sanskrit": "नर-पुङ्गवः",
            "transliteration": "nara-puṅgavaḥ",
            "meaning": "the finest among men"
          }
        ]
      }
    ],
    "meaningLead": "It takes honesty to speak of the quality of those who stand against us. It takes wisdom to learn from it.",
    "meaningParagraphs": [
      "The list grows longer. Dhrishtaketu ruled the Chedi country. Chekitana was a warrior of the Vrishnis. The king of Kashi governed one of the most ancient and honoured cities of Bharata. Purujit and Kuntibhoja were linked to the house in which Kunti, the mother of the elder Pandavas, was raised. Shaibya was a king of the Shibi people.",
      "Duryodhana does not merely name them. He describes the king of Kashi as valiant and Shaibya as the finest among men. Whatever his motive, he cannot deny their quality. Excellence remains excellence even when it appears on the other side. A person who can see only faults in an opponent has lost the ability to judge, and soon loses the ability to prepare.",
      "Yet there is a difference between noticing virtue and honouring it. Duryodhana speaks of these warriors as threats to be measured. A more settled heart can go one step further and feel respect. It can say, this person opposes my position today, and still has qualities I would be glad to possess. Such respect does not require us to give up what we believe is right. It only keeps bitterness from deciding for us.",
      "The names also remind us that no great struggle is carried by one hero. Arjuna and Bhima are remembered first, but around them stand many who gave their loyalty, their kingdoms and their lives. In our own days there are people like this: those who work without being the centre of the story. A teacher in a small school, a nurse on a night shift, a relative who quietly keeps a household running. Remembering them is a form of gratitude.",
      "As this first set of verses closes, we have not yet heard a single word of Krishna's teaching. We have seen a partial father and an anxious son. The Gita is patient. It lets us understand the illness of the mind before it offers the medicine."
    ],
    "inYourDay": [
      {
        "tag": "Work",
        "title": "Praising a competitor",
        "text": "Someone from a rival group does excellent work. Say so plainly and ask what made it good. Your respect costs nothing, and your learning grows."
      },
      {
        "tag": "Home",
        "title": "The unnoticed helper",
        "text": "Think of the person whose effort keeps your day running and who is rarely mentioned. Thank them today by name, and say what exactly you value."
      }
    ],
    "pausePrompt": "Pause. Whose good quality have you found difficult to admit, and what could you learn from it?",
    "echoes": [
      {
        "source": "Bhagavad Gita · 10.41",
        "sanskrit": "यद्यद्विभूतिमत्सत्त्वं श्रीमदूर्जितमेव वा",
        "meaning": "Whatever is glorious, beautiful or powerful should be understood as arising from just a spark of the divine splendour."
      },
      {
        "source": "Rig Veda · 10.191.2",
        "sanskrit": "सं गच्छध्वं सं वदध्वं सं वो मनांसि जानताम्",
        "meaning": "Walk together, speak together and let your minds come to a shared understanding. A beautiful call to unity."
      },
      {
        "source": "Bhagavad Gita · 3.21",
        "sanskrit": "यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः",
        "meaning": "Whatever a respected person does, others follow. Those regarded as the best carry a responsibility for the example they set."
      }
    ],
    "faqs": [
      {
        "question": "Are Purujit and Kuntibhoja one person or two?",
        "answer": "Most translations treat them as two names, as we do here. Some readers take Kuntibhoja as a family title connected with Purujit. Both readings link the name with the household that brought up Kunti."
      },
      {
        "question": "What does nara-pungava mean?",
        "answer": "Pungava literally refers to a bull, which in classical Sanskrit is used to mean the foremost or most excellent. Nara-pungava therefore means the finest or most eminent among men."
      },
      {
        "question": "Do these names have a spiritual meaning?",
        "answer": "Some teachers offer symbolic readings of the warriors as inner qualities. These can be helpful for contemplation, but they are interpretations. The plain meaning of the verse is a naming of kings and fighters present on the field."
      }
    ],
    "prevLink": {
      "label": "← Gita 1.4",
      "href": "/bhagavad-gita/chapter-1/sloka-4"
    },
    "nextLink": {
      "label": "Gita 1.6 →",
      "href": "/bhagavad-gita/chapter-1/sloka-6"
    },
    "chapterHubLink": {
      "label": "All of Chapter 1",
      "href": "/bhagavad-gita/chapter-1"
    },
    "relatedRefs": [
      {
        "label": "every excellence is a divine spark (Gita 10.41)",
        "href": "/bhagavad-gita/chapter-10/sloka-41"
      },
      {
        "label": "others follow the example of the great (Gita 3.21)",
        "href": "/bhagavad-gita/chapter-3/sloka-21"
      }
    ],
    "wordCount": 668
  },
  {
    "id": "BG 2.47",
    "chapter": 2,
    "slokaNumber": 47,
    "slug": "sloka-47",
    "urlPath": "/bhagavad-gita/chapter-2/sloka-47",
    "metaTitle": "Bhagavad Gita 2.47 Meaning: Karmanye Vadhikaraste | Project Pranava",
    "metaDescription": "Read Bhagavad Gita 2.47 (Karmanye Vadhikaraste) with Sanskrit, IAST transliteration, four-quarter word meanings, practical examples and FAQs.",
    "keywords": [
      "bhagavad gita 2.47",
      "karmanye vadhikaraste meaning",
      "nishkama karma yoga"
    ],
    "chapterTitle": "Sankhya Yoga",
    "speaker": "श्रीभगवानुवाच",
    "sanskrit": "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥ २-४७ ॥",
    "transliteration": "karmaṇy evādhikāras te mā phaleṣu kadācana\nmā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi",
    "heading": "Your right is to action alone, never to its fruits",
    "translation": "You have a right to action alone, never to its fruits at any time. Never let the reward of action be your driving motive, and never let yourself fall into attachment to inaction.",
    "translationSource": "ProjectPranava Editorial Translation",
    "sceneContext": "Sri Krishna to Arjuna, on the field of Kurukshetra, as he turns Arjuna from paralysis toward Nishkama Karma Yoga.",
    "padas": [
      {
        "num": "First",
        "sanskrit": "कर्मण्येवाधिकारस्ते",
        "gist": "Your right is to action",
        "words": [
          {
            "sanskrit": "कर्मणि",
            "transliteration": "karmaṇi",
            "meaning": "in action, in your prescribed duty"
          },
          {
            "sanskrit": "एव",
            "transliteration": "eva",
            "meaning": "only"
          },
          {
            "sanskrit": "अधिकारः",
            "transliteration": "adhikāraḥ",
            "meaning": "right, responsibility"
          },
          {
            "sanskrit": "ते",
            "transliteration": "te",
            "meaning": "your"
          }
        ]
      },
      {
        "num": "Second",
        "sanskrit": "मा फलेषु कदाचन",
        "gist": "Never to its fruits",
        "words": [
          {
            "sanskrit": "मा",
            "transliteration": "mā",
            "meaning": "never"
          },
          {
            "sanskrit": "फलेषु",
            "transliteration": "phaleṣu",
            "meaning": "in the fruits, the outcomes"
          },
          {
            "sanskrit": "कदाचन",
            "transliteration": "kadācana",
            "meaning": "at any time"
          }
        ]
      },
      {
        "num": "Third",
        "sanskrit": "मा कर्मफलहेतुर्भूः",
        "gist": "Don’t let reward be your motive",
        "words": [
          {
            "sanskrit": "मा",
            "transliteration": "mā",
            "meaning": "do not"
          },
          {
            "sanskrit": "कर्मफलहेतुः",
            "transliteration": "karma-phala-hetuḥ",
            "meaning": "one driven by the results of action"
          },
          {
            "sanskrit": "भूः",
            "transliteration": "bhūḥ",
            "meaning": "become"
          }
        ]
      },
      {
        "num": "Fourth",
        "sanskrit": "मा ते सङ्गोऽस्त्वकर्मणि",
        "gist": "Nor cling to inaction",
        "words": [
          {
            "sanskrit": "मा",
            "transliteration": "mā",
            "meaning": "nor"
          },
          {
            "sanskrit": "ते",
            "transliteration": "te",
            "meaning": "your"
          },
          {
            "sanskrit": "सङ्गः अस्तु",
            "transliteration": "saṅgaḥ astu",
            "meaning": "let there be attachment"
          },
          {
            "sanskrit": "अकर्मणि",
            "transliteration": "akarmaṇi",
            "meaning": "to inaction"
          }
        ]
      }
    ],
    "meaningLead": "Most anxiety does not come from effort. It comes from trying to control what sits outside our control.",
    "meaningParagraphs": [
      "Krishna draws a crisp boundary around our true jurisdiction (adhikara). Effort, intention, integrity and presence belong to us. The final harvest depends on countless cosmic, social and temporal factors.",
      "He then adds two safeguards so the teaching is never misunderstood. Ma karma-phala-hetur bhur warns against working purely for applause, ego or reward, because anxiety about results breaks focus in the middle of action. Ma te sango ’stv akarmani shuts the door on laziness: letting go of worry over outcomes does not mean abandoning responsibility.",
      "When action is offered wholeheartedly, without watching the scoreboard, work itself becomes meditation. People who master this steadiness often do far better work, because their energy flows into the craft rather than into fear."
    ],
    "inYourDay": [
      {
        "tag": "Study",
        "title": "A student before a tough exam",
        "text": "Instead of lying awake asking “What if my rank isn’t high enough?”, give full sincerity to each chapter, practise mock problems and rest calmly. Leave difficulty and rankings out of the mind’s grip."
      },
      {
        "tag": "Work and family",
        "title": "Serving without waiting for praise",
        "text": "A doctor treats with skill and compassion, a parent guides a child patiently. Their peace stays whole whether appreciation comes today or years later."
      }
    ],
    "pausePrompt": "Pause. Recall one situation this week where this teaching could bring you steadiness.",
    "echoes": [
      {
        "source": "Isha Upanishad · Mantra 2",
        "sanskrit": "कुर्वन्नेवेह कर्माणि जिजीविषेच्छतं समाः",
        "meaning": "Live a full, active life of dharma while remaining unstained by clinging to results."
      },
      {
        "source": "Bhagavad Gita · 3.19",
        "sanskrit": "तस्मादसक्तः सततं कार्यं कर्म समाचर",
        "meaning": "Keep performing your necessary duty without selfish attachment."
      },
      {
        "source": "Mahabharata · Shanti Parva 12.174",
        "sanskrit": "",
        "meaning": "Action done with equanimity frees the mind from the fever of expectation, echoing Bhishma’s counsel to Yudhishthira on steady duty."
      }
    ],
    "faqs": [
      {
        "question": "Does this mean we should not set goals or plan for success?",
        "answer": "No. Clear goals guide which action to take, and that is part of intelligent karma. The verse asks only that worry over the reward should not rule your peace or bend your ethics."
      },
      {
        "question": "If I do not care about fruits, won’t I lose motivation?",
        "answer": "The motive moves from the prize to the work and the duty behind it. You can still care about doing it well, which does not depend on how the result turns out."
      },
      {
        "question": "Why does Krishna warn against inaction at the end?",
        "answer": "So that “let go of the fruit” is not heard as “do nothing”. Arjuna was ready to put down his bow, and the last quarter closes that way out."
      }
    ],
    "prevLink": {
      "label": "← Gita 1.5",
      "href": "/bhagavad-gita/chapter-1/sloka-5"
    },
    "nextLink": null,
    "chapterHubLink": {
      "label": "All of Chapter 2",
      "href": "/bhagavad-gita/chapter-2"
    },
    "relatedRefs": [
      {
        "label": "the opening question at Kurukshetra (Gita 1.1)",
        "href": "/bhagavad-gita/chapter-1/sloka-1"
      },
      {
        "label": "Arjuna Vishada Yoga (Chapter 1)",
        "href": "/bhagavad-gita/chapter-1"
      }
    ],
    "wordCount": 680
  }
];

export const PUBLISHED_SLOKA_PATHS = new Set(SLOKAS.map((s) => s.urlPath));

export function getSloka(chapterSlug: string, slokaSlug: string): SlokaEntry | undefined {
  const chMatch = /^chapter-(\d+)$/.exec(chapterSlug);
  if (!chMatch) return undefined;
  const chapter = Number(chMatch[1]);
  return SLOKAS.find((s) => s.chapter === chapter && s.slug === slokaSlug);
}

export function getSlokasByChapter(chapter: number): SlokaEntry[] {
  return SLOKAS.filter((s) => s.chapter === chapter).sort(
    (a, b) => a.slokaNumber - b.slokaNumber
  );
}
