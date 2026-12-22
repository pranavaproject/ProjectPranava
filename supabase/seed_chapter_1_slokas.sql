-- Seed: Bhagavad Gita Chapter 1 (Slokas 1.1 - 1.47)
-- Source: Data/ProjectPranava_Gita_Chapter_1_Slokas_1-47.xlsx
-- Status imported as 'review' (matching Excel 'Draft - review').
-- Idempotent: re-running updates existing rows on conflict.

begin;

insert into public.books (slug, title, intro, status)
values (
  'bhagavad-gita',
  'Shrimad Bhagavad Gita',
  '700 verses across 18 chapters spoken between Sri Krishna and Arjuna at Kurukshetra.',
  'published'
)
on conflict (slug) do update set
  title = excluded.title,
  intro = excluded.intro;

insert into public.chapters (book_id, number, title, sanskrit_title, english_subtitle, intro, sloka_count, status)
values (
  (select id from public.books where slug = 'bhagavad-gita'),
  1,
  'Arjuna Vishada Yoga',
  'अर्जुनविषादयोगः',
  'The Yoga of Arjuna''s Dejection',
  'Standing between two armies at Kurukshetra, Arjuna is overwhelmed by grief and moral confusion. His crisis opens the door to Krishna''s teaching.',
  47,
  'published'
)
on conflict (book_id, number) do update set
  title = excluded.title,
  sanskrit_title = excluded.sanskrit_title,
  english_subtitle = excluded.english_subtitle,
  intro = excluded.intro,
  sloka_count = excluded.sloka_count;

-- BG 1.1 (sloka-1)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  1,
  'BG 1.1',
  'sloka-1',
  '/bhagavad-gita/chapter-1/sloka-1',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 1',
  'धृतराष्ट्र उवाच',
  'धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः ।
मामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ॥ १-१ ॥',
  'dharma-kṣetre kuru-kṣetre samavetā yuyutsavaḥ
māmakāḥ pāṇḍavāś caiva kim akurvata sañjaya',
  'The question that opens the Gita',
  'Dhritarashtra said: Gathered on the field of dharma, the field of the Kurus, eager for battle, what did my sons and the sons of Pandu do, O Sanjaya?',
  'ProjectPranava Editorial Translation',
  'King Dhritarashtra, blind from birth, asks Sanjaya, who has been granted divine sight by the sage Vyasa, to tell him what is happening at Kurukshetra.',
  'The Gita does not begin with an answer. It begins with a worried father asking a question he is almost afraid to hear answered.',
  'The Gita does not begin with an answer. It begins with a worried father asking a question he is almost afraid to hear answered.

The first voice we hear in the Bhagavad Gita is not Krishna''s. It belongs to Dhritarashtra, a king who cannot see the battlefield with his eyes and, in many ways, has refused to see it with his judgement. For years he watched injustice grow inside his own house. He knew the game of dice was wrong. He knew his nephews had been denied what was theirs. Yet affection for his son kept him silent again and again.

Notice the first word he uses for the place: dharma-kshetra, the field of dharma. Kurukshetra was already honoured as sacred ground, where sacrifices and austerities had been performed. A thoughtful reader can sense the unease behind the word. Would the holiness of the land change the hearts of those standing on it? Would his sons hesitate? Would righteousness itself tilt the outcome against them?

Then comes the word that reveals the root of the whole conflict: mamakah, meaning mine. Duryodhana and his brothers are mine. The Pandavas are the sons of Pandu. These young men grew up under his protection, and Pandu was his own younger brother, yet in a single breath the king draws a line through his family. Long before any arrow is released, the division has already happened inside one mind.

This is why the verse speaks far beyond its moment in history. Each of us has a Kurukshetra, a place where choices must be made and where what is right stands facing what we are attached to. The trouble usually begins with the same small word. My side, my child, my opinion, my loss. When the sense of mine grows too strong, fairness quietly leaves the room.

The Gita will spend eighteen chapters healing confusion. It opens by showing us where confusion is born, so that we can recognise it in ourselves before we look for it in others.',
  '["The first voice we hear in the Bhagavad Gita is not Krishna''s. It belongs to Dhritarashtra, a king who cannot see the battlefield with his eyes and, in many ways, has refused to see it with his judgement. For years he watched injustice grow inside his own house. He knew the game of dice was wrong. He knew his nephews had been denied what was theirs. Yet affection for his son kept him silent again and again.","Notice the first word he uses for the place: dharma-kshetra, the field of dharma. Kurukshetra was already honoured as sacred ground, where sacrifices and austerities had been performed. A thoughtful reader can sense the unease behind the word. Would the holiness of the land change the hearts of those standing on it? Would his sons hesitate? Would righteousness itself tilt the outcome against them?","Then comes the word that reveals the root of the whole conflict: mamakah, meaning mine. Duryodhana and his brothers are mine. The Pandavas are the sons of Pandu. These young men grew up under his protection, and Pandu was his own younger brother, yet in a single breath the king draws a line through his family. Long before any arrow is released, the division has already happened inside one mind.","This is why the verse speaks far beyond its moment in history. Each of us has a Kurukshetra, a place where choices must be made and where what is right stands facing what we are attached to. The trouble usually begins with the same small word. My side, my child, my opinion, my loss. When the sense of mine grows too strong, fairness quietly leaves the room.","The Gita will spend eighteen chapters healing confusion. It opens by showing us where confusion is born, so that we can recognise it in ourselves before we look for it in others."]'::jsonb,
  '[{"num":"First","sanskrit":"धर्मक्षेत्रे कुरुक्षेत्रे","gist":"On the field of dharma, at Kurukshetra","words":[{"sanskrit":"धर्मक्षेत्रे","transliteration":"dharma-kṣetre","meaning":"on the field of dharma"},{"sanskrit":"कुरुक्षेत्रे","transliteration":"kuru-kṣetre","meaning":"at Kurukshetra, the field of the Kurus"}]},{"num":"Second","sanskrit":"समवेता युयुत्सवः","gist":"Assembled and eager to fight","words":[{"sanskrit":"समवेताः","transliteration":"samavetāḥ","meaning":"assembled together"},{"sanskrit":"युयुत्सवः","transliteration":"yuyutsavaḥ","meaning":"wishing to fight"}]},{"num":"Third","sanskrit":"मामकाः पाण्डवाश्चैव","gist":"Mine, and the sons of Pandu","words":[{"sanskrit":"मामकाः","transliteration":"māmakāḥ","meaning":"those who are mine"},{"sanskrit":"पाण्डवाः","transliteration":"pāṇḍavāḥ","meaning":"the sons of Pandu"},{"sanskrit":"च एव","transliteration":"ca eva","meaning":"and also"}]},{"num":"Fourth","sanskrit":"किमकुर्वत सञ्जय","gist":"What did they do, Sanjaya?","words":[{"sanskrit":"किम्","transliteration":"kim","meaning":"what"},{"sanskrit":"अकुर्वत","transliteration":"akurvata","meaning":"did they do"},{"sanskrit":"सञ्जय","transliteration":"sañjaya","meaning":"O Sanjaya"}]}]'::jsonb,
  '[{"word":"धर्मक्षेत्रे","iast":"dharma-kṣetre","meaning":"on the field of dharma"},{"word":"कुरुक्षेत्रे","iast":"kuru-kṣetre","meaning":"at Kurukshetra, the field of the Kurus"},{"word":"समवेताः","iast":"samavetāḥ","meaning":"assembled together"},{"word":"युयुत्सवः","iast":"yuyutsavaḥ","meaning":"wishing to fight"},{"word":"मामकाः","iast":"māmakāḥ","meaning":"those who are mine"},{"word":"पाण्डवाः","iast":"pāṇḍavāḥ","meaning":"the sons of Pandu"},{"word":"च एव","iast":"ca eva","meaning":"and also"},{"word":"किम्","iast":"kim","meaning":"what"},{"word":"अकुर्वत","iast":"akurvata","meaning":"did they do"},{"word":"सञ्जय","iast":"sañjaya","meaning":"O Sanjaya"}]'::jsonb,
  '[{"label":"Family","title":"When two children disagree","body":"A parent hears of a quarrel and has already decided who is right, because one child is closer to the heart. Pause before judging. Ask each to speak, and weigh the act rather than the person who did it."},{"label":"Work","title":"My team and their team","body":"A manager defends every mistake made by their own team and notices every mistake made by another. Try one honest test: if the names were exchanged, would the judgement remain the same?"}]'::jsonb,
  'Pause. Where in your life are you dividing people into mine and theirs before hearing the whole truth?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Maha Upanishad · Chapter 6","sanskrit":"अयं निजः परो वेति गणना लघुचेतसाम्","meaning":"Counting one person as ours and another as a stranger is the habit of a narrow mind. The generous heart sees the whole earth as one family."},{"source":"Bhagavad Gita · 12.13","sanskrit":"निर्ममो निरहङ्कारः समदुःखसुखः क्षमी","meaning":"The devotee dear to the Lord is free from possessiveness and pride, steady in sorrow and joy, and ready to forgive."},{"source":"Jabala Upanishad · 1","sanskrit":"यदनु कुरुक्षेत्रं देवानां देवयजनम्","meaning":"Kurukshetra is remembered as a place of worship for the gods, which helps explain why it is called the field of dharma."}]'::jsonb,
  '[{"question":"Why is Kurukshetra called dharma-kshetra?","answer":"The region was revered as a place of sacrifice and spiritual practice long before the war. The name also carries an inner meaning that many teachers draw out: it is the ground where dharma is tested. Both the literal and the reflective readings can be held together."},{"question":"Why does the Gita begin with Dhritarashtra and not Krishna?","answer":"The Gita is part of the Bhishma Parva of the Mahabharata and is narrated by Sanjaya to the king. Beginning with his question shows the anxiety and partiality that surround the conflict, and prepares us to understand why clear guidance is needed."},{"question":"What is the one lesson to take from this first verse?","answer":"Watch the word mine. Love for our own people is natural and good. It becomes harmful when it stops us from being just to others, which is exactly the weakness that Dhritarashtra could not overcome."}]'::jsonb,
  null,
  '{"label":"Gita 1.2 →","href":"/bhagavad-gita/chapter-1/sloka-2"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"freedom from the sense of mine (Gita 12.13)","href":"/bhagavad-gita/chapter-12/sloka-13"},{"label":"your right is to action alone (Gita 2.47)","href":"/bhagavad-gita/chapter-2/sloka-47"}]'::jsonb,
  ARRAY['bhagavad gita 1.1', 'dharmakshetre kurukshetre meaning']::text[],
  726,
  'Bhagavad Gita 1.1 Meaning: Dharmakshetra Kurukshetra | Project Pranava',
  'Read Bhagavad Gita 1.1 with Sanskrit, transliteration, word meanings and a clear explanation of Dhritarashtra''s question and the danger of ''mine''.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.2 (sloka-2)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  2,
  'BG 1.2',
  'sloka-2',
  '/bhagavad-gita/chapter-1/sloka-2',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 2',
  'सञ्जय उवाच',
  'दृष्ट्वा तु पाण्डवानीकं व्यूढं दुर्योधनस्तदा ।
आचार्यमुपसङ्गम्य राजा वचनमब्रवीत् ॥ १-२ ॥',
  'dṛṣṭvā tu pāṇḍavānīkaṁ vyūḍhaṁ duryodhanas tadā
ācāryam upasaṅgamya rājā vacanam abravīt',
  'When Duryodhana saw what stood before him',
  'Sanjaya said: Seeing the army of the Pandavas drawn up in battle formation, King Duryodhana then went to his teacher and spoke these words.',
  'ProjectPranava Editorial Translation',
  'Sanjaya begins his account. Before any conch is sounded, Duryodhana looks across the field and walks to Drona, the master who taught the princes of both sides.',
  'What we do immediately after seeing a challenge often tells more about our state of mind than anything we say.',
  'What we do immediately after seeing a challenge often tells more about our state of mind than anything we say.

Sanjaya answers the king''s question by turning our eyes to Duryodhana. The prince had gathered the larger army. He had great warriors such as Bhishma, Drona and Karna on his side. On paper there was little reason to worry. Yet the moment he sees the Pandava forces standing in careful order, something moves inside him and he goes to find his teacher.

The word vyudham matters. The Pandava army was not a crowd. It was arranged with thought, each part supporting another. A smaller force that is disciplined and united can disturb a larger one, and Duryodhana seems to feel this at once.

Sanjaya calls him raja, the king. Dhritarashtra still held the throne, but the real direction of the kingdom had long passed into his son''s hands. A single title quietly shows who had been making the decisions that led here.

He then approaches the acharya. An acharya is one who teaches through conduct as well as words. Going to a teacher in a difficult hour is a fine instinct. The question is what we carry with us when we go. One person approaches in order to understand. Another approaches to be reassured, to press an argument, or to remind the elder of a duty. The verses that follow show that Duryodhana has come to speak, not to learn. Arjuna too will turn to a guide, and he will finally say that he is confused and ask to be taught. The contrast between these two approaches is one of the most instructive in the whole scripture.

There is no need to look down on Duryodhana for feeling unsettled. Anyone may feel it. His difficulty is that he cannot admit it, even to himself. Fear that is not acknowledged does not disappear. It changes its clothes and appears as sharpness, pride or hurried talk. Honest self-observation begins when we can say quietly, I am worried, and then ask what the worry is trying to show us.',
  '["Sanjaya answers the king''s question by turning our eyes to Duryodhana. The prince had gathered the larger army. He had great warriors such as Bhishma, Drona and Karna on his side. On paper there was little reason to worry. Yet the moment he sees the Pandava forces standing in careful order, something moves inside him and he goes to find his teacher.","The word vyudham matters. The Pandava army was not a crowd. It was arranged with thought, each part supporting another. A smaller force that is disciplined and united can disturb a larger one, and Duryodhana seems to feel this at once.","Sanjaya calls him raja, the king. Dhritarashtra still held the throne, but the real direction of the kingdom had long passed into his son''s hands. A single title quietly shows who had been making the decisions that led here.","He then approaches the acharya. An acharya is one who teaches through conduct as well as words. Going to a teacher in a difficult hour is a fine instinct. The question is what we carry with us when we go. One person approaches in order to understand. Another approaches to be reassured, to press an argument, or to remind the elder of a duty. The verses that follow show that Duryodhana has come to speak, not to learn. Arjuna too will turn to a guide, and he will finally say that he is confused and ask to be taught. The contrast between these two approaches is one of the most instructive in the whole scripture.","There is no need to look down on Duryodhana for feeling unsettled. Anyone may feel it. His difficulty is that he cannot admit it, even to himself. Fear that is not acknowledged does not disappear. It changes its clothes and appears as sharpness, pride or hurried talk. Honest self-observation begins when we can say quietly, I am worried, and then ask what the worry is trying to show us."]'::jsonb,
  '[{"num":"First","sanskrit":"दृष्ट्वा तु पाण्डवानीकं","gist":"But seeing the Pandava army","words":[{"sanskrit":"दृष्ट्वा","transliteration":"dṛṣṭvā","meaning":"having seen"},{"sanskrit":"तु","transliteration":"tu","meaning":"but, indeed"},{"sanskrit":"पाण्डव-अनीकम्","transliteration":"pāṇḍava-anīkam","meaning":"the army of the Pandavas"}]},{"num":"Second","sanskrit":"व्यूढं दुर्योधनस्तदा","gist":"Arrayed, Duryodhana then","words":[{"sanskrit":"व्यूढम्","transliteration":"vyūḍham","meaning":"arranged in formation"},{"sanskrit":"दुर्योधनः","transliteration":"duryodhanaḥ","meaning":"Duryodhana"},{"sanskrit":"तदा","transliteration":"tadā","meaning":"then, at that time"}]},{"num":"Third","sanskrit":"आचार्यमुपसङ्गम्य","gist":"Approaching the teacher","words":[{"sanskrit":"आचार्यम्","transliteration":"ācāryam","meaning":"the teacher, Drona"},{"sanskrit":"उपसङ्गम्य","transliteration":"upasaṅgamya","meaning":"having approached"}]},{"num":"Fourth","sanskrit":"राजा वचनमब्रवीत्","gist":"The king spoke these words","words":[{"sanskrit":"राजा","transliteration":"rājā","meaning":"the king"},{"sanskrit":"वचनम्","transliteration":"vacanam","meaning":"words"},{"sanskrit":"अब्रवीत्","transliteration":"abravīt","meaning":"spoke"}]}]'::jsonb,
  '[{"word":"दृष्ट्वा","iast":"dṛṣṭvā","meaning":"having seen"},{"word":"तु","iast":"tu","meaning":"but, indeed"},{"word":"पाण्डव-अनीकम्","iast":"pāṇḍava-anīkam","meaning":"the army of the Pandavas"},{"word":"व्यूढम्","iast":"vyūḍham","meaning":"arranged in formation"},{"word":"दुर्योधनः","iast":"duryodhanaḥ","meaning":"Duryodhana"},{"word":"तदा","iast":"tadā","meaning":"then, at that time"},{"word":"आचार्यम्","iast":"ācāryam","meaning":"the teacher, Drona"},{"word":"उपसङ्गम्य","iast":"upasaṅgamya","meaning":"having approached"},{"word":"राजा","iast":"rājā","meaning":"the king"},{"word":"वचनम्","iast":"vacanam","meaning":"words"},{"word":"अब्रवीत्","iast":"abravīt","meaning":"spoke"}]'::jsonb,
  '[{"label":"Study","title":"Seeing a strong classmate prepare","body":"A student feels confident until they see how well another has organised their notes. Instead of mocking the effort, admit the worry, learn from the method and return to your own preparation with a clearer plan."},{"label":"Work","title":"Before an important meeting","body":"You feel uneasy and rush to a senior only to hear that you are right. Try going with one real question instead. A question opens a door that a request for praise keeps closed."}]'::jsonb,
  'Pause. The last time you sought advice, did you want to understand or only to be agreed with?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Mundaka Upanishad · 1.2.12","sanskrit":"तद्विज्ञानार्थं स गुरुमेवाभिगच्छेत्","meaning":"To know the highest truth, the seeker should approach a teacher who is learned and firmly established in it, and come with humility."},{"source":"Bhagavad Gita · 4.34","sanskrit":"तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया","meaning":"Learn it through respect, sincere questioning and service. The wise who see the truth will then share their knowledge."},{"source":"Bhagavad Gita · 2.7","sanskrit":"पृच्छामि त्वां धर्मसम्मूढचेताः","meaning":"Arjuna openly says that his mind is confused about duty and asks Krishna to teach him. This is the posture of a true learner."}]'::jsonb,
  '[{"question":"Who is the acharya mentioned in this verse?","answer":"He is Drona, the great teacher of arms who trained both the Kauravas and the Pandavas. In this war he stands with the Kauravas, while remaining the guru of many warriors facing him from the other side."},{"question":"Why is Duryodhana called king when Dhritarashtra is alive?","answer":"Sanjaya uses the title for the prince who is leading the Kaurava side and who held real influence over the kingdom. It reflects his position on this field, and it also hints at how far the old king had given way to him."},{"question":"Was Duryodhana afraid?","answer":"The verse does not state it directly. His movement towards Drona and the pointed words that follow have led many readers to sense anxiety beneath his confidence. We may hold that as a thoughtful reading rather than a stated fact."}]'::jsonb,
  '{"label":"← Gita 1.1","href":"/bhagavad-gita/chapter-1/sloka-1"}'::jsonb,
  '{"label":"Gita 1.3 →","href":"/bhagavad-gita/chapter-1/sloka-3"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"learning with humility and questions (Gita 4.34)","href":"/bhagavad-gita/chapter-4/sloka-34"},{"label":"Arjuna asks to be taught (Gita 2.7)","href":"/bhagavad-gita/chapter-2/sloka-7"}]'::jsonb,
  ARRAY['bhagavad gita 1.2', 'duryodhana drona sloka meaning']::text[],
  721,
  'Bhagavad Gita 1.2 Meaning: Duryodhana Approaches Drona | Project Pranava',
  'Understand Bhagavad Gita 1.2 with Sanskrit, word meanings and insight into why Duryodhana went to Drona after seeing the Pandava army.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.3 (sloka-3)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  3,
  'BG 1.3',
  'sloka-3',
  '/bhagavad-gita/chapter-1/sloka-3',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 3',
  'दुर्योधन उवाच (within Sanjaya''s narration)',
  'पश्यैतां पाण्डुपुत्राणामाचार्य महतीं चमूम् ।
व्यूढां द्रुपदपुत्रेण तव शिष्येण धीमता ॥ १-३ ॥',
  'paśyaitāṁ pāṇḍu-putrāṇām ācārya mahatīṁ camūm
vyūḍhāṁ drupada-putreṇa tava śiṣyeṇa dhīmatā',
  'A reminder with a sharp edge',
  'Behold, O teacher, this mighty army of the sons of Pandu, drawn up by the son of Drupada, your own intelligent disciple.',
  'ProjectPranava Editorial Translation',
  'Duryodhana now speaks to Drona. He points to the Pandava army and reminds him that its commander, Dhrishtadyumna, once learnt from Drona himself.',
  'Words can be polite on the surface and still carry a thorn. This verse teaches us to listen to what lies underneath.',
  'Words can be polite on the surface and still carry a thorn. This verse teaches us to listen to what lies underneath.

Duryodhana begins respectfully enough. He addresses Drona as acharya and asks him to look at the army opposite. But he chooses his next words with care. He does not name the commander as Dhrishtadyumna. He calls him the son of Drupada, and then your own intelligent disciple.

Both phrases reach into Drona''s past. Drupada and Drona had been friends as students. Later Drupada, now a king, slighted that friendship, and Drona answered the insult by having his pupils defeat him. Drupada then sought a son who would bring about Drona''s end, and Dhrishtadyumna was born for that purpose. Knowing this, Drona still accepted the young man and taught him the science of arms.

So Duryodhana''s sentence says several things at once. Your old rival''s son leads them. You trained him yourself. See what your generosity has produced. He is trying to stir his teacher so that Drona will fight without hesitation, because he fears that affection for the Pandavas may soften him.

Here the Gita shows a very human habit. When we are anxious about someone''s loyalty, we are tempted to prod an old wound. It can produce quick action, but it rarely produces clear action. A mind that has been provoked sees less than a calm one.

Drona''s side of the story deserves attention too. A teacher gave knowledge to a student even though that student''s birth was linked to his own death. Whatever else one may say about him, he did not withhold learning from fear. That is a demanding ideal for anyone who guides others.

For the seeker, the verse offers two practices. When speaking, ask whether you are informing the other person or trying to inflame them. When listening, notice when someone is pressing an old hurt, and give yourself a little time before you respond. That small gap protects your judgement.',
  '["Duryodhana begins respectfully enough. He addresses Drona as acharya and asks him to look at the army opposite. But he chooses his next words with care. He does not name the commander as Dhrishtadyumna. He calls him the son of Drupada, and then your own intelligent disciple.","Both phrases reach into Drona''s past. Drupada and Drona had been friends as students. Later Drupada, now a king, slighted that friendship, and Drona answered the insult by having his pupils defeat him. Drupada then sought a son who would bring about Drona''s end, and Dhrishtadyumna was born for that purpose. Knowing this, Drona still accepted the young man and taught him the science of arms.","So Duryodhana''s sentence says several things at once. Your old rival''s son leads them. You trained him yourself. See what your generosity has produced. He is trying to stir his teacher so that Drona will fight without hesitation, because he fears that affection for the Pandavas may soften him.","Here the Gita shows a very human habit. When we are anxious about someone''s loyalty, we are tempted to prod an old wound. It can produce quick action, but it rarely produces clear action. A mind that has been provoked sees less than a calm one.","Drona''s side of the story deserves attention too. A teacher gave knowledge to a student even though that student''s birth was linked to his own death. Whatever else one may say about him, he did not withhold learning from fear. That is a demanding ideal for anyone who guides others.","For the seeker, the verse offers two practices. When speaking, ask whether you are informing the other person or trying to inflame them. When listening, notice when someone is pressing an old hurt, and give yourself a little time before you respond. That small gap protects your judgement."]'::jsonb,
  '[{"num":"First","sanskrit":"पश्यैतां पाण्डुपुत्राणाम्","gist":"See this, of the sons of Pandu","words":[{"sanskrit":"पश्य","transliteration":"paśya","meaning":"behold"},{"sanskrit":"एताम्","transliteration":"etām","meaning":"this"},{"sanskrit":"पाण्डु-पुत्राणाम्","transliteration":"pāṇḍu-putrāṇām","meaning":"of the sons of Pandu"}]},{"num":"Second","sanskrit":"आचार्य महतीं चमूम्","gist":"O teacher, the great army","words":[{"sanskrit":"आचार्य","transliteration":"ācārya","meaning":"O teacher"},{"sanskrit":"महतीम्","transliteration":"mahatīm","meaning":"great, mighty"},{"sanskrit":"चमूम्","transliteration":"camūm","meaning":"army"}]},{"num":"Third","sanskrit":"व्यूढां द्रुपदपुत्रेण","gist":"Arrayed by Drupada''s son","words":[{"sanskrit":"व्यूढाम्","transliteration":"vyūḍhām","meaning":"arranged in formation"},{"sanskrit":"द्रुपद-पुत्रेण","transliteration":"drupada-putreṇa","meaning":"by the son of Drupada"}]},{"num":"Fourth","sanskrit":"तव शिष्येण धीमता","gist":"Your own gifted disciple","words":[{"sanskrit":"तव","transliteration":"tava","meaning":"your"},{"sanskrit":"शिष्येण","transliteration":"śiṣyeṇa","meaning":"by the disciple"},{"sanskrit":"धीमता","transliteration":"dhīmatā","meaning":"intelligent"}]}]'::jsonb,
  '[{"word":"पश्य","iast":"paśya","meaning":"behold"},{"word":"एताम्","iast":"etām","meaning":"this"},{"word":"पाण्डु-पुत्राणाम्","iast":"pāṇḍu-putrāṇām","meaning":"of the sons of Pandu"},{"word":"आचार्य","iast":"ācārya","meaning":"O teacher"},{"word":"महतीम्","iast":"mahatīm","meaning":"great, mighty"},{"word":"चमूम्","iast":"camūm","meaning":"army"},{"word":"व्यूढाम्","iast":"vyūḍhām","meaning":"arranged in formation"},{"word":"द्रुपद-पुत्रेण","iast":"drupada-putreṇa","meaning":"by the son of Drupada"},{"word":"तव","iast":"tava","meaning":"your"},{"word":"शिष्येण","iast":"śiṣyeṇa","meaning":"by the disciple"},{"word":"धीमता","iast":"dhīmatā","meaning":"intelligent"}]'::jsonb,
  '[{"label":"Work","title":"The pointed reminder","body":"A colleague says, your favourite trainee is now competing with you. The words are meant to sting. Take a breath, separate the fact from the tone, and respond only to the fact."},{"label":"Family","title":"Bringing up the past","body":"In an argument it is easy to say, remember what they once did to you. Before saying it, ask whether it will help the person decide well or only make them angry."}]'::jsonb,
  'Pause. Think of a recent sentence you spoke. Was it meant to explain, or to provoke?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Taittiriya Upanishad · Peace Mantra","sanskrit":"सह नाववतु सह नौ भुनक्तु","meaning":"Teacher and student pray to be protected and nourished together, and never to hold hostility towards one another."},{"source":"Bhagavad Gita · 17.15","sanskrit":"अनुद्वेगकरं वाक्यं सत्यं प्रियहितं च यत्","meaning":"Discipline of speech means words that do not agitate, that are truthful, kind and beneficial, along with regular sacred study."},{"source":"Bhagavad Gita · 2.63","sanskrit":"क्रोधाद्भवति सम्मोहः सम्मोहात्स्मृतिविभ्रमः","meaning":"From anger comes delusion and from delusion the loss of memory. A provoked mind forgets what it already knows."}]'::jsonb,
  '[{"question":"Who arranged the Pandava army?","answer":"Dhrishtadyumna, son of King Drupada and brother of Draupadi, served as the commander of the Pandava forces. This verse credits him with the battle formation that caught Duryodhana''s attention."},{"question":"Why would Drona teach someone destined to oppose him?","answer":"The Mahabharata presents Drona as accepting Dhrishtadyumna as a student although he knew of the circumstances of his birth. He regarded destiny as something that could not be avoided and did not refuse to teach."},{"question":"Is this verse about disrespect to the guru?","answer":"The address itself is respectful. The sharpness lies in the choice of reminders. It invites us to see that courtesy of language and goodwill of heart are not always the same thing."}]'::jsonb,
  '{"label":"← Gita 1.2","href":"/bhagavad-gita/chapter-1/sloka-2"}'::jsonb,
  '{"label":"Gita 1.4 →","href":"/bhagavad-gita/chapter-1/sloka-4"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"how anger clouds judgement (Gita 2.63)","href":"/bhagavad-gita/chapter-2/sloka-63"},{"label":"the discipline of speech (Gita 17.15)","href":"/bhagavad-gita/chapter-17/sloka-15"}]'::jsonb,
  ARRAY['bhagavad gita 1.3', 'pasyaitam pandu putranam meaning']::text[],
  656,
  'Bhagavad Gita 1.3 Meaning: Drupada''s Son and Drona | Project Pranava',
  'Bhagavad Gita 1.3 explained with Sanskrit and word meanings: why Duryodhana reminded Drona of Dhrishtadyumna, and what it teaches about speech.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.4 (sloka-4)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  4,
  'BG 1.4',
  'sloka-4',
  '/bhagavad-gita/chapter-1/sloka-4',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 4',
  'दुर्योधन उवाच (within Sanjaya''s narration)',
  'अत्र शूरा महेष्वासा भीमार्जुनसमा युधि ।
युयुधानो विराटश्च द्रुपदश्च महारथः ॥ १-४ ॥',
  'atra śūrā maheṣvāsā bhīmārjuna-samā yudhi
yuyudhāno virāṭaś ca drupadaś ca mahārathaḥ',
  'Counting the strength on the other side',
  'Here are heroes and great archers, equal in battle to Bhima and Arjuna: Yuyudhana, Virata and the great chariot warrior Drupada.',
  'ProjectPranava Editorial Translation',
  'Duryodhana continues speaking to Drona and starts naming the leading warriors of the Pandava army.',
  'A worried mind counts again and again what stands against it. A steady mind also remembers what it stands for.',
  'A worried mind counts again and again what stands against it. A steady mind also remembers what it stands for.

Duryodhana now begins a list. He tells Drona that the opposing army holds heroes and great bowmen who are a match for Bhima and Arjuna. These two names are his measure of danger. Bhima''s strength had troubled him since childhood, and Arjuna''s skill was known to everyone who had studied under Drona.

The first name is Yuyudhana, better known as Satyaki, a warrior of the Vrishni line and a devoted student of Arjuna. The second is Virata, king of Matsya, in whose court the Pandavas lived unrecognised during the last year of their exile. The third is Drupada, king of Panchala and father of Draupadi. Each name carries a relationship. One stands there out of discipleship, one out of friendship that grew during hardship, and one through the bond of family.

This is worth noticing. Duryodhana counts bows and chariots. Behind them are loyalties that were earned over many years. The Pandavas had lost their kingdom, their comfort and their home, yet they had not lost the goodwill of those who knew them well. Strength of this kind does not appear overnight, and it cannot easily be measured from across a field.

There is also wisdom in the way he looks at the situation. Seeing an opponent clearly is not weakness. Ignoring real difficulties would be foolish. The question is whether the assessment leads to calm preparation or to restless comparison. When every glance outward increases agitation, we have stopped studying the problem and started feeding the fear.

A seeker can use this verse as a mirror. Make your list if you must: the hurdles, the competitors, the risks. Then make a second list of what is sound in your own conduct and who has trusted you. Finally ask the deeper question that Duryodhana did not ask. Is my cause right? Courage that rests on a just purpose is steadier than confidence that rests only on numbers.',
  '["Duryodhana now begins a list. He tells Drona that the opposing army holds heroes and great bowmen who are a match for Bhima and Arjuna. These two names are his measure of danger. Bhima''s strength had troubled him since childhood, and Arjuna''s skill was known to everyone who had studied under Drona.","The first name is Yuyudhana, better known as Satyaki, a warrior of the Vrishni line and a devoted student of Arjuna. The second is Virata, king of Matsya, in whose court the Pandavas lived unrecognised during the last year of their exile. The third is Drupada, king of Panchala and father of Draupadi. Each name carries a relationship. One stands there out of discipleship, one out of friendship that grew during hardship, and one through the bond of family.","This is worth noticing. Duryodhana counts bows and chariots. Behind them are loyalties that were earned over many years. The Pandavas had lost their kingdom, their comfort and their home, yet they had not lost the goodwill of those who knew them well. Strength of this kind does not appear overnight, and it cannot easily be measured from across a field.","There is also wisdom in the way he looks at the situation. Seeing an opponent clearly is not weakness. Ignoring real difficulties would be foolish. The question is whether the assessment leads to calm preparation or to restless comparison. When every glance outward increases agitation, we have stopped studying the problem and started feeding the fear.","A seeker can use this verse as a mirror. Make your list if you must: the hurdles, the competitors, the risks. Then make a second list of what is sound in your own conduct and who has trusted you. Finally ask the deeper question that Duryodhana did not ask. Is my cause right? Courage that rests on a just purpose is steadier than confidence that rests only on numbers."]'::jsonb,
  '[{"num":"First","sanskrit":"अत्र शूरा महेष्वासा","gist":"Here are heroes and mighty archers","words":[{"sanskrit":"अत्र","transliteration":"atra","meaning":"here"},{"sanskrit":"शूराः","transliteration":"śūrāḥ","meaning":"heroes"},{"sanskrit":"महा-इष्वासाः","transliteration":"mahā-iṣvāsāḥ","meaning":"great bowmen"}]},{"num":"Second","sanskrit":"भीमार्जुनसमा युधि","gist":"Equal to Bhima and Arjuna in battle","words":[{"sanskrit":"भीम-अर्जुन-समाः","transliteration":"bhīma-arjuna-samāḥ","meaning":"equal to Bhima and Arjuna"},{"sanskrit":"युधि","transliteration":"yudhi","meaning":"in battle"}]},{"num":"Third","sanskrit":"युयुधानो विराटश्च","gist":"Yuyudhana and Virata","words":[{"sanskrit":"युयुधानः","transliteration":"yuyudhānaḥ","meaning":"Yuyudhana, also called Satyaki"},{"sanskrit":"विराटः च","transliteration":"virāṭaḥ ca","meaning":"and Virata"}]},{"num":"Fourth","sanskrit":"द्रुपदश्च महारथः","gist":"And Drupada, the great chariot warrior","words":[{"sanskrit":"द्रुपदः च","transliteration":"drupadaḥ ca","meaning":"and Drupada"},{"sanskrit":"महारथः","transliteration":"mahārathaḥ","meaning":"great chariot warrior"}]}]'::jsonb,
  '[{"word":"अत्र","iast":"atra","meaning":"here"},{"word":"शूराः","iast":"śūrāḥ","meaning":"heroes"},{"word":"महा-इष्वासाः","iast":"mahā-iṣvāsāḥ","meaning":"great bowmen"},{"word":"भीम-अर्जुन-समाः","iast":"bhīma-arjuna-samāḥ","meaning":"equal to Bhima and Arjuna"},{"word":"युधि","iast":"yudhi","meaning":"in battle"},{"word":"युयुधानः","iast":"yuyudhānaḥ","meaning":"Yuyudhana, also called Satyaki"},{"word":"विराटः च","iast":"virāṭaḥ ca","meaning":"and Virata"},{"word":"द्रुपदः च","iast":"drupadaḥ ca","meaning":"and Drupada"},{"word":"महारथः","iast":"mahārathaḥ","meaning":"great chariot warrior"}]'::jsonb,
  '[{"label":"Career","title":"Preparing for a selection","body":"You keep checking how qualified the other applicants are. Note their strengths once, use them to find your gaps, and then give your hours to closing those gaps."},{"label":"Life","title":"Who stands with you","body":"In a hard season, remember the friend who stayed when there was nothing to gain. Be that person for someone else, because such trust is built in ordinary days."}]'::jsonb,
  'Pause. Name one strength you have earned through honest conduct that no comparison can remove.',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Mundaka Upanishad · 3.2.4","sanskrit":"नायमात्मा बलहीनेन लभ्यः","meaning":"The Self is not attained by one who lacks strength. The teaching points to inner firmness, supported by attention and discipline."},{"source":"Bhagavad Gita · 7.11","sanskrit":"बलं बलवतां चाहं कामरागविवर्जितम्","meaning":"Krishna says that he is the strength of the strong when that strength is free from selfish desire and attachment."},{"source":"Bhagavad Gita · 18.78","sanskrit":"यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः","meaning":"Where there is Krishna, the master of yoga, and Arjuna with his bow, Sanjaya sees prosperity, victory and firm justice."}]'::jsonb,
  '[{"question":"What does maharatha mean?","answer":"It is a title for a chariot warrior of the highest ability, one able to face a very large number of fighters. In this verse it honours Drupada, and some readers apply it to the others named as well."},{"question":"Who is Yuyudhana?","answer":"Yuyudhana is the personal name of Satyaki, a Vrishni hero and kinsman of Krishna. He learnt archery from Arjuna and chose to fight on the side of the Pandavas."},{"question":"Why should a spiritual seeker read a list of warriors?","answer":"The names are part of a living history, and the way they are spoken reveals the speaker. Reading with attention shows us how a mind behaves under pressure, which is where the Gita''s teaching will soon be applied."}]'::jsonb,
  '{"label":"← Gita 1.3","href":"/bhagavad-gita/chapter-1/sloka-3"}'::jsonb,
  '{"label":"Gita 1.5 →","href":"/bhagavad-gita/chapter-1/sloka-5"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the nature of true strength (Gita 7.11)","href":"/bhagavad-gita/chapter-7/sloka-11"},{"label":"where victory and justice stand (Gita 18.78)","href":"/bhagavad-gita/chapter-18/sloka-78"}]'::jsonb,
  ARRAY['bhagavad gita 1.4', 'atra sura mahesvasa meaning']::text[],
  658,
  'Bhagavad Gita 1.4 Meaning: The Pandava Heroes | Project Pranava',
  'Bhagavad Gita 1.4 with Sanskrit, word meanings and the stories of Yuyudhana, Virata and Drupada, plus a lesson on strength and comparison.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.5 (sloka-5)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  5,
  'BG 1.5',
  'sloka-5',
  '/bhagavad-gita/chapter-1/sloka-5',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 5',
  'दुर्योधन उवाच (within Sanjaya''s narration)',
  'धृष्टकेतुश्चेकितानः काशिराजश्च वीर्यवान् ।
पुरुजित्कुन्तिभोजश्च शैब्यश्च नरपुङ्गवः ॥ १-५ ॥',
  'dhṛṣṭaketuś cekitānaḥ kāśirājaś ca vīryavān
purujit kuntibhojaś ca śaibyaś ca narapuṅgavaḥ',
  'Even an opponent''s greatness is real',
  'There are also Dhrishtaketu, Chekitana and the valiant king of Kashi, Purujit and Kuntibhoja, and Shaibya, the best among men.',
  'ProjectPranava Editorial Translation',
  'Duryodhana carries on with his account of the Pandava side, naming more kings and warriors to Drona.',
  'It takes honesty to speak of the quality of those who stand against us. It takes wisdom to learn from it.',
  'It takes honesty to speak of the quality of those who stand against us. It takes wisdom to learn from it.

The list grows longer. Dhrishtaketu ruled the Chedi country. Chekitana was a warrior of the Vrishnis. The king of Kashi governed one of the most ancient and honoured cities of Bharata. Purujit and Kuntibhoja were linked to the house in which Kunti, the mother of the elder Pandavas, was raised. Shaibya was a king of the Shibi people.

Duryodhana does not merely name them. He describes the king of Kashi as valiant and Shaibya as the finest among men. Whatever his motive, he cannot deny their quality. Excellence remains excellence even when it appears on the other side. A person who can see only faults in an opponent has lost the ability to judge, and soon loses the ability to prepare.

Yet there is a difference between noticing virtue and honouring it. Duryodhana speaks of these warriors as threats to be measured. A more settled heart can go one step further and feel respect. It can say, this person opposes my position today, and still has qualities I would be glad to possess. Such respect does not require us to give up what we believe is right. It only keeps bitterness from deciding for us.

The names also remind us that no great struggle is carried by one hero. Arjuna and Bhima are remembered first, but around them stand many who gave their loyalty, their kingdoms and their lives. In our own days there are people like this: those who work without being the centre of the story. A teacher in a small school, a nurse on a night shift, a relative who quietly keeps a household running. Remembering them is a form of gratitude.

As this first set of verses closes, we have not yet heard a single word of Krishna''s teaching. We have seen a partial father and an anxious son. The Gita is patient. It lets us understand the illness of the mind before it offers the medicine.',
  '["The list grows longer. Dhrishtaketu ruled the Chedi country. Chekitana was a warrior of the Vrishnis. The king of Kashi governed one of the most ancient and honoured cities of Bharata. Purujit and Kuntibhoja were linked to the house in which Kunti, the mother of the elder Pandavas, was raised. Shaibya was a king of the Shibi people.","Duryodhana does not merely name them. He describes the king of Kashi as valiant and Shaibya as the finest among men. Whatever his motive, he cannot deny their quality. Excellence remains excellence even when it appears on the other side. A person who can see only faults in an opponent has lost the ability to judge, and soon loses the ability to prepare.","Yet there is a difference between noticing virtue and honouring it. Duryodhana speaks of these warriors as threats to be measured. A more settled heart can go one step further and feel respect. It can say, this person opposes my position today, and still has qualities I would be glad to possess. Such respect does not require us to give up what we believe is right. It only keeps bitterness from deciding for us.","The names also remind us that no great struggle is carried by one hero. Arjuna and Bhima are remembered first, but around them stand many who gave their loyalty, their kingdoms and their lives. In our own days there are people like this: those who work without being the centre of the story. A teacher in a small school, a nurse on a night shift, a relative who quietly keeps a household running. Remembering them is a form of gratitude.","As this first set of verses closes, we have not yet heard a single word of Krishna''s teaching. We have seen a partial father and an anxious son. The Gita is patient. It lets us understand the illness of the mind before it offers the medicine."]'::jsonb,
  '[{"num":"First","sanskrit":"धृष्टकेतुश्चेकितानः","gist":"Dhrishtaketu and Chekitana","words":[{"sanskrit":"धृष्टकेतुः","transliteration":"dhṛṣṭaketuḥ","meaning":"Dhrishtaketu"},{"sanskrit":"चेकितानः","transliteration":"cekitānaḥ","meaning":"Chekitana"}]},{"num":"Second","sanskrit":"काशिराजश्च वीर्यवान्","gist":"And the valiant king of Kashi","words":[{"sanskrit":"काशिराजः च","transliteration":"kāśirājaḥ ca","meaning":"and the king of Kashi"},{"sanskrit":"वीर्यवान्","transliteration":"vīryavān","meaning":"full of valour"}]},{"num":"Third","sanskrit":"पुरुजित्कुन्तिभोजश्च","gist":"Purujit and Kuntibhoja","words":[{"sanskrit":"पुरुजित्","transliteration":"purujit","meaning":"Purujit"},{"sanskrit":"कुन्तिभोजः च","transliteration":"kuntibhojaḥ ca","meaning":"and Kuntibhoja"}]},{"num":"Fourth","sanskrit":"शैब्यश्च नरपुङ्गवः","gist":"And Shaibya, foremost among men","words":[{"sanskrit":"शैब्यः च","transliteration":"śaibyaḥ ca","meaning":"and Shaibya"},{"sanskrit":"नर-पुङ्गवः","transliteration":"nara-puṅgavaḥ","meaning":"the finest among men"}]}]'::jsonb,
  '[{"word":"धृष्टकेतुः","iast":"dhṛṣṭaketuḥ","meaning":"Dhrishtaketu"},{"word":"चेकितानः","iast":"cekitānaḥ","meaning":"Chekitana"},{"word":"काशिराजः च","iast":"kāśirājaḥ ca","meaning":"and the king of Kashi"},{"word":"वीर्यवान्","iast":"vīryavān","meaning":"full of valour"},{"word":"पुरुजित्","iast":"purujit","meaning":"Purujit"},{"word":"कुन्तिभोजः च","iast":"kuntibhojaḥ ca","meaning":"and Kuntibhoja"},{"word":"शैब्यः च","iast":"śaibyaḥ ca","meaning":"and Shaibya"},{"word":"नर-पुङ्गवः","iast":"nara-puṅgavaḥ","meaning":"the finest among men"}]'::jsonb,
  '[{"label":"Work","title":"Praising a competitor","body":"Someone from a rival group does excellent work. Say so plainly and ask what made it good. Your respect costs nothing, and your learning grows."},{"label":"Home","title":"The unnoticed helper","body":"Think of the person whose effort keeps your day running and who is rarely mentioned. Thank them today by name, and say what exactly you value."}]'::jsonb,
  'Pause. Whose good quality have you found difficult to admit, and what could you learn from it?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 10.41","sanskrit":"यद्यद्विभूतिमत्सत्त्वं श्रीमदूर्जितमेव वा","meaning":"Whatever is glorious, beautiful or powerful should be understood as arising from just a spark of the divine splendour."},{"source":"Rig Veda · 10.191.2","sanskrit":"सं गच्छध्वं सं वदध्वं सं वो मनांसि जानताम्","meaning":"Walk together, speak together and let your minds come to a shared understanding. A beautiful call to unity."},{"source":"Bhagavad Gita · 3.21","sanskrit":"यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः","meaning":"Whatever a respected person does, others follow. Those regarded as the best carry a responsibility for the example they set."}]'::jsonb,
  '[{"question":"Are Purujit and Kuntibhoja one person or two?","answer":"Most translations treat them as two names, as we do here. Some readers take Kuntibhoja as a family title connected with Purujit. Both readings link the name with the household that brought up Kunti."},{"question":"What does nara-pungava mean?","answer":"Pungava literally refers to a bull, which in classical Sanskrit is used to mean the foremost or most excellent. Nara-pungava therefore means the finest or most eminent among men."},{"question":"Do these names have a spiritual meaning?","answer":"Some teachers offer symbolic readings of the warriors as inner qualities. These can be helpful for contemplation, but they are interpretations. The plain meaning of the verse is a naming of kings and fighters present on the field."}]'::jsonb,
  '{"label":"← Gita 1.4","href":"/bhagavad-gita/chapter-1/sloka-4"}'::jsonb,
  '{"label":"Gita 1.6 →","href":"/bhagavad-gita/chapter-1/sloka-6"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"every excellence is a divine spark (Gita 10.41)","href":"/bhagavad-gita/chapter-10/sloka-41"},{"label":"others follow the example of the great (Gita 3.21)","href":"/bhagavad-gita/chapter-3/sloka-21"}]'::jsonb,
  ARRAY['bhagavad gita 1.5', 'dhrishtaketu chekitana sloka meaning']::text[],
  650,
  'Bhagavad Gita 1.5 Meaning: Warriors of the Pandavas | Project Pranava',
  'Bhagavad Gita 1.5 with Sanskrit, word meanings, the warriors named by Duryodhana and a lesson on respecting the good in an opponent.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.6 (sloka-6)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  6,
  'BG 1.6',
  'sloka-6',
  '/bhagavad-gita/chapter-1/sloka-6',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 6',
  'दुर्योधन उवाच',
  'युधामन्युश्च विक्रान्त उत्तमौजाश्च वीर्यवान् ।
सौभद्रो द्रौपदेयाश्च सर्व एव महारथाः ॥ १-६ ॥',
  'yudhāmanyuś ca vikrānta uttamaujāś ca vīryavān
saubhadro draupadeyāś ca sarva eva mahārathāḥ',
  'The young names on the list',
  'Duryodhana said: And the valiant Yudhamanyu, the mighty Uttamauja, the son of Subhadra, and the sons of Draupadi: all of them are indeed great chariot warriors.',
  'ProjectPranava Editorial Translation',
  'Duryodhana is still speaking to Drona. After naming the senior Pandava allies, he turns to the younger generation of fighters and gives each of them the highest rank.',
  'Even a worried rival cannot hide his respect for courage. The list that began as a complaint is slowly becoming a tribute.',
  'Even a worried rival cannot hide his respect for courage. The list that began as a complaint is slowly becoming a tribute.

Duryodhana''s list now moves from seasoned kings to a younger generation. Yudhamanyu and Uttamauja were princes of Panchala who stood with the Pandavas, and the epic remembers them as the men who guarded the wheels of Arjuna''s chariot. A warrior who protects another''s wheels trusts and is trusted completely. Then comes Saubhadra, the son of Subhadra, which means the young Abhimanyu, Arjuna''s own son. Last are the Draupadeyas, the five sons of Draupadi, one born to her by each of the five Pandava brothers.

Look at the word that closes the verse: maharathah, great chariot warriors. Duryodhana gives every one of them the highest rank. He is afraid, but he is not blind. Even the person who stands against us can often see our worth more clearly than our friends do, because fear sharpens the eyes. The verse quietly shows that honest admiration and open rivalry can live in the same heart, and that the first is usually the more truthful of the two.

There is also a shadow behind these names that readers of the Mahabharata will recognise. Most of these young men would not live to see the end of the story. Abhimanyu would be trapped inside the chakravyuha, the circular battle formation, while still barely out of boyhood. The sons of Draupadi would be killed in their sleep during a night raid after the war had already been decided. The Gita does not dwell on this, but the epic around it never lets us forget what a war really costs. Every name in a list like this is a mother''s hope and a family''s future.

That is why Arjuna''s grief, which begins a few verses from now, is not weakness. He has watched this generation grow up. He knows what it means when young lives are placed in the balance for the sake of a kingdom.

For a seeker, the verse offers a simple test. When we meet someone younger, quicker or more gifted than ourselves, what do we feel first? Duryodhana feels a threat and starts counting. The Gita will later teach another way: see every excellence as a gift that has been lent to a person, honour it, learn from it, and let it add to your own steadiness instead of taking from it.',
  '["Duryodhana''s list now moves from seasoned kings to a younger generation. Yudhamanyu and Uttamauja were princes of Panchala who stood with the Pandavas, and the epic remembers them as the men who guarded the wheels of Arjuna''s chariot. A warrior who protects another''s wheels trusts and is trusted completely. Then comes Saubhadra, the son of Subhadra, which means the young Abhimanyu, Arjuna''s own son. Last are the Draupadeyas, the five sons of Draupadi, one born to her by each of the five Pandava brothers.","Look at the word that closes the verse: maharathah, great chariot warriors. Duryodhana gives every one of them the highest rank. He is afraid, but he is not blind. Even the person who stands against us can often see our worth more clearly than our friends do, because fear sharpens the eyes. The verse quietly shows that honest admiration and open rivalry can live in the same heart, and that the first is usually the more truthful of the two.","There is also a shadow behind these names that readers of the Mahabharata will recognise. Most of these young men would not live to see the end of the story. Abhimanyu would be trapped inside the chakravyuha, the circular battle formation, while still barely out of boyhood. The sons of Draupadi would be killed in their sleep during a night raid after the war had already been decided. The Gita does not dwell on this, but the epic around it never lets us forget what a war really costs. Every name in a list like this is a mother''s hope and a family''s future.","That is why Arjuna''s grief, which begins a few verses from now, is not weakness. He has watched this generation grow up. He knows what it means when young lives are placed in the balance for the sake of a kingdom.","For a seeker, the verse offers a simple test. When we meet someone younger, quicker or more gifted than ourselves, what do we feel first? Duryodhana feels a threat and starts counting. The Gita will later teach another way: see every excellence as a gift that has been lent to a person, honour it, learn from it, and let it add to your own steadiness instead of taking from it."]'::jsonb,
  '[{"num":"First","sanskrit":"युधामन्युश्च विक्रान्त","gist":"Yudhamanyu, the valiant","words":[{"sanskrit":"युधामन्युः","transliteration":"yudhāmanyuḥ","meaning":"Yudhamanyu, a prince of Panchala"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"विक्रान्तः","transliteration":"vikrāntaḥ","meaning":"valiant, courageous"}]},{"num":"Second","sanskrit":"उत्तमौजाश्च वीर्यवान्","gist":"Uttamauja, the mighty","words":[{"sanskrit":"उत्तमौजाः","transliteration":"uttamaujāḥ","meaning":"Uttamauja, a prince of Panchala"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"वीर्यवान्","transliteration":"vīryavān","meaning":"full of strength"}]},{"num":"Third","sanskrit":"सौभद्रो द्रौपदेयाश्च","gist":"The son of Subhadra and the sons of Draupadi","words":[{"sanskrit":"सौभद्रः","transliteration":"saubhadraḥ","meaning":"the son of Subhadra, Abhimanyu"},{"sanskrit":"द्रौपदेयाः","transliteration":"draupadeyāḥ","meaning":"the sons of Draupadi"},{"sanskrit":"च","transliteration":"ca","meaning":"and"}]},{"num":"Fourth","sanskrit":"सर्व एव महारथाः","gist":"All of them great chariot warriors","words":[{"sanskrit":"सर्वे","transliteration":"sarve","meaning":"all"},{"sanskrit":"एव","transliteration":"eva","meaning":"indeed"},{"sanskrit":"महारथाः","transliteration":"mahārathāḥ","meaning":"great chariot warriors"}]}]'::jsonb,
  '[{"word":"युधामन्युः","iast":"yudhāmanyuḥ","meaning":"Yudhamanyu, a prince of Panchala"},{"word":"च","iast":"ca","meaning":"and"},{"word":"विक्रान्तः","iast":"vikrāntaḥ","meaning":"valiant, courageous"},{"word":"उत्तमौजाः","iast":"uttamaujāḥ","meaning":"Uttamauja, a prince of Panchala"},{"word":"च","iast":"ca","meaning":"and"},{"word":"वीर्यवान्","iast":"vīryavān","meaning":"full of strength"},{"word":"सौभद्रः","iast":"saubhadraḥ","meaning":"the son of Subhadra, Abhimanyu"},{"word":"द्रौपदेयाः","iast":"draupadeyāḥ","meaning":"the sons of Draupadi"},{"word":"च","iast":"ca","meaning":"and"},{"word":"सर्वे","iast":"sarve","meaning":"all"},{"word":"एव","iast":"eva","meaning":"indeed"},{"word":"महारथाः","iast":"mahārathāḥ","meaning":"great chariot warriors"}]'::jsonb,
  '[{"label":"Work","title":"The brilliant new joiner","body":"A younger colleague produces work better than yours. Notice the first feeling. If it is a sting, name it, then ask what you can learn from this person and say something true in praise today."},{"label":"Family","title":"The child who surpasses you","body":"Your child or student starts doing something you cannot do. Resist the urge to correct for the sake of control. Let their talent be a reason for joy, and offer your experience only when they ask for it."}]'::jsonb,
  'Pause. Whose excellence do you secretly count as a threat, and what would change if you counted it as a gift?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 11.33","sanskrit":"निमित्तमात्रं भव सव्यसाचिन्","meaning":"Be only an instrument, Krishna tells Arjuna. Great deeds are done through us, and the doer need not carry the pride or the burden."},{"source":"Bhagavad Gita · 2.27","sanskrit":"जातस्य हि ध्रुवो मृत्युर्ध्रुवं जन्म मृतस्य च","meaning":"For one who is born, death is certain, and for one who has died, birth is certain. The verse asks us to meet loss with understanding instead of panic."},{"source":"Bhagavad Gita · 18.45","sanskrit":"स्वे स्वे कर्मण्यभिरतः संसिद्धिं लभते नरः","meaning":"A person who is devoted to their own proper work reaches perfection. Each of these young warriors was fulfilling a duty that belonged to them."}]'::jsonb,
  '[{"question":"Who were the sons of Draupadi?","answer":"Draupadi had five sons, one by each Pandava: Prativindhya, Sutasoma, Shrutakarma, Shatanika and Shrutasena. They were young but trained warriors and fought in the war. Duryodhana calls them all maharathas, which shows that even their rivals respected their skill."},{"question":"Why is Abhimanyu called Saubhadra?","answer":"Saubhadra means the son of Subhadra. Abhimanyu was the son of Arjuna and Subhadra, who was Krishna''s sister. This makes him Krishna''s nephew as well, which is why his story carries so much feeling for the Pandavas and their allies."},{"question":"What does maharatha mean here?","answer":"A maharatha is a chariot warrior who can face a very large number of fighters at once, and who is skilled in weapons and strategy. In this verse the word is applied to the whole group. It is a title of honour that Duryodhana grants even to his opponents."}]'::jsonb,
  '{"label":"← Gita 1.5","href":"/bhagavad-gita/chapter-1/sloka-5"}'::jsonb,
  '{"label":"Gita 1.7 →","href":"/bhagavad-gita/chapter-1/sloka-7"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"seeing the self beyond birth and death (Gita 2.20)","href":"/bhagavad-gita/chapter-2/sloka-20"},{"label":"being only an instrument (Gita 11.33)","href":"/bhagavad-gita/chapter-11/sloka-33"}]'::jsonb,
  ARRAY['bhagavad gita 1.6', 'yudhamanyus ca vikranta meaning']::text[],
  800,
  'Bhagavad Gita 1.6 Meaning: Young Heroes of the Pandava Army | Project Pranava',
  'Bhagavad Gita 1.6 with Sanskrit, word meanings and the stories of Yudhamanyu, Uttamauja, Abhimanyu and Draupadi''s sons, with a lesson on admiring talent.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.7 (sloka-7)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  7,
  'BG 1.7',
  'sloka-7',
  '/bhagavad-gita/chapter-1/sloka-7',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 7',
  'दुर्योधन उवाच',
  'अस्माकं तु विशिष्टा ये तान्निबोध द्विजोत्तम ।
नायका मम सैन्यस्य संज्ञार्थं तान्ब्रवीमि ते ॥ १-७ ॥',
  'asmākaṁ tu viśiṣṭā ye tān nibodha dvijottama
nāyakā mama sainyasya saṁjñārthaṁ tān bravīmi te',
  'Now let me tell you about our side',
  'Duryodhana said: But know also those who are distinguished on our side, O best of the twice-born. I name the leaders of my army for your information.',
  'ProjectPranava Editorial Translation',
  'Having listed the Pandava warriors, Duryodhana now turns to his own commanders. He addresses Drona respectfully as the best among the twice-born.',
  'Notice who is being addressed. A king is briefing his own teacher on things the teacher already knows, and the real purpose is reassurance.',
  'Notice who is being addressed. A king is briefing his own teacher on things the teacher already knows, and the real purpose is reassurance.

After describing the Pandava warriors, Duryodhana changes direction with one small word, tu, meaning but. Now it is his own side that will be described. He addresses Drona as dvijottama, the best of the twice-born, a title that honours the teacher as a learned brahmin. The courtesy is real, but the situation behind it is revealing. Drona was the one who trained both the Kauravas and the Pandavas. He knows every one of these warriors better than the king who is naming them.

So why does Duryodhana speak? He says it is for information, samjnartham. The honest reading is that he is not informing anyone. He is steadying himself. When the mind is uneasy, it looks for the comfort of a spoken list, and it chooses a listener who will nod. There is something very human in this. We repeat our resources aloud when we do not quite feel them within us.

The word nayaka, leader, is also worth a pause. Duryodhana calls these men the leaders of my army, and the possessive keeps returning: my army, my side. Compare this with the leadership the Gita will go on to describe, where the leader is a servant of dharma and not the owner of men. A person may hold a title and still not be the one in whom others place their trust.

Another small thing: the verse asks Drona to know and take note, nibodha. It comes from the same root that gives us buddha and bodha, awakening. In the Upanishads the call is, rise, awaken, and learn from the great. Duryodhana uses the same word to ask for attention to a list of warriors. The word is exalted, the use of it is ordinary. This difference is a mirror for the seeker. We can use a sacred word to gain a worldly end, and we do not always notice when we are doing so.

Read the verse slowly and ask who the speaker is trying to convince. In every serious season of life we face this moment. We prepare our case, tell it to someone who respects us, and feel stronger for a while. The Gita will teach another source of strength, one that does not depend on the listener''s agreement.',
  '["After describing the Pandava warriors, Duryodhana changes direction with one small word, tu, meaning but. Now it is his own side that will be described. He addresses Drona as dvijottama, the best of the twice-born, a title that honours the teacher as a learned brahmin. The courtesy is real, but the situation behind it is revealing. Drona was the one who trained both the Kauravas and the Pandavas. He knows every one of these warriors better than the king who is naming them.","So why does Duryodhana speak? He says it is for information, samjnartham. The honest reading is that he is not informing anyone. He is steadying himself. When the mind is uneasy, it looks for the comfort of a spoken list, and it chooses a listener who will nod. There is something very human in this. We repeat our resources aloud when we do not quite feel them within us.","The word nayaka, leader, is also worth a pause. Duryodhana calls these men the leaders of my army, and the possessive keeps returning: my army, my side. Compare this with the leadership the Gita will go on to describe, where the leader is a servant of dharma and not the owner of men. A person may hold a title and still not be the one in whom others place their trust.","Another small thing: the verse asks Drona to know and take note, nibodha. It comes from the same root that gives us buddha and bodha, awakening. In the Upanishads the call is, rise, awaken, and learn from the great. Duryodhana uses the same word to ask for attention to a list of warriors. The word is exalted, the use of it is ordinary. This difference is a mirror for the seeker. We can use a sacred word to gain a worldly end, and we do not always notice when we are doing so.","Read the verse slowly and ask who the speaker is trying to convince. In every serious season of life we face this moment. We prepare our case, tell it to someone who respects us, and feel stronger for a while. The Gita will teach another source of strength, one that does not depend on the listener''s agreement."]'::jsonb,
  '[{"num":"First","sanskrit":"अस्माकं तु विशिष्टा ये","gist":"But those who are distinguished among us","words":[{"sanskrit":"अस्माकम्","transliteration":"asmākam","meaning":"of ours, on our side"},{"sanskrit":"तु","transliteration":"tu","meaning":"but"},{"sanskrit":"विशिष्टाः","transliteration":"viśiṣṭāḥ","meaning":"distinguished, outstanding"},{"sanskrit":"ये","transliteration":"ye","meaning":"who"}]},{"num":"Second","sanskrit":"तान्निबोध द्विजोत्तम","gist":"Know them, best of the twice-born","words":[{"sanskrit":"तान्","transliteration":"tān","meaning":"them"},{"sanskrit":"निबोध","transliteration":"nibodha","meaning":"know, take note of"},{"sanskrit":"द्विजोत्तम","transliteration":"dvijottama","meaning":"O best of the twice-born, a respectful address to Drona"}]},{"num":"Third","sanskrit":"नायका मम सैन्यस्य","gist":"Leaders of my army","words":[{"sanskrit":"नायकाः","transliteration":"nāyakāḥ","meaning":"leaders, commanders"},{"sanskrit":"मम","transliteration":"mama","meaning":"my"},{"sanskrit":"सैन्यस्य","transliteration":"sainyasya","meaning":"of the army"}]},{"num":"Fourth","sanskrit":"संज्ञार्थं तान्ब्रवीमि ते","gist":"I tell you of them for your information","words":[{"sanskrit":"संज्ञार्थम्","transliteration":"saṁjñārtham","meaning":"for the sake of information"},{"sanskrit":"तान्","transliteration":"tān","meaning":"them"},{"sanskrit":"ब्रवीमि","transliteration":"bravīmi","meaning":"I speak"},{"sanskrit":"ते","transliteration":"te","meaning":"to you"}]}]'::jsonb,
  '[{"word":"अस्माकम्","iast":"asmākam","meaning":"of ours, on our side"},{"word":"तु","iast":"tu","meaning":"but"},{"word":"विशिष्टाः","iast":"viśiṣṭāḥ","meaning":"distinguished, outstanding"},{"word":"ये","iast":"ye","meaning":"who"},{"word":"तान्","iast":"tān","meaning":"them"},{"word":"निबोध","iast":"nibodha","meaning":"know, take note of"},{"word":"द्विजोत्तम","iast":"dvijottama","meaning":"O best of the twice-born, a respectful address to Drona"},{"word":"नायकाः","iast":"nāyakāḥ","meaning":"leaders, commanders"},{"word":"मम","iast":"mama","meaning":"my"},{"word":"सैन्यस्य","iast":"sainyasya","meaning":"of the army"},{"word":"संज्ञार्थम्","iast":"saṁjñārtham","meaning":"for the sake of information"},{"word":"तान्","iast":"tān","meaning":"them"},{"word":"ब्रवीमि","iast":"bravīmi","meaning":"I speak"},{"word":"ते","iast":"te","meaning":"to you"}]'::jsonb,
  '[{"label":"Work","title":"Briefing the boss","body":"Before an important meeting you rehearse your strengths to a friendly colleague. Ask whether you are preparing or only calming your nerves. Both are fine, but know which one you are doing."},{"label":"Family","title":"Telling the same story again","body":"After a quarrel, you repeat your side of it to a sympathetic relative. Notice how it grows firmer with each telling. Try telling it once to the person it concerns, calmly and with room for their view."}]'::jsonb,
  'Pause. When you list your strengths to someone, are you informing them or calming yourself?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Katha Upanishad · 1.3.14","sanskrit":"उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत","meaning":"Rise, awake, and having reached the great teachers, understand. The same word nibodha is used here for real awakening."},{"source":"Bhagavad Gita · 4.34","sanskrit":"तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया","meaning":"Learn the truth by humble respect, honest questioning and service. A student receives wisdom by approaching a teacher with openness."},{"source":"Bhagavad Gita · 3.21","sanskrit":"यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः","meaning":"Whatever a leader does, others follow. Those in charge shape the character of the people who look up to them."}]'::jsonb,
  '[{"question":"Why does Duryodhana call Drona dvijottama?","answer":"Dvija means twice-born, a term for those who have received spiritual initiation, and uttama means the best. Drona was a brahmin by birth and a warrior by profession, so the title honours his learning. It is also a courteous way to begin speaking to the man who trained both armies."},{"question":"Does Duryodhana really need to inform Drona?","answer":"Not in a practical sense. Drona had trained these warriors and knew them well. The verse says for information, but the real purpose is to give himself comfort and to remind the teacher of the strengths on his side. It is a speech of reassurance more than a report."},{"question":"What does nibodha teach us?","answer":"It means to know with full attention, to wake up to something. The same root appears in the famous Upanishad call to arise and awaken. The verse shows how a word with a high meaning can be used for an ordinary purpose, which is a lesson in watching our own intentions."}]'::jsonb,
  '{"label":"← Gita 1.6","href":"/bhagavad-gita/chapter-1/sloka-6"}'::jsonb,
  '{"label":"Gita 1.8 →","href":"/bhagavad-gita/chapter-1/sloka-8"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"learning through humble questions (Gita 4.34)","href":"/bhagavad-gita/chapter-4/sloka-34"},{"label":"the example set by leaders (Gita 3.21)","href":"/bhagavad-gita/chapter-3/sloka-21"}]'::jsonb,
  ARRAY['bhagavad gita 1.7', 'asmakam tu visista ye meaning']::text[],
  787,
  'Bhagavad Gita 1.7 Meaning: Duryodhana Names His Leaders | Project Pranava',
  'Bhagavad Gita 1.7 with Sanskrit, word meanings and a clear explanation of why Duryodhana turns to Drona, and what his words reveal about leadership.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.8 (sloka-8)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  8,
  'BG 1.8',
  'sloka-8',
  '/bhagavad-gita/chapter-1/sloka-8',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 8',
  'दुर्योधन उवाच',
  'भवान्भीष्मश्च कर्णश्च कृपश्च समितिञ्जयः ।
अश्वत्थामा विकर्णश्च सौमदत्तिस्तथैव च ॥ १-८ ॥',
  'bhavān bhīṣmaś ca karṇaś ca kṛpaś ca samitiñjayaḥ
aśvatthāmā vikarṇaś ca saumadattis tathaiva ca',
  'Names on his own side',
  'Duryodhana said: Yourself, Bhishma, Karna, and Kripa, who is always victorious in battle; Ashwatthama, Vikarna, and the son of Somadatta as well.',
  'ProjectPranava Editorial Translation',
  'Duryodhana begins his list of leaders on his own side. He names Drona first, in the most respectful way, and then others.',
  'Look at which name comes first in the list. A speaker''s order of names often tells us what he fears and what he wants.',
  'Look at which name comes first in the list. A speaker''s order of names often tells us what he fears and what he wants.

Duryodhana now names the leaders of his own army, and the first name is bhavan, you. He is speaking to Drona, and he puts him at the head of the list. Then come Bhishma, Karna, Kripa, Ashwatthama, Vikarna and Saumadatti, the son of Somadatta, a warrior also remembered as Bhurishravas. Each of these men stood on this side for a different reason, and the verse lets us glimpse that range.

Bhishma was the grand-uncle of both families, bound by a lifelong vow to serve the throne of Hastinapura. Karna, Duryodhana''s closest friend, had been honoured by him at a time when the world around Karna had refused him respect, and loyalty to that kindness never left him. Kripa and Drona were teachers of the princes and had accepted their place in the court. Ashwatthama was Drona''s son and followed his father. Notice, then, that almost every person on this list is there because of a bond: a vow, a debt, a duty, a family tie. Very few are there because they are sure that the cause is just.

The most striking name is Vikarna, one of Duryodhana''s own brothers. In the assembly hall of the dice game, when Draupadi was brought in and insulted, it was Vikarna who spoke against it. Alone among the Kaurava brothers he said that what was being done was wrong. Yet when the war came, he stood on his family''s side. His presence on this list is a reminder that a good conscience and a wrong loyalty can live in the same person, and that this is one of life''s most painful situations.

This makes the verse an uncomfortable mirror. How many of our commitments do we keep because they are right, and how many because we are tied to them? A promise made, an organisation joined, a family expectation: they can pull us along a road we privately doubt.

The Gita does not tell us to abandon every bond. It asks us to bring awareness into our loyalties, so that we can act from clarity instead of habit. A loyalty that is examined and still chosen is strong. A loyalty that is merely inherited can carry us into places we would never have gone alone.',
  '["Duryodhana now names the leaders of his own army, and the first name is bhavan, you. He is speaking to Drona, and he puts him at the head of the list. Then come Bhishma, Karna, Kripa, Ashwatthama, Vikarna and Saumadatti, the son of Somadatta, a warrior also remembered as Bhurishravas. Each of these men stood on this side for a different reason, and the verse lets us glimpse that range.","Bhishma was the grand-uncle of both families, bound by a lifelong vow to serve the throne of Hastinapura. Karna, Duryodhana''s closest friend, had been honoured by him at a time when the world around Karna had refused him respect, and loyalty to that kindness never left him. Kripa and Drona were teachers of the princes and had accepted their place in the court. Ashwatthama was Drona''s son and followed his father. Notice, then, that almost every person on this list is there because of a bond: a vow, a debt, a duty, a family tie. Very few are there because they are sure that the cause is just.","The most striking name is Vikarna, one of Duryodhana''s own brothers. In the assembly hall of the dice game, when Draupadi was brought in and insulted, it was Vikarna who spoke against it. Alone among the Kaurava brothers he said that what was being done was wrong. Yet when the war came, he stood on his family''s side. His presence on this list is a reminder that a good conscience and a wrong loyalty can live in the same person, and that this is one of life''s most painful situations.","This makes the verse an uncomfortable mirror. How many of our commitments do we keep because they are right, and how many because we are tied to them? A promise made, an organisation joined, a family expectation: they can pull us along a road we privately doubt.","The Gita does not tell us to abandon every bond. It asks us to bring awareness into our loyalties, so that we can act from clarity instead of habit. A loyalty that is examined and still chosen is strong. A loyalty that is merely inherited can carry us into places we would never have gone alone."]'::jsonb,
  '[{"num":"First","sanskrit":"भवान्भीष्मश्च कर्णश्च","gist":"Yourself, Bhishma and Karna","words":[{"sanskrit":"भवान्","transliteration":"bhavān","meaning":"you, honoured sir"},{"sanskrit":"भीष्मः","transliteration":"bhīṣmaḥ","meaning":"Bhishma, the grand-uncle"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"कर्णः","transliteration":"karṇaḥ","meaning":"Karna"}]},{"num":"Second","sanskrit":"कृपश्च समितिञ्जयः","gist":"And Kripa, ever victorious in battle","words":[{"sanskrit":"कृपः","transliteration":"kṛpaḥ","meaning":"Kripa, the teacher of the Kuru princes"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"समितिञ्जयः","transliteration":"samitiñjayaḥ","meaning":"victorious in battle"}]},{"num":"Third","sanskrit":"अश्वत्थामा विकर्णश्च","gist":"Ashwatthama and Vikarna","words":[{"sanskrit":"अश्वत्थामा","transliteration":"aśvatthāmā","meaning":"Ashwatthama, Drona''s son"},{"sanskrit":"विकर्णः","transliteration":"vikarṇaḥ","meaning":"Vikarna, a brother of Duryodhana"},{"sanskrit":"च","transliteration":"ca","meaning":"and"}]},{"num":"Fourth","sanskrit":"सौमदत्तिस्तथैव च","gist":"And the son of Somadatta too","words":[{"sanskrit":"सौमदत्तिः","transliteration":"saumadattiḥ","meaning":"the son of Somadatta, Bhurishravas"},{"sanskrit":"तथा एव च","transliteration":"tathā eva ca","meaning":"and likewise"}]}]'::jsonb,
  '[{"word":"भवान्","iast":"bhavān","meaning":"you, honoured sir"},{"word":"भीष्मः","iast":"bhīṣmaḥ","meaning":"Bhishma, the grand-uncle"},{"word":"च","iast":"ca","meaning":"and"},{"word":"कर्णः","iast":"karṇaḥ","meaning":"Karna"},{"word":"कृपः","iast":"kṛpaḥ","meaning":"Kripa, the teacher of the Kuru princes"},{"word":"च","iast":"ca","meaning":"and"},{"word":"समितिञ्जयः","iast":"samitiñjayaḥ","meaning":"victorious in battle"},{"word":"अश्वत्थामा","iast":"aśvatthāmā","meaning":"Ashwatthama, Drona''s son"},{"word":"विकर्णः","iast":"vikarṇaḥ","meaning":"Vikarna, a brother of Duryodhana"},{"word":"च","iast":"ca","meaning":"and"},{"word":"सौमदत्तिः","iast":"saumadattiḥ","meaning":"the son of Somadatta, Bhurishravas"},{"word":"तथा एव च","iast":"tathā eva ca","meaning":"and likewise"}]'::jsonb,
  '[{"label":"Work","title":"The silent objection","body":"In a meeting you feel that a decision is unfair but stay quiet because the group is your own. Next time, say one calm sentence. A single honest voice, like Vikarna''s, can change what a room remembers."},{"label":"Life","title":"A promise that no longer fits","body":"You made a commitment years ago that now troubles you. Before breaking or keeping it automatically, write down why you made it and whether that reason still holds. Then act from that clear answer."}]'::jsonb,
  'Pause. Which of your loyalties do you keep because it is right, and which because you have never questioned it?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 6.5","sanskrit":"उद्धरेदात्मनात्मानं नात्मानमवसादयेत्","meaning":"Lift yourself by your own self and do not let yourself sink. Our conscience is the first friend we have to listen to."},{"source":"Bhagavad Gita · 18.63","sanskrit":"विमृश्यैतदशेषेण यथेच्छसि तथा कुरु","meaning":"Reflect on this fully, and then do as you wish. The Gita ends by trusting the seeker to think and to choose."},{"source":"Bhagavad Gita · 4.38","sanskrit":"न हि ज्ञानेन सदृशं पवित्रमिह विद्यते","meaning":"Nothing in this world is as purifying as knowledge. Clear understanding cleans even our deepest loyalties."}]'::jsonb,
  '[{"question":"Who is Vikarna in the Mahabharata?","answer":"Vikarna was one of the hundred Kaurava brothers. In the assembly where Draupadi was insulted, he was the only brother who openly said that the act was against dharma. Later he fought for his family in the war. He is remembered as a good man bound to a wrong side."},{"question":"Why is Kripa called samitinjaya?","answer":"Samitinjaya means one who is victorious in battle. Kripa, also called Kripacharya, was a teacher of the Kuru princes and a very skilled warrior. Tradition remembers him as one of the long-lived sages who survived the war, so the word fits his reputation for endurance."},{"question":"Who was Saumadatti?","answer":"Saumadatti means the son of Somadatta. He is generally identified as Bhurishravas, a king of the Bahlika line who fought on the Kaurava side. He was known for his devotion to charity and his great strength. His name here shows how widely Duryodhana had gathered allies."}]'::jsonb,
  '{"label":"← Gita 1.7","href":"/bhagavad-gita/chapter-1/sloka-7"}'::jsonb,
  '{"label":"Gita 1.9 →","href":"/bhagavad-gita/chapter-1/sloka-9"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"lifting yourself by your own mind (Gita 6.5)","href":"/bhagavad-gita/chapter-6/sloka-5"},{"label":"choosing after reflection (Gita 18.63)","href":"/bhagavad-gita/chapter-18/sloka-63"}]'::jsonb,
  ARRAY['bhagavad gita 1.8', 'bhavan bhismas ca karnas ca meaning']::text[],
  774,
  'Bhagavad Gita 1.8 Meaning: Bhishma, Karna, Kripa and Vikarna | Project Pranava',
  'Bhagavad Gita 1.8 with Sanskrit, word meanings and short stories of Bhishma, Karna, Kripa, Ashwatthama and Vikarna, with a lesson on loyalty and conscience.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.9 (sloka-9)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  9,
  'BG 1.9',
  'sloka-9',
  '/bhagavad-gita/chapter-1/sloka-9',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 9',
  'दुर्योधन उवाच',
  'अन्ये च बहवः शूरा मदर्थे त्यक्तजीविताः ।
नानाशस्त्रप्रहरणाः सर्वे युद्धविशारदाः ॥ १-९ ॥',
  'anye ca bahavaḥ śūrā mad-arthe tyakta-jīvitāḥ
nānā-śastra-praharaṇāḥ sarve yuddha-viśāradāḥ',
  'Ready to die for me',
  'Duryodhana said: And there are many other heroes who are ready to give up their lives for my sake. They are armed with many kinds of weapons, and all of them are skilled in war.',
  'ProjectPranava Editorial Translation',
  'Duryodhana finishes naming his leading commanders and speaks of the many other fighters who follow them, each prepared to give up their life for him.',
  'One small phrase in this verse says a great deal: for my sake. Everything that matters in the story depends on what a person is willing to die for.',
  'One small phrase in this verse says a great deal: for my sake. Everything that matters in the story depends on what a person is willing to die for.

Having named the great ones, Duryodhana now gestures towards the rest of his army: many other heroes, skilled with many weapons, expert in war. This is the part of the speech a general would give to raise confidence. But inside it is a phrase the whole Gita will quietly answer: madarthe tyakta-jivitah, ready to give up their lives for my sake.

It is a moving thing to be loved so much that others will risk everything for you. It is also a heavy responsibility. Duryodhana says it as if it were a possession, a proof of his strength. He does not ask the question that matters: for what reason are they willing to die? Are they giving their lives for a person, or for something greater than any person, such as truth and justice?

This difference is the centre of the whole Mahabharata. A man who dies for a person''s ambition has given a very precious thing to something that may not deserve it. A man who dies for dharma has given it to something that outlasts every individual. Many of those standing behind Duryodhana were good people with real courage. The tragedy is that their courage was placed in the service of a cause that did not deserve it.

A seeker meets this question in smaller form every day. We give our hours, our health and our loyalty to people, organisations and goals. Do we ever ask what they are for? Devotion is a powerful force, and like any strong river it can irrigate a field or flood a village depending on where it is directed.

The Gita''s own answer will arrive in later chapters. It does not say that sacrifice is foolish. It says that every action should be offered to something truly worthy, and that the highest offering is made not to a ruler but to the divine presence in all things. Then work is no longer a bet on one person''s success. It becomes a form of worship, and the worker is free from fear of the result.

So when you hear a phrase like for my sake, in your own voice or in another''s, ask gently: for whose sake, really, and for what end?',
  '["Having named the great ones, Duryodhana now gestures towards the rest of his army: many other heroes, skilled with many weapons, expert in war. This is the part of the speech a general would give to raise confidence. But inside it is a phrase the whole Gita will quietly answer: madarthe tyakta-jivitah, ready to give up their lives for my sake.","It is a moving thing to be loved so much that others will risk everything for you. It is also a heavy responsibility. Duryodhana says it as if it were a possession, a proof of his strength. He does not ask the question that matters: for what reason are they willing to die? Are they giving their lives for a person, or for something greater than any person, such as truth and justice?","This difference is the centre of the whole Mahabharata. A man who dies for a person''s ambition has given a very precious thing to something that may not deserve it. A man who dies for dharma has given it to something that outlasts every individual. Many of those standing behind Duryodhana were good people with real courage. The tragedy is that their courage was placed in the service of a cause that did not deserve it.","A seeker meets this question in smaller form every day. We give our hours, our health and our loyalty to people, organisations and goals. Do we ever ask what they are for? Devotion is a powerful force, and like any strong river it can irrigate a field or flood a village depending on where it is directed.","The Gita''s own answer will arrive in later chapters. It does not say that sacrifice is foolish. It says that every action should be offered to something truly worthy, and that the highest offering is made not to a ruler but to the divine presence in all things. Then work is no longer a bet on one person''s success. It becomes a form of worship, and the worker is free from fear of the result.","So when you hear a phrase like for my sake, in your own voice or in another''s, ask gently: for whose sake, really, and for what end?"]'::jsonb,
  '[{"num":"First","sanskrit":"अन्ये च बहवः शूराः","gist":"And many other heroes","words":[{"sanskrit":"अन्ये","transliteration":"anye","meaning":"others"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"बहवः","transliteration":"bahavaḥ","meaning":"many"},{"sanskrit":"शूराः","transliteration":"śūrāḥ","meaning":"heroes"}]},{"num":"Second","sanskrit":"मदर्थे त्यक्तजीविताः","gist":"Ready to give up life for my sake","words":[{"sanskrit":"मत्-अर्थे","transliteration":"mat-arthe","meaning":"for my sake"},{"sanskrit":"त्यक्त-जीविताः","transliteration":"tyakta-jīvitāḥ","meaning":"having given up their lives, ready to sacrifice them"}]},{"num":"Third","sanskrit":"नानाशस्त्रप्रहरणाः","gist":"Armed with many kinds of weapons","words":[{"sanskrit":"नाना","transliteration":"nānā","meaning":"various"},{"sanskrit":"शस्त्र-प्रहरणाः","transliteration":"śastra-praharaṇāḥ","meaning":"armed with weapons for striking"}]},{"num":"Fourth","sanskrit":"सर्वे युद्धविशारदाः","gist":"All skilled in war","words":[{"sanskrit":"सर्वे","transliteration":"sarve","meaning":"all"},{"sanskrit":"युद्ध-विशारदाः","transliteration":"yuddha-viśāradāḥ","meaning":"experts in warfare"}]}]'::jsonb,
  '[{"word":"अन्ये","iast":"anye","meaning":"others"},{"word":"च","iast":"ca","meaning":"and"},{"word":"बहवः","iast":"bahavaḥ","meaning":"many"},{"word":"शूराः","iast":"śūrāḥ","meaning":"heroes"},{"word":"मत्-अर्थे","iast":"mat-arthe","meaning":"for my sake"},{"word":"त्यक्त-जीविताः","iast":"tyakta-jīvitāḥ","meaning":"having given up their lives, ready to sacrifice them"},{"word":"नाना","iast":"nānā","meaning":"various"},{"word":"शस्त्र-प्रहरणाः","iast":"śastra-praharaṇāḥ","meaning":"armed with weapons for striking"},{"word":"सर्वे","iast":"sarve","meaning":"all"},{"word":"युद्ध-विशारदाः","iast":"yuddha-viśāradāḥ","meaning":"experts in warfare"}]'::jsonb,
  '[{"label":"Work","title":"Giving everything to the company","body":"You work late every night for a manager or a founder. Ask what the effort is building for you and for the people it touches. Dedication is wonderful when it serves something you can honestly stand behind."},{"label":"Family","title":"Sacrifice that is expected","body":"A relative expects you to give up your own plans because it suits the family. Before agreeing, ask whether the sacrifice is a free gift or a pressure. A gift given freely brings peace, and a pressure brings quiet resentment."}]'::jsonb,
  'Pause. For whose sake, and for what purpose, are you giving most of your energy today?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 9.27","sanskrit":"यत्करोषि यदश्नासि यज्जुहोषि ददासि यत्","meaning":"Whatever you do, eat, offer or give, do it as an offering to me. Work becomes worship when it is directed to something worthy."},{"source":"Bhagavad Gita · 18.66","sanskrit":"सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज","meaning":"Give up all other supports and take refuge in the one. The last teaching of the Gita points all our devotion toward the highest."},{"source":"Bhagavad Gita · 11.55","sanskrit":"मत्कर्मकृन्मत्परमो मद्भक्तः सङ्गवर्जितः","meaning":"One who works for me, holds me as the goal, is devoted and free from attachment, comes to me. Devotion is directed, not blind."}]'::jsonb,
  '[{"question":"What does madarthe tyakta-jivitah mean?","answer":"It means ready to give up their lives for my sake. Tyakta is given up, jivita is life, and madarthe is for my purpose. Duryodhana is saying that his followers are devoted enough to die for him. The phrase shows pride but also a hidden heaviness."},{"question":"Is sacrifice for a leader wrong in the Gita?","answer":"No. The Gita values sacrifice and service. What it asks is that the sacrifice be offered to something worthy and that it be done without selfish attachment to the result. Sacrifice for a person''s ambition alone is the thing the epic questions."},{"question":"What does yuddha-visharada tell us?","answer":"Visharada means expert or skilled, so yuddha-visharada means skilled in war. It is a reminder that skill and wisdom are different things. These warriors were highly trained, yet the Gita will teach that skill must be joined with right understanding to be of lasting value."}]'::jsonb,
  '{"label":"← Gita 1.8","href":"/bhagavad-gita/chapter-1/sloka-8"}'::jsonb,
  '{"label":"Gita 1.10 →","href":"/bhagavad-gita/chapter-1/sloka-10"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"offering every action (Gita 9.27)","href":"/bhagavad-gita/chapter-9/sloka-27"},{"label":"working for the highest (Gita 11.55)","href":"/bhagavad-gita/chapter-11/sloka-55"}]'::jsonb,
  ARRAY['bhagavad gita 1.9', 'anye ca bahavah sura meaning']::text[],
  803,
  'Bhagavad Gita 1.9 Meaning: Warriors Who Gave Their Lives for Duryodhana | Project Pranava',
  'Bhagavad Gita 1.9 with Sanskrit, word meanings and a clear explanation of what it means to give your life for a person instead of a principle.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.10 (sloka-10)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  10,
  'BG 1.10',
  'sloka-10',
  '/bhagavad-gita/chapter-1/sloka-10',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 10',
  'दुर्योधन उवाच',
  'अपर्याप्तं तदस्माकं बलं भीष्माभिरक्षितम् ।
पर्याप्तं त्विदमेतेषां बलं भीमाभिरक्षितम् ॥ १-१० ॥',
  'aparyāptaṁ tad asmākaṁ balaṁ bhīṣmābhirakṣitam
paryāptaṁ tv idam eteṣāṁ balaṁ bhīmābhirakṣitam',
  'Is our strength enough?',
  'Duryodhana said: That army of ours, protected by Bhishma, is insufficient, while this army of theirs, protected by Bhima, is sufficient.',
  'ProjectPranava Editorial Translation',
  'Duryodhana sums up his assessment of the two armies. The verse uses two words, aparyapta and paryapta, that can each be read in two opposite ways.',
  'Two words in this verse can be read in opposite ways. That is why the verse reveals a mind that has not decided what it believes.',
  'Two words in this verse can be read in opposite ways. That is why the verse reveals a mind that has not decided what it believes.

This verse has been discussed by commentators for centuries because of two small words. The first is aparyaptam and the second is paryaptam. The word paryapta can mean sufficient, enough. It can also mean limited, measurable, with an edge that can be seen. Aparyapta then means either insufficient or immeasurable, without a limit. Depending on which sense we choose, Duryodhana is saying two very different things.

One reading is this: our army, protected by Bhishma, is not enough, while the army of the Pandavas, protected by Bhima, is enough. This sounds like worry, even defeat, coming from a king who has just spent eight verses counting his own heroes. The other reading is: our army, guarded by Bhishma, is immeasurable, while theirs, guarded by Bhima, is limited. This is the confident reading, and many teachers prefer it because it fits the speech he is trying to give.

Whichever way we read it, the speaker''s own mind is in the grammar. He needs a word that will carry both his bravado and his fear, and the language gives him one. Most of us have felt this. We say we are fully ready and our voice tells another story. The ambiguity is not a puzzle to be solved so much as an honest picture of an unsteady mind.

Then there is the contrast of names. His army is protected by Bhishma, the elder, a figure of dignity and restraint. Theirs is protected by Bhima, a figure of raw strength, the man whose anger had once been promised against Duryodhana himself. The verse quietly places the old protector beside the new danger. Duryodhana''s fear has a face, and it is not Arjuna''s but Bhima''s.

The Upanishads speak of a fullness that cannot be counted or measured. The Isha invocation says that that is full, this is full, and from the full the full arises. A seeker may find the verse unexpectedly instructive here. Armies are always measured, and every measure leaves a nagging question: is it enough? Only inner steadiness answers it, because it does not depend on counting.

Next time you catch yourself saying we have enough, or we do not, stop and listen to which fear is speaking.',
  '["This verse has been discussed by commentators for centuries because of two small words. The first is aparyaptam and the second is paryaptam. The word paryapta can mean sufficient, enough. It can also mean limited, measurable, with an edge that can be seen. Aparyapta then means either insufficient or immeasurable, without a limit. Depending on which sense we choose, Duryodhana is saying two very different things.","One reading is this: our army, protected by Bhishma, is not enough, while the army of the Pandavas, protected by Bhima, is enough. This sounds like worry, even defeat, coming from a king who has just spent eight verses counting his own heroes. The other reading is: our army, guarded by Bhishma, is immeasurable, while theirs, guarded by Bhima, is limited. This is the confident reading, and many teachers prefer it because it fits the speech he is trying to give.","Whichever way we read it, the speaker''s own mind is in the grammar. He needs a word that will carry both his bravado and his fear, and the language gives him one. Most of us have felt this. We say we are fully ready and our voice tells another story. The ambiguity is not a puzzle to be solved so much as an honest picture of an unsteady mind.","Then there is the contrast of names. His army is protected by Bhishma, the elder, a figure of dignity and restraint. Theirs is protected by Bhima, a figure of raw strength, the man whose anger had once been promised against Duryodhana himself. The verse quietly places the old protector beside the new danger. Duryodhana''s fear has a face, and it is not Arjuna''s but Bhima''s.","The Upanishads speak of a fullness that cannot be counted or measured. The Isha invocation says that that is full, this is full, and from the full the full arises. A seeker may find the verse unexpectedly instructive here. Armies are always measured, and every measure leaves a nagging question: is it enough? Only inner steadiness answers it, because it does not depend on counting.","Next time you catch yourself saying we have enough, or we do not, stop and listen to which fear is speaking."]'::jsonb,
  '[{"num":"First","sanskrit":"अपर्याप्तं तदस्माकं","gist":"That army of ours is not enough","words":[{"sanskrit":"अपर्याप्तम्","transliteration":"aparyāptam","meaning":"insufficient, or unlimited"},{"sanskrit":"तत्","transliteration":"tat","meaning":"that"},{"sanskrit":"अस्माकम्","transliteration":"asmākam","meaning":"of ours"}]},{"num":"Second","sanskrit":"बलं भीष्माभिरक्षितम्","gist":"The force protected by Bhishma","words":[{"sanskrit":"बलम्","transliteration":"balam","meaning":"force, army"},{"sanskrit":"भीष्म-अभिरक्षितम्","transliteration":"bhīṣma-abhirakṣitam","meaning":"guarded by Bhishma"}]},{"num":"Third","sanskrit":"पर्याप्तं त्विदमेतेषां","gist":"This army of theirs is sufficient","words":[{"sanskrit":"पर्याप्तम्","transliteration":"paryāptam","meaning":"sufficient, or limited"},{"sanskrit":"तु","transliteration":"tu","meaning":"but"},{"sanskrit":"इदम्","transliteration":"idam","meaning":"this"},{"sanskrit":"एतेषाम्","transliteration":"eteṣām","meaning":"of theirs"}]},{"num":"Fourth","sanskrit":"बलं भीमाभिरक्षितम्","gist":"The force protected by Bhima","words":[{"sanskrit":"बलम्","transliteration":"balam","meaning":"force, army"},{"sanskrit":"भीम-अभिरक्षितम्","transliteration":"bhīma-abhirakṣitam","meaning":"guarded by Bhima"}]}]'::jsonb,
  '[{"word":"अपर्याप्तम्","iast":"aparyāptam","meaning":"insufficient, or unlimited"},{"word":"तत्","iast":"tat","meaning":"that"},{"word":"अस्माकम्","iast":"asmākam","meaning":"of ours"},{"word":"बलम्","iast":"balam","meaning":"force, army"},{"word":"भीष्म-अभिरक्षितम्","iast":"bhīṣma-abhirakṣitam","meaning":"guarded by Bhishma"},{"word":"पर्याप्तम्","iast":"paryāptam","meaning":"sufficient, or limited"},{"word":"तु","iast":"tu","meaning":"but"},{"word":"इदम्","iast":"idam","meaning":"this"},{"word":"एतेषाम्","iast":"eteṣām","meaning":"of theirs"},{"word":"बलम्","iast":"balam","meaning":"force, army"},{"word":"भीम-अभिरक्षितम्","iast":"bhīma-abhirakṣitam","meaning":"guarded by Bhima"}]'::jsonb,
  '[{"label":"Work","title":"Is the plan enough?","body":"Before a launch, you keep asking if you have prepared enough. Write down what is truly measurable and what is only anxiety. Prepare the first, and let go of the second."},{"label":"Life","title":"Comparing resources","body":"You compare your savings, skills or support with someone else''s and conclude that yours are not enough. Remember that the comparison measures only what can be counted. Name three things you have that cannot."}]'::jsonb,
  'Pause. When you say I do not have enough, what exactly are you measuring, and who set that measure?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Isha Upanishad · Invocation","sanskrit":"पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते","meaning":"That is full, this is full, from the full arises the full. True abundance is not made smaller by taking or giving."},{"source":"Bhagavad Gita · 2.66","sanskrit":"न चाभावयतः शान्तिरशान्तस्य कुतः सुखम्","meaning":"One without a steady mind has no peace, and without peace how can there be happiness? Inner calm comes before any outer security."},{"source":"Bhagavad Gita · 6.7","sanskrit":"जितात्मनः प्रशान्तस्य परमात्मा समाहितः","meaning":"For one who has mastered the mind and become peaceful, the Supreme Self is ever present. Calm is a form of strength."}]'::jsonb,
  '[{"question":"What do aparyaptam and paryaptam mean?","answer":"Paryapta can mean sufficient, enough, or it can mean limited and measurable. Aparyapta is the opposite in each case: insufficient, or unlimited. Because both readings are grammatically possible, the verse can be taken as worry or as confidence, which is why teachers still discuss it."},{"question":"Which reading is correct?","answer":"Both are accepted by different commentators. Many traditional teachers read it as Duryodhana''s confident claim that his army is unlimited, while others hear his hidden anxiety. A thoughtful reader can hold both, since the ambiguity itself shows the mixed state of his mind."},{"question":"Why does Duryodhana mention Bhima, not Arjuna?","answer":"Bhima had long been the target of Duryodhana''s fear and hatred. Their rivalry went back to boyhood, and Bhima had vowed to defeat him. By naming Bhima as the protector of the Pandava army, Duryodhana shows who troubles him most."}]'::jsonb,
  '{"label":"← Gita 1.9","href":"/bhagavad-gita/chapter-1/sloka-9"}'::jsonb,
  '{"label":"Gita 1.11 →","href":"/bhagavad-gita/chapter-1/sloka-11"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"steadiness of mind and peace (Gita 2.66)","href":"/bhagavad-gita/chapter-2/sloka-66"},{"label":"the peaceful mind as strength (Gita 6.7)","href":"/bhagavad-gita/chapter-6/sloka-7"}]'::jsonb,
  ARRAY['bhagavad gita 1.10', 'aparyaptam tad asmakam meaning']::text[],
  760,
  'Bhagavad Gita 1.10 Meaning: Aparyaptam and Paryaptam Explained | Project Pranava',
  'Bhagavad Gita 1.10 with Sanskrit, word meanings and the double meaning of aparyaptam and paryaptam, showing Duryodhana''s hidden doubt.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.11 (sloka-11)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  11,
  'BG 1.11',
  'sloka-11',
  '/bhagavad-gita/chapter-1/sloka-11',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 11',
  'दुर्योधन उवाच',
  'अयनेषु च सर्वेषु यथाभागमवस्थिताः ।
भीष्ममेवाभिरक्षन्तु भवन्तः सर्व एव हि ॥ १-११ ॥',
  'ayaneṣu ca sarveṣu yathā-bhāgam avasthitāḥ
bhīṣmam evābhirakṣantu bhavantaḥ sarva eva hi',
  'Guard Bhishma, above all',
  'Duryodhana said: Standing firm in your assigned positions on every front, all of you must surely protect Bhishma alone.',
  'ProjectPranava Editorial Translation',
  'Duryodhana ends his speech with a command to the commanders around him. Each is to hold his place on the field, and all of them are to protect Bhishma.',
  'A plan that rests everything on one person is a plan that has already named its own weakness.',
  'A plan that rests everything on one person is a plan that has already named its own weakness.

The speech ends with an order. Duryodhana tells his commanders to hold their stations on every front, according to what has been assigned to each, and to guard Bhishma above everything. The word eva, alone or only, is strong. The whole army is being told that one man''s safety is the heart of the strategy.

There is good military reasoning here. Bhishma was the commander of the Kaurava army, a warrior of legendary skill, and the soldiers'' morale rested on his presence. A commander who falls early can break an army''s spirit. Yet notice what the order reveals about the speaker. Duryodhana''s confidence is placed in a single person, and that person is not entirely on his side in heart. Bhishma had made it known that he would fight for the throne he had sworn to protect, but that he would not strike down the Pandavas, and that he would not take up arms against Shikhandi. The one the army must protect most carefully is also the one with the most conditions.

Readers who know the epic hear an irony in the verse. Bhishma would indeed fall, in the first days of the war, and the whole plan built on his protection would have to be rebuilt. Strategies that depend on a single pillar are only as strong as the pillar''s willingness and fate.

This is a useful picture for a seeker''s inner life. We often build our sense of security on one thing: a job, a relationship, a reputation, a bank balance, our own health. We assign all our attention to guarding it, and we keep the rest of the field loosely held. When that one thing shakes, everything shakes. A wiser plan spreads support across what is stable: honest work, good friends, healthy habits and a mind that practises steadiness.

The Gita will offer the deepest answer in a later chapter, where Krishna says that those who think of him alone, with steady devotion, receive what they lack and keep what they have. That kind of protection is not a wall around one person but an inner trust that remains when every outer support is shaken.

So ask yourself honestly: what is the one thing you are guarding with all your strength, and what happens to you if it is gone?',
  '["The speech ends with an order. Duryodhana tells his commanders to hold their stations on every front, according to what has been assigned to each, and to guard Bhishma above everything. The word eva, alone or only, is strong. The whole army is being told that one man''s safety is the heart of the strategy.","There is good military reasoning here. Bhishma was the commander of the Kaurava army, a warrior of legendary skill, and the soldiers'' morale rested on his presence. A commander who falls early can break an army''s spirit. Yet notice what the order reveals about the speaker. Duryodhana''s confidence is placed in a single person, and that person is not entirely on his side in heart. Bhishma had made it known that he would fight for the throne he had sworn to protect, but that he would not strike down the Pandavas, and that he would not take up arms against Shikhandi. The one the army must protect most carefully is also the one with the most conditions.","Readers who know the epic hear an irony in the verse. Bhishma would indeed fall, in the first days of the war, and the whole plan built on his protection would have to be rebuilt. Strategies that depend on a single pillar are only as strong as the pillar''s willingness and fate.","This is a useful picture for a seeker''s inner life. We often build our sense of security on one thing: a job, a relationship, a reputation, a bank balance, our own health. We assign all our attention to guarding it, and we keep the rest of the field loosely held. When that one thing shakes, everything shakes. A wiser plan spreads support across what is stable: honest work, good friends, healthy habits and a mind that practises steadiness.","The Gita will offer the deepest answer in a later chapter, where Krishna says that those who think of him alone, with steady devotion, receive what they lack and keep what they have. That kind of protection is not a wall around one person but an inner trust that remains when every outer support is shaken.","So ask yourself honestly: what is the one thing you are guarding with all your strength, and what happens to you if it is gone?"]'::jsonb,
  '[{"num":"First","sanskrit":"अयनेषु च सर्वेषु","gist":"On all the entrances and fronts","words":[{"sanskrit":"अयनेषु","transliteration":"ayaneṣu","meaning":"at the points of entry, the fronts"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"सर्वेषु","transliteration":"sarveṣu","meaning":"in all"}]},{"num":"Second","sanskrit":"यथाभागमवस्थिताः","gist":"Standing as each has been assigned","words":[{"sanskrit":"यथा-भागम्","transliteration":"yathā-bhāgam","meaning":"according to your assigned share or position"},{"sanskrit":"अवस्थिताः","transliteration":"avasthitāḥ","meaning":"standing firmly"}]},{"num":"Third","sanskrit":"भीष्ममेवाभिरक्षन्तु","gist":"Protect Bhishma alone","words":[{"sanskrit":"भीष्मम्","transliteration":"bhīṣmam","meaning":"Bhishma"},{"sanskrit":"एव","transliteration":"eva","meaning":"only, alone"},{"sanskrit":"अभिरक्षन्तु","transliteration":"abhirakṣantu","meaning":"must protect"}]},{"num":"Fourth","sanskrit":"भवन्तः सर्व एव हि","gist":"All of you, indeed","words":[{"sanskrit":"भवन्तः","transliteration":"bhavantaḥ","meaning":"you all"},{"sanskrit":"सर्वे","transliteration":"sarve","meaning":"all"},{"sanskrit":"एव हि","transliteration":"eva hi","meaning":"surely, indeed"}]}]'::jsonb,
  '[{"word":"अयनेषु","iast":"ayaneṣu","meaning":"at the points of entry, the fronts"},{"word":"च","iast":"ca","meaning":"and"},{"word":"सर्वेषु","iast":"sarveṣu","meaning":"in all"},{"word":"यथा-भागम्","iast":"yathā-bhāgam","meaning":"according to your assigned share or position"},{"word":"अवस्थिताः","iast":"avasthitāḥ","meaning":"standing firmly"},{"word":"भीष्मम्","iast":"bhīṣmam","meaning":"Bhishma"},{"word":"एव","iast":"eva","meaning":"only, alone"},{"word":"अभिरक्षन्तु","iast":"abhirakṣantu","meaning":"must protect"},{"word":"भवन्तः","iast":"bhavantaḥ","meaning":"you all"},{"word":"सर्वे","iast":"sarve","meaning":"all"},{"word":"एव हि","iast":"eva hi","meaning":"surely, indeed"}]'::jsonb,
  '[{"label":"Work","title":"One client, one income","body":"Most of your income comes from one client or one employer. Begin quietly building a second source this month. The aim is not fear but steadiness."},{"label":"Family","title":"Everything rests on one person","body":"A household depends entirely on one person''s health or earnings. Talk openly about what would happen if that person were unwell, and prepare together while things are calm."}]'::jsonb,
  'Pause. What is the one thing everything in your life seems to rest on, and what else could share the weight?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 9.22","sanskrit":"तेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम्","meaning":"For those who are constantly devoted, I carry what they lack and preserve what they have. Real protection is given by trust in the highest."},{"source":"Bhagavad Gita · 2.40","sanskrit":"स्वल्पमप्यस्य धर्मस्य त्रायते महतो भयात्","meaning":"Even a little of this dharma protects from great fear. Steadiness practised in small ways guards us from large dangers."},{"source":"Mundaka Upanishad · 3.1.6","sanskrit":"सत्यमेव जयते नानृतम्","meaning":"Truth alone triumphs, not falsehood. A plan built on what is true outlasts one built on appearances."}]'::jsonb,
  '[{"question":"Why does Duryodhana want everyone to protect Bhishma?","answer":"Bhishma was the supreme commander of the Kaurava army and its greatest warrior. If he fell, the army''s morale would collapse. Duryodhana therefore asks all commanders to keep him safe, hoping to preserve the strength on which the whole plan depended."},{"question":"What does yathabhagam mean?","answer":"It means according to the share or portion that each has been given. Here it refers to the positions and duties assigned to each commander on the field. The idea is order: everyone holds their own place faithfully so that the whole army stands together."},{"question":"Is there an irony in this verse?","answer":"Yes. Bhishma was protected by everyone, yet he fell in the first ten days of the war, struck down by arrows from Arjuna while Shikhandi stood in front, because Bhishma refused to fight him. The verse shows how a plan can lean heavily on one person and still fail."}]'::jsonb,
  '{"label":"← Gita 1.10","href":"/bhagavad-gita/chapter-1/sloka-10"}'::jsonb,
  '{"label":"Gita 1.12 →","href":"/bhagavad-gita/chapter-1/sloka-12"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"being cared for by the highest (Gita 9.22)","href":"/bhagavad-gita/chapter-9/sloka-22"},{"label":"the protection of dharma (Gita 2.40)","href":"/bhagavad-gita/chapter-2/sloka-40"}]'::jsonb,
  ARRAY['bhagavad gita 1.11', 'ayanesu ca sarvesu meaning']::text[],
  767,
  'Bhagavad Gita 1.11 Meaning: Protect Bhishma Above All | Project Pranava',
  'Bhagavad Gita 1.11 with Sanskrit, word meanings and an explanation of Duryodhana''s order to guard Bhishma, and the irony it holds for the war.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.12 (sloka-12)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  12,
  'BG 1.12',
  'sloka-12',
  '/bhagavad-gita/chapter-1/sloka-12',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 12',
  'सञ्जय उवाच',
  'तस्य सञ्जनयन्हर्षं कुरुवृद्धः पितामहः ।
सिंहनादं विनद्योच्चैः शङ्खं दध्मौ प्रतापवान् ॥ १-१२ ॥',
  'tasya sañjanayan harṣaṁ kuru-vṛddhaḥ pitāmahaḥ
siṁha-nādaṁ vinadyoccaiḥ śaṅkhaṁ dadhmau pratāpavān',
  'The grandsire answers with a conch',
  'Sanjaya said: To cheer him, the mighty grandsire, the eldest of the Kurus, roared aloud like a lion and blew his conch.',
  'ProjectPranava Editorial Translation',
  'Duryodhana has finished speaking. Sanjaya now describes how Bhishma, the elder of the Kuru family, responds to the king''s anxiety with a loud lion''s roar and the sound of his conch.',
  'Bhishma gives Duryodhana not an answer but a sound. It comforts the king, and it also keeps him from hearing what his grandfather truly thinks.',
  'Bhishma gives Duryodhana not an answer but a sound. It comforts the king, and it also keeps him from hearing what his grandfather truly thinks.

At this point the narrator changes. Until now Duryodhana has been speaking, and now Sanjaya tells the blind king what happened next. Bhishma, the eldest of the Kurus and the grandsire of both armies, heard Duryodhana''s worried speech. To lift the king''s spirit, he let out a roar like a lion and blew his conch. It is the first sound of war in the Gita.

The word harsha, joy or cheer, tells us the purpose. Bhishma sees that Duryodhana is anxious and chooses to comfort him. There is real affection in that act. He is an old man who has watched this boy grow up, and he cannot ignore his fear. We may also notice that he answers without words. A conch and a roar make no argument. They do not say whether the war is just. They simply fill the silence with confidence.

This is the quiet question the verse leaves with us. Is comfort always kindness? Bhishma had many things he could have said to Duryodhana: that the Pandavas had been wronged, that the war was avoidable, that a kingdom built on injustice would not last. He did not say any of them. Instead he gave courage without counsel. We see this in life too. People who love us often give what we want to hear because the truth is hard to say.

At the same time, we should not judge Bhishma too quickly. He was bound by a vow he took long ago, and he saw himself as tied to the throne. His inner struggle is one the Mahabharata honours throughout. Later, in the story, he will say plainly that a person is the slave of wealth, but that wealth is no one''s slave. For now, we only see his loyalty, expressed in the one language he finds possible.

The phrase pratapavan, glorious or full of valour, reminds us that this was a man of huge stature. Even so, a great person can use a great voice to soothe a mistake. The seeker''s lesson is gentle but firm: when you must comfort someone, ask whether you are also telling them the truth, and when you are the one being comforted, ask what is being left unsaid.',
  '["At this point the narrator changes. Until now Duryodhana has been speaking, and now Sanjaya tells the blind king what happened next. Bhishma, the eldest of the Kurus and the grandsire of both armies, heard Duryodhana''s worried speech. To lift the king''s spirit, he let out a roar like a lion and blew his conch. It is the first sound of war in the Gita.","The word harsha, joy or cheer, tells us the purpose. Bhishma sees that Duryodhana is anxious and chooses to comfort him. There is real affection in that act. He is an old man who has watched this boy grow up, and he cannot ignore his fear. We may also notice that he answers without words. A conch and a roar make no argument. They do not say whether the war is just. They simply fill the silence with confidence.","This is the quiet question the verse leaves with us. Is comfort always kindness? Bhishma had many things he could have said to Duryodhana: that the Pandavas had been wronged, that the war was avoidable, that a kingdom built on injustice would not last. He did not say any of them. Instead he gave courage without counsel. We see this in life too. People who love us often give what we want to hear because the truth is hard to say.","At the same time, we should not judge Bhishma too quickly. He was bound by a vow he took long ago, and he saw himself as tied to the throne. His inner struggle is one the Mahabharata honours throughout. Later, in the story, he will say plainly that a person is the slave of wealth, but that wealth is no one''s slave. For now, we only see his loyalty, expressed in the one language he finds possible.","The phrase pratapavan, glorious or full of valour, reminds us that this was a man of huge stature. Even so, a great person can use a great voice to soothe a mistake. The seeker''s lesson is gentle but firm: when you must comfort someone, ask whether you are also telling them the truth, and when you are the one being comforted, ask what is being left unsaid."]'::jsonb,
  '[{"num":"First","sanskrit":"तस्य सञ्जनयन्हर्षं","gist":"Creating joy in him","words":[{"sanskrit":"तस्य","transliteration":"tasya","meaning":"his, Duryodhana''s"},{"sanskrit":"सञ्जनयन्","transliteration":"sañjanayan","meaning":"bringing about, generating"},{"sanskrit":"हर्षम्","transliteration":"harṣam","meaning":"joy, cheer"}]},{"num":"Second","sanskrit":"कुरुवृद्धः पितामहः","gist":"The elder of the Kurus, the grandsire","words":[{"sanskrit":"कुरु-वृद्धः","transliteration":"kuru-vṛddhaḥ","meaning":"the eldest of the Kuru family"},{"sanskrit":"पितामहः","transliteration":"pitāmahaḥ","meaning":"grandsire, grandfather"}]},{"num":"Third","sanskrit":"सिंहनादं विनद्योच्चैः","gist":"Roaring loudly like a lion","words":[{"sanskrit":"सिंह-नादम्","transliteration":"siṁha-nādam","meaning":"a lion''s roar"},{"sanskrit":"विनद्य","transliteration":"vinadya","meaning":"having sounded"},{"sanskrit":"उच्चैः","transliteration":"uccaiḥ","meaning":"loudly"}]},{"num":"Fourth","sanskrit":"शङ्खं दध्मौ प्रतापवान्","gist":"The glorious one blew his conch","words":[{"sanskrit":"शङ्खम्","transliteration":"śaṅkham","meaning":"the conch"},{"sanskrit":"दध्मौ","transliteration":"dadhmau","meaning":"blew"},{"sanskrit":"प्रतापवान्","transliteration":"pratāpavān","meaning":"glorious, full of valour"}]}]'::jsonb,
  '[{"word":"तस्य","iast":"tasya","meaning":"his, Duryodhana''s"},{"word":"सञ्जनयन्","iast":"sañjanayan","meaning":"bringing about, generating"},{"word":"हर्षम्","iast":"harṣam","meaning":"joy, cheer"},{"word":"कुरु-वृद्धः","iast":"kuru-vṛddhaḥ","meaning":"the eldest of the Kuru family"},{"word":"पितामहः","iast":"pitāmahaḥ","meaning":"grandsire, grandfather"},{"word":"सिंह-नादम्","iast":"siṁha-nādam","meaning":"a lion''s roar"},{"word":"विनद्य","iast":"vinadya","meaning":"having sounded"},{"word":"उच्चैः","iast":"uccaiḥ","meaning":"loudly"},{"word":"शङ्खम्","iast":"śaṅkham","meaning":"the conch"},{"word":"दध्मौ","iast":"dadhmau","meaning":"blew"},{"word":"प्रतापवान्","iast":"pratāpavān","meaning":"glorious, full of valour"}]'::jsonb,
  '[{"label":"Family","title":"The kind word that avoids the truth","body":"A friend is about to make a risky decision, and you reassure them to avoid conflict. Next time, offer the comfort and the honest concern together, in that order."},{"label":"Work","title":"The cheerful nod","body":"In a team meeting you give a confident cheer to a plan you doubt. Share your doubt privately and kindly. A leader who hears only encouragement is not really being helped."}]'::jsonb,
  'Pause. Where in your life have you been given comfort when what you needed was an honest word?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 17.15","sanskrit":"अनुद्वेगकरं वाक्यं सत्यं प्रियहितं च यत्","meaning":"Speech that does not cause agitation, that is true, pleasant and beneficial, is called austerity of speech. Kindness and truth belong together."},{"source":"Bhagavad Gita · 18.43","sanskrit":"शौर्यं तेजो धृतिर्दाक्ष्यं युद्धे चाप्यपलायनम्","meaning":"Valour, radiance, steadiness, skill and not fleeing in battle are the natural qualities of a warrior. Bhishma carried every one of them."},{"source":"Bhagavad Gita · 11.34","sanskrit":"द्रोणं च भीष्मं च जयद्रथं च कर्णं तथान्यानपि योधवीरान्","meaning":"Krishna names Drona, Bhishma, Jayadratha and Karna as already struck down by him. Even the greatest warriors are part of a larger order."}]'::jsonb,
  '[{"question":"Why is Bhishma called Pitamaha?","answer":"Pitamaha means grandfather. Bhishma was the half-brother of Vichitravirya and the great-uncle of both the Kauravas and the Pandavas, but he was treated as the grandsire of the whole family. The title is used with deep respect throughout the epic."},{"question":"Why does Bhishma blow the conch?","answer":"Sanjaya says it was to cheer Duryodhana, who was anxious. In ancient warfare a conch was a signal that the battle had begun, and blowing it also lifted the spirit of soldiers. Bhishma''s conch therefore did two things: it comforted the king and officially opened the war."},{"question":"What does kuru-vriddha mean?","answer":"It means the elder of the Kurus, the oldest respected member of the family. It reminds us that Bhishma was not only a warrior but a patriarch. His voice carried the authority of age and long service to the Kuru line, and that is why his conch was heard by both armies."}]'::jsonb,
  '{"label":"← Gita 1.11","href":"/bhagavad-gita/chapter-1/sloka-11"}'::jsonb,
  '{"label":"Gita 1.13 →","href":"/bhagavad-gita/chapter-1/sloka-13"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"speech that is true and kind (Gita 17.15)","href":"/bhagavad-gita/chapter-17/sloka-15"},{"label":"the nature of a warrior (Gita 18.43)","href":"/bhagavad-gita/chapter-18/sloka-43"}]'::jsonb,
  ARRAY['bhagavad gita 1.12', 'tasya sanjanayan harsam meaning']::text[],
  776,
  'Bhagavad Gita 1.12 Meaning: Bhishma Blows the Conch | Project Pranava',
  'Bhagavad Gita 1.12 with Sanskrit, word meanings and an explanation of Bhishma''s lion-roar and conch, and why comfort is not always the same as truth.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.13 (sloka-13)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  13,
  'BG 1.13',
  'sloka-13',
  '/bhagavad-gita/chapter-1/sloka-13',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 13',
  'सञ्जय उवाच',
  'ततः शङ्खाश्च भेर्यश्च पणवानकगोमुखाः ।
सहसैवाभ्यहन्यन्त स शब्दस्तुमुलोऽभवत् ॥ १-१३ ॥',
  'tataḥ śaṅkhāś ca bheryaś ca paṇavānaka-gomukhāḥ
sahasaivābhyahanyanta sa śabdas tumulo ''bhavat',
  'When the silence breaks',
  'Then conches and kettledrums, tabors, drums and cow-horn trumpets suddenly sounded all together, and the noise became a tumult.',
  'ProjectPranava Editorial Translation',
  'Bhishma''s conch has just given the signal. Sanjaya tells Dhritarashtra how the whole Kaurava army answered at once with every instrument it had.',
  'Fear rarely arrives quietly. It arrives as noise, and the louder it grows, the less anyone can hear what is true.',
  'Fear rarely arrives quietly. It arrives as noise, and the louder it grows, the less anyone can hear what is true.

Sanjaya has just described Bhishma''s lion roar and the conch that followed it. Now the whole Kaurava army joins in. Conches, kettledrums, small drums, large drums and horns shaped like a cow''s face all burst out together. The word that matters here is sahasā, suddenly. Nothing in the verse suggests a plan, a rhythm or a signal given in order. It is a sound that spills out of a crowd all at once.

Each instrument had a purpose. Conches announced readiness, drums carried commands across a field too wide for any voice, and horns rallied the divisions. Yet Sanjaya does not praise the skill of the musicians. He says only that the sound was tumula, a tumult, a confusion of noise. The word will return in verse nineteen, and the repetition is deliberate. First we hear the noise, and then we learn what it did to the hearts of those who made it.

There is a very human truth tucked inside this. When we are anxious, we often become loud. We talk more, argue harder, fill every silence with a screen, a song or a plan. The Kaurava army was larger than the Pandava army, and its commander had just been told that its safety rested on Bhishma. Under such pressure, noise is a way of persuading ourselves that we are strong. It rarely persuades anyone else.

Notice also where the Gita places itself. The most quiet and searching conversation in Indian thought is about to happen between two armies, inside this very uproar. Krishna does not wait for the field to become peaceful. He speaks into the middle of it. A seeker can take courage from that. You do not need a silent room to begin listening. You need a moment in which you decide to turn toward what is steady.

So read this verse as a quiet question. What is the loudest thing in your life today, and what is it trying to cover? A heated argument may be hiding a hurt. A restless schedule may be hiding a doubt. The tumult is not the enemy, but it is also not the teacher. The teacher begins to speak when you pause long enough to hear the difference.',
  '["Sanjaya has just described Bhishma''s lion roar and the conch that followed it. Now the whole Kaurava army joins in. Conches, kettledrums, small drums, large drums and horns shaped like a cow''s face all burst out together. The word that matters here is sahasā, suddenly. Nothing in the verse suggests a plan, a rhythm or a signal given in order. It is a sound that spills out of a crowd all at once.","Each instrument had a purpose. Conches announced readiness, drums carried commands across a field too wide for any voice, and horns rallied the divisions. Yet Sanjaya does not praise the skill of the musicians. He says only that the sound was tumula, a tumult, a confusion of noise. The word will return in verse nineteen, and the repetition is deliberate. First we hear the noise, and then we learn what it did to the hearts of those who made it.","There is a very human truth tucked inside this. When we are anxious, we often become loud. We talk more, argue harder, fill every silence with a screen, a song or a plan. The Kaurava army was larger than the Pandava army, and its commander had just been told that its safety rested on Bhishma. Under such pressure, noise is a way of persuading ourselves that we are strong. It rarely persuades anyone else.","Notice also where the Gita places itself. The most quiet and searching conversation in Indian thought is about to happen between two armies, inside this very uproar. Krishna does not wait for the field to become peaceful. He speaks into the middle of it. A seeker can take courage from that. You do not need a silent room to begin listening. You need a moment in which you decide to turn toward what is steady.","So read this verse as a quiet question. What is the loudest thing in your life today, and what is it trying to cover? A heated argument may be hiding a hurt. A restless schedule may be hiding a doubt. The tumult is not the enemy, but it is also not the teacher. The teacher begins to speak when you pause long enough to hear the difference."]'::jsonb,
  '[{"num":"First","sanskrit":"ततः शङ्खाश्च भेर्यश्च","gist":"Then the conches and the kettledrums","words":[{"sanskrit":"ततः","transliteration":"tataḥ","meaning":"then"},{"sanskrit":"शङ्खाः च","transliteration":"śaṅkhāḥ ca","meaning":"and the conches"},{"sanskrit":"भेर्यः च","transliteration":"bheryaḥ ca","meaning":"and the kettledrums"}]},{"num":"Second","sanskrit":"पणवानकगोमुखाः","gist":"Tabors, drums and cow-horn trumpets","words":[{"sanskrit":"पणव-आनक-गोमुखाः","transliteration":"paṇava-ānaka-gomukhāḥ","meaning":"small drums, large drums and horn trumpets"}]},{"num":"Third","sanskrit":"सहसैवाभ्यहन्यन्त","gist":"All struck up suddenly","words":[{"sanskrit":"सहसा","transliteration":"sahasā","meaning":"suddenly"},{"sanskrit":"एव","transliteration":"eva","meaning":"indeed"},{"sanskrit":"अभ्यहन्यन्त","transliteration":"abhyahanyanta","meaning":"were sounded, were struck"}]},{"num":"Fourth","sanskrit":"स शब्दस्तुमुलोऽभवत्","gist":"And that sound became a roar","words":[{"sanskrit":"सः शब्दः","transliteration":"saḥ śabdaḥ","meaning":"that sound"},{"sanskrit":"तुमुलः","transliteration":"tumulaḥ","meaning":"tumultuous, uproarious"},{"sanskrit":"अभवत्","transliteration":"abhavat","meaning":"became"}]}]'::jsonb,
  '[{"word":"ततः","iast":"tataḥ","meaning":"then"},{"word":"शङ्खाः च","iast":"śaṅkhāḥ ca","meaning":"and the conches"},{"word":"भेर्यः च","iast":"bheryaḥ ca","meaning":"and the kettledrums"},{"word":"पणव-आनक-गोमुखाः","iast":"paṇava-ānaka-gomukhāḥ","meaning":"small drums, large drums and horn trumpets"},{"word":"सहसा","iast":"sahasā","meaning":"suddenly"},{"word":"एव","iast":"eva","meaning":"indeed"},{"word":"अभ्यहन्यन्त","iast":"abhyahanyanta","meaning":"were sounded, were struck"},{"word":"सः शब्दः","iast":"saḥ śabdaḥ","meaning":"that sound"},{"word":"तुमुलः","iast":"tumulaḥ","meaning":"tumultuous, uproarious"},{"word":"अभवत्","iast":"abhavat","meaning":"became"}]'::jsonb,
  '[{"label":"Work","title":"The loud meeting","body":"In a tense meeting everyone talks over each other because each fears being unheard. Try speaking last. A calm sentence placed after the noise is often the one that people remember."},{"label":"Mind","title":"The restless evening","body":"After a hard day you reach for music, news or scrolling to avoid your own thoughts. Spend five minutes in plain quiet first. Notice what rises up, and let it be heard before you cover it."}]'::jsonb,
  'Pause. What noise in your life is growing louder because something inside you is afraid to be heard?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.15","sanskrit":"यं हि न व्यथयन्त्येते पुरुषं पुरुषर्षभ","meaning":"The person whom these shocks of experience do not disturb, who stays even through pleasure and pain, becomes fit for lasting peace."},{"source":"Bhagavad Gita · 7.8","sanskrit":"प्रणवः सर्ववेदेषु शब्दः खे पौरुषं नृषु","meaning":"Krishna says that he is the sacred syllable in all the Vedas and the sound in space, showing that sound itself can point to the sacred."},{"source":"Bhagavad Gita · 12.15","sanskrit":"यस्मान्नोद्विजते लोको लोकान्नोद्विजते च यः","meaning":"The one who neither disturbs the world nor is disturbed by it, and is free from agitation and fear, is dear to the Lord."}]'::jsonb,
  '[{"question":"What were the paṇava, ānaka and gomukha?","answer":"Traditional commentators describe the paṇava as a small drum or tabor, the ānaka as a larger drum beaten with sticks, and the gomukha as a horn trumpet shaped like the face of a cow. Exact forms vary between commentators, but together they formed the sound of a full army."},{"question":"Why does Sanjaya describe the noise so carefully?","answer":"Sanjaya is narrating for a blind king who cannot see the field. Sound is the only picture he can receive, so Sanjaya paints with sound. The description also prepares the contrast between a noisy army and the quiet teaching that follows."},{"question":"Did war in ancient India begin with conches?","answer":"In the epic tradition, conches and drums announced readiness and the start of the day''s fighting. The Mahabharata also tells that rules of conduct were agreed before the war began, so the sound marked the opening of a war that was meant to follow limits."}]'::jsonb,
  '{"label":"← Gita 1.12","href":"/bhagavad-gita/chapter-1/sloka-12"}'::jsonb,
  '{"label":"Gita 1.14 →","href":"/bhagavad-gita/chapter-1/sloka-14"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the sound that points to the sacred (Gita 7.8)","href":"/bhagavad-gita/chapter-7/sloka-8"},{"label":"staying steady amid shocks (Gita 2.15)","href":"/bhagavad-gita/chapter-2/sloka-15"}]'::jsonb,
  ARRAY['bhagavad gita 1.13', 'tatah shankhas ca bheryas ca meaning']::text[],
  771,
  'Bhagavad Gita 1.13 Meaning: The Roar of the Armies | Project Pranava',
  'Bhagavad Gita 1.13 with Sanskrit, word meanings and a reflection on the sudden noise of conches and drums, and what loud fear teaches a seeker.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.14 (sloka-14)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  14,
  'BG 1.14',
  'sloka-14',
  '/bhagavad-gita/chapter-1/sloka-14',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 14',
  'सञ्जय उवाच',
  'ततः श्वेतैर्हयैर्युक्ते महति स्यन्दने स्थितौ ।
माधवः पाण्डवश्चैव दिव्यौ शङ्खौ प्रदध्मतुः ॥ १-१४ ॥',
  'tataḥ śvetair hayair yukte mahati syandane sthitau
mādhavaḥ pāṇḍavaś caiva divyau śaṅkhau pradadhmatuḥ',
  'Two people in one chariot',
  'Then, standing in a great chariot yoked with white horses, Madhava and the son of Pandu blew their divine conches.',
  'ProjectPranava Editorial Translation',
  'After the roar of the Kaurava army, Sanjaya turns to the other side. The answer from the Pandavas begins not with an army but with a single chariot and two people.',
  'The most important army on the field is sometimes just two people in a single chariot, one who guides and one who is willing to be guided.',
  'The most important army on the field is sometimes just two people in a single chariot, one who guides and one who is willing to be guided.

Until now the Gita has described armies, generals and long lists of names. In this verse the camera narrows suddenly. Sanjaya shows us one great chariot, drawn by white horses, and two figures standing in it. One is Madhava, a name of Krishna that links him with the Madhu line of the Yadavas. The other is the Pandava, Arjuna, the son of Pandu.

The epic tells us that this chariot was no ordinary vehicle. In the Adi Parva, during the burning of the Khandava forest, the fire god Agni is said to have gifted Arjuna a chariot with white horses, together with the bow Gandiva. So the horses and the vehicle carry a story of service and trust. White is also the colour traditionally linked with purity and clear intention, and many readers see it as the colour of a mind that has not yet been clouded.

What is striking is who sits where. Arjuna is the warrior, but Krishna holds the reins. When the war was about to begin, Duryodhana and Arjuna had both gone to Krishna for help. Krishna offered a choice between his large army and himself as an unarmed companion. Duryodhana chose the army. Arjuna chose Krishna. In this verse, that choice is visible. The greatest power on the Pandava side is not a weapon but a relationship.

The conches are called divyau, divine. They are not weapons, and they do not strike anyone. They announce a presence. Where the Kaurava noise was sudden and scattered, this sound is deliberate, from two people who are standing together and who know why they are there.

The Katha Upanishad compares the self to a rider and the body to a chariot, with the intellect as the charioteer and the mind as the reins. Many teachers read the Gita''s opening scene in this light. The question for a seeker is simple and uncomfortable. In your own chariot, who is holding the reins right now? Is it habit, fear, someone else''s opinion, or a guide you trust and have chosen on purpose? The rest of the Gita is the story of what happens when Arjuna finally hands the reins to the right guide, and then listens.',
  '["Until now the Gita has described armies, generals and long lists of names. In this verse the camera narrows suddenly. Sanjaya shows us one great chariot, drawn by white horses, and two figures standing in it. One is Madhava, a name of Krishna that links him with the Madhu line of the Yadavas. The other is the Pandava, Arjuna, the son of Pandu.","The epic tells us that this chariot was no ordinary vehicle. In the Adi Parva, during the burning of the Khandava forest, the fire god Agni is said to have gifted Arjuna a chariot with white horses, together with the bow Gandiva. So the horses and the vehicle carry a story of service and trust. White is also the colour traditionally linked with purity and clear intention, and many readers see it as the colour of a mind that has not yet been clouded.","What is striking is who sits where. Arjuna is the warrior, but Krishna holds the reins. When the war was about to begin, Duryodhana and Arjuna had both gone to Krishna for help. Krishna offered a choice between his large army and himself as an unarmed companion. Duryodhana chose the army. Arjuna chose Krishna. In this verse, that choice is visible. The greatest power on the Pandava side is not a weapon but a relationship.","The conches are called divyau, divine. They are not weapons, and they do not strike anyone. They announce a presence. Where the Kaurava noise was sudden and scattered, this sound is deliberate, from two people who are standing together and who know why they are there.","The Katha Upanishad compares the self to a rider and the body to a chariot, with the intellect as the charioteer and the mind as the reins. Many teachers read the Gita''s opening scene in this light. The question for a seeker is simple and uncomfortable. In your own chariot, who is holding the reins right now? Is it habit, fear, someone else''s opinion, or a guide you trust and have chosen on purpose? The rest of the Gita is the story of what happens when Arjuna finally hands the reins to the right guide, and then listens."]'::jsonb,
  '[{"num":"First","sanskrit":"ततः श्वेतैर्हयैर्युक्ते","gist":"Then, yoked with white horses","words":[{"sanskrit":"ततः","transliteration":"tataḥ","meaning":"then"},{"sanskrit":"श्वेतैः","transliteration":"śvetaiḥ","meaning":"with white"},{"sanskrit":"हयैः","transliteration":"hayaiḥ","meaning":"horses"},{"sanskrit":"युक्ते","transliteration":"yukte","meaning":"yoked"}]},{"num":"Second","sanskrit":"महति स्यन्दने स्थितौ","gist":"The two standing in the great chariot","words":[{"sanskrit":"महति","transliteration":"mahati","meaning":"in the great"},{"sanskrit":"स्यन्दने","transliteration":"syandane","meaning":"chariot"},{"sanskrit":"स्थितौ","transliteration":"sthitau","meaning":"the two standing"}]},{"num":"Third","sanskrit":"माधवः पाण्डवश्चैव","gist":"Madhava and the son of Pandu","words":[{"sanskrit":"माधवः","transliteration":"mādhavaḥ","meaning":"Madhava, a name of Krishna"},{"sanskrit":"पाण्डवः","transliteration":"pāṇḍavaḥ","meaning":"the son of Pandu, Arjuna"},{"sanskrit":"च एव","transliteration":"ca eva","meaning":"and also"}]},{"num":"Fourth","sanskrit":"दिव्यौ शङ्खौ प्रदध्मतुः","gist":"Blew their two divine conches","words":[{"sanskrit":"दिव्यौ","transliteration":"divyau","meaning":"two divine"},{"sanskrit":"शङ्खौ","transliteration":"śaṅkhau","meaning":"conches"},{"sanskrit":"प्रदध्मतुः","transliteration":"pradadhmatuḥ","meaning":"the two blew"}]}]'::jsonb,
  '[{"word":"ततः","iast":"tataḥ","meaning":"then"},{"word":"श्वेतैः","iast":"śvetaiḥ","meaning":"with white"},{"word":"हयैः","iast":"hayaiḥ","meaning":"horses"},{"word":"युक्ते","iast":"yukte","meaning":"yoked"},{"word":"महति","iast":"mahati","meaning":"in the great"},{"word":"स्यन्दने","iast":"syandane","meaning":"chariot"},{"word":"स्थितौ","iast":"sthitau","meaning":"the two standing"},{"word":"माधवः","iast":"mādhavaḥ","meaning":"Madhava, a name of Krishna"},{"word":"पाण्डवः","iast":"pāṇḍavaḥ","meaning":"the son of Pandu, Arjuna"},{"word":"च एव","iast":"ca eva","meaning":"and also"},{"word":"दिव्यौ","iast":"divyau","meaning":"two divine"},{"word":"शङ्खौ","iast":"śaṅkhau","meaning":"conches"},{"word":"प्रदध्मतुः","iast":"pradadhmatuḥ","meaning":"the two blew"}]'::jsonb,
  '[{"label":"Choices","title":"Choosing your guide","body":"Before a big decision, decide whom you will really listen to. A mentor with no stake in your pride is worth more than ten opinions from people who only want to please you."},{"label":"Home","title":"Standing together","body":"When a family faces illness or loss, the strongest thing is often two people in the same room, saying little, but not leaving. Be one of those two today."}]'::jsonb,
  'Pause. Who is holding the reins of your decisions right now, and did you choose that guide knowingly?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Katha Upanishad · 1.3.3","sanskrit":"आत्मानं रथिनं विद्धि शरीरं रथमेव तु","meaning":"Know the Self as the rider of the chariot and the body as the chariot itself. The image asks who is truly in charge of the journey."},{"source":"Bhagavad Gita · 18.61","sanskrit":"ईश्वरः सर्वभूतानां हृद्देशेऽर्जुन तिष्ठति","meaning":"Krishna says that the Lord dwells in the heart of all beings, which many readers take as the guide within each of us."},{"source":"Bhagavad Gita · 18.73","sanskrit":"नष्टो मोहः स्मृतिर्लब्धा त्वत्प्रसादान्मयाच्युत","meaning":"Arjuna says at the end that his confusion is gone and his clarity is restored, showing where the shared chariot finally leads."}]'::jsonb,
  '[{"question":"Why is Krishna called Madhava here?","answer":"Madhava is one of Krishna''s many names. It is commonly linked with his descent from the Madhu line of the Yadavas, and some traditions also read it as a title of affection. Using different names for him gives each verse a different shade of feeling."},{"question":"Why is Arjuna called Pandava?","answer":"Pandava means a son of Pandu, and all five brothers share the word. In this verse it points to Arjuna because he is paired with Krishna in the chariot. Elsewhere he is called Partha, Dhananjaya, Gudakesha and many other names."},{"question":"Does Krishna fight in the war?","answer":"Krishna had promised not to take up weapons in the war. His role is that of charioteer and counsellor to Arjuna. The Gita shows that guidance given at the right moment can matter as much as any weapon on the field."}]'::jsonb,
  '{"label":"← Gita 1.13","href":"/bhagavad-gita/chapter-1/sloka-13"}'::jsonb,
  '{"label":"Gita 1.15 →","href":"/bhagavad-gita/chapter-1/sloka-15"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the Lord within the heart (Gita 18.61)","href":"/bhagavad-gita/chapter-18/sloka-61"},{"label":"confusion gone, clarity regained (Gita 18.73)","href":"/bhagavad-gita/chapter-18/sloka-73"}]'::jsonb,
  ARRAY['bhagavad gita 1.14', 'tatah shvetair hayair yukte meaning']::text[],
  763,
  'Bhagavad Gita 1.14 Meaning: Krishna and Arjuna''s Chariot | Project Pranava',
  'Bhagavad Gita 1.14 with Sanskrit and word meanings: Krishna and Arjuna sound their divine conches from a chariot of white horses, and what it teaches us.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.15 (sloka-15)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  15,
  'BG 1.15',
  'sloka-15',
  '/bhagavad-gita/chapter-1/sloka-15',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 15',
  'सञ्जय उवाच',
  'पाञ्चजन्यं हृषीकेशो देवदत्तं धनञ्जयः ।
पौण्ड्रं दध्मौ महाशङ्खं भीमकर्मा वृकोदरः ॥ १-१५ ॥',
  'pāñcajanyaṁ hṛṣīkeśo devadattaṁ dhanañjayaḥ
pauṇḍraṁ dadhmau mahā-śaṅkhaṁ bhīma-karmā vṛkodaraḥ',
  'Each conch has a name',
  'Hrishikesha blew Panchajanya, Dhananjaya blew Devadatta, and Vrikodara, the doer of fearsome deeds, blew the great conch Paundra.',
  'ProjectPranava Editorial Translation',
  'Sanjaya continues describing the Pandava side. Krishna, Arjuna and Bhima each sound a conch with its own name, and each of them is addressed by a title that says something about who he is.',
  'Names in the Gita are never random. When a person is called by a title, the title often tells us what that person is being asked to become.',
  'Names in the Gita are never random. When a person is called by a title, the title often tells us what that person is being asked to become.

This verse gives each of three heroes a conch with a name and a title for the one who blows it. The Gita is slowing down on purpose. After the confused noise of the Kaurava side, we are made to look at each Pandava voice one by one.

Begin with Krishna, called Hrishikesha. The word joins hrishika, meaning the senses, with isha, meaning lord, and so it names one who is master of the senses. His conch is Panchajanya. Puranic tradition says he won it from a sea-dwelling being called Panchajana, and the conch therefore carries a story of his own earlier victories. It is meaningful that the one called master of the senses is the one holding the reins of Arjuna''s chariot. The Gita will soon teach that the restless senses and the unsteady mind are the real battlefield, and the master of the senses is the right teacher for that field.

Then Arjuna, called Dhananjaya, winner of wealth. The epic connects this name with the wealth he gathered in the conquests that supported Yudhishthira''s royal sacrifice. His conch is Devadatta, god-given. A person with a gift received from above is now facing the test of whether he will use it wisely.

Finally Bhima, called Vrikodara, the wolf-bellied, and also bhima-karma, the doer of terrifying deeds. His conch Paundra is described as a great conch, and the verse adds mahā to remind us of its size. Bhima is the strong, fierce and honest brother, whose anger had been held back for years by his loyalty to Yudhishthira.

A seeker can read this as a quiet lesson about identity. The Gita does not describe these men by rank alone. It describes them by quality: mastery, victory, strength. Each name is a mirror asking what we are known for, and whether it is what we want to be known for. Your own life already has a few names attached to it. Some are given by others, and some you have chosen. The practice of this verse is to look at them honestly and to ask which ones are worth living up to.',
  '["This verse gives each of three heroes a conch with a name and a title for the one who blows it. The Gita is slowing down on purpose. After the confused noise of the Kaurava side, we are made to look at each Pandava voice one by one.","Begin with Krishna, called Hrishikesha. The word joins hrishika, meaning the senses, with isha, meaning lord, and so it names one who is master of the senses. His conch is Panchajanya. Puranic tradition says he won it from a sea-dwelling being called Panchajana, and the conch therefore carries a story of his own earlier victories. It is meaningful that the one called master of the senses is the one holding the reins of Arjuna''s chariot. The Gita will soon teach that the restless senses and the unsteady mind are the real battlefield, and the master of the senses is the right teacher for that field.","Then Arjuna, called Dhananjaya, winner of wealth. The epic connects this name with the wealth he gathered in the conquests that supported Yudhishthira''s royal sacrifice. His conch is Devadatta, god-given. A person with a gift received from above is now facing the test of whether he will use it wisely.","Finally Bhima, called Vrikodara, the wolf-bellied, and also bhima-karma, the doer of terrifying deeds. His conch Paundra is described as a great conch, and the verse adds mahā to remind us of its size. Bhima is the strong, fierce and honest brother, whose anger had been held back for years by his loyalty to Yudhishthira.","A seeker can read this as a quiet lesson about identity. The Gita does not describe these men by rank alone. It describes them by quality: mastery, victory, strength. Each name is a mirror asking what we are known for, and whether it is what we want to be known for. Your own life already has a few names attached to it. Some are given by others, and some you have chosen. The practice of this verse is to look at them honestly and to ask which ones are worth living up to."]'::jsonb,
  '[{"num":"First","sanskrit":"पाञ्चजन्यं हृषीकेशो","gist":"Hrishikesha with Panchajanya","words":[{"sanskrit":"पाञ्चजन्यम्","transliteration":"pāñcajanyam","meaning":"the conch named Panchajanya"},{"sanskrit":"हृषीकेशः","transliteration":"hṛṣīkeśaḥ","meaning":"Krishna, the master of the senses"}]},{"num":"Second","sanskrit":"देवदत्तं धनञ्जयः","gist":"Dhananjaya with Devadatta","words":[{"sanskrit":"देवदत्तम्","transliteration":"devadattam","meaning":"the conch Devadatta, god-given"},{"sanskrit":"धनञ्जयः","transliteration":"dhanañjayaḥ","meaning":"Arjuna, the winner of wealth"}]},{"num":"Third","sanskrit":"पौण्ड्रं दध्मौ महाशङ्खं","gist":"The great conch Paundra was blown","words":[{"sanskrit":"पौण्ड्रम्","transliteration":"pauṇḍram","meaning":"the conch named Paundra"},{"sanskrit":"दध्मौ","transliteration":"dadhmau","meaning":"blew"},{"sanskrit":"महाशङ्खम्","transliteration":"mahā-śaṅkham","meaning":"the great conch"}]},{"num":"Fourth","sanskrit":"भीमकर्मा वृकोदरः","gist":"By Vrikodara of fearsome deeds","words":[{"sanskrit":"भीम-कर्मा","transliteration":"bhīma-karmā","meaning":"one of fearsome action"},{"sanskrit":"वृकोदरः","transliteration":"vṛkodaraḥ","meaning":"Bhima, the wolf-bellied"}]}]'::jsonb,
  '[{"word":"पाञ्चजन्यम्","iast":"pāñcajanyam","meaning":"the conch named Panchajanya"},{"word":"हृषीकेशः","iast":"hṛṣīkeśaḥ","meaning":"Krishna, the master of the senses"},{"word":"देवदत्तम्","iast":"devadattam","meaning":"the conch Devadatta, god-given"},{"word":"धनञ्जयः","iast":"dhanañjayaḥ","meaning":"Arjuna, the winner of wealth"},{"word":"पौण्ड्रम्","iast":"pauṇḍram","meaning":"the conch named Paundra"},{"word":"दध्मौ","iast":"dadhmau","meaning":"blew"},{"word":"महाशङ्खम्","iast":"mahā-śaṅkham","meaning":"the great conch"},{"word":"भीम-कर्मा","iast":"bhīma-karmā","meaning":"one of fearsome action"},{"word":"वृकोदरः","iast":"vṛkodaraḥ","meaning":"Bhima, the wolf-bellied"}]'::jsonb,
  '[{"label":"Self","title":"The name you answer to","body":"Think of how others describe you in one word, such as reliable, sharp or tired. Decide whether that word is something you have earned or something you simply fell into. Choose one quality to deepen this week."},{"label":"Work","title":"Giving credit by name","body":"When your team wins, say each person''s name and what they did. People who are named for their real contribution tend to become even more of what the name describes."}]'::jsonb,
  'Pause. If someone described the real you in a single title, what would they say, and is it a title you wish to keep?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.58","sanskrit":"यदा संहरते चायं कूर्मोऽङ्गानीव सर्वशः","meaning":"When one draws the senses in from their objects as a tortoise draws in its limbs, wisdom becomes firmly established."},{"source":"Bhagavad Gita · 3.42","sanskrit":"इन्द्रियाणि पराण्याहुरिन्द्रियेभ्यः परं मनः","meaning":"The senses are said to be great, but the mind is higher than the senses. The verse guides us from outer control to inner understanding."},{"source":"Bhagavad Gita · 10.22","sanskrit":"इन्द्रियाणां मनश्चास्मि भूतानामस्मि चेतना","meaning":"Krishna says that among the senses he is the mind and among living beings he is consciousness."}]'::jsonb,
  '[{"question":"What does Hrishikesha mean?","answer":"The name joins hṛṣīka, the senses, and īśa, lord. It means the master or lord of the senses. Krishna is called this when he acts as Arjuna''s charioteer, pointing to the idea that a guide who has mastered the senses can steady one who has not."},{"question":"What does Dhananjaya mean?","answer":"Dhananjaya means the winner of wealth. The epic links the name with the wealth Arjuna collected in the campaigns before the Rajasuya sacrifice. In the Gita it also reminds us that a person known for success must still face the question of right action."},{"question":"Why is Bhima called Vrikodara?","answer":"Vrikodara means wolf-bellied. The epic describes Bhima as having a great and ever-hungry appetite, said to come from a fire called Vrika in his stomach. The name carries his image as the strongest and most direct of the Pandava brothers."}]'::jsonb,
  '{"label":"← Gita 1.14","href":"/bhagavad-gita/chapter-1/sloka-14"}'::jsonb,
  '{"label":"Gita 1.16 →","href":"/bhagavad-gita/chapter-1/sloka-16"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the senses and the mind (Gita 3.42)","href":"/bhagavad-gita/chapter-3/sloka-42"},{"label":"the tortoise who draws in its limbs (Gita 2.58)","href":"/bhagavad-gita/chapter-2/sloka-58"}]'::jsonb,
  ARRAY['bhagavad gita 1.15', 'panchajanyam hrishikesho devadattam meaning']::text[],
  755,
  'Bhagavad Gita 1.15 Meaning: Panchajanya and Devadatta | Project Pranava',
  'Bhagavad Gita 1.15 with Sanskrit and word meanings: the named conches of Krishna, Arjuna and Bhima, and why each name carries a meaning for the seeker.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.16 (sloka-16)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  16,
  'BG 1.16',
  'sloka-16',
  '/bhagavad-gita/chapter-1/sloka-16',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 16',
  'सञ्जय उवाच',
  'अनन्तविजयं राजा कुन्तीपुत्रो युधिष्ठिरः ।
नकुलः सहदेवश्च सुघोषमणिपुष्पकौ ॥ १-१६ ॥',
  'anantavijayaṁ rājā kuntī-putro yudhiṣṭhiraḥ
nakulaḥ sahadevaś ca sughoṣa-maṇipuṣpakau',
  'The conch of endless victory',
  'King Yudhishthira, the son of Kunti, blew Anantavijaya; Nakula and Sahadeva blew Sughosha and Manipushpaka.',
  'ProjectPranava Editorial Translation',
  'Sanjaya names the remaining Pandava brothers. The eldest, Yudhishthira, comes after Krishna, Arjuna and Bhima, and the twins follow him.',
  'The eldest brother''s conch is called endless victory, yet the Gita will show that the only victory without an end is the one won inside.',
  'The eldest brother''s conch is called endless victory, yet the Gita will show that the only victory without an end is the one won inside.

Now the verse turns to the other three brothers. Yudhishthira, here called king and son of Kunti, blows a conch named Anantavijaya. The name means endless victory. Nakula and Sahadeva, the twin sons of Madri, blow Sughosha, the sweet-sounding, and Manipushpaka, the jewel-flower. Together with Arjuna and Bhima in the earlier verse, the five Pandavas are now all accounted for.

Look at the order for a moment. Yudhishthira is the eldest, yet he is named after Krishna, Arjuna and Bhima. Some readers see in this a quiet humility. Others simply see Sanjaya following the order of the narrative. Either way, it reminds us that the Pandava side is not led by pride of rank. Yudhishthira''s name itself means one who is steady in battle, a title that later teachers often read as steadiness of mind in the midst of difficulty.

The name of his conch invites a deeper question. What would an endless victory be? Every worldly victory ends. Kingdoms are won and lost, and even the most complete triumph is passed on to others in time. The epic knows this well, and the story of the Pandavas after the war is not a story of simple celebration. If a victory can truly have no end, it must be a victory of a different kind, the steadiness of one who has stopped being governed by gain and loss.

The Gita will describe that victory later, when Krishna speaks of one who has conquered the self by the self. For now the verse offers a gentle contrast. The elder''s conch speaks of victory, while the twins'' conches speak of sweetness and beauty. Even on a battlefield, the Pandava voice is not made only of force. There is room for a gentle sound.

Yudhishthira is also honest about his own difficulties. The epic never hides that the man known for truth and righteousness once gambled away his kingdom. A reader who knows this learns something comforting. The Gita is not addressed to flawless people. It is addressed to those who are still learning, who have slipped, and who can still choose to stand steady again.',
  '["Now the verse turns to the other three brothers. Yudhishthira, here called king and son of Kunti, blows a conch named Anantavijaya. The name means endless victory. Nakula and Sahadeva, the twin sons of Madri, blow Sughosha, the sweet-sounding, and Manipushpaka, the jewel-flower. Together with Arjuna and Bhima in the earlier verse, the five Pandavas are now all accounted for.","Look at the order for a moment. Yudhishthira is the eldest, yet he is named after Krishna, Arjuna and Bhima. Some readers see in this a quiet humility. Others simply see Sanjaya following the order of the narrative. Either way, it reminds us that the Pandava side is not led by pride of rank. Yudhishthira''s name itself means one who is steady in battle, a title that later teachers often read as steadiness of mind in the midst of difficulty.","The name of his conch invites a deeper question. What would an endless victory be? Every worldly victory ends. Kingdoms are won and lost, and even the most complete triumph is passed on to others in time. The epic knows this well, and the story of the Pandavas after the war is not a story of simple celebration. If a victory can truly have no end, it must be a victory of a different kind, the steadiness of one who has stopped being governed by gain and loss.","The Gita will describe that victory later, when Krishna speaks of one who has conquered the self by the self. For now the verse offers a gentle contrast. The elder''s conch speaks of victory, while the twins'' conches speak of sweetness and beauty. Even on a battlefield, the Pandava voice is not made only of force. There is room for a gentle sound.","Yudhishthira is also honest about his own difficulties. The epic never hides that the man known for truth and righteousness once gambled away his kingdom. A reader who knows this learns something comforting. The Gita is not addressed to flawless people. It is addressed to those who are still learning, who have slipped, and who can still choose to stand steady again."]'::jsonb,
  '[{"num":"First","sanskrit":"अनन्तविजयं राजा","gist":"King with Anantavijaya, the endless victory","words":[{"sanskrit":"अनन्तविजयम्","transliteration":"anantavijayam","meaning":"the conch named Anantavijaya, endless victory"},{"sanskrit":"राजा","transliteration":"rājā","meaning":"the king"}]},{"num":"Second","sanskrit":"कुन्तीपुत्रो युधिष्ठिरः","gist":"Yudhishthira, the son of Kunti","words":[{"sanskrit":"कुन्ती-पुत्रः","transliteration":"kuntī-putraḥ","meaning":"the son of Kunti"},{"sanskrit":"युधिष्ठिरः","transliteration":"yudhiṣṭhiraḥ","meaning":"Yudhishthira, steady in battle"}]},{"num":"Third","sanskrit":"नकुलः सहदेवश्च","gist":"Nakula and Sahadeva","words":[{"sanskrit":"नकुलः","transliteration":"nakulaḥ","meaning":"Nakula"},{"sanskrit":"सहदेवः","transliteration":"sahadevaḥ","meaning":"Sahadeva"},{"sanskrit":"च","transliteration":"ca","meaning":"and"}]},{"num":"Fourth","sanskrit":"सुघोषमणिपुष्पकौ","gist":"Sughosha and Manipushpaka","words":[{"sanskrit":"सुघोष-मणिपुष्पकौ","transliteration":"sughoṣa-maṇipuṣpakau","meaning":"the two conches Sughosha and Manipushpaka"}]}]'::jsonb,
  '[{"word":"अनन्तविजयम्","iast":"anantavijayam","meaning":"the conch named Anantavijaya, endless victory"},{"word":"राजा","iast":"rājā","meaning":"the king"},{"word":"कुन्ती-पुत्रः","iast":"kuntī-putraḥ","meaning":"the son of Kunti"},{"word":"युधिष्ठिरः","iast":"yudhiṣṭhiraḥ","meaning":"Yudhishthira, steady in battle"},{"word":"नकुलः","iast":"nakulaḥ","meaning":"Nakula"},{"word":"सहदेवः","iast":"sahadevaḥ","meaning":"Sahadeva"},{"word":"च","iast":"ca","meaning":"and"},{"word":"सुघोष-मणिपुष्पकौ","iast":"sughoṣa-maṇipuṣpakau","meaning":"the two conches Sughosha and Manipushpaka"}]'::jsonb,
  '[{"label":"Life","title":"Defining a win","body":"Before a hard negotiation or exam, write down what a good result would truly look like beyond the score or the deal. Aim for the kind of win you would still be glad of in ten years."},{"label":"Family","title":"The gentler voice","body":"In a household, someone is usually the firm voice and someone is the soft one. Appreciate the soft voice today. Calm and kindness often keep a family together more than force does."}]'::jsonb,
  'Pause. If your conch had a name, what lasting victory would you want it to announce?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Mundaka Upanishad · 3.1.6","sanskrit":"सत्यमेव जयते नानृतम्","meaning":"Truth alone triumphs, not falsehood. It is the old Indian statement of the victory that does not fade."},{"source":"Bhagavad Gita · 6.6","sanskrit":"बन्धुरात्मात्मनस्तस्य येनात्मैवात्मना जितः","meaning":"For the one who has conquered the self by the self, the self is a friend. This is the inner victory that the verse points toward."},{"source":"Bhagavad Gita · 2.38","sanskrit":"सुखदुःखे समे कृत्वा लाभालाभौ जयाजयौ","meaning":"Treating pleasure and pain, gain and loss, victory and defeat alike, one should then engage in action and incur no sin."}]'::jsonb,
  '[{"question":"What does Yudhishthira mean?","answer":"The name is usually explained as steady in battle, from yudhi, in battle, and sthira, steady. Teachers often extend it to mean steady in the battle of life, one who stays calm under pressure. It suits the eldest brother, known for his devotion to truth."},{"question":"Who were Nakula and Sahadeva?","answer":"They were the twin sons of Madri, the second wife of Pandu, and they were raised with the other brothers by Kunti. Nakula was known for his skill with horses and beauty, and Sahadeva for his knowledge and calm judgement."},{"question":"What is endless victory in the Gita''s view?","answer":"The Gita does not equate victory with the outcome of the war. Later chapters describe the conquest of anger, desire and fear as the lasting win. A battlefield result can change, but a mind that is truly steady does not need to win again each day."}]'::jsonb,
  '{"label":"← Gita 1.15","href":"/bhagavad-gita/chapter-1/sloka-15"}'::jsonb,
  '{"label":"Gita 1.17 →","href":"/bhagavad-gita/chapter-1/sloka-17"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"conquering oneself (Gita 6.6)","href":"/bhagavad-gita/chapter-6/sloka-6"},{"label":"equal in gain and loss, victory and defeat (Gita 2.38)","href":"/bhagavad-gita/chapter-2/sloka-38"}]'::jsonb,
  ARRAY['bhagavad gita 1.16', 'anantavijayam raja kunti putro yudhishthira meaning']::text[],
  736,
  'Bhagavad Gita 1.16 Meaning: Yudhishthira''s Anantavijaya | Project Pranava',
  'Bhagavad Gita 1.16 with Sanskrit and word meanings: Yudhishthira, Nakula and Sahadeva sound their conches, and what endless victory really means.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.17 (sloka-17)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  17,
  'BG 1.17',
  'sloka-17',
  '/bhagavad-gita/chapter-1/sloka-17',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 17',
  'सञ्जय उवाच',
  'काश्यश्च परमेष्वासः शिखण्डी च महारथः ।
धृष्टद्युम्नो विराटश्च सात्यकिश्चापराजितः ॥ १-१७ ॥',
  'kāśyaś ca parameṣvāsaḥ śikhaṇḍī ca mahā-rathaḥ
dhṛṣṭadyumno virāṭaś ca sātyakiś cāparājitaḥ',
  'Allies with a story',
  'The king of Kashi, a supreme archer, and Shikhandi the great chariot warrior, Dhrishtadyumna and Virata, and Satyaki the unconquered, all sounded their conches too.',
  'ProjectPranava Editorial Translation',
  'Sanjaya continues the list of Pandava allies. The sentence runs on into the next verse, where the verb finally arrives and tells us that each of them blew a conch.',
  'Every name on this list carries a history, and the history explains why the person is standing here today.',
  'Every name on this list carries a history, and the history explains why the person is standing here today.

This verse is a continuation of a list that began in verse sixteen, and its verb arrives only in verse eighteen. Sanjaya names five more allies of the Pandavas, and each of them carries a story that the original audience would have known well.

The king of Kashi is called a supreme archer. Kashi was the land whose three princesses, Amba, Ambika and Ambalika, were carried off by Bhishma from their own svayamvara to be married to his half-brother. The memory of that act sits quietly behind this line. A king from that land now stands against the army in which Bhishma is the commander.

Shikhandi is named next, as a great chariot warrior. The epic tells that Shikhandi is the rebirth of Amba, who vowed to be the cause of Bhishma''s fall. Bhishma, true to his code, would not raise his weapon against Shikhandi, and this became the means by which he was finally undone on the battlefield. Few lines in the epic show so clearly how a wrong, once done, returns.

Dhrishtadyumna is the son of Drupada, born from the sacrificial fire, and the epic says he was born to bring about the fall of Drona. He became the commander of the Pandava army. Virata is the king in whose court the Pandavas hid in their last year of exile, and Satyaki is the loyal disciple of Arjuna, called aparajita, unconquered.

What binds these figures is a shared sense of wrong waiting to be set right. Some are here out of loyalty, some out of old injury, and some out of a destiny they did not choose. The verse quietly tells us that no battle is only about the present day. Every conflict is carried forward by what came before it.

The Gita itself later says that the path of action is hard to understand, because many unseen causes lie behind any deed. A seeker can use this verse as a reminder. When you meet someone''s anger, ask what story stands behind it, and ask the same about your own.',
  '["This verse is a continuation of a list that began in verse sixteen, and its verb arrives only in verse eighteen. Sanjaya names five more allies of the Pandavas, and each of them carries a story that the original audience would have known well.","The king of Kashi is called a supreme archer. Kashi was the land whose three princesses, Amba, Ambika and Ambalika, were carried off by Bhishma from their own svayamvara to be married to his half-brother. The memory of that act sits quietly behind this line. A king from that land now stands against the army in which Bhishma is the commander.","Shikhandi is named next, as a great chariot warrior. The epic tells that Shikhandi is the rebirth of Amba, who vowed to be the cause of Bhishma''s fall. Bhishma, true to his code, would not raise his weapon against Shikhandi, and this became the means by which he was finally undone on the battlefield. Few lines in the epic show so clearly how a wrong, once done, returns.","Dhrishtadyumna is the son of Drupada, born from the sacrificial fire, and the epic says he was born to bring about the fall of Drona. He became the commander of the Pandava army. Virata is the king in whose court the Pandavas hid in their last year of exile, and Satyaki is the loyal disciple of Arjuna, called aparajita, unconquered.","What binds these figures is a shared sense of wrong waiting to be set right. Some are here out of loyalty, some out of old injury, and some out of a destiny they did not choose. The verse quietly tells us that no battle is only about the present day. Every conflict is carried forward by what came before it.","The Gita itself later says that the path of action is hard to understand, because many unseen causes lie behind any deed. A seeker can use this verse as a reminder. When you meet someone''s anger, ask what story stands behind it, and ask the same about your own."]'::jsonb,
  '[{"num":"First","sanskrit":"काश्यश्च परमेष्वासः","gist":"The king of Kashi, a supreme archer","words":[{"sanskrit":"काश्यः","transliteration":"kāśyaḥ","meaning":"the king of Kashi"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"परम-इष्वासः","transliteration":"parama-iṣvāsaḥ","meaning":"a supreme archer"}]},{"num":"Second","sanskrit":"शिखण्डी च महारथः","gist":"And Shikhandi, the great chariot warrior","words":[{"sanskrit":"शिखण्डी","transliteration":"śikhaṇḍī","meaning":"Shikhandi"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"महारथः","transliteration":"mahārathaḥ","meaning":"great chariot warrior"}]},{"num":"Third","sanskrit":"धृष्टद्युम्नो विराटश्च","gist":"Dhrishtadyumna and Virata","words":[{"sanskrit":"धृष्टद्युम्नः","transliteration":"dhṛṣṭadyumnaḥ","meaning":"Dhrishtadyumna"},{"sanskrit":"विराटः","transliteration":"virāṭaḥ","meaning":"Virata"},{"sanskrit":"च","transliteration":"ca","meaning":"and"}]},{"num":"Fourth","sanskrit":"सात्यकिश्चापराजितः","gist":"And Satyaki, the unconquered","words":[{"sanskrit":"सात्यकिः","transliteration":"sātyakiḥ","meaning":"Satyaki"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"अपराजितः","transliteration":"aparājitaḥ","meaning":"unconquered, never defeated"}]}]'::jsonb,
  '[{"word":"काश्यः","iast":"kāśyaḥ","meaning":"the king of Kashi"},{"word":"च","iast":"ca","meaning":"and"},{"word":"परम-इष्वासः","iast":"parama-iṣvāsaḥ","meaning":"a supreme archer"},{"word":"शिखण्डी","iast":"śikhaṇḍī","meaning":"Shikhandi"},{"word":"च","iast":"ca","meaning":"and"},{"word":"महारथः","iast":"mahārathaḥ","meaning":"great chariot warrior"},{"word":"धृष्टद्युम्नः","iast":"dhṛṣṭadyumnaḥ","meaning":"Dhrishtadyumna"},{"word":"विराटः","iast":"virāṭaḥ","meaning":"Virata"},{"word":"च","iast":"ca","meaning":"and"},{"word":"सात्यकिः","iast":"sātyakiḥ","meaning":"Satyaki"},{"word":"च","iast":"ca","meaning":"and"},{"word":"अपराजितः","iast":"aparājitaḥ","meaning":"unconquered, never defeated"}]'::jsonb,
  '[{"label":"Relationships","title":"The old injury","body":"When a colleague or relative reacts too strongly to a small thing, remember that you may be touching a larger story you do not know. Respond to the person, not just the moment."},{"label":"Self","title":"Your own story","body":"Notice the one situation that always makes you react more than it should. Trace it back to its first appearance in your life. Naming where it began often loosens its hold."}]'::jsonb,
  'Pause. Which old wound or old loyalty is shaping the side you stand on today?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 4.17","sanskrit":"गहना कर्मणो गतिः","meaning":"The course of action is deep and hard to understand. This is a reminder to look beyond the surface of what people do."},{"source":"Bhagavad Gita · 18.14","sanskrit":"अधिष्ठानं तथा कर्ता करणं च पृथग्विधम्","meaning":"Action has many factors, namely the place, the doer, the instruments, the various efforts, and, as the fifth, providence."},{"source":"Rigveda · 10.191.2","sanskrit":"संगच्छध्वं संवदध्वं सं वो मनांसि जानताम्","meaning":"Move together, speak together, and let your minds be of one understanding. It is a prayer for allies to be truly united."}]'::jsonb,
  '[{"question":"Who was Shikhandi?","answer":"Shikhandi was the child of Drupada and is said in the epic to be the rebirth of Amba, a princess of Kashi wronged by Bhishma. Bhishma refused to fight Shikhandi because of his earlier identity, which allowed Arjuna to bring him down from behind Shikhandi in the war."},{"question":"Who was Dhrishtadyumna?","answer":"He was the son of King Drupada, born from the sacrificial fire along with his sister Draupadi. The epic says he was born to bring about the fall of Drona, and he served as commander-in-chief of the Pandava army during the war."},{"question":"Why does this verse seem to have no verb?","answer":"In Sanskrit a sentence can run across more than one verse. Verses 16, 17 and 18 form one sentence, and the verb dadhmuḥ, meaning blew, appears only in verse 18. The list of names builds up until the action is finally named."}]'::jsonb,
  '{"label":"← Gita 1.16","href":"/bhagavad-gita/chapter-1/sloka-16"}'::jsonb,
  '{"label":"Gita 1.18 →","href":"/bhagavad-gita/chapter-1/sloka-18"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the hidden depths of action (Gita 4.17)","href":"/bhagavad-gita/chapter-4/sloka-17"},{"label":"the five factors behind every deed (Gita 18.14)","href":"/bhagavad-gita/chapter-18/sloka-14"}]'::jsonb,
  ARRAY['bhagavad gita 1.17', 'kashyas ca parameshvasah shikhandi meaning']::text[],
  729,
  'Bhagavad Gita 1.17 Meaning: Shikhandi and Dhrishtadyumna | Project Pranava',
  'Bhagavad Gita 1.17 with Sanskrit and word meanings: the king of Kashi, Shikhandi, Dhrishtadyumna, Virata and Satyaki, and the stories behind these allies.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.18 (sloka-18)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  18,
  'BG 1.18',
  'sloka-18',
  '/bhagavad-gita/chapter-1/sloka-18',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 18',
  'सञ्जय उवाच',
  'द्रुपदो द्रौपदेयाश्च सर्वशः पृथिवीपते ।
सौभद्रश्च महाबाहुः शङ्खान्दध्मुः पृथक्पृथक् ॥ १-१८ ॥',
  'drupado draupadeyāś ca sarvaśaḥ pṛthivī-pate
saubhadraś ca mahā-bāhuḥ śaṅkhān dadhmuḥ pṛthak pṛthak',
  'Each one blew in their own voice',
  'Drupada, the sons of Draupadi, O Lord of the earth, and the mighty-armed son of Subhadra, all blew their own conches, each one separately.',
  'ProjectPranava Editorial Translation',
  'Sanjaya completes the list of Pandava warriors who answered Bhishma''s challenge, then addresses Dhritarashtra directly as lord of the earth.',
  'A list of names ends with a verb at last, and the verb is shared by many different people who each sound their own note.',
  'A list of names ends with a verb at last, and the verb is shared by many different people who each sound their own note.

Sanjaya now closes the roll call of the Pandava side. The names so far began with Krishna and Arjuna, then Bhima, Yudhishthira and the twins, then Kashi''s king, Shikhandi, Dhrishtadyumna, Virata and Satyaki. This verse adds the last group: Drupada of Panchala, the five sons of Draupadi, and Abhimanyu, the son of Subhadra, whom the text calls mighty-armed. Only here, at the very end of a three-verse sentence, do we finally hear what all of them did. They blew their conches.

Notice how the grammar behaves. The list of names stretches across verses sixteen to eighteen, and the verb waits until the last line. A reader who follows patiently feels the pressure build, and the release comes in the final words: pṛthak pṛthak, each one separately. The sound was not one voice. It was many voices, each owning its own conch, each declaring its own readiness.

There is a thought here for anyone who works with others. A team is strongest when it is not one loud person with many quiet ones. Drupada was an old king, the sons of Draupadi were young men, and Abhimanyu was barely more than a boy in years. Yet nobody waited to be told to sound. Each took up the conch and blew. Shared purpose did not erase their individuality. It allowed every individual to speak in his own tone.

The address to Dhritarashtra, pṛthivī-pate, lord of the earth, is also worth a pause. Sanjaya is gently reminding the king whose responsibility this war is. A lord of the earth is a protector of people, and the sound being described is the sound of those people marching to battle. A leader cannot say that he only heard of it afterwards.

For a seeker, the verse offers a quiet question: what is my own conch, and do I ever blow it? Many of us wait for a leader''s signal before we offer our abilities. The Gita values the person who offers his best honestly, without competing and without shrinking. Do your part in your own voice, and let the larger harmony form around many such parts.',
  '["Sanjaya now closes the roll call of the Pandava side. The names so far began with Krishna and Arjuna, then Bhima, Yudhishthira and the twins, then Kashi''s king, Shikhandi, Dhrishtadyumna, Virata and Satyaki. This verse adds the last group: Drupada of Panchala, the five sons of Draupadi, and Abhimanyu, the son of Subhadra, whom the text calls mighty-armed. Only here, at the very end of a three-verse sentence, do we finally hear what all of them did. They blew their conches.","Notice how the grammar behaves. The list of names stretches across verses sixteen to eighteen, and the verb waits until the last line. A reader who follows patiently feels the pressure build, and the release comes in the final words: pṛthak pṛthak, each one separately. The sound was not one voice. It was many voices, each owning its own conch, each declaring its own readiness.","There is a thought here for anyone who works with others. A team is strongest when it is not one loud person with many quiet ones. Drupada was an old king, the sons of Draupadi were young men, and Abhimanyu was barely more than a boy in years. Yet nobody waited to be told to sound. Each took up the conch and blew. Shared purpose did not erase their individuality. It allowed every individual to speak in his own tone.","The address to Dhritarashtra, pṛthivī-pate, lord of the earth, is also worth a pause. Sanjaya is gently reminding the king whose responsibility this war is. A lord of the earth is a protector of people, and the sound being described is the sound of those people marching to battle. A leader cannot say that he only heard of it afterwards.","For a seeker, the verse offers a quiet question: what is my own conch, and do I ever blow it? Many of us wait for a leader''s signal before we offer our abilities. The Gita values the person who offers his best honestly, without competing and without shrinking. Do your part in your own voice, and let the larger harmony form around many such parts."]'::jsonb,
  '[{"num":"First","sanskrit":"द्रुपदो द्रौपदेयाश्च","gist":"Drupada and the sons of Draupadi","words":[{"sanskrit":"द्रुपदः","transliteration":"drupadaḥ","meaning":"Drupada, king of Panchala"},{"sanskrit":"द्रौपदेयाः","transliteration":"draupadeyāḥ","meaning":"the sons of Draupadi"},{"sanskrit":"च","transliteration":"ca","meaning":"and"}]},{"num":"Second","sanskrit":"सर्वशः पृथिवीपते","gist":"All of them, O lord of the earth","words":[{"sanskrit":"सर्वशः","transliteration":"sarvaśaḥ","meaning":"all of them, on every side"},{"sanskrit":"पृथिवी-पते","transliteration":"pṛthivī-pate","meaning":"O lord of the earth, addressing Dhritarashtra"}]},{"num":"Third","sanskrit":"सौभद्रश्च महाबाहुः","gist":"And the mighty-armed son of Subhadra","words":[{"sanskrit":"सौभद्रः","transliteration":"saubhadraḥ","meaning":"Abhimanyu, son of Subhadra"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"महा-बाहुः","transliteration":"mahā-bāhuḥ","meaning":"the mighty-armed one"}]},{"num":"Fourth","sanskrit":"शङ्खान्दध्मुः पृथक्पृथक्","gist":"They blew their conches, each separately","words":[{"sanskrit":"शङ्खान्","transliteration":"śaṅkhān","meaning":"conches"},{"sanskrit":"दध्मुः","transliteration":"dadhmuḥ","meaning":"they blew"},{"sanskrit":"पृथक् पृथक्","transliteration":"pṛthak pṛthak","meaning":"each one separately"}]}]'::jsonb,
  '[{"word":"द्रुपदः","iast":"drupadaḥ","meaning":"Drupada, king of Panchala"},{"word":"द्रौपदेयाः","iast":"draupadeyāḥ","meaning":"the sons of Draupadi"},{"word":"च","iast":"ca","meaning":"and"},{"word":"सर्वशः","iast":"sarvaśaḥ","meaning":"all of them, on every side"},{"word":"पृथिवी-पते","iast":"pṛthivī-pate","meaning":"O lord of the earth, addressing Dhritarashtra"},{"word":"सौभद्रः","iast":"saubhadraḥ","meaning":"Abhimanyu, son of Subhadra"},{"word":"च","iast":"ca","meaning":"and"},{"word":"महा-बाहुः","iast":"mahā-bāhuḥ","meaning":"the mighty-armed one"},{"word":"शङ्खान्","iast":"śaṅkhān","meaning":"conches"},{"word":"दध्मुः","iast":"dadhmuḥ","meaning":"they blew"},{"word":"पृथक् पृथक्","iast":"pṛthak pṛthak","meaning":"each one separately"}]'::jsonb,
  '[{"label":"Work","title":"A team meeting","body":"In your next meeting, notice who stays silent. Invite one quiet colleague to share an idea before the confident voices begin. A group sounds fuller when every conch gets its turn."},{"label":"Family","title":"Everyone has a part","body":"At a festival or family task, give each member, even the youngest, a small job of their own. People feel belonging when they are asked to contribute rather than to merely attend."}]'::jsonb,
  'Pause. Where have you been waiting for someone else''s signal before offering your own voice?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Rigveda · 10.191.2","sanskrit":"सं गच्छध्वं सं वदध्वं सं वो मनांसि जानताम्","meaning":"Move together, speak together, let your minds be of one understanding. Shared purpose is the root of a strong community."},{"source":"Bhagavad Gita · 3.35","sanskrit":"श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात्","meaning":"One''s own duty, even imperfectly done, is better than another''s duty done well. Each person has a way of contributing that is truly theirs."},{"source":"Bhagavad Gita · 18.46","sanskrit":"स्वकर्मणा तमभ्यर्च्य सिद्धिं विन्दति मानवः","meaning":"By worshipping the Divine through their own work, a person reaches fulfilment. Everyday duty becomes an offering."}]'::jsonb,
  '[{"question":"Who is Abhimanyu in this verse?","answer":"He is called Saubhadra, the son of Subhadra, who was Krishna''s sister, and of Arjuna. He was young but already a brave and skilled warrior. His story in the Mahabharata is a moving one, and the epic honours him for his courage."},{"question":"Who are the sons of Draupadi?","answer":"They are the five sons born to Draupadi from the five Pandava brothers, one from each. Their names are Prativindhya, Sutasoma, Shrutakarma, Shatanika and Shrutasena. The verse calls them Draupadeyas, meaning Draupadi''s children."},{"question":"Why does the verse say each conch was blown separately?","answer":"The word pṛthak pṛthak stresses that every warrior sounded his own conch. It shows individual confidence within a shared cause. For a modern reader it is a reminder that unity does not require everyone to sound the same."}]'::jsonb,
  '{"label":"← Gita 1.17","href":"/bhagavad-gita/chapter-1/sloka-17"}'::jsonb,
  '{"label":"Gita 1.19 →","href":"/bhagavad-gita/chapter-1/sloka-19"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"doing your own duty well (Gita 3.35)","href":"/bhagavad-gita/chapter-3/sloka-35"},{"label":"work as worship (Gita 18.46)","href":"/bhagavad-gita/chapter-18/sloka-46"}]'::jsonb,
  ARRAY['bhagavad gita 1.18', 'drupado draupadeyas ca sarvasah prithivipate meaning']::text[],
  721,
  'Bhagavad Gita 1.18 Meaning: Every Conch Sounded Separately | Project Pranava',
  'Bhagavad Gita 1.18 with Sanskrit and word meanings: Drupada, Draupadi''s sons and Abhimanyu each blow their own conch, and what shared courage teaches.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.19 (sloka-19)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  19,
  'BG 1.19',
  'sloka-19',
  '/bhagavad-gita/chapter-1/sloka-19',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 19',
  'सञ्जय उवाच',
  'स घोषो धार्तराष्ट्राणां हृदयानि व्यदारयत् ।
नभश्च पृथिवीं चैव तुमुलो व्यनुनादयन् ॥ १-१९ ॥',
  'sa ghoṣo dhārtarāṣṭrāṇāṁ hṛdayāni vyadārayat
nabhaś ca pṛthivīṁ caiva tumulo vyanunādayan',
  'When the sound reached the heart',
  'That tumultuous sound, making the sky and the earth echo, tore apart the hearts of Dhritarashtra''s sons.',
  'ProjectPranava Editorial Translation',
  'After describing every Pandava conch, Sanjaya tells the blind king what the combined sound did to the Kaurava army.',
  'The first blow of the war is not an arrow. It is a sound, and it lands in the heart before it reaches the ear.',
  'The first blow of the war is not an arrow. It is a sound, and it lands in the heart before it reaches the ear.

This verse describes the effect of everything that came before. Conches have been blown by Krishna and Arjuna, Bhima, Yudhishthira, the twins and a long line of allies. Their combined sound rises, fills the air and rolls across the earth. Sanjaya says it tore the hearts of Dhritarashtra''s sons. The word is vyadārayat, which means split open or rent apart. It is a strong word, chosen to show that the sound did not merely startle the Kaurava army but unsettled it from within.

Why should a sound do that? Bhishma had sounded his conch earlier to cheer Duryodhana, and the Kaurava side had answered with its own noise. Yet the Pandava answer carried something that the other side lacked. The Pandavas had spent years in exile and had borne insult and loss, and they stood with Krishna. Many teachers read the verse as saying that a cause aligned with dharma carries a weight that mere volume cannot match. The Kaurava hearts did not break because of decibels. They broke because, deep down, they already knew that the ground they stood on was uneasy.

This is a sober idea. The Kaurava side had greater numbers, as Duryodhana himself boasted in verse ten, and still the sound of a smaller army could pierce them. When our conduct has been unjust, strength and numbers do not fully quiet the conscience. A quiet doubt waits behind the loud confidence, and any sudden challenge can bring it forward.

Notice also that the verse speaks of the heart, not the mind or the body. Fear first arrives as a feeling, long before we form an argument about it. The Gita will soon show Arjuna himself overwhelmed in the same way, with his limbs trembling and his bow slipping. The sound that frightened the Kaurava hearts will turn out to be a prelude to a very different kind of shaking, within Arjuna.

For a seeker, the lesson is to listen for the sounds in life that reach the heart. A hard truth from a friend, a sudden loss or a moment of silence may break open what we had sealed. Rather than muffling it with noise, we can ask what it is revealing. Often the heart is the first place that wisdom, and also fear, announce themselves.',
  '["This verse describes the effect of everything that came before. Conches have been blown by Krishna and Arjuna, Bhima, Yudhishthira, the twins and a long line of allies. Their combined sound rises, fills the air and rolls across the earth. Sanjaya says it tore the hearts of Dhritarashtra''s sons. The word is vyadārayat, which means split open or rent apart. It is a strong word, chosen to show that the sound did not merely startle the Kaurava army but unsettled it from within.","Why should a sound do that? Bhishma had sounded his conch earlier to cheer Duryodhana, and the Kaurava side had answered with its own noise. Yet the Pandava answer carried something that the other side lacked. The Pandavas had spent years in exile and had borne insult and loss, and they stood with Krishna. Many teachers read the verse as saying that a cause aligned with dharma carries a weight that mere volume cannot match. The Kaurava hearts did not break because of decibels. They broke because, deep down, they already knew that the ground they stood on was uneasy.","This is a sober idea. The Kaurava side had greater numbers, as Duryodhana himself boasted in verse ten, and still the sound of a smaller army could pierce them. When our conduct has been unjust, strength and numbers do not fully quiet the conscience. A quiet doubt waits behind the loud confidence, and any sudden challenge can bring it forward.","Notice also that the verse speaks of the heart, not the mind or the body. Fear first arrives as a feeling, long before we form an argument about it. The Gita will soon show Arjuna himself overwhelmed in the same way, with his limbs trembling and his bow slipping. The sound that frightened the Kaurava hearts will turn out to be a prelude to a very different kind of shaking, within Arjuna.","For a seeker, the lesson is to listen for the sounds in life that reach the heart. A hard truth from a friend, a sudden loss or a moment of silence may break open what we had sealed. Rather than muffling it with noise, we can ask what it is revealing. Often the heart is the first place that wisdom, and also fear, announce themselves."]'::jsonb,
  '[{"num":"First","sanskrit":"स घोषो धार्तराष्ट्राणां","gist":"That sound, for Dhritarashtra''s sons","words":[{"sanskrit":"सः","transliteration":"saḥ","meaning":"that"},{"sanskrit":"घोषः","transliteration":"ghoṣaḥ","meaning":"sound, roar"},{"sanskrit":"धार्तराष्ट्राणाम्","transliteration":"dhārtarāṣṭrāṇām","meaning":"of the sons of Dhritarashtra"}]},{"num":"Second","sanskrit":"हृदयानि व्यदारयत्","gist":"Tore their hearts apart","words":[{"sanskrit":"हृदयानि","transliteration":"hṛdayāni","meaning":"hearts"},{"sanskrit":"व्यदारयत्","transliteration":"vyadārayat","meaning":"split, tore apart"}]},{"num":"Third","sanskrit":"नभश्च पृथिवीं चैव","gist":"The sky and the earth also","words":[{"sanskrit":"नभः","transliteration":"nabhaḥ","meaning":"the sky"},{"sanskrit":"पृथिवीम्","transliteration":"pṛthivīm","meaning":"the earth"},{"sanskrit":"च एव","transliteration":"ca eva","meaning":"and also"}]},{"num":"Fourth","sanskrit":"तुमुलो व्यनुनादयन्","gist":"Thundering, making them resound","words":[{"sanskrit":"तुमुलः","transliteration":"tumulaḥ","meaning":"tumultuous, thundering"},{"sanskrit":"व्यनुनादयन्","transliteration":"vyanunādayan","meaning":"making resound, echoing through"}]}]'::jsonb,
  '[{"word":"सः","iast":"saḥ","meaning":"that"},{"word":"घोषः","iast":"ghoṣaḥ","meaning":"sound, roar"},{"word":"धार्तराष्ट्राणाम्","iast":"dhārtarāṣṭrāṇām","meaning":"of the sons of Dhritarashtra"},{"word":"हृदयानि","iast":"hṛdayāni","meaning":"hearts"},{"word":"व्यदारयत्","iast":"vyadārayat","meaning":"split, tore apart"},{"word":"नभः","iast":"nabhaḥ","meaning":"the sky"},{"word":"पृथिवीम्","iast":"pṛthivīm","meaning":"the earth"},{"word":"च एव","iast":"ca eva","meaning":"and also"},{"word":"तुमुलः","iast":"tumulaḥ","meaning":"tumultuous, thundering"},{"word":"व्यनुनादयन्","iast":"vyanunādayan","meaning":"making resound, echoing through"}]'::jsonb,
  '[{"label":"Life","title":"The inner alarm","body":"Notice when a small event makes you unusually tense or defensive. Ask whether the loudness is outside you or whether it is touching something you already doubt about your own conduct."},{"label":"Work","title":"Confidence and preparation","body":"Before an important presentation, be honest about what you have really prepared. Real confidence comes from earned preparation and fair dealing, and not from speaking loudly."}]'::jsonb,
  'Pause. What sound, word or event in your life tends to reach your heart before it reaches your reason?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.56","sanskrit":"दुःखेष्वनुद्विग्नमनाः सुखेषु विगतस्पृहः","meaning":"The steady sage is not shaken by sorrow and does not crave pleasure. Such calm is the answer to the trembling heart."},{"source":"Kena Upanishad · 2.3","sanskrit":"यस्यामतं तस्य मतं मतं यस्य न वेद सः","meaning":"What the wise do not claim to have grasped is truly known by them. Humility opens the heart to understanding."},{"source":"Katha Upanishad · 1.3.14","sanskrit":"उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत","meaning":"Arise, awake, and having found the wise, understand. The call to wake up is the call to look at the heart honestly."}]'::jsonb,
  '[{"question":"Why did the sound shatter the Kaurava hearts?","answer":"Sanjaya describes the effect, and teachers explain it in two ways. Outwardly, the Pandava conches rang out with disciplined confidence. Inwardly, those who had acted unjustly carried a hidden unease, and the sudden challenge disturbed it."},{"question":"Does the verse mean the Kauravas were cowards?","answer":"No. They were skilled warriors, and the epic says so. The verse describes a moment of inner shaking, which can happen to brave people when their conscience is troubled. It shows how fear and doubt work in anyone."},{"question":"What does vyadārayat mean?","answer":"It comes from the root dṝ, to tear or split, with the prefix vi. It means to rend apart. The strong word makes the sound felt as something that went right through the army and not just across the field."}]'::jsonb,
  '{"label":"← Gita 1.18","href":"/bhagavad-gita/chapter-1/sloka-18"}'::jsonb,
  '{"label":"Gita 1.20 →","href":"/bhagavad-gita/chapter-1/sloka-20"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the steady mind in sorrow (Gita 2.56)","href":"/bhagavad-gita/chapter-2/sloka-56"},{"label":"the calm of one established in wisdom (Gita 2.71)","href":"/bhagavad-gita/chapter-2/sloka-71"}]'::jsonb,
  ARRAY['bhagavad gita 1.19', 'sa ghoso dhartarashtranam hridayani vyadarayat meaning']::text[],
  741,
  'Bhagavad Gita 1.19 Meaning: The Sound That Pierced Hearts | Project Pranava',
  'Bhagavad Gita 1.19 with Sanskrit and word meanings: the roar of the Pandava conches shakes the Kaurava hearts, and how fear shows up when conscience is uneasy.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.20 (sloka-20)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  20,
  'BG 1.20',
  'sloka-20',
  '/bhagavad-gita/chapter-1/sloka-20',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 20',
  'सञ्जय उवाच',
  'अथ व्यवस्थितान्दृष्ट्वा धार्तराष्ट्रान्कपिध्वजः ।
प्रवृत्ते शस्त्रसम्पाते धनुरुद्यम्य पाण्डवः ॥ १-२० ॥',
  'atha vyavasthitān dṛṣṭvā dhārtarāṣṭrān kapi-dhvajaḥ
pravṛtte śastra-sampāte dhanur udyamya pāṇḍavaḥ',
  'The bow is lifted, the heart is not yet ready',
  'Sanjaya said: Then, seeing the sons of Dhritarashtra standing in battle formation, as the clash of weapons was about to begin, Arjuna, the Pandava whose banner bears the monkey, raised his bow.',
  'ProjectPranava Editorial Translation',
  'Both armies are drawn up and the first arrows are about to fly. Sanjaya describes to the blind king how Arjuna, standing in his chariot beside Krishna, takes up Gandiva to survey the enemy.',
  'Every great decision has a moment when the hand is already raised and the mind has not yet spoken. This verse freezes that moment.',
  'Every great decision has a moment when the hand is already raised and the mind has not yet spoken. This verse freezes that moment.

Sanjaya describes a picture that every reader can see at once. Two vast armies stand in order. Conches have sounded, drums have rolled, and the first volley of arrows is about to be released. In the middle of this readiness Arjuna lifts his bow. Nothing in the verse suggests doubt. He is the one who has trained for years, who won Draupadi at her swayamvara, who satisfied Drona and Shiva with his skill. The bow is not new in his hand.

The verse gives him a name that deserves attention: Kapidhvaja, the one whose banner carries the monkey. The flag on his chariot bore the figure of Hanuman, the great devotee whose strength came from complete surrender to Rama. It is a quiet detail. Before Arjuna says a single word to Krishna, the text reminds us what he rides under. Power that is connected to devotion is the real standard flying above this chariot.

Then comes the contrast the Gita will use to open its teaching. The warrior is physically ready, yet in only a few verses the same hands will tremble and the bow will slip. Skill does not guarantee steadiness. A person can be fully trained for a task and still be unprepared for what the task asks of the heart. Readiness has two halves, one of the arm and one of the mind, and the second half is usually the one we neglect.

Notice also the phrase pravritte shastra-sampate, when the clash was about to begin. Arjuna chooses to look at what he is about to do. He does not rush forward blindly. He stops, raises the bow, and asks to see the field. That small pause is the doorway through which the entire Gita enters. A life without pauses is a life without teachers, because no guidance can reach a mind that is already in motion.

For the seeker, the verse asks a simple question. At the edge of your own big step, an exam, a conversation, a change of work, do you take time to look clearly at what stands before you? Or do you step in simply because everything around you is moving?',
  '["Sanjaya describes a picture that every reader can see at once. Two vast armies stand in order. Conches have sounded, drums have rolled, and the first volley of arrows is about to be released. In the middle of this readiness Arjuna lifts his bow. Nothing in the verse suggests doubt. He is the one who has trained for years, who won Draupadi at her swayamvara, who satisfied Drona and Shiva with his skill. The bow is not new in his hand.","The verse gives him a name that deserves attention: Kapidhvaja, the one whose banner carries the monkey. The flag on his chariot bore the figure of Hanuman, the great devotee whose strength came from complete surrender to Rama. It is a quiet detail. Before Arjuna says a single word to Krishna, the text reminds us what he rides under. Power that is connected to devotion is the real standard flying above this chariot.","Then comes the contrast the Gita will use to open its teaching. The warrior is physically ready, yet in only a few verses the same hands will tremble and the bow will slip. Skill does not guarantee steadiness. A person can be fully trained for a task and still be unprepared for what the task asks of the heart. Readiness has two halves, one of the arm and one of the mind, and the second half is usually the one we neglect.","Notice also the phrase pravritte shastra-sampate, when the clash was about to begin. Arjuna chooses to look at what he is about to do. He does not rush forward blindly. He stops, raises the bow, and asks to see the field. That small pause is the doorway through which the entire Gita enters. A life without pauses is a life without teachers, because no guidance can reach a mind that is already in motion.","For the seeker, the verse asks a simple question. At the edge of your own big step, an exam, a conversation, a change of work, do you take time to look clearly at what stands before you? Or do you step in simply because everything around you is moving?"]'::jsonb,
  '[{"num":"First","sanskrit":"अथ व्यवस्थितान्दृष्ट्वा","gist":"Then, seeing them arranged in order","words":[{"sanskrit":"अथ","transliteration":"atha","meaning":"then, at that moment"},{"sanskrit":"व्यवस्थितान्","transliteration":"vyavasthitān","meaning":"standing in formation"},{"sanskrit":"दृष्ट्वा","transliteration":"dṛṣṭvā","meaning":"having seen"}]},{"num":"Second","sanskrit":"धार्तराष्ट्रान्कपिध्वजः","gist":"The sons of Dhritarashtra, by the one with the monkey banner","words":[{"sanskrit":"धार्तराष्ट्रान्","transliteration":"dhārtarāṣṭrān","meaning":"the sons of Dhritarashtra"},{"sanskrit":"कपिध्वजः","transliteration":"kapi-dhvajaḥ","meaning":"he whose flag bears the monkey, Arjuna"}]},{"num":"Third","sanskrit":"प्रवृत्ते शस्त्रसम्पाते","gist":"When the falling of weapons had begun","words":[{"sanskrit":"प्रवृत्ते","transliteration":"pravṛtte","meaning":"having commenced, about to begin"},{"sanskrit":"शस्त्र-सम्पाते","transliteration":"śastra-sampāte","meaning":"in the clash or discharge of weapons"}]},{"num":"Fourth","sanskrit":"धनुरुद्यम्य पाण्डवः","gist":"Arjuna, son of Pandu, lifting his bow","words":[{"sanskrit":"धनुः","transliteration":"dhanuḥ","meaning":"the bow"},{"sanskrit":"उद्यम्य","transliteration":"udyamya","meaning":"having raised, having taken up"},{"sanskrit":"पाण्डवः","transliteration":"pāṇḍavaḥ","meaning":"the son of Pandu, Arjuna"}]}]'::jsonb,
  '[{"word":"अथ","iast":"atha","meaning":"then, at that moment"},{"word":"व्यवस्थितान्","iast":"vyavasthitān","meaning":"standing in formation"},{"word":"दृष्ट्वा","iast":"dṛṣṭvā","meaning":"having seen"},{"word":"धार्तराष्ट्रान्","iast":"dhārtarāṣṭrān","meaning":"the sons of Dhritarashtra"},{"word":"कपिध्वजः","iast":"kapi-dhvajaḥ","meaning":"he whose flag bears the monkey, Arjuna"},{"word":"प्रवृत्ते","iast":"pravṛtte","meaning":"having commenced, about to begin"},{"word":"शस्त्र-सम्पाते","iast":"śastra-sampāte","meaning":"in the clash or discharge of weapons"},{"word":"धनुः","iast":"dhanuḥ","meaning":"the bow"},{"word":"उद्यम्य","iast":"udyamya","meaning":"having raised, having taken up"},{"word":"पाण्डवः","iast":"pāṇḍavaḥ","meaning":"the son of Pandu, Arjuna"}]'::jsonb,
  '[{"label":"Study","title":"The night before the exam","body":"You have revised for weeks, yet your hands are cold. That is the Arjuna moment. Preparation is done, so spend the last hour on breath and calm rather than one more chapter."},{"label":"Work","title":"Before the big presentation","body":"Slides are ready and the room is filling. Instead of rehearsing again, look around and notice who is there. Seeing the real audience steadies the mind more than extra practice."}]'::jsonb,
  'Pause. At the edge of your next big step, are you ready only in skill, or also in mind?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 11.33","sanskrit":"तस्मात्त्वमुत्तिष्ठ यशो लभस्व","meaning":"Krishna later tells Arjuna to rise and act, reminding him that the outcome is already shaped by a larger will."},{"source":"Bhagavad Gita · 2.3","sanskrit":"क्षुद्रं हृदयदौर्बल्यं त्यक्त्वोत्तिष्ठ परन्तप","meaning":"Krishna asks Arjuna to give up the small weakness of the heart and stand up, which answers the trembling that is about to appear."},{"source":"Bhagavad Gita · 3.30","sanskrit":"मयि सर्वाणि कर्माणि संन्यस्य","meaning":"Offer all actions to the Divine with a mind fixed on the Self, and act without the burden of anxiety."}]'::jsonb,
  '[{"question":"Why is Arjuna called Kapidhvaja?","answer":"Kapidhvaja means he whose flag carries a monkey. Arjuna''s chariot banner bore the image of Hanuman, and tradition holds that Hanuman himself watched over the chariot during the war. The title reminds us that Arjuna''s courage rests on something larger than his own skill."},{"question":"Who is the Pandava mentioned here?","answer":"The word Pandava here refers to Arjuna, the third of the five sons of Pandu. He is the main student of the Gita. Krishna addresses him by many names throughout the text, such as Partha, Dhananjaya and Gudakesha, each one pointing to a different quality."},{"question":"What does it mean that the weapons were about to clash?","answer":"It places the Gita at the very threshold of war. The teaching does not happen in a quiet hermitage after the fact. It happens at the hardest hour, when action is unavoidable. This shows that wisdom is meant for the middle of life, not only for rest."}]'::jsonb,
  '{"label":"← Gita 1.19","href":"/bhagavad-gita/chapter-1/sloka-19"}'::jsonb,
  '{"label":"Gita 1.21 →","href":"/bhagavad-gita/chapter-1/sloka-21"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the call to rise and act (Gita 11.33)","href":"/bhagavad-gita/chapter-11/sloka-33"},{"label":"giving up weakness of heart (Gita 2.3)","href":"/bhagavad-gita/chapter-2/sloka-3"}]'::jsonb,
  ARRAY['bhagavad gita 1.20', 'atha vyavasthitan drishtva meaning']::text[],
  785,
  'Bhagavad Gita 1.20 Meaning: Arjuna Raises the Bow | Project Pranava',
  'Bhagavad Gita 1.20 with Sanskrit, word meanings and the moment Arjuna, the Kapidhvaja, lifts his bow, plus a lesson on readiness and a steady mind.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.21 (sloka-21)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  21,
  'BG 1.21',
  'sloka-21',
  '/bhagavad-gita/chapter-1/sloka-21',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 21',
  'अर्जुन उवाच',
  'हृषीकेशं तदा वाक्यमिदमाह महीपते ।
सेनयोरुभयोर्मध्ये रथं स्थापय मेऽच्युत ॥ १-२१ ॥',
  'hṛṣīkeśaṁ tadā vākyam idam āha mahī-pate
senayor ubhayor madhye rathaṁ sthāpaya me ''cyuta',
  'The first request: take me to the middle',
  'Arjuna said to Hrishikesha, O lord of the earth: O Achyuta, place my chariot between the two armies.',
  'ProjectPranava Editorial Translation',
  'Arjuna turns to Krishna, who is serving as his charioteer, and makes the first request of the Gita. Sanjaya narrates it to the king, addressing him as lord of the earth.',
  'Arjuna does not ask Krishna to fight for him. He asks only for a better place to stand, and that small request changes everything.',
  'Arjuna does not ask Krishna to fight for him. He asks only for a better place to stand, and that small request changes everything.

The first words Arjuna speaks in the Gita are a request, not a question. He asks his charioteer to drive to the centre, to the space between the two armies. On the surface it is a practical instruction from a warrior who wants to inspect his opponents before the first arrow flies.

Look at the names used. Sanjaya says Hrishikesha, the lord of the senses. Arjuna says Achyuta, the one who never falls from his position. One name shows that Krishna rules the very faculties that pull us in every direction. The other shows that he is steady when everything else is about to shake. Arjuna speaks to him as a friend, almost casually, yet the choice of address tells us that the master of the senses is the one holding the reins.

There is something beautiful in the arrangement. The greatest archer in the world is the passenger. The one who does not carry a weapon in this war is the driver. Krishna has taken the lowest-looking role, the one who serves, so that Arjuna can rest his attention where it needs to be. Spiritual teachers often read this picture inward. The body is the chariot, the mind is the reins, and the Divine within is the one who actually knows the road.

The middle of the field is also a symbol. Standing between two armies means standing where neither side can be ignored. From that position Arjuna will see his own people on both sides, and his well-built certainty will start to crack. He thought he wanted a better view of his enemies. He will receive a clearer view of himself.

The seeker can take courage here. When you ask the Divine for a better place to stand, you may not receive a safer position. You may receive a truer one. Crisis often begins with a simple request, and growth arrives through the answer we did not expect.',
  '["The first words Arjuna speaks in the Gita are a request, not a question. He asks his charioteer to drive to the centre, to the space between the two armies. On the surface it is a practical instruction from a warrior who wants to inspect his opponents before the first arrow flies.","Look at the names used. Sanjaya says Hrishikesha, the lord of the senses. Arjuna says Achyuta, the one who never falls from his position. One name shows that Krishna rules the very faculties that pull us in every direction. The other shows that he is steady when everything else is about to shake. Arjuna speaks to him as a friend, almost casually, yet the choice of address tells us that the master of the senses is the one holding the reins.","There is something beautiful in the arrangement. The greatest archer in the world is the passenger. The one who does not carry a weapon in this war is the driver. Krishna has taken the lowest-looking role, the one who serves, so that Arjuna can rest his attention where it needs to be. Spiritual teachers often read this picture inward. The body is the chariot, the mind is the reins, and the Divine within is the one who actually knows the road.","The middle of the field is also a symbol. Standing between two armies means standing where neither side can be ignored. From that position Arjuna will see his own people on both sides, and his well-built certainty will start to crack. He thought he wanted a better view of his enemies. He will receive a clearer view of himself.","The seeker can take courage here. When you ask the Divine for a better place to stand, you may not receive a safer position. You may receive a truer one. Crisis often begins with a simple request, and growth arrives through the answer we did not expect."]'::jsonb,
  '[{"num":"First","sanskrit":"हृषीकेशं तदा वाक्यम्","gist":"To Hrishikesha he then spoke these words","words":[{"sanskrit":"हृषीकेशम्","transliteration":"hṛṣīkeśam","meaning":"to Krishna, the lord of the senses"},{"sanskrit":"तदा","transliteration":"tadā","meaning":"then"},{"sanskrit":"वाक्यम्","transliteration":"vākyam","meaning":"words"}]},{"num":"Second","sanskrit":"इदमाह महीपते","gist":"He spoke this, O lord of the earth","words":[{"sanskrit":"इदम्","transliteration":"idam","meaning":"this"},{"sanskrit":"आह","transliteration":"āha","meaning":"said"},{"sanskrit":"महीपते","transliteration":"mahī-pate","meaning":"O king, Dhritarashtra"}]},{"num":"Third","sanskrit":"सेनयोरुभयोर्मध्ये","gist":"In the middle of both armies","words":[{"sanskrit":"सेनयोः","transliteration":"senayoḥ","meaning":"of the two armies"},{"sanskrit":"उभयोः","transliteration":"ubhayoḥ","meaning":"of both"},{"sanskrit":"मध्ये","transliteration":"madhye","meaning":"in the middle"}]},{"num":"Fourth","sanskrit":"रथं स्थापय मेऽच्युत","gist":"Place my chariot, O Achyuta","words":[{"sanskrit":"रथम्","transliteration":"ratham","meaning":"chariot"},{"sanskrit":"स्थापय","transliteration":"sthāpaya","meaning":"please station, place"},{"sanskrit":"मे","transliteration":"me","meaning":"my"},{"sanskrit":"अच्युत","transliteration":"acyuta","meaning":"O Krishna, the infallible one"}]}]'::jsonb,
  '[{"word":"हृषीकेशम्","iast":"hṛṣīkeśam","meaning":"to Krishna, the lord of the senses"},{"word":"तदा","iast":"tadā","meaning":"then"},{"word":"वाक्यम्","iast":"vākyam","meaning":"words"},{"word":"इदम्","iast":"idam","meaning":"this"},{"word":"आह","iast":"āha","meaning":"said"},{"word":"महीपते","iast":"mahī-pate","meaning":"O king, Dhritarashtra"},{"word":"सेनयोः","iast":"senayoḥ","meaning":"of the two armies"},{"word":"उभयोः","iast":"ubhayoḥ","meaning":"of both"},{"word":"मध्ये","iast":"madhye","meaning":"in the middle"},{"word":"रथम्","iast":"ratham","meaning":"chariot"},{"word":"स्थापय","iast":"sthāpaya","meaning":"please station, place"},{"word":"मे","iast":"me","meaning":"my"},{"word":"अच्युत","iast":"acyuta","meaning":"O Krishna, the infallible one"}]'::jsonb,
  '[{"label":"Life","title":"Asking for a clearer view","body":"A difficult conversation is waiting and you want to know where everyone stands before you speak. Ask for the full picture first. A place in the middle, with both sides visible, is wiser than a seat chosen in advance."},{"label":"Work","title":"Letting someone else drive","body":"You hold the plan, yet a senior colleague knows the route. Let them steer one stage of the project while you watch the road. Trust in the right guide does not make you smaller."}]'::jsonb,
  'Pause. Who is the quiet driver of your life, and have you ever asked them to take you to the middle of the matter?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Katha Upanishad · 1.3.3","sanskrit":"आत्मानं रथिनं विद्धि शरीरं रथमेव तु","meaning":"Know the Self as the rider of the chariot and the body as the chariot. This image explains why the charioteer matters so much."},{"source":"Bhagavad Gita · 18.61","sanskrit":"ईश्वरः सर्वभूतानां हृद्देशेऽर्जुन तिष्ठति","meaning":"The Lord dwells in the hearts of all beings, guiding them as if they were set upon a wheel. The charioteer is always close."},{"source":"Bhagavad Gita · 2.7","sanskrit":"शिष्यस्तेऽहं शाधि मां त्वां प्रपन्नम्","meaning":"Arjuna will soon say that he is the student and ask to be taught, the opposite of the casual command in this verse."}]'::jsonb,
  '[{"question":"Why does Arjuna call Krishna Achyuta?","answer":"Achyuta means one who never slips or falls. It is a name for Krishna''s changeless nature. Arjuna uses it to describe the friend who stays steady while the world is about to be thrown into disorder."},{"question":"Why did Arjuna ask to be placed in the middle of both armies?","answer":"His stated reason, in the next verses, is to see who has gathered to fight. In the larger story, that position allows him to see his own relatives and teachers on both sides, which is exactly what brings on his crisis and opens the door to the Gita."},{"question":"What does it mean that Krishna is the charioteer?","answer":"Krishna accepts the role of a servant and guide rather than that of a king or warrior. Many readers see it as a sign that the Divine is willing to walk beside us and steer, if we allow it to hold the reins of the senses and mind."}]'::jsonb,
  '{"label":"← Gita 1.20","href":"/bhagavad-gita/chapter-1/sloka-20"}'::jsonb,
  '{"label":"Gita 1.22 →","href":"/bhagavad-gita/chapter-1/sloka-22"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the Lord seated in every heart (Gita 18.61)","href":"/bhagavad-gita/chapter-18/sloka-61"},{"label":"becoming a true student (Gita 2.7)","href":"/bhagavad-gita/chapter-2/sloka-7"}]'::jsonb,
  ARRAY['bhagavad gita 1.21', 'senayor ubhayor madhye meaning']::text[],
  752,
  'Bhagavad Gita 1.21 Meaning: Place My Chariot Between | Project Pranava',
  'Bhagavad Gita 1.21 with Sanskrit, word meanings and the first request Arjuna makes of Krishna, with a lesson on trusting the guide who drives your life.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.22 (sloka-22)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  22,
  'BG 1.22',
  'sloka-22',
  '/bhagavad-gita/chapter-1/sloka-22',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 22',
  'अर्जुन उवाच',
  'यावदेतान्निरीक्षेऽहं योद्धुकामानवस्थितान् ।
कैर्मया सह योद्धव्यमस्मिन्रणसमुद्यमे ॥ १-२२ ॥',
  'yāvad etān nirīkṣe ''haṁ yoddhu-kāmān avasthitān
kair mayā saha yoddhavyam asmin raṇa-samudyame',
  'Who exactly am I here to fight?',
  'Arjuna said: Place it so that I may look at these who stand eager to fight, and know with whom I must contend in this undertaking of war.',
  'ProjectPranava Editorial Translation',
  'Arjuna continues his request to Krishna. He wants the chariot stopped long enough for him to examine the warriors who have gathered on the opposing side.',
  'A wise person looks before entering any conflict. Arjuna''s question is sensible, and it quietly leads him to the point where his certainty begins to give way.',
  'A wise person looks before entering any conflict. Arjuna''s question is sensible, and it quietly leads him to the point where his certainty begins to give way.

Arjuna gives his reason for the strange request. He wants to look closely at those who have arrived with a taste for fighting. The phrase kair maya saha yoddhavyam, with whom must I fight, shows a methodical mind. A trained warrior does not simply swing a bow. He assesses the opponents, the terrain and the stakes before taking each step.

There is wisdom in this. Many of our own conflicts are entered half blind. We argue with a name, a title, a label, and never see the actual person. We fight an idea of the other side that we carried into the room. Arjuna wants the opposite. He wants faces, not abstractions. He wants to know exactly who stands there, and in doing so he will see what war really is.

Notice the quiet irony in the word yoddhu-kaman, eager to fight. Arjuna describes the others as those who desire battle. A few moments from now, he will realise he is not one of them. The one who wished to examine the field will discover that his own desire for the field has dissolved. Sometimes what we ask to see is not what we are given to see, and the looking itself transforms the looker.

The verse also uses the word samudyama, a great undertaking. War is not described as an accident. It is something that has been prepared for, mustered and set in motion over many years. The phrase hints that Arjuna feels the weight of the decision and wants to take responsibility for it knowingly. He does not wish to be a pawn in someone else''s plan, however large the plan may be.

This is what makes him a worthy student. He asks the right question at the right moment, even if the answer will shake him. The seeker should ask it too. Before the fight, before the argument, before the big decision: with whom, exactly, and for what?',
  '["Arjuna gives his reason for the strange request. He wants to look closely at those who have arrived with a taste for fighting. The phrase kair maya saha yoddhavyam, with whom must I fight, shows a methodical mind. A trained warrior does not simply swing a bow. He assesses the opponents, the terrain and the stakes before taking each step.","There is wisdom in this. Many of our own conflicts are entered half blind. We argue with a name, a title, a label, and never see the actual person. We fight an idea of the other side that we carried into the room. Arjuna wants the opposite. He wants faces, not abstractions. He wants to know exactly who stands there, and in doing so he will see what war really is.","Notice the quiet irony in the word yoddhu-kaman, eager to fight. Arjuna describes the others as those who desire battle. A few moments from now, he will realise he is not one of them. The one who wished to examine the field will discover that his own desire for the field has dissolved. Sometimes what we ask to see is not what we are given to see, and the looking itself transforms the looker.","The verse also uses the word samudyama, a great undertaking. War is not described as an accident. It is something that has been prepared for, mustered and set in motion over many years. The phrase hints that Arjuna feels the weight of the decision and wants to take responsibility for it knowingly. He does not wish to be a pawn in someone else''s plan, however large the plan may be.","This is what makes him a worthy student. He asks the right question at the right moment, even if the answer will shake him. The seeker should ask it too. Before the fight, before the argument, before the big decision: with whom, exactly, and for what?"]'::jsonb,
  '[{"num":"First","sanskrit":"यावदेतान्निरीक्षेऽहं","gist":"Until I have looked at these","words":[{"sanskrit":"यावत्","transliteration":"yāvat","meaning":"for as long as, until"},{"sanskrit":"एतान्","transliteration":"etān","meaning":"these"},{"sanskrit":"निरीक्षे","transliteration":"nirīkṣe","meaning":"I may observe carefully"},{"sanskrit":"अहम्","transliteration":"aham","meaning":"I"}]},{"num":"Second","sanskrit":"योद्धुकामानवस्थितान्","gist":"Standing there desiring to fight","words":[{"sanskrit":"योद्धु-कामान्","transliteration":"yoddhu-kāmān","meaning":"those desiring to fight"},{"sanskrit":"अवस्थितान्","transliteration":"avasthitān","meaning":"standing, arrayed"}]},{"num":"Third","sanskrit":"कैर्मया सह योद्धव्यम्","gist":"With whom must I fight","words":[{"sanskrit":"कैः","transliteration":"kaiḥ","meaning":"with which ones"},{"sanskrit":"मया","transliteration":"mayā","meaning":"by me"},{"sanskrit":"सह","transliteration":"saha","meaning":"together with"},{"sanskrit":"योद्धव्यम्","transliteration":"yoddhavyam","meaning":"is to be fought"}]},{"num":"Fourth","sanskrit":"अस्मिन्रणसमुद्यमे","gist":"In this great enterprise of battle","words":[{"sanskrit":"अस्मिन्","transliteration":"asmin","meaning":"in this"},{"sanskrit":"रण-समुद्यमे","transliteration":"raṇa-samudyame","meaning":"in the undertaking of war"}]}]'::jsonb,
  '[{"word":"यावत्","iast":"yāvat","meaning":"for as long as, until"},{"word":"एतान्","iast":"etān","meaning":"these"},{"word":"निरीक्षे","iast":"nirīkṣe","meaning":"I may observe carefully"},{"word":"अहम्","iast":"aham","meaning":"I"},{"word":"योद्धु-कामान्","iast":"yoddhu-kāmān","meaning":"those desiring to fight"},{"word":"अवस्थितान्","iast":"avasthitān","meaning":"standing, arrayed"},{"word":"कैः","iast":"kaiḥ","meaning":"with which ones"},{"word":"मया","iast":"mayā","meaning":"by me"},{"word":"सह","iast":"saha","meaning":"together with"},{"word":"योद्धव्यम्","iast":"yoddhavyam","meaning":"is to be fought"},{"word":"अस्मिन्","iast":"asmin","meaning":"in this"},{"word":"रण-समुद्यमे","iast":"raṇa-samudyame","meaning":"in the undertaking of war"}]'::jsonb,
  '[{"label":"Relationships","title":"Before the quarrel","body":"You are ready to confront a family member about an old hurt. First look at who is actually there. Behind the label of the one who wronged you stands a person with their own fear and history."},{"label":"Money","title":"Before signing","body":"A contract or loan is on the table and everyone is pushing you to decide. Slow the room down. Ask with whom you are entering this and what exactly will be required of you."}]'::jsonb,
  'Pause. In your current conflict, are you fighting the person in front of you or a picture of them in your mind?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 4.34","sanskrit":"तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया","meaning":"Learn the truth through humility, honest questioning and service. Arjuna''s habit of asking is the first step of that path."},{"source":"Bhagavad Gita · 6.5","sanskrit":"उद्धरेदात्मनात्मानं नात्मानमवसादयेत्","meaning":"Lift yourself by your own effort and do not let yourself sink. The first battle is always with oneself."},{"source":"Bhagavad Gita · 13.2","sanskrit":"क्षेत्रक्षेत्रज्ञयोर्ज्ञानं यत्तज्ज्ञानं मतं मम","meaning":"True knowledge is knowing the field and the knower of the field, which is what Arjuna is about to learn to see."}]'::jsonb,
  '[{"question":"Is Arjuna eager for war in this verse?","answer":"No. He describes the opposing side as eager to fight and wants to know who they are. His own readiness is that of a duty-bound warrior, not a thirst for violence. The next verses show how quickly his stance changes once he sees faces he loves."},{"question":"What does yoddhu-kama mean?","answer":"It means one who is desirous of fighting. Arjuna uses it for the people he is looking at, and the word later becomes a contrast with his own state of mind. By the end of the chapter, he is the one who no longer wants to fight."},{"question":"What practical lesson does this verse teach?","answer":"Observe before you act. The verse supports the habit of gathering facts and recognising real people before entering a conflict. Clear sight does not guarantee an easy answer, but it protects us from acting on assumptions."}]'::jsonb,
  '{"label":"← Gita 1.21","href":"/bhagavad-gita/chapter-1/sloka-21"}'::jsonb,
  '{"label":"Gita 1.23 →","href":"/bhagavad-gita/chapter-1/sloka-23"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"learning through humble questions (Gita 4.34)","href":"/bhagavad-gita/chapter-4/sloka-34"},{"label":"lifting yourself by your own effort (Gita 6.5)","href":"/bhagavad-gita/chapter-6/sloka-5"}]'::jsonb,
  ARRAY['bhagavad gita 1.22', 'yavad etan nirikshe aham meaning']::text[],
  730,
  'Bhagavad Gita 1.22 Meaning: With Whom Must I Fight | Project Pranava',
  'Bhagavad Gita 1.22 with Sanskrit, word meanings and Arjuna''s wish to see his opponents, plus a lesson on looking before leaping into any conflict.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.23 (sloka-23)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  23,
  'BG 1.23',
  'sloka-23',
  '/bhagavad-gita/chapter-1/sloka-23',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 23',
  'अर्जुन उवाच',
  'योत्स्यमानानवेक्षेऽहं य एतेऽत्र समागताः ।
धार्तराष्ट्रस्य दुर्बुद्धेर्युद्धे प्रियचिकीर्षवः ॥ १-२३ ॥',
  'yotsyamānān avekṣe ''haṁ ya ete ''tra samāgatāḥ
dhārtarāṣṭrasya durbuddher yuddhe priya-cikīrṣavaḥ',
  'The ones who came to please a king',
  'Arjuna said: I wish to see those who have gathered here and are about to fight, wishing to do what is pleasing in battle to the ill-minded son of Dhritarashtra.',
  'ProjectPranava Editorial Translation',
  'Arjuna explains why he wants to survey the field. The people he is about to see have come to support Duryodhana, whom he calls ill-minded.',
  'Arjuna sees a field full of people whose loyalty is bound to someone else''s mistake. The verse asks us to think about whom our efforts are really pleasing.',
  'Arjuna sees a field full of people whose loyalty is bound to someone else''s mistake. The verse asks us to think about whom our efforts are really pleasing.

Here Arjuna gives a sharper reason for the survey. He wants to see the warriors who have come to serve Duryodhana''s purposes. He calls Duryodhana durbuddhi, ill-minded, a word that carries a stern judgement. Arjuna has watched the attempts to poison Bhima, the burning of the house at Varanavata, the humiliation in the dice hall and the long refusal to return what was owed. He does not use the word lightly.

What is interesting is the phrase priya-cikirshavah, those who want to do what is pleasing. The verse does not say they came out of hatred for the Pandavas. It says they came to please. Many of the great figures on that side, Bhishma, Drona, Kripa, were bound by food eaten, salary received and vows made. They were not blind to Duryodhana''s faults. Yet they stood in his line because their loyalty had been given before the question of right arose.

This is a quiet warning for any person who works for someone else. Loyalty is a virtue, but loyalty offered to a wrong purpose becomes a chain. Each man in that field is partly a victim of his earlier promises. In a few verses Arjuna will find that the people he would have to strike are not strangers but his own teachers and kin. He is about to learn that the other side is full of the same kind of people as his own.

The verse also reveals the first sign of Arjuna''s own trap. He has already named one man as the cause of the whole situation, and he assumes that everyone gathered is simply serving that man''s pleasure. It is a tidy picture, and it makes fighting feel clean. The Gita will gently take that picture apart. Real life seldom divides itself so simply into the wicked leader and his willing followers.

A seeker can ask a plain question. When I work hard, whom am I pleasing, and is that a purpose I could stand before my own conscience and defend?',
  '["Here Arjuna gives a sharper reason for the survey. He wants to see the warriors who have come to serve Duryodhana''s purposes. He calls Duryodhana durbuddhi, ill-minded, a word that carries a stern judgement. Arjuna has watched the attempts to poison Bhima, the burning of the house at Varanavata, the humiliation in the dice hall and the long refusal to return what was owed. He does not use the word lightly.","What is interesting is the phrase priya-cikirshavah, those who want to do what is pleasing. The verse does not say they came out of hatred for the Pandavas. It says they came to please. Many of the great figures on that side, Bhishma, Drona, Kripa, were bound by food eaten, salary received and vows made. They were not blind to Duryodhana''s faults. Yet they stood in his line because their loyalty had been given before the question of right arose.","This is a quiet warning for any person who works for someone else. Loyalty is a virtue, but loyalty offered to a wrong purpose becomes a chain. Each man in that field is partly a victim of his earlier promises. In a few verses Arjuna will find that the people he would have to strike are not strangers but his own teachers and kin. He is about to learn that the other side is full of the same kind of people as his own.","The verse also reveals the first sign of Arjuna''s own trap. He has already named one man as the cause of the whole situation, and he assumes that everyone gathered is simply serving that man''s pleasure. It is a tidy picture, and it makes fighting feel clean. The Gita will gently take that picture apart. Real life seldom divides itself so simply into the wicked leader and his willing followers.","A seeker can ask a plain question. When I work hard, whom am I pleasing, and is that a purpose I could stand before my own conscience and defend?"]'::jsonb,
  '[{"num":"First","sanskrit":"योत्स्यमानानवेक्षेऽहम्","gist":"I wish to see those about to fight","words":[{"sanskrit":"योत्स्यमानान्","transliteration":"yotsyamānān","meaning":"those who are going to fight"},{"sanskrit":"अवेक्षे","transliteration":"avekṣe","meaning":"I wish to look at"},{"sanskrit":"अहम्","transliteration":"aham","meaning":"I"}]},{"num":"Second","sanskrit":"य एतेऽत्र समागताः","gist":"Who have gathered here","words":[{"sanskrit":"ये","transliteration":"ye","meaning":"who"},{"sanskrit":"एते","transliteration":"ete","meaning":"these"},{"sanskrit":"अत्र","transliteration":"atra","meaning":"here"},{"sanskrit":"समागताः","transliteration":"samāgatāḥ","meaning":"have assembled"}]},{"num":"Third","sanskrit":"धार्तराष्ट्रस्य दुर्बुद्धेः","gist":"Of the ill-minded son of Dhritarashtra","words":[{"sanskrit":"धार्तराष्ट्रस्य","transliteration":"dhārtarāṣṭrasya","meaning":"of Dhritarashtra''s son, Duryodhana"},{"sanskrit":"दुर्बुद्धेः","transliteration":"durbuddheḥ","meaning":"of the one with a distorted mind"}]},{"num":"Fourth","sanskrit":"युद्धे प्रियचिकीर्षवः","gist":"Wishing to do what pleases him in battle","words":[{"sanskrit":"युद्धे","transliteration":"yuddhe","meaning":"in the war"},{"sanskrit":"प्रिय-चिकीर्षवः","transliteration":"priya-cikīrṣavaḥ","meaning":"wishing to please, wishing to do what is dear"}]}]'::jsonb,
  '[{"word":"योत्स्यमानान्","iast":"yotsyamānān","meaning":"those who are going to fight"},{"word":"अवेक्षे","iast":"avekṣe","meaning":"I wish to look at"},{"word":"अहम्","iast":"aham","meaning":"I"},{"word":"ये","iast":"ye","meaning":"who"},{"word":"एते","iast":"ete","meaning":"these"},{"word":"अत्र","iast":"atra","meaning":"here"},{"word":"समागताः","iast":"samāgatāḥ","meaning":"have assembled"},{"word":"धार्तराष्ट्रस्य","iast":"dhārtarāṣṭrasya","meaning":"of Dhritarashtra''s son, Duryodhana"},{"word":"दुर्बुद्धेः","iast":"durbuddheḥ","meaning":"of the one with a distorted mind"},{"word":"युद्धे","iast":"yuddhe","meaning":"in the war"},{"word":"प्रिय-चिकीर्षवः","iast":"priya-cikīrṣavaḥ","meaning":"wishing to please, wishing to do what is dear"}]'::jsonb,
  '[{"label":"Work","title":"Doing what pleases the boss","body":"You are asked to adjust a report so it looks better than it is. Pause. Loyalty to a person is a gift, but not when it requires you to bend what you know to be true."},{"label":"Family","title":"Following the loudest voice","body":"In a family dispute everyone repeats what one elder wants. Ask whether you agree or are simply pleasing. Quiet honesty is a form of respect, even when it is uncomfortable."}]'::jsonb,
  'Pause. If you removed the wish to please someone, would you still do what you are doing today?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 16.21","sanskrit":"त्रिविधं नरकस्येदं द्वारं नाशनमात्मनः","meaning":"Desire, anger and greed are the three gates of self-ruin. They explain how Duryodhana''s mind became so clouded."},{"source":"Bhagavad Gita · 2.62","sanskrit":"ध्यायतो विषयान्पुंसः सङ्गस्तेषूपजायते","meaning":"Dwelling on objects of desire gives rise to attachment, which gradually leads to the loss of clear judgement."},{"source":"Mahabharata · Bhishma Parva","sanskrit":"यतो धर्मस्ततो जयः","meaning":"Where there is dharma, there is victory. A line often repeated in the epic to remind warriors where true strength rests."}]'::jsonb,
  '[{"question":"Why does Arjuna call Duryodhana durbuddhi?","answer":"The word means one whose understanding is distorted. Arjuna uses it because Duryodhana refused repeated chances at peace, including Krishna''s own mission to Hastinapura. It names a mind bent by greed and pride rather than a mere difference of opinion."},{"question":"Were the warriors on Duryodhana''s side all wicked?","answer":"No. Many, such as Bhishma and Drona, were honoured and learned figures who considered themselves bound by vows and obligations. This is part of the tragedy of the epic. Good people can be placed on the wrong side by earlier promises."},{"question":"What does priya-cikirshavah teach us?","answer":"It points to the human tendency to do what pleases a powerful person rather than what is right. The verse invites us to examine our own motives, especially when we work under authority that may be mistaken."}]'::jsonb,
  '{"label":"← Gita 1.22","href":"/bhagavad-gita/chapter-1/sloka-22"}'::jsonb,
  '{"label":"Gita 1.24 →","href":"/bhagavad-gita/chapter-1/sloka-24"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the three gates of self-ruin (Gita 16.21)","href":"/bhagavad-gita/chapter-16/sloka-21"},{"label":"how attachment begins (Gita 2.62)","href":"/bhagavad-gita/chapter-2/sloka-62"}]'::jsonb,
  ARRAY['bhagavad gita 1.23', 'yotsyamanan avekshe aham meaning']::text[],
  726,
  'Bhagavad Gita 1.23 Meaning: Those Who Wish to Please Duryodhana | Project Pranava',
  'Bhagavad Gita 1.23 with Sanskrit, word meanings and Arjuna''s view of the warriors serving Duryodhana, with a lesson on loyalty and discernment.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.24 (sloka-24)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  24,
  'BG 1.24',
  'sloka-24',
  '/bhagavad-gita/chapter-1/sloka-24',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 24',
  'सञ्जय उवाच',
  'एवमुक्तो हृषीकेशो गुडाकेशेन भारत ।
सेनयोरुभयोर्मध्ये स्थापयित्वा रथोत्तमम् ॥ १-२४ ॥',
  'evam ukto hṛṣīkeśo guḍākeśena bhārata
senayor ubhayor madhye sthāpayitvā rathottamam',
  'The master of the senses takes the reins',
  'Sanjaya said: O descendant of Bharata, thus addressed by Gudakesha, Hrishikesha drew up the finest of chariots in the middle of the two armies.',
  'ProjectPranava Editorial Translation',
  'Sanjaya narrates to Dhritarashtra how Krishna responded to Arjuna''s request. The chariot moves out between the two armies and stops.',
  'The Lord of all senses obeys a student''s request. In that obedience lies the whole mood of the Gita: guidance that listens before it speaks.',
  'The Lord of all senses obeys a student''s request. In that obedience lies the whole mood of the Gita: guidance that listens before it speaks.

Sanjaya now takes up the narration again. He tells the king that Krishna, having been spoken to in this way by Arjuna, drove the great chariot into the middle of the two armies. It is a short sentence, but the choice of names for the two men is worth looking at.

Arjuna is called Gudakesha. The word can mean the one with thick curling hair, and it is also read as the one who has conquered sleep, gudaka. In the Mahabharata Arjuna is known for his wakefulness, his discipline and his single-minded training. He is the one who stays awake while others rest. Krishna is Hrishikesha, the master of the senses. The pairing is symbolic. The man who has conquered sleep is paired with the one who rules the senses. Between them they hold both the discipline and the guidance that a seeker needs.

The phrase rathottamam, the finest chariot, is also a quiet tribute. The chariot of Arjuna was given by Agni at Khandava and was drawn by white horses. But its finest quality in this moment is the person who holds the reins. A good vehicle in poor hands goes nowhere useful. The best of chariots becomes truly excellent only when the right charioteer sits in front.

Sanjaya''s address, Bharata, to Dhritarashtra is also a gentle reminder. The king belongs to the same line as the warriors he is hearing about. He is being told the story of his own family, and the narrator keeps pulling his attention to where he stands in it. A listener who hears about the middle of the field is invited to see that he is himself in the middle of something too.

Where do you stand in your own life? Between two options, two duties, two people you love. The verse suggests that the right response is not to flee the middle but to let a steady hand guide the chariot into it.',
  '["Sanjaya now takes up the narration again. He tells the king that Krishna, having been spoken to in this way by Arjuna, drove the great chariot into the middle of the two armies. It is a short sentence, but the choice of names for the two men is worth looking at.","Arjuna is called Gudakesha. The word can mean the one with thick curling hair, and it is also read as the one who has conquered sleep, gudaka. In the Mahabharata Arjuna is known for his wakefulness, his discipline and his single-minded training. He is the one who stays awake while others rest. Krishna is Hrishikesha, the master of the senses. The pairing is symbolic. The man who has conquered sleep is paired with the one who rules the senses. Between them they hold both the discipline and the guidance that a seeker needs.","The phrase rathottamam, the finest chariot, is also a quiet tribute. The chariot of Arjuna was given by Agni at Khandava and was drawn by white horses. But its finest quality in this moment is the person who holds the reins. A good vehicle in poor hands goes nowhere useful. The best of chariots becomes truly excellent only when the right charioteer sits in front.","Sanjaya''s address, Bharata, to Dhritarashtra is also a gentle reminder. The king belongs to the same line as the warriors he is hearing about. He is being told the story of his own family, and the narrator keeps pulling his attention to where he stands in it. A listener who hears about the middle of the field is invited to see that he is himself in the middle of something too.","Where do you stand in your own life? Between two options, two duties, two people you love. The verse suggests that the right response is not to flee the middle but to let a steady hand guide the chariot into it."]'::jsonb,
  '[{"num":"First","sanskrit":"एवमुक्तो हृषीकेशः","gist":"Thus addressed, Hrishikesha","words":[{"sanskrit":"एवम्","transliteration":"evam","meaning":"thus"},{"sanskrit":"उक्तः","transliteration":"uktaḥ","meaning":"having been spoken to"},{"sanskrit":"हृषीकेशः","transliteration":"hṛṣīkeśaḥ","meaning":"Krishna, lord of the senses"}]},{"num":"Second","sanskrit":"गुडाकेशेन भारत","gist":"By Gudakesha, O Bharata","words":[{"sanskrit":"गुडाकेशेन","transliteration":"guḍākeśena","meaning":"by Arjuna, the conqueror of sleep"},{"sanskrit":"भारत","transliteration":"bhārata","meaning":"O descendant of Bharata, Dhritarashtra"}]},{"num":"Third","sanskrit":"सेनयोरुभयोर्मध्ये","gist":"In the middle of both armies","words":[{"sanskrit":"सेनयोः","transliteration":"senayoḥ","meaning":"of the two armies"},{"sanskrit":"उभयोः","transliteration":"ubhayoḥ","meaning":"of both"},{"sanskrit":"मध्ये","transliteration":"madhye","meaning":"in the middle"}]},{"num":"Fourth","sanskrit":"स्थापयित्वा रथोत्तमम्","gist":"Having stationed the finest chariot","words":[{"sanskrit":"स्थापयित्वा","transliteration":"sthāpayitvā","meaning":"having placed"},{"sanskrit":"रथ-उत्तमम्","transliteration":"ratha-uttamam","meaning":"the best of chariots"}]}]'::jsonb,
  '[{"word":"एवम्","iast":"evam","meaning":"thus"},{"word":"उक्तः","iast":"uktaḥ","meaning":"having been spoken to"},{"word":"हृषीकेशः","iast":"hṛṣīkeśaḥ","meaning":"Krishna, lord of the senses"},{"word":"गुडाकेशेन","iast":"guḍākeśena","meaning":"by Arjuna, the conqueror of sleep"},{"word":"भारत","iast":"bhārata","meaning":"O descendant of Bharata, Dhritarashtra"},{"word":"सेनयोः","iast":"senayoḥ","meaning":"of the two armies"},{"word":"उभयोः","iast":"ubhayoḥ","meaning":"of both"},{"word":"मध्ये","iast":"madhye","meaning":"in the middle"},{"word":"स्थापयित्वा","iast":"sthāpayitvā","meaning":"having placed"},{"word":"रथ-उत्तमम्","iast":"ratha-uttamam","meaning":"the best of chariots"}]'::jsonb,
  '[{"label":"Choices","title":"Standing between two paths","body":"You are choosing between two job offers or two cities. Before deciding, sit with both honestly. A calm guide, whether a mentor, a prayer or a quiet hour, can take you into the middle without panic."},{"label":"Discipline","title":"The one who stays awake","body":"Arjuna was known for staying awake to his practice. Choose one small habit this week that you do with full attention, and keep it. Steady attention is the beginning of every larger victory."}]'::jsonb,
  'Pause. If a quiet guide held the reins of your day, where would they stop the chariot first?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.69","sanskrit":"या निशा सर्वभूतानां तस्यां जागर्ति संयमी","meaning":"What is night for all beings is wakefulness for the self-controlled person, which is a deeper reading of Gudakesha."},{"source":"Bhagavad Gita · 11.41","sanskrit":"सखेति मत्वा प्रसभं यदुक्तं","meaning":"Arjuna later asks forgiveness for the times he spoke to Krishna as a mere friend, not knowing his full greatness."},{"source":"Bhagavad Gita · 9.22","sanskrit":"तेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम्","meaning":"To those who are constantly devoted, the Lord carries what they lack and protects what they have. This is the charioteer in action."}]'::jsonb,
  '[{"question":"What does Gudakesha mean?","answer":"It is traditionally explained in two ways: one with thick or tied hair, and one who has conquered sleep. Both fit Arjuna, who was famous for his discipline and alertness. The name highlights his self-mastery before the Gita teaches him a deeper mastery."},{"question":"Why is Krishna called Hrishikesha?","answer":"Hrishika means the senses and isha means lord. Hrishikesha is the lord and master of the senses. The name suggests that the one who guides Arjuna also rules the very faculties that disturb the mind and distract it from its path."},{"question":"Why does Sanjaya address Dhritarashtra as Bharata?","answer":"Bharata is the name of the great ancestor of the whole dynasty. By using it, Sanjaya reminds the king of his lineage and his responsibility. The word draws him gently back to the fact that the war concerns his own household."}]'::jsonb,
  '{"label":"← Gita 1.23","href":"/bhagavad-gita/chapter-1/sloka-23"}'::jsonb,
  '{"label":"Gita 1.25 →","href":"/bhagavad-gita/chapter-1/sloka-25"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the wakefulness of the self-controlled (Gita 2.69)","href":"/bhagavad-gita/chapter-2/sloka-69"},{"label":"the Lord who carries what we lack (Gita 9.22)","href":"/bhagavad-gita/chapter-9/sloka-22"}]'::jsonb,
  ARRAY['bhagavad gita 1.24', 'evam ukto hrishikesho meaning']::text[],
  711,
  'Bhagavad Gita 1.24 Meaning: Krishna Drives the Chariot | Project Pranava',
  'Bhagavad Gita 1.24 with Sanskrit, word meanings and the moment Krishna obeys Gudakesha and drives the finest chariot into the middle of the field.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.25 (sloka-25)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  25,
  'BG 1.25',
  'sloka-25',
  '/bhagavad-gita/chapter-1/sloka-25',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 25',
  'सञ्जय उवाच',
  'भीष्मद्रोणप्रमुखतः सर्वेषां च महीक्षिताम् ।
उवाच पार्थ पश्यैतान्समवेतान्कुरूनिति ॥ १-२५ ॥',
  'bhīṣma-droṇa-pramukhataḥ sarveṣāṁ ca mahīkṣitām
uvāca pārtha paśyaitān samavetān kurūn iti',
  'Krishna says one word: Kurus',
  'Sanjaya said: In front of Bhishma, Drona and all the rulers of the earth, he said, ''O Partha, behold these Kurus assembled here.''',
  'ProjectPranava Editorial Translation',
  'Krishna has stopped the chariot directly facing Bhishma, Drona and the other kings. He now speaks one short line to Arjuna, and the next phase of the Gita begins.',
  'Krishna could have said enemies. He said Kurus. In one word he reminded Arjuna whose family he was looking at.',
  'Krishna could have said enemies. He said Kurus. In one word he reminded Arjuna whose family he was looking at.

Krishna parks the chariot in the most meaningful place on the field. He stops directly in front of Bhishma and Drona, the two elders Arjuna loves and reveres above almost anyone, and before the gathered kings of the earth. It is not an accidental location. Whatever happens next will be seen by the most important witnesses of that age.

Then Krishna speaks his first words in the Gita, and they are astonishingly brief. He says, Partha, see these Kurus assembled. He does not say enemies. He does not say Dhartarashtras, the sons of Dhritarashtra, which would have marked the other side as opposed to the Pandavas. He says Kurus, the common name of the whole family, the name that includes Arjuna himself. The word covers grandfather Bhishma, teacher Drona, cousins, uncles and friends.

Many teachers see here a deliberate pressing of a hidden button. Krishna knows what Arjuna''s heart contains. He wants the warrior to feel the full weight of what he is about to do, so that when the teaching comes, it comes to a person who truly has the question. A student who has not felt the problem cannot receive the answer. By choosing one gentle word, Krishna draws out the very grief that will make Arjuna ready to listen.

Notice also that Krishna addresses him as Partha, son of Pritha, which is another name for Kunti. A name that points to his mother and her sorrows, her patience and her trust in dharma. The Gita regularly uses names this way, shifting the colour of a conversation by shifting the name.

There is a mercy in this method. Krishna does not push Arjuna toward battle with arguments in this moment. He opens his eyes first. For the seeker, the same pattern applies. We are sometimes brought, gently and without warning, face to face with the very thing we have been avoiding. That is not cruelty. It is the beginning of a real conversation with truth.',
  '["Krishna parks the chariot in the most meaningful place on the field. He stops directly in front of Bhishma and Drona, the two elders Arjuna loves and reveres above almost anyone, and before the gathered kings of the earth. It is not an accidental location. Whatever happens next will be seen by the most important witnesses of that age.","Then Krishna speaks his first words in the Gita, and they are astonishingly brief. He says, Partha, see these Kurus assembled. He does not say enemies. He does not say Dhartarashtras, the sons of Dhritarashtra, which would have marked the other side as opposed to the Pandavas. He says Kurus, the common name of the whole family, the name that includes Arjuna himself. The word covers grandfather Bhishma, teacher Drona, cousins, uncles and friends.","Many teachers see here a deliberate pressing of a hidden button. Krishna knows what Arjuna''s heart contains. He wants the warrior to feel the full weight of what he is about to do, so that when the teaching comes, it comes to a person who truly has the question. A student who has not felt the problem cannot receive the answer. By choosing one gentle word, Krishna draws out the very grief that will make Arjuna ready to listen.","Notice also that Krishna addresses him as Partha, son of Pritha, which is another name for Kunti. A name that points to his mother and her sorrows, her patience and her trust in dharma. The Gita regularly uses names this way, shifting the colour of a conversation by shifting the name.","There is a mercy in this method. Krishna does not push Arjuna toward battle with arguments in this moment. He opens his eyes first. For the seeker, the same pattern applies. We are sometimes brought, gently and without warning, face to face with the very thing we have been avoiding. That is not cruelty. It is the beginning of a real conversation with truth."]'::jsonb,
  '[{"num":"First","sanskrit":"भीष्मद्रोणप्रमुखतः","gist":"Standing before Bhishma and Drona","words":[{"sanskrit":"भीष्म-द्रोण-प्रमुखतः","transliteration":"bhīṣma-droṇa-pramukhataḥ","meaning":"in front of Bhishma and Drona"}]},{"num":"Second","sanskrit":"सर्वेषां च महीक्षिताम्","gist":"And before all the kings of the earth","words":[{"sanskrit":"सर्वेषाम्","transliteration":"sarveṣām","meaning":"of all"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"महीक्षिताम्","transliteration":"mahīkṣitām","meaning":"of the rulers of the earth"}]},{"num":"Third","sanskrit":"उवाच पार्थ पश्यैतान्","gist":"He said, O Partha, see these","words":[{"sanskrit":"उवाच","transliteration":"uvāca","meaning":"said"},{"sanskrit":"पार्थ","transliteration":"pārtha","meaning":"O son of Pritha"},{"sanskrit":"पश्य","transliteration":"paśya","meaning":"behold"},{"sanskrit":"एतान्","transliteration":"etān","meaning":"these"}]},{"num":"Fourth","sanskrit":"समवेतान्कुरूनिति","gist":"Assembled Kurus, thus","words":[{"sanskrit":"समवेतान्","transliteration":"samavetān","meaning":"gathered together"},{"sanskrit":"कुरून्","transliteration":"kurūn","meaning":"the Kurus"},{"sanskrit":"इति","transliteration":"iti","meaning":"thus"}]}]'::jsonb,
  '[{"word":"भीष्म-द्रोण-प्रमुखतः","iast":"bhīṣma-droṇa-pramukhataḥ","meaning":"in front of Bhishma and Drona"},{"word":"सर्वेषाम्","iast":"sarveṣām","meaning":"of all"},{"word":"च","iast":"ca","meaning":"and"},{"word":"महीक्षिताम्","iast":"mahīkṣitām","meaning":"of the rulers of the earth"},{"word":"उवाच","iast":"uvāca","meaning":"said"},{"word":"पार्थ","iast":"pārtha","meaning":"O son of Pritha"},{"word":"पश्य","iast":"paśya","meaning":"behold"},{"word":"एतान्","iast":"etān","meaning":"these"},{"word":"समवेतान्","iast":"samavetān","meaning":"gathered together"},{"word":"कुरून्","iast":"kurūn","meaning":"the Kurus"},{"word":"इति","iast":"iti","meaning":"thus"}]'::jsonb,
  '[{"label":"Family","title":"Seeing the person, not the dispute","body":"In an argument with a sibling, remind yourself of one thing you share, a childhood memory or a common worry. The shared name softens the sharp edges before any word is exchanged."},{"label":"Work","title":"Naming the team","body":"When tension rises between departments, speak of us instead of them. Using the common name does not hide differences. It simply reminds everyone they are on the same field."}]'::jsonb,
  'Pause. Whom are you calling an opponent who, in truth, belongs to the same family as you?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 5.18","sanskrit":"विद्याविनयसम्पन्ने ब्राह्मणे गवि हस्तिनि","meaning":"The wise see the same Self in the learned person, the cow, the elephant and even the outcast, with an equal eye."},{"source":"Bhagavad Gita · 6.29","sanskrit":"सर्वभूतस्थमात्मानं सर्वभूतानि चात्मनि","meaning":"One who is established in yoga sees the Self in all beings and all beings in the Self."},{"source":"Katha Upanishad · 1.3.14","sanskrit":"उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत","meaning":"Arise, awake, and having found the great teachers, understand. The moment before awakening often begins with a shock."}]'::jsonb,
  '[{"question":"Why does Krishna say Kurus instead of enemies?","answer":"The word Kuru covers the entire family of Arjuna, including the Pandavas. By using it, Krishna reminds Arjuna that the people before him are relatives, teachers and elders. This sets up the emotional crisis that makes Arjuna ready to receive the Gita''s teaching."},{"question":"Why does the chariot stop before Bhishma and Drona?","answer":"The placement is meaningful. Bhishma and Drona are the two people closest to Arjuna''s heart among those on the other side. Standing face to face with them makes the war personal and forces Arjuna to confront what he will actually be doing."},{"question":"What is the meaning of the name Partha?","answer":"Partha means son of Pritha, another name of Kunti, the mother of the three eldest Pandavas. Krishna often uses it to touch Arjuna''s identity as his mother''s son, tying his duty to his upbringing and the values she tried to pass on."}]'::jsonb,
  '{"label":"← Gita 1.24","href":"/bhagavad-gita/chapter-1/sloka-24"}'::jsonb,
  '{"label":"Gita 1.26 →","href":"/bhagavad-gita/chapter-1/sloka-26"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"seeing the same Self in all (Gita 5.18)","href":"/bhagavad-gita/chapter-5/sloka-18"},{"label":"seeing the Self in all beings (Gita 6.29)","href":"/bhagavad-gita/chapter-6/sloka-29"}]'::jsonb,
  ARRAY['bhagavad gita 1.25', 'bhishma drona pramukhatah meaning']::text[],
  715,
  'Bhagavad Gita 1.25 Meaning: Behold the Kurus | Project Pranava',
  'Bhagavad Gita 1.25 with Sanskrit, word meanings and Krishna''s phrase ''behold the Kurus'', plus a lesson on how one word can awaken a whole heart.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.26 (sloka-26)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  26,
  'BG 1.26',
  'sloka-26',
  '/bhagavad-gita/chapter-1/sloka-26',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 26',
  'सञ्जय उवाच',
  'तत्रापश्यत्स्थितान्पार्थः पितॄनथ पितामहान् ।
आचार्यान्मातुलान्भ्रातॄन्पुत्रान्पौत्रान्सखींस्तथा ॥ १-२६ ॥',
  'tatrāpaśyat sthitān pārthaḥ pitṝn atha pitāmahān
ācāryān mātulān bhrātṝn putrān pautrān sakhīṁs tathā',
  'He looked, and saw only family',
  'Sanjaya said: There Partha saw standing, fathers and grandfathers, teachers, maternal uncles, brothers, sons, grandsons and friends as well.',
  'ProjectPranava Editorial Translation',
  'Arjuna looks at the field Krishna has shown him and recognises, one by one, the elders, teachers and relatives who stand ready on both sides.',
  'The verse is a list, and a list can be a heartbreak. Every word names someone Arjuna loves.',
  'The verse is a list, and a list can be a heartbreak. Every word names someone Arjuna loves.

Krishna has said only one word, Kurus, and Arjuna now begins to see. The verse that follows is not a speech but a list, and the list is almost unbearable in its plainness. Fathers. Grandfathers. Teachers. Maternal uncles. Brothers. Sons. Grandsons. Friends. Each noun is a relationship, and each relationship has a face.

Sanjaya reports this as a witness, so the words are simple. Yet we can imagine the movement of Arjuna''s eyes, travelling across the field from one line of warriors to the next. In one corner stands Bhishma, who carried him on his lap as a child. Somewhere further on is Drona, who taught him the bow and made a promise that he would be the greatest archer in the world. Kripa, the family teacher, is there. Shalya, uncle to Nakula and Sahadeva, has joined the other side. Cousins he grew up with in the palace gardens are standing in formation.

The list is also an education in how war and family are tangled together. Kurukshetra is not a clash of strangers. It is a family quarrel grown to the scale of a kingdom. The elders, the teachers and the friends have simply taken different positions in a conflict that none of them fully wanted. This is why Arjuna, who was so sure a moment ago, will soon find his arms heavy.

Notice what the verse does not say. It does not say that these people deserve to fall or to be spared. It does not tell Arjuna what to do about them. It only lets him see. In spiritual practice, this is a precious stage. Before any decision, before any dharma is applied, we must be willing to look at everything that is truly there, including the people our choices will touch.

A seeker can read the verse as an invitation to take stock of the people who stand in their own life. Who are your elders, your teachers, your friends, your sons and daughters? Which of your decisions will fall on their lives? The first honest answer to those questions is where wisdom begins.',
  '["Krishna has said only one word, Kurus, and Arjuna now begins to see. The verse that follows is not a speech but a list, and the list is almost unbearable in its plainness. Fathers. Grandfathers. Teachers. Maternal uncles. Brothers. Sons. Grandsons. Friends. Each noun is a relationship, and each relationship has a face.","Sanjaya reports this as a witness, so the words are simple. Yet we can imagine the movement of Arjuna''s eyes, travelling across the field from one line of warriors to the next. In one corner stands Bhishma, who carried him on his lap as a child. Somewhere further on is Drona, who taught him the bow and made a promise that he would be the greatest archer in the world. Kripa, the family teacher, is there. Shalya, uncle to Nakula and Sahadeva, has joined the other side. Cousins he grew up with in the palace gardens are standing in formation.","The list is also an education in how war and family are tangled together. Kurukshetra is not a clash of strangers. It is a family quarrel grown to the scale of a kingdom. The elders, the teachers and the friends have simply taken different positions in a conflict that none of them fully wanted. This is why Arjuna, who was so sure a moment ago, will soon find his arms heavy.","Notice what the verse does not say. It does not say that these people deserve to fall or to be spared. It does not tell Arjuna what to do about them. It only lets him see. In spiritual practice, this is a precious stage. Before any decision, before any dharma is applied, we must be willing to look at everything that is truly there, including the people our choices will touch.","A seeker can read the verse as an invitation to take stock of the people who stand in their own life. Who are your elders, your teachers, your friends, your sons and daughters? Which of your decisions will fall on their lives? The first honest answer to those questions is where wisdom begins."]'::jsonb,
  '[{"num":"First","sanskrit":"तत्रापश्यत्स्थितान्पार्थः","gist":"There Partha saw them standing","words":[{"sanskrit":"तत्र","transliteration":"tatra","meaning":"there"},{"sanskrit":"अपश्यत्","transliteration":"apaśyat","meaning":"saw"},{"sanskrit":"स्थितान्","transliteration":"sthitān","meaning":"standing"},{"sanskrit":"पार्थः","transliteration":"pārthaḥ","meaning":"Arjuna"}]},{"num":"Second","sanskrit":"पितॄनथ पितामहान्","gist":"Fathers, and also grandfathers","words":[{"sanskrit":"पितॄन्","transliteration":"pitṝn","meaning":"fathers and those of the father''s generation"},{"sanskrit":"अथ","transliteration":"atha","meaning":"and"},{"sanskrit":"पितामहान्","transliteration":"pitāmahān","meaning":"grandfathers"}]},{"num":"Third","sanskrit":"आचार्यान्मातुलान्भ्रातॄन्","gist":"Teachers, maternal uncles, brothers","words":[{"sanskrit":"आचार्यान्","transliteration":"ācāryān","meaning":"teachers"},{"sanskrit":"मातुलान्","transliteration":"mātulān","meaning":"maternal uncles"},{"sanskrit":"भ्रातॄन्","transliteration":"bhrātṝn","meaning":"brothers and cousins"}]},{"num":"Fourth","sanskrit":"पुत्रान्पौत्रान्सखींस्तथा","gist":"Sons, grandsons, and friends too","words":[{"sanskrit":"पुत्रान्","transliteration":"putrān","meaning":"sons"},{"sanskrit":"पौत्रान्","transliteration":"pautrān","meaning":"grandsons"},{"sanskrit":"सखीन्","transliteration":"sakhīn","meaning":"friends"},{"sanskrit":"तथा","transliteration":"tathā","meaning":"as well"}]}]'::jsonb,
  '[{"word":"तत्र","iast":"tatra","meaning":"there"},{"word":"अपश्यत्","iast":"apaśyat","meaning":"saw"},{"word":"स्थितान्","iast":"sthitān","meaning":"standing"},{"word":"पार्थः","iast":"pārthaḥ","meaning":"Arjuna"},{"word":"पितॄन्","iast":"pitṝn","meaning":"fathers and those of the father''s generation"},{"word":"अथ","iast":"atha","meaning":"and"},{"word":"पितामहान्","iast":"pitāmahān","meaning":"grandfathers"},{"word":"आचार्यान्","iast":"ācāryān","meaning":"teachers"},{"word":"मातुलान्","iast":"mātulān","meaning":"maternal uncles"},{"word":"भ्रातॄन्","iast":"bhrātṝn","meaning":"brothers and cousins"},{"word":"पुत्रान्","iast":"putrān","meaning":"sons"},{"word":"पौत्रान्","iast":"pautrān","meaning":"grandsons"},{"word":"सखीन्","iast":"sakhīn","meaning":"friends"},{"word":"तथा","iast":"tathā","meaning":"as well"}]'::jsonb,
  '[{"label":"Family","title":"Counting who is affected","body":"Before a big move, write down the names of everyone your decision will touch. Seeing the full list of faces turns an abstract plan into a real choice, and it often improves the plan."},{"label":"Career","title":"Thanking your teachers","body":"Think of the teachers who shaped your craft. Send one message of thanks this week. The Gita remembers that our skills are always borrowed from someone who gave their time."}]'::jsonb,
  'Pause. Whom would you see on the field if you looked honestly at the people your choices affect?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 6.9","sanskrit":"सुहृन्मित्रार्युदासीनमध्यस्थद्वेष्यबन्धुषु","meaning":"One who is equal to well-wishers, friends, enemies, neutrals, mediators and relatives is considered the best among yogis."},{"source":"Bhagavad Gita · 12.13","sanskrit":"अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च","meaning":"The one who bears hatred towards no being and is friendly and compassionate is dear to the Divine."},{"source":"Isha Upanishad · 6","sanskrit":"यस्तु सर्वाणि भूतानि आत्मन्येवानुपश्यति","meaning":"One who sees all beings in the Self alone no longer feels hatred, which is the deeper answer to this confusion of kinship."}]'::jsonb,
  '[{"question":"Were Arjuna''s relatives really on both sides?","answer":"Yes. The Kurus and Pandavas were cousins, and many elders such as Bhishma, Drona and Kripa had ties to both houses. Marriages, teachings and friendships crossed every line. That is why the war was so painful to those who stood in it."},{"question":"Why does the verse list so many relationships?","answer":"The list builds the emotional weight of the scene. Each noun is a bond of respect, love or gratitude. By naming them one after another, the text makes us feel what Arjuna feels as he looks at the field, and prepares us to understand the grief of the coming verses."},{"question":"Is it wrong to feel attachment as Arjuna does?","answer":"The Gita does not call love wrong. It shows love meeting duty, and the confusion that follows. The teaching that unfolds helps Arjuna see how to act with compassion while remaining clear about what his role requires of him."}]'::jsonb,
  '{"label":"← Gita 1.25","href":"/bhagavad-gita/chapter-1/sloka-25"}'::jsonb,
  '{"label":"Gita 1.27 →","href":"/bhagavad-gita/chapter-1/sloka-27"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"being equal toward friend and foe (Gita 6.9)","href":"/bhagavad-gita/chapter-6/sloka-9"},{"label":"the one who hates no being (Gita 12.13)","href":"/bhagavad-gita/chapter-12/sloka-13"}]'::jsonb,
  ARRAY['bhagavad gita 1.26', 'tatrapashyat sthitan parthah meaning']::text[],
  733,
  'Bhagavad Gita 1.26 Meaning: Arjuna Sees His Own People | Project Pranava',
  'Bhagavad Gita 1.26 with Sanskrit, word meanings and the moment Arjuna sees his elders, teachers and friends, plus a lesson on facing relationships.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.27 (sloka-27)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  27,
  'BG 1.27',
  'sloka-27',
  '/bhagavad-gita/chapter-1/sloka-27',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 27',
  'सञ्जय उवाच',
  'श्वशुरान्सुहृदश्चैव सेनयोरुभयोरपि ।
तान्समीक्ष्य स कौन्तेयः सर्वान्बन्धूनवस्थितान् ॥ १-२७ ॥',
  'śvaśurān suhṛdaś caiva senayor ubhayor api
tān samīkṣya sa kaunteyaḥ sarvān bandhūn avasthitān',
  'Seeing every relation on both sides',
  'Fathers-in-law and dear friends as well, in both the armies. Looking carefully at all those kinsmen standing arrayed, the son of Kunti (the sentence continues in the next verse).',
  'ProjectPranava Editorial Translation',
  'Sanjaya is still describing what Arjuna sees from the chariot that Krishna has halted between the two armies, and he adds two more kinds of relatives to the list.',
  'Before sorrow arrives, there is a careful look. Arjuna does not glance at the armies. He studies them until the word enemy no longer fits.',
  'Before sorrow arrives, there is a careful look. Arjuna does not glance at the armies. He studies them until the word enemy no longer fits.

Sanjaya''s list of what Arjuna saw does not end with the previous verse, and the way it keeps going is worth noticing. After fathers, grandfathers, teachers, uncles, brothers, sons, grandsons and companions, two more groups join the picture: shvashura, fathers-in-law, and suhrida, friends or well-wishers. Vyasa piles up the relationships on purpose. He wants every bond of a human life gathered on one field, so that no reader can mistake this for a quarrel between strangers.

Marriage joins families, and in the great network of kings that surrounded Hastinapura, the knots ran across both camps. Drupada, the father of Draupadi, stood with the Pandavas, and many other ties of this kind were spread through the two armies. Friendship was divided in the same way. Krishna''s own Yadava kin were split: Satyaki came to the Pandava side, while Kritavarma and the Narayani army went with Duryodhana. The phrase senayor ubhayor api, in both armies indeed, reminds us that these relations were not gathered on one side only. Arjuna is not looking at a wall of opponents. He is looking at a web.

Then comes the word samikshya, having looked carefully. It is stronger than a glance. A person can stand in front of a problem for years without ever truly looking at it, because a label does the seeing for him. Until now the label was the enemy army. Careful looking removes the label, and what is left are faces he knows. Sanjaya also calls him Kaunteya, the son of Kunti. He uses the mother''s name, perhaps to recall the tender heart she gave her son, and perhaps to remind us of the household that is about to be torn apart.

For a seeker, the verse offers a first lesson and a warning. The lesson is that clear seeing changes everything. Many of our quarrels, at home or at work, continue only because we argue with a position and never look at the person who holds it. When we look fully, the situation becomes truer and often softer.

The warning is that sight alone does not give direction. Arjuna sees clearly and yet will collapse in the next verses, because he sees only the relationships and nothing of the larger order in which they sit. Krishna will not ask him to unsee what he has seen. He will place it inside a wider vision, one that can hold love for our own people and loyalty to what is right at the same time.',
  '["Sanjaya''s list of what Arjuna saw does not end with the previous verse, and the way it keeps going is worth noticing. After fathers, grandfathers, teachers, uncles, brothers, sons, grandsons and companions, two more groups join the picture: shvashura, fathers-in-law, and suhrida, friends or well-wishers. Vyasa piles up the relationships on purpose. He wants every bond of a human life gathered on one field, so that no reader can mistake this for a quarrel between strangers.","Marriage joins families, and in the great network of kings that surrounded Hastinapura, the knots ran across both camps. Drupada, the father of Draupadi, stood with the Pandavas, and many other ties of this kind were spread through the two armies. Friendship was divided in the same way. Krishna''s own Yadava kin were split: Satyaki came to the Pandava side, while Kritavarma and the Narayani army went with Duryodhana. The phrase senayor ubhayor api, in both armies indeed, reminds us that these relations were not gathered on one side only. Arjuna is not looking at a wall of opponents. He is looking at a web.","Then comes the word samikshya, having looked carefully. It is stronger than a glance. A person can stand in front of a problem for years without ever truly looking at it, because a label does the seeing for him. Until now the label was the enemy army. Careful looking removes the label, and what is left are faces he knows. Sanjaya also calls him Kaunteya, the son of Kunti. He uses the mother''s name, perhaps to recall the tender heart she gave her son, and perhaps to remind us of the household that is about to be torn apart.","For a seeker, the verse offers a first lesson and a warning. The lesson is that clear seeing changes everything. Many of our quarrels, at home or at work, continue only because we argue with a position and never look at the person who holds it. When we look fully, the situation becomes truer and often softer.","The warning is that sight alone does not give direction. Arjuna sees clearly and yet will collapse in the next verses, because he sees only the relationships and nothing of the larger order in which they sit. Krishna will not ask him to unsee what he has seen. He will place it inside a wider vision, one that can hold love for our own people and loyalty to what is right at the same time."]'::jsonb,
  '[{"num":"First","sanskrit":"श्वशुरान्सुहृदश्चैव","gist":"Fathers-in-law, and friends too","words":[{"sanskrit":"श्वशुरान्","transliteration":"śvaśurān","meaning":"fathers-in-law"},{"sanskrit":"सुहृदः","transliteration":"suhṛdaḥ","meaning":"friends, well-wishers"},{"sanskrit":"च एव","transliteration":"ca eva","meaning":"and also"}]},{"num":"Second","sanskrit":"सेनयोरुभयोरपि","gist":"In both of the armies","words":[{"sanskrit":"सेनयोः","transliteration":"senayoḥ","meaning":"in the two armies"},{"sanskrit":"उभयोः","transliteration":"ubhayoḥ","meaning":"of both"},{"sanskrit":"अपि","transliteration":"api","meaning":"even, also"}]},{"num":"Third","sanskrit":"तान्समीक्ष्य स कौन्तेयः","gist":"Seeing them well, that son of Kunti","words":[{"sanskrit":"तान्","transliteration":"tān","meaning":"them"},{"sanskrit":"समीक्ष्य","transliteration":"samīkṣya","meaning":"having looked at carefully"},{"sanskrit":"सः","transliteration":"saḥ","meaning":"he"},{"sanskrit":"कौन्तेयः","transliteration":"kaunteyaḥ","meaning":"the son of Kunti, Arjuna"}]},{"num":"Fourth","sanskrit":"सर्वान्बन्धूनवस्थितान्","gist":"All the kinsmen standing there","words":[{"sanskrit":"सर्वान्","transliteration":"sarvān","meaning":"all"},{"sanskrit":"बन्धून्","transliteration":"bandhūn","meaning":"relatives, kinsmen"},{"sanskrit":"अवस्थितान्","transliteration":"avasthitān","meaning":"standing arrayed, present"}]}]'::jsonb,
  '[{"word":"श्वशुरान्","iast":"śvaśurān","meaning":"fathers-in-law"},{"word":"सुहृदः","iast":"suhṛdaḥ","meaning":"friends, well-wishers"},{"word":"च एव","iast":"ca eva","meaning":"and also"},{"word":"सेनयोः","iast":"senayoḥ","meaning":"in the two armies"},{"word":"उभयोः","iast":"ubhayoḥ","meaning":"of both"},{"word":"अपि","iast":"api","meaning":"even, also"},{"word":"तान्","iast":"tān","meaning":"them"},{"word":"समीक्ष्य","iast":"samīkṣya","meaning":"having looked at carefully"},{"word":"सः","iast":"saḥ","meaning":"he"},{"word":"कौन्तेयः","iast":"kaunteyaḥ","meaning":"the son of Kunti, Arjuna"},{"word":"सर्वान्","iast":"sarvān","meaning":"all"},{"word":"बन्धून्","iast":"bandhūn","meaning":"relatives, kinsmen"},{"word":"अवस्थितान्","iast":"avasthitān","meaning":"standing arrayed, present"}]'::jsonb,
  '[{"label":"Family","title":"A dispute over inheritance","body":"Brothers argue over a shared house, each speaking only about papers and shares. Sit them down and ask each to describe what the other has done for the family over the years. Careful looking reminds them who they are fighting."},{"label":"Work","title":"The rival who is also a friend","body":"You are competing for the same promotion as a colleague who once helped you through a hard month. Do not hide the contest, and do not forget the friendship. Compete openly and keep your word to the person."}]'::jsonb,
  'Pause. Who is someone you have been treating as an opponent, when a careful look would show a person you know?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Isha Upanishad · 7","sanskrit":"तत्र को मोहः कः शोक एकत्वमनुपश्यतः","meaning":"For one who sees oneness, what delusion and what sorrow can there be? The teaching points to the kind of sight that Arjuna will need."},{"source":"Bhagavad Gita · 12.13","sanskrit":"अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च","meaning":"The one dear to the Lord hates no being and is friendly and compassionate. It describes a heart that has no enemies to hold on to."},{"source":"Bhagavad Gita · 2.11","sanskrit":"अशोच्यानन्वशोचस्त्वं प्रज्ञावादांश्च भाषसे","meaning":"Krishna says Arjuna grieves for those who need no grief, though he speaks words of wisdom. It is Krishna''s first answer to what Arjuna sees."}]'::jsonb,
  '[{"question":"Who are the fathers-in-law and friends mentioned here?","answer":"The verse speaks in general terms, and the epic shows relatives by marriage and friends on both sides. Drupada, Draupadi''s father, fought with the Pandavas, and Yadava friends such as Satyaki and Kritavarma were divided between the armies. The point is the spread of relationships, not a precise list."},{"question":"Why does Sanjaya say in both armies?","answer":"Because the tragedy is not that one side holds Arjuna''s family. Both sides do. By repeating that kinsmen stand on either side, the text shows that whoever wins, Arjuna''s own people will be lost, and this prepares the weight of his hesitation."},{"question":"What does samikshya teach us?","answer":"It means looking with care and completeness. The verse suggests that real understanding begins with attention. Before we judge a situation or a person, we should look at it fully, without the shortcut of a label, which is also how the Gita itself asks to be studied."}]'::jsonb,
  '{"label":"← Gita 1.26","href":"/bhagavad-gita/chapter-1/sloka-26"}'::jsonb,
  '{"label":"Gita 1.28 →","href":"/bhagavad-gita/chapter-1/sloka-28"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"seeing the one Self in all beings (Gita 6.29)","href":"/bhagavad-gita/chapter-6/sloka-29"},{"label":"a heart that hates no being (Gita 12.13)","href":"/bhagavad-gita/chapter-12/sloka-13"}]'::jsonb,
  ARRAY['bhagavad gita 1.27', 'shvashuran suhridash chaiva meaning']::text[],
  859,
  'Bhagavad Gita 1.27 Meaning: Fathers-in-Law and Friends | Project Pranava',
  'Bhagavad Gita 1.27 with Sanskrit, word meanings and a clear explanation of why Arjuna''s careful look at both armies breaks the idea of an enemy.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.28 (sloka-28)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  28,
  'BG 1.28',
  'sloka-28',
  '/bhagavad-gita/chapter-1/sloka-28',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 28',
  'सञ्जय उवाच / अर्जुन उवाच',
  'कृपया परयाविष्टो विषीदन्निदमब्रवीत् ।
दृष्ट्वेमं स्वजनं कृष्ण युयुत्सुं समुपस्थितम् ॥ १-२८ ॥',
  'kṛpayā parayāviṣṭo viṣīdann idam abravīt
dṛṣṭvemaṃ svajanaṃ kṛṣṇa yuyutsuṃ samupasthitam',
  'When compassion takes the reins',
  'Overcome by deep compassion and sinking in sorrow, he spoke these words. Arjuna said: O Krishna, seeing these kinsmen of mine standing here, eager to fight,',
  'ProjectPranava Editorial Translation',
  'Sanjaya names Arjuna''s state of mind, then Arjuna begins his first speech to Krishna, which runs on through the next several verses.',
  'The warrior who raised his bow a moment ago now sinks. The Gita names the feeling first, and the name is compassion.',
  'The warrior who raised his bow a moment ago now sinks. The Gita names the feeling first, and the name is compassion.

In this verse two voices meet. The first half is Sanjaya''s, describing Arjuna. The second half is Arjuna''s, beginning his speech. The description is precise: krpaya parayavishtah, entered and overcome by supreme compassion. The word avishta means taken over, the way a house is taken over by a guest who refuses to leave. Compassion is a noble feeling, yet here it has taken the driver''s seat. Only a few verses ago Arjuna lifted his bow, ready to look over the enemy. Now the same man is viṣīdan, sinking, and from this very word the chapter takes its name, Arjuna Vishada Yoga, the yoga of Arjuna''s despondency.

Teachers read this compassion in different ways, and both readings help. Some say it is a mistaken tenderness, because it comes from attachment to my people and not from care for all beings. Others honour it as real goodness that has not yet received direction. We may hold both. The feeling is genuine and good, but a good feeling without understanding can lead the mind into the wrong action. When Krishna answers in the second chapter, he does not mock the feeling. He says that this weakness of heart does not suit Arjuna and asks him to rise.

Look at the phrase svajanam, his own people. It echoes the first verse of the Gita, where Dhritarashtra said mamakah, my sons. The blind king and the great archer stand on opposite sides, and each is held by the pull of my own. The result is different. In Dhritarashtra, attachment became injustice, since he could not judge his own sons fairly. In Arjuna, attachment becomes paralysis, since he cannot act at all. Same root, opposite symptoms.

Notice also that Arjuna turns to Krishna by name. A person in distress reaches for the one he trusts. That small turning, from the storm inside to the friend beside him, is the beginning of the entire teaching. The Gita will not happen until Arjuna admits he is lost.

The seeker can ask a plain question of every kind impulse: does my kindness serve the person and the right, or does it mostly serve my own comfort? Compassion needs wisdom as its companion. Without it, the kindest hearts can be led into doing nothing when something must be done.',
  '["In this verse two voices meet. The first half is Sanjaya''s, describing Arjuna. The second half is Arjuna''s, beginning his speech. The description is precise: krpaya parayavishtah, entered and overcome by supreme compassion. The word avishta means taken over, the way a house is taken over by a guest who refuses to leave. Compassion is a noble feeling, yet here it has taken the driver''s seat. Only a few verses ago Arjuna lifted his bow, ready to look over the enemy. Now the same man is viṣīdan, sinking, and from this very word the chapter takes its name, Arjuna Vishada Yoga, the yoga of Arjuna''s despondency.","Teachers read this compassion in different ways, and both readings help. Some say it is a mistaken tenderness, because it comes from attachment to my people and not from care for all beings. Others honour it as real goodness that has not yet received direction. We may hold both. The feeling is genuine and good, but a good feeling without understanding can lead the mind into the wrong action. When Krishna answers in the second chapter, he does not mock the feeling. He says that this weakness of heart does not suit Arjuna and asks him to rise.","Look at the phrase svajanam, his own people. It echoes the first verse of the Gita, where Dhritarashtra said mamakah, my sons. The blind king and the great archer stand on opposite sides, and each is held by the pull of my own. The result is different. In Dhritarashtra, attachment became injustice, since he could not judge his own sons fairly. In Arjuna, attachment becomes paralysis, since he cannot act at all. Same root, opposite symptoms.","Notice also that Arjuna turns to Krishna by name. A person in distress reaches for the one he trusts. That small turning, from the storm inside to the friend beside him, is the beginning of the entire teaching. The Gita will not happen until Arjuna admits he is lost.","The seeker can ask a plain question of every kind impulse: does my kindness serve the person and the right, or does it mostly serve my own comfort? Compassion needs wisdom as its companion. Without it, the kindest hearts can be led into doing nothing when something must be done."]'::jsonb,
  '[{"num":"First","sanskrit":"कृपया परयाविष्टो","gist":"Taken over by deep compassion","words":[{"sanskrit":"कृपया","transliteration":"kṛpayā","meaning":"by compassion, pity"},{"sanskrit":"परया","transliteration":"parayā","meaning":"by deep, supreme"},{"sanskrit":"आविष्टः","transliteration":"āviṣṭaḥ","meaning":"entered, overcome"}]},{"num":"Second","sanskrit":"विषीदन्निदमब्रवीत्","gist":"Sinking in sorrow, he said this","words":[{"sanskrit":"विषीदन्","transliteration":"viṣīdan","meaning":"sinking, grieving"},{"sanskrit":"इदम्","transliteration":"idam","meaning":"this"},{"sanskrit":"अब्रवीत्","transliteration":"abravīt","meaning":"he said"}]},{"num":"Third","sanskrit":"दृष्ट्वेमं स्वजनं कृष्ण","gist":"Seeing these my own people, Krishna","words":[{"sanskrit":"दृष्ट्वा","transliteration":"dṛṣṭvā","meaning":"having seen"},{"sanskrit":"इमम्","transliteration":"imam","meaning":"this"},{"sanskrit":"स्वजनम्","transliteration":"svajanam","meaning":"own people, kinsmen"},{"sanskrit":"कृष्ण","transliteration":"kṛṣṇa","meaning":"O Krishna"}]},{"num":"Fourth","sanskrit":"युयुत्सुं समुपस्थितम्","gist":"Eager to fight, present before me","words":[{"sanskrit":"युयुत्सुम्","transliteration":"yuyutsum","meaning":"eager to fight"},{"sanskrit":"समुपस्थितम्","transliteration":"samupasthitam","meaning":"drawn up, standing ready"}]}]'::jsonb,
  '[{"word":"कृपया","iast":"kṛpayā","meaning":"by compassion, pity"},{"word":"परया","iast":"parayā","meaning":"by deep, supreme"},{"word":"आविष्टः","iast":"āviṣṭaḥ","meaning":"entered, overcome"},{"word":"विषीदन्","iast":"viṣīdan","meaning":"sinking, grieving"},{"word":"इदम्","iast":"idam","meaning":"this"},{"word":"अब्रवीत्","iast":"abravīt","meaning":"he said"},{"word":"दृष्ट्वा","iast":"dṛṣṭvā","meaning":"having seen"},{"word":"इमम्","iast":"imam","meaning":"this"},{"word":"स्वजनम्","iast":"svajanam","meaning":"own people, kinsmen"},{"word":"कृष्ण","iast":"kṛṣṇa","meaning":"O Krishna"},{"word":"युयुत्सुम्","iast":"yuyutsum","meaning":"eager to fight"},{"word":"समुपस्थितम्","iast":"samupasthitam","meaning":"drawn up, standing ready"}]'::jsonb,
  '[{"label":"Parenting","title":"Saying no with love","body":"A teenager wants to skip a hard but needed task, and your heart melts at their tired face. Ask whether giving in is care for them or care for your own discomfort. Kindness may sometimes sound firm."},{"label":"Work","title":"The difficult feedback","body":"You must tell a friendly teammate that their work is falling short. Sympathy tempts you to stay silent. Speak clearly and gently, because silence now only delays a larger hurt."}]'::jsonb,
  'Pause. Where has a kind feeling kept you from doing something that was truly needed?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.1","sanskrit":"तं तथा कृपयाविष्टमश्रुपूर्णाकुलेक्षणम्","meaning":"Sanjaya says Krishna spoke to Arjuna, who was filled with pity and whose eyes were full of tears. It is the same state seen again at the start of the second chapter."},{"source":"Bhagavad Gita · 2.3","sanskrit":"क्षुद्रं हृदयदौर्बल्यं त्यक्त्वोत्तिष्ठ परन्तप","meaning":"Krishna asks Arjuna to give up this petty weakness of heart and stand up. Compassion is not blamed, but its collapse into helplessness is."},{"source":"Bhagavad Gita · 18.73","sanskrit":"नष्टो मोहः स्मृतिर्लब्धा त्वत्प्रसादान्मयाच्युत","meaning":"At the end Arjuna says his confusion is gone and his clarity has returned. The journey that begins with sinking ends in standing firm."}]'::jsonb,
  '[{"question":"Why is Arjuna''s compassion not simply praised?","answer":"The Gita does not deny that compassion is good. It shows that when feeling is cut off from understanding, it can stop a person from acting rightly. Arjuna''s pity is real, but it rests on seeing only his own relatives, so Krishna widens his view instead of simply applauding him."},{"question":"What does vishada mean in the chapter title?","answer":"Vishada means sinking, despair or dejection. The chapter is called Arjuna Vishada Yoga because the Gita treats even this low point as a doorway. Honest despair makes a person ready to ask the questions that the rest of the Gita answers."},{"question":"Who speaks the words in this verse?","answer":"The first half belongs to Sanjaya, who describes Arjuna''s condition. The second half begins Arjuna''s own speech to Krishna. In the traditional text the two halves sit together in one verse, which is why the sentence seems to continue in the next one."}]'::jsonb,
  '{"label":"← Gita 1.27","href":"/bhagavad-gita/chapter-1/sloka-27"}'::jsonb,
  '{"label":"Gita 1.29 →","href":"/bhagavad-gita/chapter-1/sloka-29"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"give up the weakness of heart (Gita 2.3)","href":"/bhagavad-gita/chapter-2/sloka-3"},{"label":"confusion gone, clarity returned (Gita 18.73)","href":"/bhagavad-gita/chapter-18/sloka-73"}]'::jsonb,
  ARRAY['bhagavad gita 1.28', 'kripaya parayavishto meaning']::text[],
  793,
  'Bhagavad Gita 1.28 Meaning: Overcome by Compassion | Project Pranava',
  'Bhagavad Gita 1.28 with Sanskrit, word meanings and an explanation of Arjuna''s deep compassion, its roots in ''my own people'' and why it needs wisdom.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.29 (sloka-29)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  29,
  'BG 1.29',
  'sloka-29',
  '/bhagavad-gita/chapter-1/sloka-29',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 29',
  'अर्जुन उवाच',
  'सीदन्ति मम गात्राणि मुखं च परिशुष्यति ।
वेपथुश्च शरीरे मे रोमहर्षश्च जायते ॥ १-२९ ॥',
  'sīdanti mama gātrāṇi mukhaṃ ca pariśuṣyati
vepathuś ca śarīre me romaharṣaś ca jāyate',
  'When the body speaks before the mind',
  'Arjuna said: My limbs are failing and my mouth is going dry. My body trembles, and my hair is standing on end.',
  'ProjectPranava Editorial Translation',
  'Arjuna describes to Krishna what the sight of his kinsmen is doing to his body, as he begins to list the signs of his collapse.',
  'Arjuna does not begin with an argument. He begins with what his body is doing, because the body knows the shock before the mind can explain it.',
  'Arjuna does not begin with an argument. He begins with what his body is doing, because the body knows the shock before the mind can explain it.

Before Arjuna presents a single reason, he gives Krishna a list of symptoms. His limbs sink, his mouth dries, his body trembles and the hair on his skin stands up. The Gita could have started his complaint with philosophy about duty and family. It starts instead with a body in distress, and there is honesty in that choice. Real turmoil rarely arrives as a neat argument. It arrives as a heavy chest, an empty stomach, shaking hands.

Notice the first symptom: gatrani sidanti, the limbs sink. This is the same root that gave us vishada, the name of the chapter. The mind is sinking, and the body shows it in its own language. The great archer who had faced Bhishma in the council hall of his imagination, who had won Draupadi at her swayamvara and burned the forest of Khandava with Agni''s help, finds that his legs cannot be trusted.

The dry mouth and the trembling are the familiar signs of fear and grief meeting each other. Romaharsha, the bristling of the hair, can show either awe or dread. Here it is dread. None of these signs shows weakness of character. They show how deeply he feels, and how far his feeling has run ahead of his understanding.

There is a quiet lesson about self-knowledge. Many of us live by explaining ourselves, and we are often wrong about our reasons. The body is harder to argue with. A knot in the stomach before a meeting, a sleepless night before a decision, tension in the shoulders when a certain name is mentioned: these are reports from the inside, and they deserve to be heard. Arjuna listens to his, and by naming them openly to Krishna he takes the first step towards being helped. A person who hides the symptoms cannot be treated.

But the Gita will also teach that the body''s alarm is not the final word. Krishna will not tell Arjuna to ignore what he feels, nor will he let the trembling decide what is right. The seeker learns a balance here. Honour the signal, then ask what it is about. Sometimes the body warns of real danger. Sometimes it only shows that the mind is attached to something it fears to lose. Wisdom lies in being able to tell the two apart.',
  '["Before Arjuna presents a single reason, he gives Krishna a list of symptoms. His limbs sink, his mouth dries, his body trembles and the hair on his skin stands up. The Gita could have started his complaint with philosophy about duty and family. It starts instead with a body in distress, and there is honesty in that choice. Real turmoil rarely arrives as a neat argument. It arrives as a heavy chest, an empty stomach, shaking hands.","Notice the first symptom: gatrani sidanti, the limbs sink. This is the same root that gave us vishada, the name of the chapter. The mind is sinking, and the body shows it in its own language. The great archer who had faced Bhishma in the council hall of his imagination, who had won Draupadi at her swayamvara and burned the forest of Khandava with Agni''s help, finds that his legs cannot be trusted.","The dry mouth and the trembling are the familiar signs of fear and grief meeting each other. Romaharsha, the bristling of the hair, can show either awe or dread. Here it is dread. None of these signs shows weakness of character. They show how deeply he feels, and how far his feeling has run ahead of his understanding.","There is a quiet lesson about self-knowledge. Many of us live by explaining ourselves, and we are often wrong about our reasons. The body is harder to argue with. A knot in the stomach before a meeting, a sleepless night before a decision, tension in the shoulders when a certain name is mentioned: these are reports from the inside, and they deserve to be heard. Arjuna listens to his, and by naming them openly to Krishna he takes the first step towards being helped. A person who hides the symptoms cannot be treated.","But the Gita will also teach that the body''s alarm is not the final word. Krishna will not tell Arjuna to ignore what he feels, nor will he let the trembling decide what is right. The seeker learns a balance here. Honour the signal, then ask what it is about. Sometimes the body warns of real danger. Sometimes it only shows that the mind is attached to something it fears to lose. Wisdom lies in being able to tell the two apart."]'::jsonb,
  '[{"num":"First","sanskrit":"सीदन्ति मम गात्राणि","gist":"My limbs are giving way","words":[{"sanskrit":"सीदन्ति","transliteration":"sīdanti","meaning":"sink, give way"},{"sanskrit":"मम","transliteration":"mama","meaning":"my"},{"sanskrit":"गात्राणि","transliteration":"gātrāṇi","meaning":"limbs"}]},{"num":"Second","sanskrit":"मुखं च परिशुष्यति","gist":"And my mouth is drying up","words":[{"sanskrit":"मुखम्","transliteration":"mukham","meaning":"mouth"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"परिशुष्यति","transliteration":"pariśuṣyati","meaning":"dries up completely"}]},{"num":"Third","sanskrit":"वेपथुश्च शरीरे मे","gist":"Trembling arises in my body","words":[{"sanskrit":"वेपथुः","transliteration":"vepathuḥ","meaning":"trembling"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"शरीरे","transliteration":"śarīre","meaning":"in the body"},{"sanskrit":"मे","transliteration":"me","meaning":"my"}]},{"num":"Fourth","sanskrit":"रोमहर्षश्च जायते","gist":"And my hair stands on end","words":[{"sanskrit":"रोमहर्षः","transliteration":"romaharṣaḥ","meaning":"bristling of the hair"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"जायते","transliteration":"jāyate","meaning":"arises"}]}]'::jsonb,
  '[{"word":"सीदन्ति","iast":"sīdanti","meaning":"sink, give way"},{"word":"मम","iast":"mama","meaning":"my"},{"word":"गात्राणि","iast":"gātrāṇi","meaning":"limbs"},{"word":"मुखम्","iast":"mukham","meaning":"mouth"},{"word":"च","iast":"ca","meaning":"and"},{"word":"परिशुष्यति","iast":"pariśuṣyati","meaning":"dries up completely"},{"word":"वेपथुः","iast":"vepathuḥ","meaning":"trembling"},{"word":"च","iast":"ca","meaning":"and"},{"word":"शरीरे","iast":"śarīre","meaning":"in the body"},{"word":"मे","iast":"me","meaning":"my"},{"word":"रोमहर्षः","iast":"romaharṣaḥ","meaning":"bristling of the hair"},{"word":"च","iast":"ca","meaning":"and"},{"word":"जायते","iast":"jāyate","meaning":"arises"}]'::jsonb,
  '[{"label":"Health","title":"The body asks for attention","body":"Tight shoulders, poor sleep and a racing heart appear every week before a deadline. Treat them as messages. Rest, breathe, and ask what the pressure is really about before pushing harder."},{"label":"Life","title":"Before a hard conversation","body":"You feel your hands shake before speaking to someone you must disappoint. Accept the shaking without shame. Take three slow breaths, and then speak the truth in plain, kind words."}]'::jsonb,
  'Pause. What is your body telling you right now about something you have not yet said out loud?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.14","sanskrit":"मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः","meaning":"Contacts of the senses bring cold and heat, pleasure and pain. They come and go, so bear them patiently. Krishna answers bodily distress with steadiness."},{"source":"Bhagavad Gita · 6.17","sanskrit":"युक्ताहारविहारस्य युक्तचेष्टस्य कर्मसु","meaning":"For one who is balanced in food, recreation and action, yoga becomes a destroyer of sorrow. Care for the body is part of the path."},{"source":"Katha Upanishad · 1.3.3","sanskrit":"आत्मानं रथिनं विद्धि शरीरं रथमेव तु","meaning":"Know the Self as the rider and the body as the chariot. The body carries us, but it is not the one who decides."}]'::jsonb,
  '[{"question":"Why does the Gita describe Arjuna''s body so closely?","answer":"Because the text wants us to see that his crisis is real and complete, not a pose. By listing the trembling, dry mouth and raised hair, Vyasa shows that Arjuna is not merely unwilling. He is overwhelmed in mind and body together, which makes his need for Krishna''s help believable."},{"question":"What is romaharsha?","answer":"It is the standing of body hair, what we call goosebumps. In Sanskrit literature it can come from joy, wonder or fear. In this verse, with the other signs of trembling and a dry mouth, it points to fear and grief."},{"question":"Should we follow our bodily feelings in decisions?","answer":"The verse invites us to notice them, not to obey them blindly. The body signals that something matters. Krishna''s teaching then helps Arjuna ask what that something is, and whether his fear is serving what is right or only protecting what he is attached to."}]'::jsonb,
  '{"label":"← Gita 1.28","href":"/bhagavad-gita/chapter-1/sloka-28"}'::jsonb,
  '{"label":"Gita 1.30 →","href":"/bhagavad-gita/chapter-1/sloka-30"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"bearing the contacts of the senses (Gita 2.14)","href":"/bhagavad-gita/chapter-2/sloka-14"},{"label":"balance in food, rest and action (Gita 6.17)","href":"/bhagavad-gita/chapter-6/sloka-17"}]'::jsonb,
  ARRAY['bhagavad gita 1.29', 'sidanti mama gatrani meaning']::text[],
  796,
  'Bhagavad Gita 1.29 Meaning: The Body Speaks First | Project Pranava',
  'Bhagavad Gita 1.29 with Sanskrit, word meanings and a clear explanation of Arjuna''s trembling, dry mouth and raised hair, and what the body tells us.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.30 (sloka-30)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  30,
  'BG 1.30',
  'sloka-30',
  '/bhagavad-gita/chapter-1/sloka-30',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 30',
  'अर्जुन उवाच',
  'गाण्डीवं स्रंसते हस्तात्त्वक्चैव परिदह्यते ।
न च शक्नोम्यवस्थातुं भ्रमतीव च मे मनः ॥ १-३० ॥',
  'gāṇḍīvaṃ sraṃsate hastāt tvak caiva paridahyate
na ca śaknomy avasthātuṃ bhramatīva ca me manaḥ',
  'The bow slips, the mind spins',
  'Arjuna said: The Gandiva bow slips from my hand, and my skin burns all over. I cannot stand steady, and my mind seems to be whirling.',
  'ProjectPranava Editorial Translation',
  'Arjuna continues listing the signs of his breakdown. Now the symbol of his strength, the bow Gandiva, begins to fall from his grasp.',
  'If the greatest archer of his age cannot hold his bow, then strength was never in the bow alone. It sat in a steady mind.',
  'If the greatest archer of his age cannot hold his bow, then strength was never in the bow alone. It sat in a steady mind.

The list of symptoms grows, and now it reaches the thing most closely tied to Arjuna''s identity. Gandiva slips from his hand. This was no ordinary weapon. In the epic, Agni obtained it from Varuna and gave it to Arjuna at the burning of the Khandava forest, together with two inexhaustible quivers and the chariot that carries the flag of Hanuman. Gandiva was both his instrument and his reputation. Hearing it slip from his fingers is like hearing a musician say that his hands have forgotten how to hold the instrument.

The next sign is tvak paridahyate, the skin is burning all over. Grief and fear do not feel cold in every moment. They can burn, and anyone who has waited for terrible news knows the heat that spreads through the body. Then comes a more serious admission: na ca shaknomy avasthatum, I cannot even remain standing. A man who has stood firm in many battles says he cannot stand in a chariot.

The last line goes from the body to the mind: bhramativa ca me manah, my mind seems to be whirling. The word iva, as if, is interesting. Arjuna still has enough awareness to observe that his mind only seems to spin. He is not yet lost in it. That gap between the whirling and the one who notices the whirling is the very space the Gita will later widen. Krishna will teach that the mind is restless and hard to hold (6.34), yet it can be trained, and the one who observes it is greater than the mind itself.

The seeker may take two ideas from this verse. First, strength that depends on external instruments is fragile. A job title, a skill, a reputation or a famous bow can all feel like part of us until the day they slip. Real steadiness has to be found within. Second, the whirling mind is the common human condition, not the rare failure of a weak person. Even Arjuna, the master archer, experiences it.

Krishna will not hand the bow back with a motivational speech. He will first restore the steadiness of the one who holds it. Only then does Gandiva rise again.',
  '["The list of symptoms grows, and now it reaches the thing most closely tied to Arjuna''s identity. Gandiva slips from his hand. This was no ordinary weapon. In the epic, Agni obtained it from Varuna and gave it to Arjuna at the burning of the Khandava forest, together with two inexhaustible quivers and the chariot that carries the flag of Hanuman. Gandiva was both his instrument and his reputation. Hearing it slip from his fingers is like hearing a musician say that his hands have forgotten how to hold the instrument.","The next sign is tvak paridahyate, the skin is burning all over. Grief and fear do not feel cold in every moment. They can burn, and anyone who has waited for terrible news knows the heat that spreads through the body. Then comes a more serious admission: na ca shaknomy avasthatum, I cannot even remain standing. A man who has stood firm in many battles says he cannot stand in a chariot.","The last line goes from the body to the mind: bhramativa ca me manah, my mind seems to be whirling. The word iva, as if, is interesting. Arjuna still has enough awareness to observe that his mind only seems to spin. He is not yet lost in it. That gap between the whirling and the one who notices the whirling is the very space the Gita will later widen. Krishna will teach that the mind is restless and hard to hold (6.34), yet it can be trained, and the one who observes it is greater than the mind itself.","The seeker may take two ideas from this verse. First, strength that depends on external instruments is fragile. A job title, a skill, a reputation or a famous bow can all feel like part of us until the day they slip. Real steadiness has to be found within. Second, the whirling mind is the common human condition, not the rare failure of a weak person. Even Arjuna, the master archer, experiences it.","Krishna will not hand the bow back with a motivational speech. He will first restore the steadiness of the one who holds it. Only then does Gandiva rise again."]'::jsonb,
  '[{"num":"First","sanskrit":"गाण्डीवं स्रंसते हस्तात्","gist":"Gandiva slips from my hand","words":[{"sanskrit":"गाण्डीवम्","transliteration":"gāṇḍīvam","meaning":"the bow Gandiva"},{"sanskrit":"स्रंसते","transliteration":"sraṃsate","meaning":"slips, falls down"},{"sanskrit":"हस्तात्","transliteration":"hastāt","meaning":"from the hand"}]},{"num":"Second","sanskrit":"त्वक्चैव परिदह्यते","gist":"And my skin burns all over","words":[{"sanskrit":"त्वक्","transliteration":"tvak","meaning":"skin"},{"sanskrit":"च एव","transliteration":"ca eva","meaning":"and indeed"},{"sanskrit":"परिदह्यते","transliteration":"paridahyate","meaning":"burns all around"}]},{"num":"Third","sanskrit":"न च शक्नोम्यवस्थातुं","gist":"I am not able to stand steady","words":[{"sanskrit":"न","transliteration":"na","meaning":"not"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"शक्नोमि","transliteration":"śaknomi","meaning":"I am able"},{"sanskrit":"अवस्थातुम्","transliteration":"avasthātum","meaning":"to remain standing"}]},{"num":"Fourth","sanskrit":"भ्रमतीव च मे मनः","gist":"And my mind seems to wander","words":[{"sanskrit":"भ्रमति","transliteration":"bhramati","meaning":"whirls, wanders"},{"sanskrit":"इव","transliteration":"iva","meaning":"as if"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"मे","transliteration":"me","meaning":"my"},{"sanskrit":"मनः","transliteration":"manaḥ","meaning":"mind"}]}]'::jsonb,
  '[{"word":"गाण्डीवम्","iast":"gāṇḍīvam","meaning":"the bow Gandiva"},{"word":"स्रंसते","iast":"sraṃsate","meaning":"slips, falls down"},{"word":"हस्तात्","iast":"hastāt","meaning":"from the hand"},{"word":"त्वक्","iast":"tvak","meaning":"skin"},{"word":"च एव","iast":"ca eva","meaning":"and indeed"},{"word":"परिदह्यते","iast":"paridahyate","meaning":"burns all around"},{"word":"न","iast":"na","meaning":"not"},{"word":"च","iast":"ca","meaning":"and"},{"word":"शक्नोमि","iast":"śaknomi","meaning":"I am able"},{"word":"अवस्थातुम्","iast":"avasthātum","meaning":"to remain standing"},{"word":"भ्रमति","iast":"bhramati","meaning":"whirls, wanders"},{"word":"इव","iast":"iva","meaning":"as if"},{"word":"च","iast":"ca","meaning":"and"},{"word":"मे","iast":"me","meaning":"my"},{"word":"मनः","iast":"manaḥ","meaning":"mind"}]'::jsonb,
  '[{"label":"Career","title":"When your usual skills fail","body":"A presenter who has spoken a hundred times loses the thread before a big audience. Stop, breathe and place your feet firmly on the floor. Steadiness returns from within, not from more notes."},{"label":"Mind","title":"A spinning mind at night","body":"Worries turn in circles at midnight. Notice, as Arjuna does, that the mind is spinning and that you are the one watching it. Name the worry, write it down, and give it back to the morning."}]'::jsonb,
  'Pause. What is the Gandiva you rely on most, and what would you stand on if it slipped from your hand?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 6.34","sanskrit":"चञ्चलं हि मनः कृष्ण प्रमाथि बलवद्दृढम्","meaning":"Arjuna himself later says the mind is restless, turbulent, strong and stubborn. He recognises here what he feels now."},{"source":"Bhagavad Gita · 6.35","sanskrit":"अभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते","meaning":"Krishna replies that the mind is held by practice and by detachment. The whirling mind has a remedy."},{"source":"Bhagavad Gita · 1.47","sanskrit":"विसृज्य सशरं चापं शोकसंविग्नमानसः","meaning":"At the end of the chapter Arjuna lets go of bow and arrow with a mind shaken by grief. The slipping bow of this verse becomes a bow cast aside."}]'::jsonb,
  '[{"question":"What is Gandiva?","answer":"Gandiva is Arjuna''s celebrated bow. In the Mahabharata it comes from Agni, who had received it from Varuna, and it is said to be a weapon of divine origin. Its slipping from his hand marks how complete his loss of confidence is."},{"question":"Why does the verse say ''as if'' the mind is whirling?","answer":"The word iva shows that Arjuna still observes his own mind from a little distance. He feels it spinning but is not fully swept away. This small awareness is what makes teaching possible, since a person must notice the confusion before he can ask to be freed from it."},{"question":"What practical help does the Gita give for a restless mind?","answer":"Later it names two supports: steady practice and detachment from results (6.35). The aim is not to force the mind into silence at once, but to return it to its centre patiently, again and again, as one does with a child who wanders."}]'::jsonb,
  '{"label":"← Gita 1.29","href":"/bhagavad-gita/chapter-1/sloka-29"}'::jsonb,
  '{"label":"Gita 1.31 →","href":"/bhagavad-gita/chapter-1/sloka-31"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the restless mind and its remedy (Gita 6.35)","href":"/bhagavad-gita/chapter-6/sloka-35"},{"label":"the mind as friend and enemy (Gita 6.6)","href":"/bhagavad-gita/chapter-6/sloka-6"}]'::jsonb,
  ARRAY['bhagavad gita 1.30', 'gandivam sramsate hastat meaning']::text[],
  783,
  'Bhagavad Gita 1.30 Meaning: Gandiva Slips From the Hand | Project Pranava',
  'Bhagavad Gita 1.30 with Sanskrit, word meanings and an explanation of why even Arjuna''s famous bow Gandiva slips, and what a whirling mind teaches us.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.31 (sloka-31)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  31,
  'BG 1.31',
  'sloka-31',
  '/bhagavad-gita/chapter-1/sloka-31',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 31',
  'अर्जुन उवाच',
  'निमित्तानि च पश्यामि विपरीतानि केशव ।
न च श्रेयोऽनुपश्यामि हत्वा स्वजनमाहवे ॥ १-३१ ॥',
  'nimittāni ca paśyāmi viparītāni keśava
na ca śreyo ''nupaśyāmi hatvā svajanam āhave',
  'Reading the signs, and seeing no good',
  'Arjuna said: O Keshava, I see omens that are contrary, and I can foresee no good in killing my own kinsmen in battle.',
  'ProjectPranava Editorial Translation',
  'After his bodily symptoms, Arjuna turns to what he reads in the world around him and in the future of the war, and he says it to Krishna by his name Keshava.',
  'Arjuna''s mind begins to build a case. First comes the sense that the signs are against him, and then the thought that nothing good can come of winning.',
  'Arjuna''s mind begins to build a case. First comes the sense that the signs are against him, and then the thought that nothing good can come of winning.

With this verse Arjuna moves from describing his body to arguing his case. The body complained; now the mind is looking for reasons to justify the complaint. The first reason is nimittani, omens. In the world of the epic, signs in the sky, the behaviour of animals and the trembling of limbs were read as hints about what lies ahead. Arjuna says he sees them all pointing the wrong way, viparitani. We may notice how convenient this is. A frightened mind often finds that the world agrees with its fear. Because we are already worried, every small event looks like a warning.

The second claim is the real heart of the verse: na ca shreyo ''nupashyami hatva svajanam ahave, I see no good in killing my own people in battle. The word shreyas matters. In the Upanishads, shreyas is the lasting good that stands against preyas, the pleasant. Arjuna is not saying that victory would be unpleasant. He is saying he cannot find any lasting benefit in it. This is a serious question, and the Gita honours it. Krishna will not dismiss it with a slogan. He will spend seventeen more chapters showing what true good is and how action can serve it.

Notice also the address, Keshava. It is one of the many names of Krishna, linked to the story of his defeating the demon Keshi. Arjuna calls on the one who removes obstacles even as he lists his own obstacles. Names in the Gita are never random. Each time Arjuna chooses a different name, he is also telling us what he hopes Krishna will be for him in that moment.

For a seeker there is a useful pair of questions. When I say that no good can come of something, am I judging from clear sight or from fear? And when I read signs in events, do I see them as they are, or as my mood colours them? Arjuna''s doubt about the value of violence is sincere and worthy of respect. But it is mixed with panic and with attachment, and Krishna''s task will be to separate the genuine concern for what is good from the sinking feeling that has gathered around it.',
  '["With this verse Arjuna moves from describing his body to arguing his case. The body complained; now the mind is looking for reasons to justify the complaint. The first reason is nimittani, omens. In the world of the epic, signs in the sky, the behaviour of animals and the trembling of limbs were read as hints about what lies ahead. Arjuna says he sees them all pointing the wrong way, viparitani. We may notice how convenient this is. A frightened mind often finds that the world agrees with its fear. Because we are already worried, every small event looks like a warning.","The second claim is the real heart of the verse: na ca shreyo ''nupashyami hatva svajanam ahave, I see no good in killing my own people in battle. The word shreyas matters. In the Upanishads, shreyas is the lasting good that stands against preyas, the pleasant. Arjuna is not saying that victory would be unpleasant. He is saying he cannot find any lasting benefit in it. This is a serious question, and the Gita honours it. Krishna will not dismiss it with a slogan. He will spend seventeen more chapters showing what true good is and how action can serve it.","Notice also the address, Keshava. It is one of the many names of Krishna, linked to the story of his defeating the demon Keshi. Arjuna calls on the one who removes obstacles even as he lists his own obstacles. Names in the Gita are never random. Each time Arjuna chooses a different name, he is also telling us what he hopes Krishna will be for him in that moment.","For a seeker there is a useful pair of questions. When I say that no good can come of something, am I judging from clear sight or from fear? And when I read signs in events, do I see them as they are, or as my mood colours them? Arjuna''s doubt about the value of violence is sincere and worthy of respect. But it is mixed with panic and with attachment, and Krishna''s task will be to separate the genuine concern for what is good from the sinking feeling that has gathered around it."]'::jsonb,
  '[{"num":"First","sanskrit":"निमित्तानि च पश्यामि","gist":"I also see the omens","words":[{"sanskrit":"निमित्तानि","transliteration":"nimittāni","meaning":"omens, signs"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"पश्यामि","transliteration":"paśyāmi","meaning":"I see"}]},{"num":"Second","sanskrit":"विपरीतानि केशव","gist":"They are adverse, O Keshava","words":[{"sanskrit":"विपरीतानि","transliteration":"viparītāni","meaning":"contrary, unfavourable"},{"sanskrit":"केशव","transliteration":"keśava","meaning":"O Keshava, a name of Krishna"}]},{"num":"Third","sanskrit":"न च श्रेयोऽनुपश्यामि","gist":"And I do not foresee any good","words":[{"sanskrit":"न","transliteration":"na","meaning":"not"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"श्रेयः","transliteration":"śreyaḥ","meaning":"good, benefit"},{"sanskrit":"अनुपश्यामि","transliteration":"anupaśyāmi","meaning":"I foresee"}]},{"num":"Fourth","sanskrit":"हत्वा स्वजनमाहवे","gist":"From killing my kinsmen in battle","words":[{"sanskrit":"हत्वा","transliteration":"hatvā","meaning":"having killed"},{"sanskrit":"स्वजनम्","transliteration":"svajanam","meaning":"own people"},{"sanskrit":"आहवे","transliteration":"āhave","meaning":"in battle"}]}]'::jsonb,
  '[{"word":"निमित्तानि","iast":"nimittāni","meaning":"omens, signs"},{"word":"च","iast":"ca","meaning":"and"},{"word":"पश्यामि","iast":"paśyāmi","meaning":"I see"},{"word":"विपरीतानि","iast":"viparītāni","meaning":"contrary, unfavourable"},{"word":"केशव","iast":"keśava","meaning":"O Keshava, a name of Krishna"},{"word":"न","iast":"na","meaning":"not"},{"word":"च","iast":"ca","meaning":"and"},{"word":"श्रेयः","iast":"śreyaḥ","meaning":"good, benefit"},{"word":"अनुपश्यामि","iast":"anupaśyāmi","meaning":"I foresee"},{"word":"हत्वा","iast":"hatvā","meaning":"having killed"},{"word":"स्वजनम्","iast":"svajanam","meaning":"own people"},{"word":"आहवे","iast":"āhave","meaning":"in battle"}]'::jsonb,
  '[{"label":"Decisions","title":"A choice with no clear winner","body":"Two job offers both seem to carry costs, and every small setback looks like a sign against one of them. Write down the lasting goods, not the comforts, that each choice offers, and compare those."},{"label":"Mind","title":"When everything feels like a warning","body":"After one bad morning, each delay and each remark feels like a sign that the day is cursed. Stop and ask what is actually known. Your mood may be choosing the omens."}]'::jsonb,
  'Pause. When you say there is no good in something, how much is clear judgement, and how much is fear?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Katha Upanishad · 1.2.2","sanskrit":"श्रेयश्च प्रेयश्च मनुष्यमेतः","meaning":"The good and the pleasant both come to a person, and the wise one distinguishes them. This is the sense in which Arjuna asks about shreyas."},{"source":"Bhagavad Gita · 2.38","sanskrit":"सुखदुःखे समे कृत्वा लाभालाभौ जयाजयौ","meaning":"Krishna asks Arjuna to treat pleasure and pain, gain and loss, victory and defeat alike and then to act. The measure of good moves beyond outcomes."},{"source":"Bhagavad Gita · 18.66","sanskrit":"सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज","meaning":"Krishna''s final instruction is to surrender everything to him and be free from sorrow. It answers every doubt that Arjuna raises about good and harm here."}]'::jsonb,
  '[{"question":"What does shreyas mean in this verse?","answer":"Shreyas means the highest, lasting good, as opposed to what is only pleasant. When Arjuna says he sees no shreyas in killing kinsmen, he is questioning whether victory can bring any real benefit. The Gita treats this as a deep question and spends the rest of the text answering it."},{"question":"Did people really read omens in this way?","answer":"In the world of the epic, signs such as the behaviour of birds, the trembling of limbs and events in the sky were taken as hints about the future. Arjuna''s claim fits that culture, but the Gita also shows how a troubled mind can read signs in a way that supports its own fear."},{"question":"Why does Arjuna call Krishna Keshava?","answer":"Keshava is one of Krishna''s names, connected to his slaying of the demon Keshi. Arjuna uses a name that suggests Krishna as the remover of obstacles. In the Gita each change of name quietly tells us what Arjuna hopes for from Krishna at that moment."}]'::jsonb,
  '{"label":"← Gita 1.30","href":"/bhagavad-gita/chapter-1/sloka-30"}'::jsonb,
  '{"label":"Gita 1.32 →","href":"/bhagavad-gita/chapter-1/sloka-32"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"equal in pleasure and pain, gain and loss (Gita 2.38)","href":"/bhagavad-gita/chapter-2/sloka-38"},{"label":"the final refuge (Gita 18.66)","href":"/bhagavad-gita/chapter-18/sloka-66"}]'::jsonb,
  ARRAY['bhagavad gita 1.31', 'nimittani ca pashyami meaning']::text[],
  817,
  'Bhagavad Gita 1.31 Meaning: Bad Omens, No Good in Killing | Project Pranava',
  'Bhagavad Gita 1.31 with Sanskrit, word meanings and an explanation of Arjuna''s bad omens and his doubt that any good can come from killing kinsmen.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.32 (sloka-32)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  32,
  'BG 1.32',
  'sloka-32',
  '/bhagavad-gita/chapter-1/sloka-32',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 32',
  'अर्जुन उवाच',
  'न काङ्क्षे विजयं कृष्ण न च राज्यं सुखानि च ।
किं नो राज्येन गोविन्द किं भोगैर्जीवितेन वा ॥ १-३२ ॥',
  'na kāṅkṣe vijayaṃ kṛṣṇa na ca rājyaṃ sukhāni ca
kiṃ no rājyena govinda kiṃ bhogair jīvitena vā',
  'What is victory worth?',
  'Arjuna said: O Krishna, I do not desire victory, nor a kingdom, nor pleasures. What use is a kingdom to us, O Govinda? What use are enjoyments, or even life itself?',
  'ProjectPranava Editorial Translation',
  'Arjuna now moves from fear to a larger refusal. He sets aside the very prizes for which the war was fought and asks what any of them would mean.',
  'A man who has trained all his life for victory now says he does not want it. His doubt is bigger than fear: it questions the purpose of the prizes themselves.',
  'A man who has trained all his life for victory now says he does not want it. His doubt is bigger than fear: it questions the purpose of the prizes themselves.

This is one of the most striking turns in the chapter. Arjuna had been given a task: fight for the kingdom that was wrongly taken from his family. Now he says plainly that he does not want victory, nor the kingdom, nor the pleasures that come with it. Three prizes are named: vijaya, victory; rajya, rule; and sukha, comfort. They are the ordinary measures of success in the world. By refusing all three, Arjuna steps outside the language of ambition.

Then he asks a series of questions that sound like those of a thoughtful philosopher: kim no rajyena, what use is a kingdom to us? Kim bhogaih, what use are enjoyments? Kim jivitena, what use is even life? The questions are sincere, and the Gita welcomes them. A person who has never asked what his achievements are for has not yet begun the spiritual journey. Many who gain the thing they wanted find that the reward does not answer the hunger that made them chase it.

Yet there is a hidden thread to watch. Arjuna''s reasoning sounds like detachment, but it is detachment born of shock, not of understanding. He is saying that nothing is worth having if it costs him these people. That is love speaking, but also fear of loss. True vairagya, or non-attachment, is calm and clear, and it still acts. Arjuna''s refusal comes with a trembling body and a dropped bow. Krishna will later show what real renunciation looks like: working without clinging to fruits, with the mind steady in gain and loss alike.

He addresses Krishna once more by a new name, Govinda, often explained as the one who protects the cows, or the one who is known through the senses and the Vedas. Arjuna asks the question of purpose to the one who stands for the highest purpose.

For the seeker, this verse is both an invitation and a caution. The invitation is to ask honestly what we are chasing and whether it will satisfy. The caution is not to confuse a sinking heart with wisdom. Giving up a goal because we are afraid is different from giving it up because we have understood. The Gita''s task is to take Arjuna from the first condition to the second, so that when he finally acts, he acts without seeking victory for himself, and without running away.',
  '["This is one of the most striking turns in the chapter. Arjuna had been given a task: fight for the kingdom that was wrongly taken from his family. Now he says plainly that he does not want victory, nor the kingdom, nor the pleasures that come with it. Three prizes are named: vijaya, victory; rajya, rule; and sukha, comfort. They are the ordinary measures of success in the world. By refusing all three, Arjuna steps outside the language of ambition.","Then he asks a series of questions that sound like those of a thoughtful philosopher: kim no rajyena, what use is a kingdom to us? Kim bhogaih, what use are enjoyments? Kim jivitena, what use is even life? The questions are sincere, and the Gita welcomes them. A person who has never asked what his achievements are for has not yet begun the spiritual journey. Many who gain the thing they wanted find that the reward does not answer the hunger that made them chase it.","Yet there is a hidden thread to watch. Arjuna''s reasoning sounds like detachment, but it is detachment born of shock, not of understanding. He is saying that nothing is worth having if it costs him these people. That is love speaking, but also fear of loss. True vairagya, or non-attachment, is calm and clear, and it still acts. Arjuna''s refusal comes with a trembling body and a dropped bow. Krishna will later show what real renunciation looks like: working without clinging to fruits, with the mind steady in gain and loss alike.","He addresses Krishna once more by a new name, Govinda, often explained as the one who protects the cows, or the one who is known through the senses and the Vedas. Arjuna asks the question of purpose to the one who stands for the highest purpose.","For the seeker, this verse is both an invitation and a caution. The invitation is to ask honestly what we are chasing and whether it will satisfy. The caution is not to confuse a sinking heart with wisdom. Giving up a goal because we are afraid is different from giving it up because we have understood. The Gita''s task is to take Arjuna from the first condition to the second, so that when he finally acts, he acts without seeking victory for himself, and without running away."]'::jsonb,
  '[{"num":"First","sanskrit":"न काङ्क्षे विजयं कृष्ण","gist":"I do not desire victory, Krishna","words":[{"sanskrit":"न","transliteration":"na","meaning":"not"},{"sanskrit":"काङ्क्षे","transliteration":"kāṅkṣe","meaning":"I desire"},{"sanskrit":"विजयम्","transliteration":"vijayam","meaning":"victory"},{"sanskrit":"कृष्ण","transliteration":"kṛṣṇa","meaning":"O Krishna"}]},{"num":"Second","sanskrit":"न च राज्यं सुखानि च","gist":"Nor a kingdom, nor pleasures","words":[{"sanskrit":"न च","transliteration":"na ca","meaning":"nor"},{"sanskrit":"राज्यम्","transliteration":"rājyam","meaning":"kingdom"},{"sanskrit":"सुखानि","transliteration":"sukhāni","meaning":"pleasures"},{"sanskrit":"च","transliteration":"ca","meaning":"and"}]},{"num":"Third","sanskrit":"किं नो राज्येन गोविन्द","gist":"What use to us is a kingdom, Govinda?","words":[{"sanskrit":"किम्","transliteration":"kim","meaning":"what use"},{"sanskrit":"नः","transliteration":"naḥ","meaning":"to us"},{"sanskrit":"राज्येन","transliteration":"rājyena","meaning":"with a kingdom"},{"sanskrit":"गोविन्द","transliteration":"govinda","meaning":"O Govinda"}]},{"num":"Fourth","sanskrit":"किं भोगैर्जीवितेन वा","gist":"What use are enjoyments, or even life?","words":[{"sanskrit":"किम्","transliteration":"kim","meaning":"what use"},{"sanskrit":"भोगैः","transliteration":"bhogaiḥ","meaning":"with enjoyments"},{"sanskrit":"जीवितेन","transliteration":"jīvitena","meaning":"with life"},{"sanskrit":"वा","transliteration":"vā","meaning":"or"}]}]'::jsonb,
  '[{"word":"न","iast":"na","meaning":"not"},{"word":"काङ्क्षे","iast":"kāṅkṣe","meaning":"I desire"},{"word":"विजयम्","iast":"vijayam","meaning":"victory"},{"word":"कृष्ण","iast":"kṛṣṇa","meaning":"O Krishna"},{"word":"न च","iast":"na ca","meaning":"nor"},{"word":"राज्यम्","iast":"rājyam","meaning":"kingdom"},{"word":"सुखानि","iast":"sukhāni","meaning":"pleasures"},{"word":"च","iast":"ca","meaning":"and"},{"word":"किम्","iast":"kim","meaning":"what use"},{"word":"नः","iast":"naḥ","meaning":"to us"},{"word":"राज्येन","iast":"rājyena","meaning":"with a kingdom"},{"word":"गोविन्द","iast":"govinda","meaning":"O Govinda"},{"word":"किम्","iast":"kim","meaning":"what use"},{"word":"भोगैः","iast":"bhogaiḥ","meaning":"with enjoyments"},{"word":"जीवितेन","iast":"jīvitena","meaning":"with life"},{"word":"वा","iast":"vā","meaning":"or"}]'::jsonb,
  '[{"label":"Career","title":"After the promotion","body":"You finally reach the post you wanted and feel oddly empty. Ask what the achievement was meant to give you. If it was peace or meaning, look for them in how you work, not only in the title."},{"label":"Life","title":"The cost of winning","body":"A family argument can be won with sharp words, and the winner leaves with a silent house. Before pressing your point, ask what you would still have if you won and the relationship did not survive."}]'::jsonb,
  'Pause. If you reached the goal you are chasing, what would you actually have, and who would be with you?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Katha Upanishad · 1.1.27","sanskrit":"न वित्तेन तर्पणीयो मनुष्यः","meaning":"Wealth cannot satisfy a person. Naciketas says this to Yama when offered riches in place of the truth he seeks."},{"source":"Bhagavad Gita · 2.47","sanskrit":"कर्मण्येवाधिकारस्ते मा फलेषु कदाचन","meaning":"Krishna''s reply to such doubts: your right is to action alone and never to its fruits. Work without clinging to victory or defeat."},{"source":"Bhagavad Gita · 2.71","sanskrit":"विहाय कामान्यः सर्वान्पुमांश्चरति निःस्पृहः","meaning":"The one who gives up all desires and moves without longing finds peace. This is the calm renunciation that Arjuna''s refusal only hints at."}]'::jsonb,
  '[{"question":"Is Arjuna''s refusal of the kingdom true renunciation?","answer":"It looks like renunciation, but it comes from distress, not from understanding. The Gita teaches that true detachment is steady and calm, and it still acts. Krishna will show Arjuna how to give up the claim to results while continuing to do his duty with a clear mind."},{"question":"Who is Govinda?","answer":"Govinda is a name of Krishna. Traditional explanations include protector of cows and the one who is found through the senses and the scriptures. In this verse Arjuna uses it while asking about the purpose of all worldly goals, turning to the one who is the final purpose."},{"question":"Why does Arjuna mention life itself?","answer":"Because he has realised that even his own survival would mean little if those he loves are gone. It shows how far his thought has travelled, from fear of losing the war to doubt about the meaning of existence. This is where the Gita''s real philosophy can begin."}]'::jsonb,
  '{"label":"← Gita 1.31","href":"/bhagavad-gita/chapter-1/sloka-31"}'::jsonb,
  '{"label":"Gita 1.33 →","href":"/bhagavad-gita/chapter-1/sloka-33"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"your right is to action alone (Gita 2.47)","href":"/bhagavad-gita/chapter-2/sloka-47"},{"label":"peace for one without longing (Gita 2.71)","href":"/bhagavad-gita/chapter-2/sloka-71"}]'::jsonb,
  ARRAY['bhagavad gita 1.32', 'na kankshe vijayam krishna meaning']::text[],
  829,
  'Bhagavad Gita 1.32 Meaning: No Desire for Victory | Project Pranava',
  'Bhagavad Gita 1.32 with Sanskrit, word meanings and an explanation of Arjuna''s questions: what is the use of a kingdom, pleasures, or even life itself?',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.33 (sloka-33)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  33,
  'BG 1.33',
  'sloka-33',
  '/bhagavad-gita/chapter-1/sloka-33',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 33',
  'अर्जुन उवाच',
  'येषामर्थे काङ्क्षितं नो राज्यं भोगाः सुखानि च ।
त इमेऽवस्थिता युद्धे प्राणांस्त्यक्त्वा धनानि च ॥ १-३३ ॥',
  'yeṣām arthe kāṅkṣitaṃ no rājyaṃ bhogāḥ sukhāni ca
ta ime ''vasthitā yuddhe prāṇāṃs tyaktvā dhanāni ca',
  'For whose sake do we seek?',
  'Arjuna said: Those for whose sake we desire a kingdom, enjoyments and pleasures, they themselves stand here in battle, having given up their lives and their wealth.',
  'ProjectPranava Editorial Translation',
  'Arjuna explains the reason behind his refusal in the last verse: the people for whom he would win everything are the very people he would have to fight.',
  'Arjuna gives the reason behind his refusal. We wanted all this for them, and they are the ones standing across from us.',
  'Arjuna gives the reason behind his refusal. We wanted all this for them, and they are the ones standing across from us.

In the last verse Arjuna said that he wants neither victory nor kingdom nor pleasure. Now he explains why, and the explanation is a simple, human one. We wished for a kingdom, enjoyments and comforts for the sake of certain people, yeshām arthe, and those very people are standing in the field, ready to give up their lives and their wealth. If they are gone, who is the kingdom for?

There is a real insight here about how desire works. Hardly anyone wants wealth or power in the abstract. We want them for a family, for friends, for a community, for a picture of a life shared with people we love. The purpose is hidden behind the pursuit. When the pursuit threatens the people it was meant to serve, the whole structure loses its meaning. Many a person who works long hours for the sake of the family discovers one day that the family is no longer in the house.

Look closely at the words. Arjuna says that they are ready to give up pranan, lives, and dhanani, riches. He does not say they are wicked. He is, for the moment, seeing even the opposing warriors as persons who have laid down what they value most. The sight dissolves his anger and also his certainty. Notice that Duryodhana''s side is just as sincere in its devotion to Duryodhana. The loyalty that Arjuna sees across the field is not so different from the loyalty he feels himself.

Still, Arjuna''s reasoning has a blind spot, and the next verses will reveal it. He thinks only of those who stand before him, and he forgets the larger question of what is right. The reasons for which we do things matter, yet the purpose of an act is not decided only by whom it benefits. The Gita will ask him to look at duty, at justice and at the Self that cannot be killed.

The seeker may take this verse as a prompt for gentle self-audit. For whose sake am I working so hard? Are they still with me as I work? And have I let the goal swallow the reason for the goal? If we keep asking, we may keep our efforts close to the people and values they were meant for.',
  '["In the last verse Arjuna said that he wants neither victory nor kingdom nor pleasure. Now he explains why, and the explanation is a simple, human one. We wished for a kingdom, enjoyments and comforts for the sake of certain people, yeshām arthe, and those very people are standing in the field, ready to give up their lives and their wealth. If they are gone, who is the kingdom for?","There is a real insight here about how desire works. Hardly anyone wants wealth or power in the abstract. We want them for a family, for friends, for a community, for a picture of a life shared with people we love. The purpose is hidden behind the pursuit. When the pursuit threatens the people it was meant to serve, the whole structure loses its meaning. Many a person who works long hours for the sake of the family discovers one day that the family is no longer in the house.","Look closely at the words. Arjuna says that they are ready to give up pranan, lives, and dhanani, riches. He does not say they are wicked. He is, for the moment, seeing even the opposing warriors as persons who have laid down what they value most. The sight dissolves his anger and also his certainty. Notice that Duryodhana''s side is just as sincere in its devotion to Duryodhana. The loyalty that Arjuna sees across the field is not so different from the loyalty he feels himself.","Still, Arjuna''s reasoning has a blind spot, and the next verses will reveal it. He thinks only of those who stand before him, and he forgets the larger question of what is right. The reasons for which we do things matter, yet the purpose of an act is not decided only by whom it benefits. The Gita will ask him to look at duty, at justice and at the Self that cannot be killed.","The seeker may take this verse as a prompt for gentle self-audit. For whose sake am I working so hard? Are they still with me as I work? And have I let the goal swallow the reason for the goal? If we keep asking, we may keep our efforts close to the people and values they were meant for."]'::jsonb,
  '[{"num":"First","sanskrit":"येषामर्थे काङ्क्षितं नः","gist":"For whose sake it is desired by us","words":[{"sanskrit":"येषाम्","transliteration":"yeṣām","meaning":"of whom"},{"sanskrit":"अर्थे","transliteration":"arthe","meaning":"for the sake of"},{"sanskrit":"काङ्क्षितम्","transliteration":"kāṅkṣitam","meaning":"desired"},{"sanskrit":"नः","transliteration":"naḥ","meaning":"by us"}]},{"num":"Second","sanskrit":"राज्यं भोगाः सुखानि च","gist":"Kingdom, enjoyments and pleasures","words":[{"sanskrit":"राज्यम्","transliteration":"rājyam","meaning":"kingdom"},{"sanskrit":"भोगाः","transliteration":"bhogāḥ","meaning":"enjoyments"},{"sanskrit":"सुखानि","transliteration":"sukhāni","meaning":"pleasures"},{"sanskrit":"च","transliteration":"ca","meaning":"and"}]},{"num":"Third","sanskrit":"त इमेऽवस्थिता युद्धे","gist":"They themselves stand here in battle","words":[{"sanskrit":"ते","transliteration":"te","meaning":"those"},{"sanskrit":"इमे","transliteration":"ime","meaning":"these"},{"sanskrit":"अवस्थिताः","transliteration":"avasthitāḥ","meaning":"standing arrayed"},{"sanskrit":"युद्धे","transliteration":"yuddhe","meaning":"in the battle"}]},{"num":"Fourth","sanskrit":"प्राणांस्त्यक्त्वा धनानि च","gist":"Having given up life and wealth","words":[{"sanskrit":"प्राणान्","transliteration":"prāṇān","meaning":"lives"},{"sanskrit":"त्यक्त्वा","transliteration":"tyaktvā","meaning":"having abandoned"},{"sanskrit":"धनानि","transliteration":"dhanāni","meaning":"riches"},{"sanskrit":"च","transliteration":"ca","meaning":"and"}]}]'::jsonb,
  '[{"word":"येषाम्","iast":"yeṣām","meaning":"of whom"},{"word":"अर्थे","iast":"arthe","meaning":"for the sake of"},{"word":"काङ्क्षितम्","iast":"kāṅkṣitam","meaning":"desired"},{"word":"नः","iast":"naḥ","meaning":"by us"},{"word":"राज्यम्","iast":"rājyam","meaning":"kingdom"},{"word":"भोगाः","iast":"bhogāḥ","meaning":"enjoyments"},{"word":"सुखानि","iast":"sukhāni","meaning":"pleasures"},{"word":"च","iast":"ca","meaning":"and"},{"word":"ते","iast":"te","meaning":"those"},{"word":"इमे","iast":"ime","meaning":"these"},{"word":"अवस्थिताः","iast":"avasthitāḥ","meaning":"standing arrayed"},{"word":"युद्धे","iast":"yuddhe","meaning":"in the battle"},{"word":"प्राणान्","iast":"prāṇān","meaning":"lives"},{"word":"त्यक्त्वा","iast":"tyaktvā","meaning":"having abandoned"},{"word":"धनानि","iast":"dhanāni","meaning":"riches"},{"word":"च","iast":"ca","meaning":"and"}]'::jsonb,
  '[{"label":"Family","title":"Working for them, but absent","body":"A father takes extra shifts for his children''s future and misses their childhood. Choose one hour a day that is only for them, so the reason for the work stays in the room."},{"label":"Business","title":"Growth that forgets its purpose","body":"A founder chases larger numbers to give the team security, then burns the team out. Ask your people what they need from the growth, and shape your goals around that."}]'::jsonb,
  'Pause. For whose sake are you working so hard, and are they still close enough to share what you build?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.41","sanskrit":"व्यवसायात्मिका बुद्धिरेकेह कुरुनन्दन","meaning":"Krishna says the resolute mind is one-pointed, while the thoughts of the irresolute branch in many directions. Clear purpose gives direction to desire."},{"source":"Isha Upanishad · 1","sanskrit":"मा गृधः कस्य स्विद्धनम्","meaning":"Do not covet, for whose is wealth? The Upanishad asks us to hold possessions lightly, in tune with Arjuna''s question about for whom we seek them."},{"source":"Taittiriya Upanishad · 1.11","sanskrit":"मातृदेवो भव पितृदेवो भव आचार्यदेवो भव","meaning":"Treat mother, father and teacher as divine. The reverence Arjuna feels for his elders has deep roots in the tradition."}]'::jsonb,
  '[{"question":"What is Arjuna''s main argument in this verse?","answer":"He says that the purpose of winning a kingdom was to enjoy it together with relatives, friends and teachers. Since these very people are standing ready to die in the war, victory would leave him with nothing to share. It is an argument from love and from the purpose behind desire."},{"question":"Does the Gita agree with this reasoning?","answer":"Partly. It honours Arjuna''s care for people, but it shows that his argument is incomplete. A choice cannot rest only on whom it benefits. Krishna adds the questions of duty, justice and the deathless Self, which change the way Arjuna sees the situation."},{"question":"How can this verse help us outside a battlefield?","answer":"It prompts us to ask why we want what we want. If our pursuit of success takes us away from the people it was meant to serve, we have lost the purpose. Asking this regularly helps us keep our effort connected to our values and our relationships."}]'::jsonb,
  '{"label":"← Gita 1.32","href":"/bhagavad-gita/chapter-1/sloka-32"}'::jsonb,
  '{"label":"Gita 1.34 →","href":"/bhagavad-gita/chapter-1/sloka-34"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the one-pointed resolute mind (Gita 2.41)","href":"/bhagavad-gita/chapter-2/sloka-41"},{"label":"seeing all beings in the Self (Gita 6.29)","href":"/bhagavad-gita/chapter-6/sloka-29"}]'::jsonb,
  ARRAY['bhagavad gita 1.33', 'yesham arthe kankshitam no rajyam meaning']::text[],
  803,
  'Bhagavad Gita 1.33 Meaning: For Whose Sake Do We Seek? | Project Pranava',
  'Bhagavad Gita 1.33 with Sanskrit, word meanings and a clear explanation of Arjuna''s point: those for whom we want the kingdom stand ready to give up their lives.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.34 (sloka-34)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  34,
  'BG 1.34',
  'sloka-34',
  '/bhagavad-gita/chapter-1/sloka-34',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 34',
  'अर्जुन उवाच',
  'आचार्याः पितरः पुत्रास्तथैव च पितामहाः ।
मातुलाः श्वशुराः पौत्राः श्यालाः सम्बन्धिनस्तथा ॥ १-३४ ॥',
  'ācāryāḥ pitaraḥ putrās tathaiva ca pitāmahāḥ
mātulāḥ śvaśurāḥ pautrāḥ śyālāḥ sambandhinas tathā',
  'A roll call of relationships',
  'Arjuna said: Teachers, fathers, sons and grandfathers as well; maternal uncles, fathers-in-law, grandsons, brothers-in-law and other kinsmen too.',
  'ProjectPranava Editorial Translation',
  'Arjuna continues the sentence he began in the previous verse. One group after another, he names the people who stand in the opposing lines, the very people for whose sake he had once wished for a kingdom.',
  'Arjuna never uses the word enemy. He says teacher, father, son, uncle, and that is exactly why his hands begin to tremble.',
  'Arjuna never uses the word enemy. He says teacher, father, son, uncle, and that is exactly why his hands begin to tremble.

Read this verse slowly and notice what is missing. There is no villain in it, no name that Arjuna spits out with anger. He simply lists relationships: teachers, fathers, sons, grandfathers, maternal uncles, fathers-in-law, grandsons, brothers-in-law and kinsmen. A few moments earlier he was a warrior asking to see the enemy. Now he looks at the same field and sees something quite different. Every word on his list is a door into memory.

Many of these figures can be found in the epic itself. Drona and Kripa had trained the princes in the use of weapons. Bhishma was the grandfather whose lap the Pandava boys had once played in. Shalya, the brother of Madri, was an uncle to Nakula and Sahadeva, and Shakuni was a maternal uncle to the Kauravas. Sons stood on both sides, with Abhimanyu among the Pandavas and young Lakshmana, the son of Duryodhana, among the Kauravas. Drupada, a father-in-law, and Dhrishtadyumna, a brother-in-law, were part of the Pandava host. The battlefield is not a clean division between strangers. It is a family album that has been torn down the middle.

This is why Arjuna''s reaction deserves respect and not mockery. His compassion is real. A person who felt nothing on seeing this sight would be hard, not wise. The Gita does not begin its teaching by shaming him. It lets him say everything he feels, so that the teaching can meet him where he actually stands.

At the same time, notice how the mind works when it grieves. It has not yet lost anyone, and yet it is already counting the loss, naming each person and attaching each name to a feeling. Sorrow grows by being listed. Each new word on the list makes the weight heavier, until the speaker can no longer lift the bow. Many of us do the same on a smaller scale. Before a difficult conversation or a hard decision, we imagine every person who may be hurt, and the sum paralyses us.

There is a second list that Arjuna has not yet made, and it is the one Krishna will gradually help him write: what is mine to do in this situation, and what is the duty that circumstances have placed before me? Relationships tell us whom we love. They do not by themselves tell us what is right. A seeker learns to honour both lists, feeling fully and still asking what dharma requires.',
  '["Read this verse slowly and notice what is missing. There is no villain in it, no name that Arjuna spits out with anger. He simply lists relationships: teachers, fathers, sons, grandfathers, maternal uncles, fathers-in-law, grandsons, brothers-in-law and kinsmen. A few moments earlier he was a warrior asking to see the enemy. Now he looks at the same field and sees something quite different. Every word on his list is a door into memory.","Many of these figures can be found in the epic itself. Drona and Kripa had trained the princes in the use of weapons. Bhishma was the grandfather whose lap the Pandava boys had once played in. Shalya, the brother of Madri, was an uncle to Nakula and Sahadeva, and Shakuni was a maternal uncle to the Kauravas. Sons stood on both sides, with Abhimanyu among the Pandavas and young Lakshmana, the son of Duryodhana, among the Kauravas. Drupada, a father-in-law, and Dhrishtadyumna, a brother-in-law, were part of the Pandava host. The battlefield is not a clean division between strangers. It is a family album that has been torn down the middle.","This is why Arjuna''s reaction deserves respect and not mockery. His compassion is real. A person who felt nothing on seeing this sight would be hard, not wise. The Gita does not begin its teaching by shaming him. It lets him say everything he feels, so that the teaching can meet him where he actually stands.","At the same time, notice how the mind works when it grieves. It has not yet lost anyone, and yet it is already counting the loss, naming each person and attaching each name to a feeling. Sorrow grows by being listed. Each new word on the list makes the weight heavier, until the speaker can no longer lift the bow. Many of us do the same on a smaller scale. Before a difficult conversation or a hard decision, we imagine every person who may be hurt, and the sum paralyses us.","There is a second list that Arjuna has not yet made, and it is the one Krishna will gradually help him write: what is mine to do in this situation, and what is the duty that circumstances have placed before me? Relationships tell us whom we love. They do not by themselves tell us what is right. A seeker learns to honour both lists, feeling fully and still asking what dharma requires."]'::jsonb,
  '[{"num":"First","sanskrit":"आचार्याः पितरः पुत्राः","gist":"Teachers, fathers and sons","words":[{"sanskrit":"आचार्याः","transliteration":"ācāryāḥ","meaning":"teachers"},{"sanskrit":"पितरः","transliteration":"pitaraḥ","meaning":"fathers, elders of the father''s generation"},{"sanskrit":"पुत्राः","transliteration":"putrāḥ","meaning":"sons"}]},{"num":"Second","sanskrit":"तथैव च पितामहाः","gist":"And likewise grandfathers","words":[{"sanskrit":"तथा एव च","transliteration":"tathā eva ca","meaning":"and in the same way"},{"sanskrit":"पितामहाः","transliteration":"pitāmahāḥ","meaning":"grandfathers"}]},{"num":"Third","sanskrit":"मातुलाः श्वशुराः पौत्राः","gist":"Maternal uncles, fathers-in-law, grandsons","words":[{"sanskrit":"मातुलाः","transliteration":"mātulāḥ","meaning":"maternal uncles"},{"sanskrit":"श्वशुराः","transliteration":"śvaśurāḥ","meaning":"fathers-in-law"},{"sanskrit":"पौत्राः","transliteration":"pautrāḥ","meaning":"grandsons"}]},{"num":"Fourth","sanskrit":"श्यालाः सम्बन्धिनस्तथा","gist":"Brothers-in-law and other relatives","words":[{"sanskrit":"श्यालाः","transliteration":"śyālāḥ","meaning":"brothers-in-law"},{"sanskrit":"सम्बन्धिनः","transliteration":"sambandhinaḥ","meaning":"relatives by blood or marriage"},{"sanskrit":"तथा","transliteration":"tathā","meaning":"as well"}]}]'::jsonb,
  '[{"word":"आचार्याः","iast":"ācāryāḥ","meaning":"teachers"},{"word":"पितरः","iast":"pitaraḥ","meaning":"fathers, elders of the father''s generation"},{"word":"पुत्राः","iast":"putrāḥ","meaning":"sons"},{"word":"तथा एव च","iast":"tathā eva ca","meaning":"and in the same way"},{"word":"पितामहाः","iast":"pitāmahāḥ","meaning":"grandfathers"},{"word":"मातुलाः","iast":"mātulāḥ","meaning":"maternal uncles"},{"word":"श्वशुराः","iast":"śvaśurāḥ","meaning":"fathers-in-law"},{"word":"पौत्राः","iast":"pautrāḥ","meaning":"grandsons"},{"word":"श्यालाः","iast":"śyālāḥ","meaning":"brothers-in-law"},{"word":"सम्बन्धिनः","iast":"sambandhinaḥ","meaning":"relatives by blood or marriage"},{"word":"तथा","iast":"tathā","meaning":"as well"}]'::jsonb,
  '[{"label":"Family","title":"When a family decision hurts someone","body":"Dividing a shared house or business means choosing between people you love. Write down each person''s real need before you decide, so that affection informs the decision without silently making it."},{"label":"Work","title":"Letting go of a mentor''s team","body":"You may have to rank or release colleagues who once helped you. Honour what they gave, say it to them plainly, and then do the fair thing without hiding behind old loyalty."}]'::jsonb,
  'Pause. Whose name would be first on your own list if you had to act against someone you love?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Taittiriya Upanishad · 1.11","sanskrit":"मातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव","meaning":"Treat mother, father and teacher as sacred. The verse shows why parting from them feels like a wound to the heart."},{"source":"Bhagavad Gita · 2.11","sanskrit":"अशोच्यानन्वशोचस्त्वं प्रज्ञावादांश्च भाषसे","meaning":"Krishna''s first reply: you grieve for those who need not be grieved for, while speaking words that sound like wisdom."},{"source":"Bhagavad Gita · 2.7","sanskrit":"कार्पण्यदोषोपहतस्वभावः पृच्छामि त्वां धर्मसम्मूढचेताः","meaning":"Arjuna himself admits that his nature is overwhelmed by weakness and his mind confused about dharma, so he asks to be taught."}]'::jsonb,
  '[{"question":"Who are the teachers Arjuna refers to?","answer":"The main teachers on the opposing side are Drona, who trained the Pandavas and Kauravas in arms, and Kripa, the family preceptor of the Kuru house. Arjuna had received much of his skill from Drona, which makes the sight especially painful for him."},{"question":"Why does Arjuna list so many relatives instead of coming to the point?","answer":"The list shows the state of his mind. He is not arguing yet. He is feeling the weight of each relationship, and the repeated naming lets the reader see how grief builds up. The argument follows in the next verses."},{"question":"Is it wrong to feel attached to family before a duty?","answer":"No. The Gita does not ask us to stop loving. It asks us to see clearly. Affection is natural, but when it becomes the only voice in the mind, it can hide what is right. The teaching will help Arjuna hold both together."}]'::jsonb,
  '{"label":"← Gita 1.33","href":"/bhagavad-gita/chapter-1/sloka-33"}'::jsonb,
  '{"label":"Gita 1.35 →","href":"/bhagavad-gita/chapter-1/sloka-35"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"how Krishna answers this grief (Gita 2.11)","href":"/bhagavad-gita/chapter-2/sloka-11"},{"label":"a mind confused about dharma (Gita 2.7)","href":"/bhagavad-gita/chapter-2/sloka-7"}]'::jsonb,
  ARRAY['bhagavad gita 1.34', 'acharyah pitarah putrah meaning']::text[],
  813,
  'Bhagavad Gita 1.34 Meaning: A Roll Call of Relationships | Project Pranava',
  'Bhagavad Gita 1.34 with Sanskrit, word meanings and a clear explanation of how Arjuna names teachers, elders and kin, and why relationships weigh so heavily.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.35 (sloka-35)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  35,
  'BG 1.35',
  'sloka-35',
  '/bhagavad-gita/chapter-1/sloka-35',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 35',
  'अर्जुन उवाच',
  'एतान्न हन्तुमिच्छामि घ्नतोऽपि मधुसूदन ।
अपि त्रैलोक्यराज्यस्य हेतोः किं नु महीकृते ॥ १-३५ ॥',
  'etān na hantum icchāmi ghnato ''pi madhusūdana
api trailokya-rājyasya hetoḥ kiṁ nu mahī-kṛte',
  'Not even for the three worlds',
  'Arjuna said: These I do not wish to kill, O Madhusudana, even if they strike me down; not even for sovereignty over the three worlds. How then for the sake of the earth?',
  'ProjectPranava Editorial Translation',
  'After naming the relatives he sees, Arjuna makes his first clear statement of refusal. He addresses Krishna as the destroyer of the demon Madhu and says that he has no wish to kill.',
  'Offered everything that can be offered, Arjuna says no. The verse measures the price of a deed against the whole universe, and still the deed is not worth it to him.',
  'Offered everything that can be offered, Arjuna says no. The verse measures the price of a deed against the whole universe, and still the deed is not worth it to him.

Here Arjuna speaks his decision aloud for the first time. The structure of the verse is almost like a bargain being refused. First he says that he does not wish to kill these relatives, even if they were to kill him. Then he raises the offer: not even for lordship over the three worlds. And finally he lowers it again to a question: if the three worlds are not enough, what is one earthly kingdom?

Notice the words ghnato ''pi, meaning even if they are killing me. Arjuna is not speaking from fear of his own death. He says openly that he is ready to be struck down rather than strike. This is an important detail. His reluctance is not cowardice in the ordinary sense. Throughout the epic he has proved his courage, and everyone on the field knows it. What he is describing is a refusal born of tenderness, and it is only later that Krishna will ask whether that tenderness has been placed correctly.

The title he uses is also worth a thought. Madhusudana means the one who destroyed the demon Madhu. Arjuna is speaking to the Lord of battle, the one who has removed great evil by force, and yet he declares that he himself cannot do such a thing. There is a quiet irony here that the listener may feel. He is unknowingly calling out to the very person who will teach him that force used for righteousness, without hatred, is not a sin.

The three worlds were understood as earth, the middle region and heaven, or in another reading the whole of what can be experienced. To say that this is not worth the price of a family is a sweeping statement. It tells us something about how Arjuna values things. Winning is not his goal. The relationships are.

For the seeker the verse raises a fair question: what would I refuse, even if the whole world were offered in exchange? Most of us have a line somewhere, whether it is honesty, a relationship or our peace of mind. Knowing where that line lies is a gift. But the Gita will add a second question for every sincere feeling: is it grounded in understanding, or only in emotion? Arjuna''s refusal comes from a good heart, and a good heart is a fine beginning. The teaching that follows will ask the heart to also use the eyes and the mind.',
  '["Here Arjuna speaks his decision aloud for the first time. The structure of the verse is almost like a bargain being refused. First he says that he does not wish to kill these relatives, even if they were to kill him. Then he raises the offer: not even for lordship over the three worlds. And finally he lowers it again to a question: if the three worlds are not enough, what is one earthly kingdom?","Notice the words ghnato ''pi, meaning even if they are killing me. Arjuna is not speaking from fear of his own death. He says openly that he is ready to be struck down rather than strike. This is an important detail. His reluctance is not cowardice in the ordinary sense. Throughout the epic he has proved his courage, and everyone on the field knows it. What he is describing is a refusal born of tenderness, and it is only later that Krishna will ask whether that tenderness has been placed correctly.","The title he uses is also worth a thought. Madhusudana means the one who destroyed the demon Madhu. Arjuna is speaking to the Lord of battle, the one who has removed great evil by force, and yet he declares that he himself cannot do such a thing. There is a quiet irony here that the listener may feel. He is unknowingly calling out to the very person who will teach him that force used for righteousness, without hatred, is not a sin.","The three worlds were understood as earth, the middle region and heaven, or in another reading the whole of what can be experienced. To say that this is not worth the price of a family is a sweeping statement. It tells us something about how Arjuna values things. Winning is not his goal. The relationships are.","For the seeker the verse raises a fair question: what would I refuse, even if the whole world were offered in exchange? Most of us have a line somewhere, whether it is honesty, a relationship or our peace of mind. Knowing where that line lies is a gift. But the Gita will add a second question for every sincere feeling: is it grounded in understanding, or only in emotion? Arjuna''s refusal comes from a good heart, and a good heart is a fine beginning. The teaching that follows will ask the heart to also use the eyes and the mind."]'::jsonb,
  '[{"num":"First","sanskrit":"एतान्न हन्तुमिच्छामि","gist":"These I do not wish to kill","words":[{"sanskrit":"एतान्","transliteration":"etān","meaning":"these people"},{"sanskrit":"न","transliteration":"na","meaning":"not"},{"sanskrit":"हन्तुम्","transliteration":"hantum","meaning":"to kill"},{"sanskrit":"इच्छामि","transliteration":"icchāmi","meaning":"I wish"}]},{"num":"Second","sanskrit":"घ्नतोऽपि मधुसूदन","gist":"Even if they kill me, O Madhusudana","words":[{"sanskrit":"घ्नतः","transliteration":"ghnataḥ","meaning":"even though they are killing me"},{"sanskrit":"अपि","transliteration":"api","meaning":"even"},{"sanskrit":"मधुसूदन","transliteration":"madhusūdana","meaning":"O slayer of Madhu, Krishna"}]},{"num":"Third","sanskrit":"अपि त्रैलोक्यराज्यस्य हेतोः","gist":"Not even for rule over the three worlds","words":[{"sanskrit":"अपि","transliteration":"api","meaning":"even"},{"sanskrit":"त्रैलोक्य-राज्यस्य","transliteration":"trailokya-rājyasya","meaning":"of the sovereignty of the three worlds"},{"sanskrit":"हेतोः","transliteration":"hetoḥ","meaning":"for the sake of"}]},{"num":"Fourth","sanskrit":"किं नु महीकृते","gist":"What then for the sake of the earth?","words":[{"sanskrit":"किम् नु","transliteration":"kiṁ nu","meaning":"how much less"},{"sanskrit":"मही-कृते","transliteration":"mahī-kṛte","meaning":"for the sake of the earth"}]}]'::jsonb,
  '[{"word":"एतान्","iast":"etān","meaning":"these people"},{"word":"न","iast":"na","meaning":"not"},{"word":"हन्तुम्","iast":"hantum","meaning":"to kill"},{"word":"इच्छामि","iast":"icchāmi","meaning":"I wish"},{"word":"घ्नतः","iast":"ghnataḥ","meaning":"even though they are killing me"},{"word":"अपि","iast":"api","meaning":"even"},{"word":"मधुसूदन","iast":"madhusūdana","meaning":"O slayer of Madhu, Krishna"},{"word":"अपि","iast":"api","meaning":"even"},{"word":"त्रैलोक्य-राज्यस्य","iast":"trailokya-rājyasya","meaning":"of the sovereignty of the three worlds"},{"word":"हेतोः","iast":"hetoḥ","meaning":"for the sake of"},{"word":"किम् नु","iast":"kiṁ nu","meaning":"how much less"},{"word":"मही-कृते","iast":"mahī-kṛte","meaning":"for the sake of the earth"}]'::jsonb,
  '[{"label":"Career","title":"A promotion with a price","body":"You are offered a role that would require quietly pushing a colleague aside. Decide in advance what you will not do for a title. Knowing your line before the offer arrives makes the decision calm."},{"label":"Life","title":"The argument you could win","body":"You can win a family argument by bringing up an old failing. Ask whether the victory is worth the damage to trust. Sometimes the strongest answer is the one you leave unspoken."}]'::jsonb,
  'Pause. What would you refuse even if the whole world were offered in exchange?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.3","sanskrit":"क्लैब्यं मा स्म गमः पार्थ नैतत्त्वय्युपपद्यते","meaning":"Krishna''s first words to Arjuna: do not yield to weakness, for it does not suit you. He will test whether this refusal is compassion or confusion."},{"source":"Bhagavad Gita · 2.38","sanskrit":"सुखदुःखे समे कृत्वा लाभालाभौ जयाजयौ","meaning":"Treat pleasure and pain, gain and loss, victory and defeat alike, and then act. This is the balance Arjuna''s argument lacks."},{"source":"Isha Upanishad · 1","sanskrit":"मा गृधः कस्यस्विद्धनम्","meaning":"Do not covet anyone''s wealth. Arjuna''s refusal to grasp a kingdom echoes this ancient call to freedom from greed."}]'::jsonb,
  '[{"question":"What does trailokya mean in this verse?","answer":"Trailokya means the three worlds. Traditionally these are the earthly world, the middle space and the heavenly world, and the phrase is a way of saying everything that could be ruled. Arjuna uses it to show that no prize, however large, tempts him."},{"question":"Why does Arjuna address Krishna as Madhusudana?","answer":"Madhusudana means the slayer of the demon Madhu. Krishna is called by many names in the Gita, and each is chosen to suit the speaker''s mood. Here it is a touching contrast, because Arjuna speaks of not killing to the one remembered for removing evil."},{"question":"Is Arjuna''s refusal to fight an example of non-violence?","answer":"It is a natural compassion more than a considered principle. The Gita respects non-violence deeply, but it also asks what duty requires in a given situation. Arjuna''s feeling is sincere, and Krishna will help him judge it by wisdom, not only by emotion."}]'::jsonb,
  '{"label":"← Gita 1.34","href":"/bhagavad-gita/chapter-1/sloka-34"}'::jsonb,
  '{"label":"Gita 1.36 →","href":"/bhagavad-gita/chapter-1/sloka-36"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"do not yield to weakness (Gita 2.3)","href":"/bhagavad-gita/chapter-2/sloka-3"},{"label":"balance in gain and loss (Gita 2.38)","href":"/bhagavad-gita/chapter-2/sloka-38"}]'::jsonb,
  ARRAY['bhagavad gita 1.35', 'etan na hantum icchami meaning']::text[],
  832,
  'Bhagavad Gita 1.35 Meaning: Not Even for the Three Worlds | Project Pranava',
  'Bhagavad Gita 1.35 with Sanskrit, word meanings and a clear explanation of Arjuna''s refusal to kill kinsmen even for rule over the three worlds.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.36 (sloka-36)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  36,
  'BG 1.36',
  'sloka-36',
  '/bhagavad-gita/chapter-1/sloka-36',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 36',
  'अर्जुन उवाच',
  'निहत्य धार्तराष्ट्रान्नः का प्रीतिः स्याज्जनार्दन ।
पापमेवाश्रयेदस्मान्हत्वैतानाततायिनः ॥ १-३६ ॥',
  'nihatya dhārtarāṣṭrān naḥ kā prītiḥ syāj janārdana
pāpam evāśrayed asmān hatvaitān ātatāyinaḥ',
  'What joy can come from this?',
  'Arjuna said: What happiness could be ours, O Janardana, from killing the sons of Dhritarashtra? Sin alone will cling to us if we slay these aggressors.',
  'ProjectPranava Editorial Translation',
  'Arjuna now asks what the victory would actually feel like. He admits that his opponents are aggressors by every ordinary standard, and still says that killing them would stain him.',
  'Arjuna asks a question that every ambitious person should ask once: if I get exactly what I want, how will it feel?',
  'Arjuna asks a question that every ambitious person should ask once: if I get exactly what I want, how will it feel?

Arjuna has moved from feeling to reasoning. In the previous verse he said that he did not wish to kill. Now he asks what the result of killing would be, and his answer is bleak. What joy can come from killing the sons of Dhritarashtra? There is none that he can imagine. A victory won over the bodies of people he loves would taste of ash.

The most striking word in the verse is atatayin, an aggressor. Ancient law texts listed six kinds of such persons: one who sets fire to a house, one who gives poison, one who raises a weapon to kill, one who plunders wealth, one who seizes land, and one who steals another''s wife. Remarkably, the Kauravas had done much of this. Duryodhana had tried to poison Bhima, had plotted the burning of the house of lac, had taken the kingdom through the dice game, and had allowed Draupadi to be insulted before the whole court. By the standards of his own time, Arjuna had every legal right to strike them down.

And yet he says that sin will cling to him. This is a very honest moment in the Gita. He is not pretending that the Kauravas are innocent. He accepts that the law permits their punishment. His difficulty is that the heart does not always agree with the law. He senses that a deed can be permitted and still leave a mark on the one who does it.

Here is a thought worth carrying away. The question what joy will this bring is a powerful one, but it is also incomplete. It is the question of a person who measures an action by how it will feel afterwards. The Gita will later suggest a different measure, which is whether an action is right when done without hatred and without clinging to results. Joy is not the test of dharma. A doctor who operates does not enjoy the incision, and a judge does not enjoy the sentence, yet both may be acting rightly.

What Arjuna is feeling, then, is a mixture of true moral sensitivity and a not yet tested belief that the pleasant and the right must coincide. Krishna will honour the first and gently correct the second. For the seeker, the practice is to ask both questions: will I be at peace with this, and is it truly what duty asks? When both answers agree, we act freely. When they do not, we need teaching, patience and honest reflection.',
  '["Arjuna has moved from feeling to reasoning. In the previous verse he said that he did not wish to kill. Now he asks what the result of killing would be, and his answer is bleak. What joy can come from killing the sons of Dhritarashtra? There is none that he can imagine. A victory won over the bodies of people he loves would taste of ash.","The most striking word in the verse is atatayin, an aggressor. Ancient law texts listed six kinds of such persons: one who sets fire to a house, one who gives poison, one who raises a weapon to kill, one who plunders wealth, one who seizes land, and one who steals another''s wife. Remarkably, the Kauravas had done much of this. Duryodhana had tried to poison Bhima, had plotted the burning of the house of lac, had taken the kingdom through the dice game, and had allowed Draupadi to be insulted before the whole court. By the standards of his own time, Arjuna had every legal right to strike them down.","And yet he says that sin will cling to him. This is a very honest moment in the Gita. He is not pretending that the Kauravas are innocent. He accepts that the law permits their punishment. His difficulty is that the heart does not always agree with the law. He senses that a deed can be permitted and still leave a mark on the one who does it.","Here is a thought worth carrying away. The question what joy will this bring is a powerful one, but it is also incomplete. It is the question of a person who measures an action by how it will feel afterwards. The Gita will later suggest a different measure, which is whether an action is right when done without hatred and without clinging to results. Joy is not the test of dharma. A doctor who operates does not enjoy the incision, and a judge does not enjoy the sentence, yet both may be acting rightly.","What Arjuna is feeling, then, is a mixture of true moral sensitivity and a not yet tested belief that the pleasant and the right must coincide. Krishna will honour the first and gently correct the second. For the seeker, the practice is to ask both questions: will I be at peace with this, and is it truly what duty asks? When both answers agree, we act freely. When they do not, we need teaching, patience and honest reflection."]'::jsonb,
  '[{"num":"First","sanskrit":"निहत्य धार्तराष्ट्रान्नः","gist":"Having killed the sons of Dhritarashtra","words":[{"sanskrit":"निहत्य","transliteration":"nihatya","meaning":"having killed"},{"sanskrit":"धार्तराष्ट्रान्","transliteration":"dhārtarāṣṭrān","meaning":"the sons of Dhritarashtra"},{"sanskrit":"नः","transliteration":"naḥ","meaning":"for us"}]},{"num":"Second","sanskrit":"का प्रीतिः स्याज्जनार्दन","gist":"What joy would there be, O Janardana?","words":[{"sanskrit":"का","transliteration":"kā","meaning":"what"},{"sanskrit":"प्रीतिः","transliteration":"prītiḥ","meaning":"joy, satisfaction"},{"sanskrit":"स्यात्","transliteration":"syāt","meaning":"would be"},{"sanskrit":"जनार्दन","transliteration":"janārdana","meaning":"O Krishna, the one who is begged for help"}]},{"num":"Third","sanskrit":"पापमेवाश्रयेदस्मान्","gist":"Sin alone would cling to us","words":[{"sanskrit":"पापम्","transliteration":"pāpam","meaning":"sin"},{"sanskrit":"एव","transliteration":"eva","meaning":"only"},{"sanskrit":"आश्रयेत्","transliteration":"āśrayet","meaning":"would take shelter in"},{"sanskrit":"अस्मान्","transliteration":"asmān","meaning":"us"}]},{"num":"Fourth","sanskrit":"हत्वैतानाततायिनः","gist":"Having killed these aggressors","words":[{"sanskrit":"हत्वा","transliteration":"hatvā","meaning":"having killed"},{"sanskrit":"एतान्","transliteration":"etān","meaning":"these"},{"sanskrit":"आततायिनः","transliteration":"ātatāyinaḥ","meaning":"aggressors"}]}]'::jsonb,
  '[{"word":"निहत्य","iast":"nihatya","meaning":"having killed"},{"word":"धार्तराष्ट्रान्","iast":"dhārtarāṣṭrān","meaning":"the sons of Dhritarashtra"},{"word":"नः","iast":"naḥ","meaning":"for us"},{"word":"का","iast":"kā","meaning":"what"},{"word":"प्रीतिः","iast":"prītiḥ","meaning":"joy, satisfaction"},{"word":"स्यात्","iast":"syāt","meaning":"would be"},{"word":"जनार्दन","iast":"janārdana","meaning":"O Krishna, the one who is begged for help"},{"word":"पापम्","iast":"pāpam","meaning":"sin"},{"word":"एव","iast":"eva","meaning":"only"},{"word":"आश्रयेत्","iast":"āśrayet","meaning":"would take shelter in"},{"word":"अस्मान्","iast":"asmān","meaning":"us"},{"word":"हत्वा","iast":"hatvā","meaning":"having killed"},{"word":"एतान्","iast":"etān","meaning":"these"},{"word":"आततायिनः","iast":"ātatāyinaḥ","meaning":"aggressors"}]'::jsonb,
  '[{"label":"Career","title":"Reporting a colleague''s fraud","body":"You discover wrongdoing that could end a coworker''s career. It may bring no joy at all. Ask not how you will feel, but what fairness and the people harmed by silence would need from you."},{"label":"Family","title":"Enforcing a hard boundary","body":"A relative has repeatedly taken advantage of your kindness. Saying no will hurt you both. Remember that a necessary boundary can be drawn without anger, and its pain is not proof that it is wrong."}]'::jsonb,
  'Pause. Is there a right action in your life that gives you no joy, but that you know you must not avoid?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.33","sanskrit":"अथ चेत्त्वमिमं धर्म्यं सङ्ग्रामं न करिष्यसि","meaning":"Krishna''s later answer: if you refuse this lawful battle, you give up your duty and your good name, and incur sin by doing so."},{"source":"Bhagavad Gita · 16.21","sanskrit":"त्रिविधं नरकस्येदं द्वारं नाशनमात्मनः","meaning":"Desire, anger and greed are called the three gates of ruin. The verse hints at the inner cause behind the outer war."},{"source":"Mundaka Upanishad · 3.1.6","sanskrit":"सत्यमेव जयते नानृतम्","meaning":"Truth alone triumphs, not falsehood. A reminder that lasting victory rests on what is right, not only on force."}]'::jsonb,
  '[{"question":"What is an atatayin?","answer":"An atatayin is an aggressor, traditionally described as one who sets fire to a home, gives poison, attacks with a weapon, plunders wealth, seizes land or abducts a wife. Many texts permitted such a person to be killed. Arjuna knows this rule and still hesitates."},{"question":"Why does Arjuna say sin will cling to him if the law allows the killing?","answer":"Because he feels that a legal permission and a clean conscience are not the same. His heart says that killing teachers and kinsmen would leave a stain. The Gita will teach that action done without hatred or greed for results does not bind in the same way."},{"question":"Why is he addressing Krishna as Janardana?","answer":"Janardana is understood as the one whom people approach for help, or the one who troubles the wicked. Arjuna chooses names for Krishna that match his need. Here he is turning to the Lord for relief from a problem he cannot solve himself."}]'::jsonb,
  '{"label":"← Gita 1.35","href":"/bhagavad-gita/chapter-1/sloka-35"}'::jsonb,
  '{"label":"Gita 1.37 →","href":"/bhagavad-gita/chapter-1/sloka-37"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"duty and the lawful battle (Gita 2.33)","href":"/bhagavad-gita/chapter-2/sloka-33"},{"label":"the three gates of ruin (Gita 16.21)","href":"/bhagavad-gita/chapter-16/sloka-21"}]'::jsonb,
  ARRAY['bhagavad gita 1.36', 'nihatya dhartarashtran nah meaning']::text[],
  840,
  'Bhagavad Gita 1.36 Meaning: Sin Will Cling to Us | Project Pranava',
  'Bhagavad Gita 1.36 with Sanskrit, word meanings and an explanation of the aatataayin, the aggressor, and why Arjuna fears that victory would bring only sin.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.37 (sloka-37)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  37,
  'BG 1.37',
  'sloka-37',
  '/bhagavad-gita/chapter-1/sloka-37',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 37',
  'अर्जुन उवाच',
  'तस्मान्नार्हा वयं हन्तुं धार्तराष्ट्रान्स्वबान्धवान् ।
स्वजनं हि कथं हत्वा सुखिनः स्याम माधव ॥ १-३७ ॥',
  'tasmān nārhā vayaṁ hantuṁ dhārtarāṣṭrān sva-bāndhavān
sva-janaṁ hi kathaṁ hatvā sukhinaḥ syāma mādhava',
  'Therefore, we should not',
  'Arjuna said: Therefore we ought not to kill the sons of Dhritarashtra, our own kinsmen. For how, O Madhava, could we be happy after killing our own people?',
  'ProjectPranava Editorial Translation',
  'Arjuna reaches the first formal conclusion of his argument. Having spoken of sin and joy, he now says what follows from them: the war should not be fought.',
  'Arjuna begins his verse with a firm therefore. For the first time he is not describing a feeling but drawing a conclusion from it.',
  'Arjuna begins his verse with a firm therefore. For the first time he is not describing a feeling but drawing a conclusion from it.

The word that opens the verse is tasmat, therefore. Everything Arjuna has said so far, from the list of relatives to the trembling of his limbs, has been leading to this point. Having looked at his feelings, he now announces what he believes they imply: the sons of Dhritarashtra must not be killed. The conclusion arrives with the quiet confidence of a person who thinks the matter is settled.

He gives his reason in the second half, and it is a question about happiness. How can we be happy after killing our own people? This is a profound test, and it deserves to be taken seriously. Many of the victories that people chase in life do leave them unhappy, because they have been won at the expense of someone close to them. A fortune made by cutting a friend out, a position gained by breaking a promise, a quarrel won against a sibling: the winner often finds that the prize is hollow. Arjuna senses this truth before the first arrow is released.

Notice the repeated stress on the word own. They are svabandhavan, our own relatives, and svajana, our own people. Twice in one verse he insists on belonging. He is saying that these are not strangers whose loss he could bear. They are part of the same fabric as himself, and to tear at them would be to tear at his own life. There is something deeply human and, in its way, deeply spiritual in this. The sense that we are bound to others, that their pain is not separate from ours, is where all real compassion begins.

Yet the verse also reveals the boundary of his thinking. The measure he is using is sukha, personal happiness. He asks how we could be happy, and the we is still a small circle of family. He has not yet asked what the wider order of society needs, what justice requires for those who were wronged for thirteen years, or what his role as a warrior demands. Krishna will not dismiss his compassion. He will widen it.

A seeker can learn from both halves. Do not ignore the voice that says this action will leave me hollow. But also ask whether happiness is the only question. Some deeds must be done even when no happiness follows, and some deeds that promise happiness must be refused. Learning to tell the two apart is one of the aims of the Gita.',
  '["The word that opens the verse is tasmat, therefore. Everything Arjuna has said so far, from the list of relatives to the trembling of his limbs, has been leading to this point. Having looked at his feelings, he now announces what he believes they imply: the sons of Dhritarashtra must not be killed. The conclusion arrives with the quiet confidence of a person who thinks the matter is settled.","He gives his reason in the second half, and it is a question about happiness. How can we be happy after killing our own people? This is a profound test, and it deserves to be taken seriously. Many of the victories that people chase in life do leave them unhappy, because they have been won at the expense of someone close to them. A fortune made by cutting a friend out, a position gained by breaking a promise, a quarrel won against a sibling: the winner often finds that the prize is hollow. Arjuna senses this truth before the first arrow is released.","Notice the repeated stress on the word own. They are svabandhavan, our own relatives, and svajana, our own people. Twice in one verse he insists on belonging. He is saying that these are not strangers whose loss he could bear. They are part of the same fabric as himself, and to tear at them would be to tear at his own life. There is something deeply human and, in its way, deeply spiritual in this. The sense that we are bound to others, that their pain is not separate from ours, is where all real compassion begins.","Yet the verse also reveals the boundary of his thinking. The measure he is using is sukha, personal happiness. He asks how we could be happy, and the we is still a small circle of family. He has not yet asked what the wider order of society needs, what justice requires for those who were wronged for thirteen years, or what his role as a warrior demands. Krishna will not dismiss his compassion. He will widen it.","A seeker can learn from both halves. Do not ignore the voice that says this action will leave me hollow. But also ask whether happiness is the only question. Some deeds must be done even when no happiness follows, and some deeds that promise happiness must be refused. Learning to tell the two apart is one of the aims of the Gita."]'::jsonb,
  '[{"num":"First","sanskrit":"तस्मान्नार्हा वयं हन्तुम्","gist":"Therefore we should not kill","words":[{"sanskrit":"तस्मात्","transliteration":"tasmāt","meaning":"therefore"},{"sanskrit":"न अर्हाः","transliteration":"na arhāḥ","meaning":"are not fit, ought not"},{"sanskrit":"वयम्","transliteration":"vayam","meaning":"we"},{"sanskrit":"हन्तुम्","transliteration":"hantum","meaning":"to kill"}]},{"num":"Second","sanskrit":"धार्तराष्ट्रान्स्वबान्धवान्","gist":"The sons of Dhritarashtra, our own kin","words":[{"sanskrit":"धार्तराष्ट्रान्","transliteration":"dhārtarāṣṭrān","meaning":"the sons of Dhritarashtra"},{"sanskrit":"स्व-बान्धवान्","transliteration":"sva-bāndhavān","meaning":"our own relatives"}]},{"num":"Third","sanskrit":"स्वजनं हि कथं हत्वा","gist":"For how, having killed our own people","words":[{"sanskrit":"स्व-जनम्","transliteration":"sva-janam","meaning":"our own people"},{"sanskrit":"हि","transliteration":"hi","meaning":"indeed"},{"sanskrit":"कथम्","transliteration":"katham","meaning":"how"},{"sanskrit":"हत्वा","transliteration":"hatvā","meaning":"having killed"}]},{"num":"Fourth","sanskrit":"सुखिनः स्याम माधव","gist":"Could we be happy, O Madhava?","words":[{"sanskrit":"सुखिनः","transliteration":"sukhinaḥ","meaning":"happy"},{"sanskrit":"स्याम","transliteration":"syāma","meaning":"could we be"},{"sanskrit":"माधव","transliteration":"mādhava","meaning":"O Krishna, belonging to the Madhu line"}]}]'::jsonb,
  '[{"word":"तस्मात्","iast":"tasmāt","meaning":"therefore"},{"word":"न अर्हाः","iast":"na arhāḥ","meaning":"are not fit, ought not"},{"word":"वयम्","iast":"vayam","meaning":"we"},{"word":"हन्तुम्","iast":"hantum","meaning":"to kill"},{"word":"धार्तराष्ट्रान्","iast":"dhārtarāṣṭrān","meaning":"the sons of Dhritarashtra"},{"word":"स्व-बान्धवान्","iast":"sva-bāndhavān","meaning":"our own relatives"},{"word":"स्व-जनम्","iast":"sva-janam","meaning":"our own people"},{"word":"हि","iast":"hi","meaning":"indeed"},{"word":"कथम्","iast":"katham","meaning":"how"},{"word":"हत्वा","iast":"hatvā","meaning":"having killed"},{"word":"सुखिनः","iast":"sukhinaḥ","meaning":"happy"},{"word":"स्याम","iast":"syāma","meaning":"could we be"},{"word":"माधव","iast":"mādhava","meaning":"O Krishna, belonging to the Madhu line"}]'::jsonb,
  '[{"label":"Family","title":"A business that divides siblings","body":"A profitable deal would put you at odds with a brother or sister. Count the cost in trust, not only in money. Ask if you could sit at the same table afterwards without shame."},{"label":"Life","title":"Winning a competition among friends","body":"You can take first place in a small contest by an unfair shortcut. Notice how the win will look to the people who respect you. Honest second place can feel lighter than a doubtful first."}]'::jsonb,
  'Pause. Which success in your life has left you feeling emptier because of what it cost someone close to you?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.14","sanskrit":"मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः","meaning":"Contacts of the senses bring cold and heat, pleasure and pain. They come and go, and Krishna asks Arjuna to bear them patiently."},{"source":"Bhagavad Gita · 12.13","sanskrit":"अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च","meaning":"One who bears no hatred toward any being and is friendly and compassionate is dear to Krishna. Arjuna''s gentleness points toward this."},{"source":"Bhagavad Gita · 18.66","sanskrit":"सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज","meaning":"Krishna''s final counsel: let go of all burdens of duty and take refuge in Him alone. The answer to Arjuna''s anxiety lies beyond calculation."}]'::jsonb,
  '[{"question":"What does tasmat nārhā vayam mean?","answer":"It means therefore we are not fit, or we ought not. The word tasmat marks a conclusion drawn from what came before. Arjuna is telling Krishna that his earlier observations lead him to a clear decision not to fight."},{"question":"Is happiness a good test of right action?","answer":"It is a useful signal, but not a complete one. Feeling uneasy after harming someone is a healthy sign. The Gita adds that right action is also judged by duty and by the absence of selfish motive, which is why Krishna goes on to teach about dharma."},{"question":"Why does Arjuna call Krishna Madhava?","answer":"Madhava means of the Madhu clan, or the husband of the goddess Lakshmi, depending on the reading. Arjuna chooses different names throughout this chapter. Each one reminds us of a different side of Krishna''s character."}]'::jsonb,
  '{"label":"← Gita 1.36","href":"/bhagavad-gita/chapter-1/sloka-36"}'::jsonb,
  '{"label":"Gita 1.38 →","href":"/bhagavad-gita/chapter-1/sloka-38"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"bearing pleasure and pain (Gita 2.14)","href":"/bhagavad-gita/chapter-2/sloka-14"},{"label":"friendly and compassionate hearts (Gita 12.13)","href":"/bhagavad-gita/chapter-12/sloka-13"}]'::jsonb,
  ARRAY['bhagavad gita 1.37', 'tasmaan naarha vayam hantum meaning']::text[],
  815,
  'Bhagavad Gita 1.37 Meaning: How Could We Be Happy? | Project Pranava',
  'Bhagavad Gita 1.37 with Sanskrit, word meanings and a clear explanation of Arjuna''s conclusion that killing one''s own people cannot bring lasting happiness.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.38 (sloka-38)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  38,
  'BG 1.38',
  'sloka-38',
  '/bhagavad-gita/chapter-1/sloka-38',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 38',
  'अर्जुन उवाच',
  'यद्यप्येते न पश्यन्ति लोभोपहतचेतसः ।
कुलक्षयकृतं दोषं मित्रद्रोहे च पातकम् ॥ १-३८ ॥',
  'yady apy ete na paśyanti lobhopahata-cetasaḥ
kula-kṣaya-kṛtaṁ doṣaṁ mitra-drohe ca pātakam',
  'When greed clouds the mind',
  'Arjuna said: Even though these men, whose minds are overpowered by greed, do not see the fault in destroying a family or the sin in betraying friends...',
  'ProjectPranava Editorial Translation',
  'Arjuna pauses to explain why the other side is willing to fight. He says that greed has carried away their judgement, and the sentence continues into the next verse.',
  'Arjuna explains the other side''s courage in one word: greed. He is almost right, and almost generous, but he is not yet finished with his own argument.',
  'Arjuna explains the other side''s courage in one word: greed. He is almost right, and almost generous, but he is not yet finished with his own argument.

This verse is the first half of a sentence that closes in the next one. Arjuna is explaining something that puzzles him. If killing relatives is so terrible, why are the Kauravas so eager to do it? His answer is that they are lobhopahata-cetasah, people whose minds have been struck down by greed. They cannot see what he sees.

The charge has a solid basis in the epic. Duryodhana did not simply want a share of the kingdom. When Krishna himself went to Hastinapura as a peace envoy and asked for only five villages for the Pandavas, Duryodhana refused, declaring that he would not give even as much land as a needle''s point could hold. A mind that cannot spare five villages to avoid a war has indeed been conquered by something. The Gita later names this force carefully: lobha, the grasping desire to have more.

Arjuna points to two faults the Kauravas do not see. The first is the ruin of a family, which he will describe in the following verses. The second is mitra-droha, betrayal of friends. The Pandavas had trusted the elders of the Kuru house and had received poison, fire and a rigged dice game in return. In his eyes, a treacherous mind is already half-destroyed, because betrayal damages the one who betrays first.

What does this verse give the seeker? First, a clear picture of how greed works. It does not usually announce itself as evil. It narrows the field of vision until only the object of desire remains. A person in its grip is not exactly lying. They truly do not see the consequences. This is why arguments often fail against greed: there is no one at home to hear them.

Second, a gentle warning that comes from the structure of the sentence itself. Arjuna begins with even though they do not see. The next verse will ask: since we do see, why should we not turn away? In other words, someone else''s blindness is no licence for our own. It is a lesson worth remembering whenever we are tempted to excuse a lapse by pointing to worse behaviour in others. The question is never what they failed to see, but what I am able to see, and what I will do about it.',
  '["This verse is the first half of a sentence that closes in the next one. Arjuna is explaining something that puzzles him. If killing relatives is so terrible, why are the Kauravas so eager to do it? His answer is that they are lobhopahata-cetasah, people whose minds have been struck down by greed. They cannot see what he sees.","The charge has a solid basis in the epic. Duryodhana did not simply want a share of the kingdom. When Krishna himself went to Hastinapura as a peace envoy and asked for only five villages for the Pandavas, Duryodhana refused, declaring that he would not give even as much land as a needle''s point could hold. A mind that cannot spare five villages to avoid a war has indeed been conquered by something. The Gita later names this force carefully: lobha, the grasping desire to have more.","Arjuna points to two faults the Kauravas do not see. The first is the ruin of a family, which he will describe in the following verses. The second is mitra-droha, betrayal of friends. The Pandavas had trusted the elders of the Kuru house and had received poison, fire and a rigged dice game in return. In his eyes, a treacherous mind is already half-destroyed, because betrayal damages the one who betrays first.","What does this verse give the seeker? First, a clear picture of how greed works. It does not usually announce itself as evil. It narrows the field of vision until only the object of desire remains. A person in its grip is not exactly lying. They truly do not see the consequences. This is why arguments often fail against greed: there is no one at home to hear them.","Second, a gentle warning that comes from the structure of the sentence itself. Arjuna begins with even though they do not see. The next verse will ask: since we do see, why should we not turn away? In other words, someone else''s blindness is no licence for our own. It is a lesson worth remembering whenever we are tempted to excuse a lapse by pointing to worse behaviour in others. The question is never what they failed to see, but what I am able to see, and what I will do about it."]'::jsonb,
  '[{"num":"First","sanskrit":"यद्यप्येते न पश्यन्ति","gist":"Even though these do not see","words":[{"sanskrit":"यदि अपि","transliteration":"yadi api","meaning":"even though"},{"sanskrit":"एते","transliteration":"ete","meaning":"these men"},{"sanskrit":"न पश्यन्ति","transliteration":"na paśyanti","meaning":"do not see"}]},{"num":"Second","sanskrit":"लोभोपहतचेतसः","gist":"Their minds overcome by greed","words":[{"sanskrit":"लोभ-उपहत","transliteration":"lobha-upahata","meaning":"struck down by greed"},{"sanskrit":"चेतसः","transliteration":"cetasaḥ","meaning":"whose minds, whose thinking"}]},{"num":"Third","sanskrit":"कुलक्षयकृतं दोषम्","gist":"The fault caused by destroying a family","words":[{"sanskrit":"कुल-क्षय-कृतम्","transliteration":"kula-kṣaya-kṛtam","meaning":"caused by the ruin of the family"},{"sanskrit":"दोषम्","transliteration":"doṣam","meaning":"fault, harm"}]},{"num":"Fourth","sanskrit":"मित्रद्रोहे च पातकम्","gist":"And the sin in betraying friends","words":[{"sanskrit":"मित्र-द्रोहे","transliteration":"mitra-drohe","meaning":"in treachery to friends"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"पातकम्","transliteration":"pātakam","meaning":"sin, downfall"}]}]'::jsonb,
  '[{"word":"यदि अपि","iast":"yadi api","meaning":"even though"},{"word":"एते","iast":"ete","meaning":"these men"},{"word":"न पश्यन्ति","iast":"na paśyanti","meaning":"do not see"},{"word":"लोभ-उपहत","iast":"lobha-upahata","meaning":"struck down by greed"},{"word":"चेतसः","iast":"cetasaḥ","meaning":"whose minds, whose thinking"},{"word":"कुल-क्षय-कृतम्","iast":"kula-kṣaya-kṛtam","meaning":"caused by the ruin of the family"},{"word":"दोषम्","iast":"doṣam","meaning":"fault, harm"},{"word":"मित्र-द्रोहे","iast":"mitra-drohe","meaning":"in treachery to friends"},{"word":"च","iast":"ca","meaning":"and"},{"word":"पातकम्","iast":"pātakam","meaning":"sin, downfall"}]'::jsonb,
  '[{"label":"Work","title":"Everyone is cutting corners","body":"A rival team bends the rules to hit a target. Their behaviour does not change what you owe. Keep your standard even when others drop theirs, and let the results speak in time."},{"label":"Life","title":"Seeing greed in yourself","body":"Notice the moment when wanting a little more turns into being unable to enjoy what you have. That small restlessness is the early form of what Arjuna describes. Name it, and loosen your grip."}]'::jsonb,
  'Pause. Where has wanting more quietly kept you from seeing the cost of what you were doing?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Isha Upanishad · 1","sanskrit":"मा गृधः कस्यस्विद्धनम्","meaning":"Do not covet what belongs to another. The oldest Upanishad names greed as the first obstacle to a clear and joyful life."},{"source":"Bhagavad Gita · 3.37","sanskrit":"काम एष क्रोध एष रजोगुणसमुद्भवः","meaning":"Desire and anger arise from the quality of passion and are the great enemies here. Krishna points to the same root that Arjuna sees in the Kauravas."},{"source":"Bhagavad Gita · 16.21","sanskrit":"त्रिविधं नरकस्येदं द्वारं नाशनमात्मनः","meaning":"Lust, anger and greed are the three gates to ruin of the self, so one should give up all three."}]'::jsonb,
  '[{"question":"What does lobhopahata-cetasah mean?","answer":"It means those whose minds are overpowered or struck down by greed. Lobha is the craving to possess more, and upahata means damaged or overcome. Arjuna uses it to explain why the Kauravas cannot see the harm of a war against their own family."},{"question":"Did Duryodhana really refuse even small land?","answer":"Yes. In the Udyoga Parva of the Mahabharata, Krishna went to the Kuru court as an envoy and asked for five villages. Duryodhana refused to give even as much land as the point of a needle could cover. This is why the epic treats him as a figure ruled by greed."},{"question":"What is mitra-droha?","answer":"Mitra-droha means betraying or harming a friend. In the epic, the Pandavas had trusted their cousins and elders, but faced poison, the burning of the house of lac and the rigged dice game. Arjuna regards such betrayal as a grave sin in itself."}]'::jsonb,
  '{"label":"← Gita 1.37","href":"/bhagavad-gita/chapter-1/sloka-37"}'::jsonb,
  '{"label":"Gita 1.39 →","href":"/bhagavad-gita/chapter-1/sloka-39"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"desire and anger as the enemy (Gita 3.37)","href":"/bhagavad-gita/chapter-3/sloka-37"},{"label":"the three gates of ruin (Gita 16.21)","href":"/bhagavad-gita/chapter-16/sloka-21"}]'::jsonb,
  ARRAY['bhagavad gita 1.38', 'yadyapyete na pashyanti meaning']::text[],
  795,
  'Bhagavad Gita 1.38 Meaning: Minds Overcome by Greed | Project Pranava',
  'Bhagavad Gita 1.38 with Sanskrit, word meanings and a clear explanation of Arjuna''s view that greed blinds the Kauravas to the fault of destroying a family.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.39 (sloka-39)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  39,
  'BG 1.39',
  'sloka-39',
  '/bhagavad-gita/chapter-1/sloka-39',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 39',
  'अर्जुन उवाच',
  'कथं न ज्ञेयमस्माभिः पापादस्मान्निवर्तितुम् ।
कुलक्षयकृतं दोषं प्रपश्यद्भिर्जनार्दन ॥ १-३९ ॥',
  'kathaṁ na jñeyam asmābhiḥ pāpād asmān nivartitum
kula-kṣaya-kṛtaṁ doṣaṁ prapaśyadbhir janārdana',
  'Seeing is a responsibility',
  'Arjuna said: Why should we, who clearly see the fault in destroying a family, not learn to turn away from this sin, O Janardana?',
  'ProjectPranava Editorial Translation',
  'This verse completes the sentence begun in 1.38. Arjuna draws a contrast between the Kauravas, who cannot see the harm, and himself and his brothers, who can.',
  'Others may be blind, says Arjuna, but we are not. If we can see where the road leads, how can we keep walking?',
  'Others may be blind, says Arjuna, but we are not. If we can see where the road leads, how can we keep walking?

The previous verse said that the Kauravas, blinded by greed, do not see the fault in destroying a family. This verse turns the sentence around. We do see it, says Arjuna, so how can we not know enough to turn back? The grammar is a rhetorical question, but the feeling behind it is firm. Awareness, he says, creates responsibility.

This is a strong and respectable idea, and it should not be waved away. Think of it in everyday life. A person who knows that a certain act will hurt others cannot claim innocence in the way that one who is ignorant might. Knowledge removes the shelter of not knowing. This is why the wise are held to a higher standard than the heedless. Arjuna senses this and expresses it in a single question.

The verb used is nivartitum, to turn back. It is a word of movement. Arjuna imagines that wrongdoing is not only a thing one does or does not do, but a road one walks along, and that the person who sees the cliff ahead is obliged to turn. It is also a word of freedom, because turning back is always possible as long as we are still on the road.

But the Gita is subtle, and this verse is a good place to see how. Arjuna''s argument assumes that the wrong he sees is the fighting. Krishna will gently suggest that there is another wrong that Arjuna has not seen: walking away from a duty that circumstances have placed before him, after every effort for peace has failed. The Pandavas had tried negotiation. They had tried patience for thirteen years. A refusal to act in the face of injustice also has a cost, and it would fall on many who are not in this field today. He will say so in the second chapter.

So the seeker learns two things from a single verse. First, that seeing clearly is a burden as well as a gift, and honest people accept it. Second, that seeing partially is dangerous. We may see one fault very clearly and miss another equally important. This is why the Gita invites us not simply to follow our first strong feeling, but to widen the view until the whole situation is in sight. Only then can the act of turning back, or going forward, be done with true understanding.',
  '["The previous verse said that the Kauravas, blinded by greed, do not see the fault in destroying a family. This verse turns the sentence around. We do see it, says Arjuna, so how can we not know enough to turn back? The grammar is a rhetorical question, but the feeling behind it is firm. Awareness, he says, creates responsibility.","This is a strong and respectable idea, and it should not be waved away. Think of it in everyday life. A person who knows that a certain act will hurt others cannot claim innocence in the way that one who is ignorant might. Knowledge removes the shelter of not knowing. This is why the wise are held to a higher standard than the heedless. Arjuna senses this and expresses it in a single question.","The verb used is nivartitum, to turn back. It is a word of movement. Arjuna imagines that wrongdoing is not only a thing one does or does not do, but a road one walks along, and that the person who sees the cliff ahead is obliged to turn. It is also a word of freedom, because turning back is always possible as long as we are still on the road.","But the Gita is subtle, and this verse is a good place to see how. Arjuna''s argument assumes that the wrong he sees is the fighting. Krishna will gently suggest that there is another wrong that Arjuna has not seen: walking away from a duty that circumstances have placed before him, after every effort for peace has failed. The Pandavas had tried negotiation. They had tried patience for thirteen years. A refusal to act in the face of injustice also has a cost, and it would fall on many who are not in this field today. He will say so in the second chapter.","So the seeker learns two things from a single verse. First, that seeing clearly is a burden as well as a gift, and honest people accept it. Second, that seeing partially is dangerous. We may see one fault very clearly and miss another equally important. This is why the Gita invites us not simply to follow our first strong feeling, but to widen the view until the whole situation is in sight. Only then can the act of turning back, or going forward, be done with true understanding."]'::jsonb,
  '[{"num":"First","sanskrit":"कथं न ज्ञेयमस्माभिः","gist":"Why should it not be understood by us","words":[{"sanskrit":"कथम्","transliteration":"katham","meaning":"how, why"},{"sanskrit":"न ज्ञेयम्","transliteration":"na jñeyam","meaning":"should not be understood"},{"sanskrit":"अस्माभिः","transliteration":"asmābhiḥ","meaning":"by us"}]},{"num":"Second","sanskrit":"पापादस्मान्निवर्तितुम्","gist":"To turn back from this sin","words":[{"sanskrit":"पापात्","transliteration":"pāpāt","meaning":"from sin"},{"sanskrit":"अस्मात्","transliteration":"asmāt","meaning":"from this"},{"sanskrit":"निवर्तितुम्","transliteration":"nivartitum","meaning":"to turn away"}]},{"num":"Third","sanskrit":"कुलक्षयकृतं दोषम्","gist":"The fault caused by destroying a family","words":[{"sanskrit":"कुल-क्षय-कृतम्","transliteration":"kula-kṣaya-kṛtam","meaning":"caused by the ruin of a family"},{"sanskrit":"दोषम्","transliteration":"doṣam","meaning":"fault"}]},{"num":"Fourth","sanskrit":"प्रपश्यद्भिर्जनार्दन","gist":"By us who clearly see it, O Janardana","words":[{"sanskrit":"प्रपश्यद्भिः","transliteration":"prapaśyadbhiḥ","meaning":"by those who clearly see"},{"sanskrit":"जनार्दन","transliteration":"janārdana","meaning":"O Krishna"}]}]'::jsonb,
  '[{"word":"कथम्","iast":"katham","meaning":"how, why"},{"word":"न ज्ञेयम्","iast":"na jñeyam","meaning":"should not be understood"},{"word":"अस्माभिः","iast":"asmābhiḥ","meaning":"by us"},{"word":"पापात्","iast":"pāpāt","meaning":"from sin"},{"word":"अस्मात्","iast":"asmāt","meaning":"from this"},{"word":"निवर्तितुम्","iast":"nivartitum","meaning":"to turn away"},{"word":"कुल-क्षय-कृतम्","iast":"kula-kṣaya-kṛtam","meaning":"caused by the ruin of a family"},{"word":"दोषम्","iast":"doṣam","meaning":"fault"},{"word":"प्रपश्यद्भिः","iast":"prapaśyadbhiḥ","meaning":"by those who clearly see"},{"word":"जनार्दन","iast":"janārdana","meaning":"O Krishna"}]'::jsonb,
  '[{"label":"Work","title":"You already know it is wrong","body":"Everyone senses that a quiet shortcut in a project will hurt a customer later. Knowing is itself the call to act. Raise the concern now, before it becomes someone else''s problem."},{"label":"Life","title":"A habit you have named","body":"You have admitted to yourself that a habit is harming your health or relationships. The next step is not more reasoning, but one small turn away from it today, before the road grows longer."}]'::jsonb,
  'Pause. What do you already see clearly that you have not yet turned away from?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.33","sanskrit":"अथ चेत्त्वमिमं धर्म्यं सङ्ग्रामं न करिष्यसि","meaning":"Krishna''s reply to this very argument: refusing the lawful battle, you abandon your duty, lose your name and incur sin."},{"source":"Bhagavad Gita · 6.5","sanskrit":"उद्धरेदात्मनात्मानं नात्मानमवसादयेत्","meaning":"Lift yourself by your own self and do not let yourself sink. Turning away from error is the work of the self on itself."},{"source":"Bhagavad Gita · 3.21","sanskrit":"यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः","meaning":"Whatever a respected person does, others follow. Those who see clearly set the example for many people."}]'::jsonb,
  '[{"question":"What does Arjuna mean by saying we see the fault?","answer":"He means that he and his brothers understand the harm of destroying a family, including the loss of tradition and the fall of generations. Because they understand it, he feels they have a duty to avoid it, unlike the Kauravas, who cannot see."},{"question":"Is Arjuna''s argument correct?","answer":"It contains a real truth, that knowledge brings responsibility. But it is incomplete, because it sees only the harm of fighting and not the harm of letting injustice stand. The Gita does not reject his concern. It places it in a wider picture."},{"question":"What is the meaning of nivartitum?","answer":"Nivartitum means to turn back or withdraw. It comes from the root meaning to return. In this verse it expresses the idea that a person who sees a wrong path ahead has the ability, and the duty, to stop and take another."}]'::jsonb,
  '{"label":"← Gita 1.38","href":"/bhagavad-gita/chapter-1/sloka-38"}'::jsonb,
  '{"label":"Gita 1.40 →","href":"/bhagavad-gita/chapter-1/sloka-40"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"duty in the lawful battle (Gita 2.33)","href":"/bhagavad-gita/chapter-2/sloka-33"},{"label":"lifting oneself by oneself (Gita 6.5)","href":"/bhagavad-gita/chapter-6/sloka-5"}]'::jsonb,
  ARRAY['bhagavad gita 1.39', 'katham na jneyam asmabhih meaning']::text[],
  787,
  'Bhagavad Gita 1.39 Meaning: If We See the Fault, Turn Away | Project Pranava',
  'Bhagavad Gita 1.39 with Sanskrit, word meanings and a clear explanation of why Arjuna feels that knowing a wrong brings the duty to turn away from it.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.40 (sloka-40)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  40,
  'BG 1.40',
  'sloka-40',
  '/bhagavad-gita/chapter-1/sloka-40',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 40',
  'अर्जुन उवाच',
  'कुलक्षये प्रणश्यन्ति कुलधर्माः सनातनाः ।
धर्मे नष्टे कुलं कृत्स्नमधर्मोऽभिभवत्युत ॥ १-४० ॥',
  'kula-kṣaye praṇaśyanti kula-dharmāḥ sanātanāḥ
dharme naṣṭe kulaṁ kṛtsnam adharmo ''bhibhavaty uta',
  'What a family carries',
  'Arjuna said: When a family is destroyed, its ancient family traditions perish. When dharma is lost, lawlessness overpowers the whole family.',
  'ProjectPranava Editorial Translation',
  'Arjuna begins a new line of argument. Having spoken of his own feelings, he now turns to the long-term damage that a war between relatives would cause to the traditions that families hand down.',
  'A family is more than people. It is a living library of habits, rites and values, and Arjuna fears that one battle could burn it down.',
  'A family is more than people. It is a living library of habits, rites and values, and Arjuna fears that one battle could burn it down.

With this verse Arjuna begins to speak about consequences far beyond the present day. Until now he has talked about what he feels and what he fears for himself. Now he describes what a war among relatives could do to the future. His first claim is that when a family is destroyed, its sanatana kuladharmas, its ancient family traditions, perish.

What does that mean? In the world Arjuna knew, a family was the main place where knowledge and values were handed down. Children learned from elders how to honour their ancestors, how to welcome a guest, how to speak to a teacher, how to keep a vow, how to perform the household rituals and remember the dead. None of this was written in a single book. It lived in people. The elders on the battlefield were not only individuals but carriers. If they fell, the chain of transmission would break, and the young would grow up without the guidance that held the family together.

This is a true and moving insight, and it applies far beyond ancient India. We see it when the last person who knows a recipe, a song, a craft or a story passes away without teaching it. Cultures do not usually disappear through a single dramatic event. They fade when the people who carry them are no longer there, and when no one is left to ask the questions that only they could answer.

The verse also explains how decline spreads. When dharma, the shared pattern of right living, is lost, adharma overpowers the entire family. The word kritsnam, entire, tells us that the damage does not stay with a few. Once the guiding habits fail, carelessness, quarrels and wrongdoing grow naturally, like weeds in an untended field.

The Gita will not leave Arjuna at this point. Later Krishna will explain that dharma is not protected by avoiding every difficult action, and that a world which lets injustice stand also suffers. He will also teach that what is truly eternal in us is not touched by any battle. But he will not dismiss the worry here. The care for tradition and for the young is a worthy concern.

For the seeker the practical lesson is warm and immediate. Whatever your family carries, ask the elders now. Record the stories, learn the prayers, and sit with those who remember. Wisdom is passed on only when someone is willing to receive it.',
  '["With this verse Arjuna begins to speak about consequences far beyond the present day. Until now he has talked about what he feels and what he fears for himself. Now he describes what a war among relatives could do to the future. His first claim is that when a family is destroyed, its sanatana kuladharmas, its ancient family traditions, perish.","What does that mean? In the world Arjuna knew, a family was the main place where knowledge and values were handed down. Children learned from elders how to honour their ancestors, how to welcome a guest, how to speak to a teacher, how to keep a vow, how to perform the household rituals and remember the dead. None of this was written in a single book. It lived in people. The elders on the battlefield were not only individuals but carriers. If they fell, the chain of transmission would break, and the young would grow up without the guidance that held the family together.","This is a true and moving insight, and it applies far beyond ancient India. We see it when the last person who knows a recipe, a song, a craft or a story passes away without teaching it. Cultures do not usually disappear through a single dramatic event. They fade when the people who carry them are no longer there, and when no one is left to ask the questions that only they could answer.","The verse also explains how decline spreads. When dharma, the shared pattern of right living, is lost, adharma overpowers the entire family. The word kritsnam, entire, tells us that the damage does not stay with a few. Once the guiding habits fail, carelessness, quarrels and wrongdoing grow naturally, like weeds in an untended field.","The Gita will not leave Arjuna at this point. Later Krishna will explain that dharma is not protected by avoiding every difficult action, and that a world which lets injustice stand also suffers. He will also teach that what is truly eternal in us is not touched by any battle. But he will not dismiss the worry here. The care for tradition and for the young is a worthy concern.","For the seeker the practical lesson is warm and immediate. Whatever your family carries, ask the elders now. Record the stories, learn the prayers, and sit with those who remember. Wisdom is passed on only when someone is willing to receive it."]'::jsonb,
  '[{"num":"First","sanskrit":"कुलक्षये प्रणश्यन्ति","gist":"When the family is destroyed, they perish","words":[{"sanskrit":"कुल-क्षये","transliteration":"kula-kṣaye","meaning":"in the destruction of the family"},{"sanskrit":"प्रणश्यन्ति","transliteration":"praṇaśyanti","meaning":"are destroyed, vanish"}]},{"num":"Second","sanskrit":"कुलधर्माः सनातनाः","gist":"The ancient family traditions","words":[{"sanskrit":"कुल-धर्माः","transliteration":"kula-dharmāḥ","meaning":"family duties and traditions"},{"sanskrit":"सनातनाः","transliteration":"sanātanāḥ","meaning":"ancient, long-standing"}]},{"num":"Third","sanskrit":"धर्मे नष्टे कुलं कृत्स्नम्","gist":"When dharma is lost, the whole family","words":[{"sanskrit":"धर्मे नष्टे","transliteration":"dharme naṣṭe","meaning":"when dharma is lost"},{"sanskrit":"कुलम्","transliteration":"kulam","meaning":"the family"},{"sanskrit":"कृत्स्नम्","transliteration":"kṛtsnam","meaning":"entire"}]},{"num":"Fourth","sanskrit":"अधर्मोऽभिभवत्युत","gist":"Is overcome by adharma","words":[{"sanskrit":"अधर्मः","transliteration":"adharmaḥ","meaning":"lawlessness, wrong conduct"},{"sanskrit":"अभिभवति","transliteration":"abhibhavati","meaning":"overpowers"},{"sanskrit":"उत","transliteration":"uta","meaning":"indeed"}]}]'::jsonb,
  '[{"word":"कुल-क्षये","iast":"kula-kṣaye","meaning":"in the destruction of the family"},{"word":"प्रणश्यन्ति","iast":"praṇaśyanti","meaning":"are destroyed, vanish"},{"word":"कुल-धर्माः","iast":"kula-dharmāḥ","meaning":"family duties and traditions"},{"word":"सनातनाः","iast":"sanātanāḥ","meaning":"ancient, long-standing"},{"word":"धर्मे नष्टे","iast":"dharme naṣṭe","meaning":"when dharma is lost"},{"word":"कुलम्","iast":"kulam","meaning":"the family"},{"word":"कृत्स्नम्","iast":"kṛtsnam","meaning":"entire"},{"word":"अधर्मः","iast":"adharmaḥ","meaning":"lawlessness, wrong conduct"},{"word":"अभिभवति","iast":"abhibhavati","meaning":"overpowers"},{"word":"उत","iast":"uta","meaning":"indeed"}]'::jsonb,
  '[{"label":"Family","title":"Asking the elders while they are here","body":"Sit with a grandparent or older relative this week and ask about a festival, a recipe or a family story. Write it down. What they carry will not be found in any book."},{"label":"Work","title":"When the veteran leaves","body":"A long-serving colleague is retiring and takes years of unwritten know-how with them. Arrange handover sessions now, and capture the why behind their decisions, not just the steps."}]'::jsonb,
  'Pause. What does your family carry that only your elders can teach you, and have you asked them yet?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 4.7","sanskrit":"यदा यदा हि धर्मस्य ग्लानिर्भवति भारत","meaning":"Whenever dharma declines, Krishna says, He comes into being. The loss Arjuna fears is exactly what the Lord promises to restore."},{"source":"Bhagavad Gita · 3.35","sanskrit":"श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात्","meaning":"It is better to follow one''s own duty imperfectly than another''s well. Duty rightly understood keeps a family and a self in order."},{"source":"Bhagavad Gita · 2.40","sanskrit":"स्वल्पमप्यस्य धर्मस्य त्रायते महतो भयात्","meaning":"Even a little of this dharma protects from great fear. Small, steady right action is what shields a family from decline."}]'::jsonb,
  '[{"question":"What is kula-dharma?","answer":"Kula-dharma means the duties, customs and values that belong to a family and are passed down over generations. It includes how elders are respected, how children are taught, how festivals and remembrance rites are kept, and how the household treats guests and neighbours."},{"question":"Why does Arjuna say adharma overpowers the whole family?","answer":"He means that once the guiding customs are forgotten, the family loses its moral compass. With no one left to teach or correct, wrong habits spread. The word kritsnam, whole, shows his fear that the harm would reach every member."},{"question":"Does Krishna agree with this argument?","answer":"Krishna does not dismiss the concern for tradition and the young, but he places it in a larger frame. He teaches that dharma is also protected by courageous action when injustice must be resisted, and that the deeper Self is beyond any destruction."}]'::jsonb,
  '{"label":"← Gita 1.39","href":"/bhagavad-gita/chapter-1/sloka-39"}'::jsonb,
  '{"label":"Gita 1.41 →","href":"/bhagavad-gita/chapter-1/sloka-41"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"when dharma declines (Gita 4.7)","href":"/bhagavad-gita/chapter-4/sloka-7"},{"label":"a little dharma protects (Gita 2.40)","href":"/bhagavad-gita/chapter-2/sloka-40"}]'::jsonb,
  ARRAY['bhagavad gita 1.40', 'kulakshaye pranashyanti kuladharmah meaning']::text[],
  803,
  'Bhagavad Gita 1.40 Meaning: When a Family Is Destroyed | Project Pranava',
  'Bhagavad Gita 1.40 with Sanskrit, word meanings and a clear explanation of how the loss of elders breaks the chain of family tradition and values.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.41 (sloka-41)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  41,
  'BG 1.41',
  'sloka-41',
  '/bhagavad-gita/chapter-1/sloka-41',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 41',
  'अर्जुन उवाच',
  'अधर्माभिभवात्कृष्ण प्रदुष्यन्ति कुलस्त्रियः ।
स्त्रीषु दुष्टासु वार्ष्णेय जायते वर्णसङ्करः ॥ १-४१ ॥',
  'adharmābhibhavāt kṛṣṇa praduṣyanti kula-striyaḥ
strīṣu duṣṭāsu vārṣṇeya jāyate varṇa-saṅkaraḥ',
  'When fear builds a long chain of what-ifs',
  'Arjuna said: When lawlessness overpowers a family, O Krishna, its women lose their protection and goodness; and when women are corrupted, O descendant of Vrishni, confusion of the social orders arises.',
  'ProjectPranava Editorial Translation',
  'Arjuna continues his case against fighting. He now follows the imagined results of war step by step, speaking in the language of the social thinking of his time.',
  'Grief rarely stops at one worry. It lines up the next fear, and the next, until a quiet mind is running from a disaster that has not happened.',
  'Grief rarely stops at one worry. It lines up the next fear, and the next, until a quiet mind is running from a disaster that has not happened.

Look at the shape of this verse. It does not describe the present. It describes a chain. First comes the collapse of dharma, then a loss of protection within the family, then confusion in society. Each link sounds reasonable when spoken aloud, yet every link is a forecast, and the first one, that the war must end in lawlessness, is a fear and not a fact.

A word of care is needed here. These words reflect the social outlook of Arjuna''s age, in which the family was the centre of order and its elders and women were seen as the guardians of that order. Many readers today would not state it in this way, and we need not pretend otherwise. What we should notice is the sentence that comes first: adharmabhibhavat, from the overpowering of adharma. The root cause named is lawlessness, and it belongs to those who let it spread. Responsibility is never placed on women. And the Gita itself will answer the narrower view later, when Krishna says that women, merchants and labourers, all who take refuge in him, reach the highest goal.

This is why the verse is valuable as psychology. A man who is shaking and whose bow is slipping from his hand begins to argue from society, from tradition and from the distant future. The arguments are borrowed from teachers he respects. They are not false in every part. But they are being called up for one purpose, which is to defend a decision that grief has already made. When we notice that the conclusion came before the reasoning, we have learned something about our own minds.

Think of the last time you lay awake with a worry. You probably did not worry about one thing. You worried about what it would lead to, and what that would lead to, until a small difficulty had become the end of everything. That is the mind of Arjuna in this verse, and it is also the mind of every person who has been afraid.

Krishna will not call these fears foolish. He will lift the conversation to a place where they can be examined calmly. He will ask what is truly lost when the body falls, what duty is, and what steady wisdom looks like. The seeker''s first task here is simple: when a chain of what-ifs begins, stop and ask which link was proved and which was only imagined.',
  '["Look at the shape of this verse. It does not describe the present. It describes a chain. First comes the collapse of dharma, then a loss of protection within the family, then confusion in society. Each link sounds reasonable when spoken aloud, yet every link is a forecast, and the first one, that the war must end in lawlessness, is a fear and not a fact.","A word of care is needed here. These words reflect the social outlook of Arjuna''s age, in which the family was the centre of order and its elders and women were seen as the guardians of that order. Many readers today would not state it in this way, and we need not pretend otherwise. What we should notice is the sentence that comes first: adharmabhibhavat, from the overpowering of adharma. The root cause named is lawlessness, and it belongs to those who let it spread. Responsibility is never placed on women. And the Gita itself will answer the narrower view later, when Krishna says that women, merchants and labourers, all who take refuge in him, reach the highest goal.","This is why the verse is valuable as psychology. A man who is shaking and whose bow is slipping from his hand begins to argue from society, from tradition and from the distant future. The arguments are borrowed from teachers he respects. They are not false in every part. But they are being called up for one purpose, which is to defend a decision that grief has already made. When we notice that the conclusion came before the reasoning, we have learned something about our own minds.","Think of the last time you lay awake with a worry. You probably did not worry about one thing. You worried about what it would lead to, and what that would lead to, until a small difficulty had become the end of everything. That is the mind of Arjuna in this verse, and it is also the mind of every person who has been afraid.","Krishna will not call these fears foolish. He will lift the conversation to a place where they can be examined calmly. He will ask what is truly lost when the body falls, what duty is, and what steady wisdom looks like. The seeker''s first task here is simple: when a chain of what-ifs begins, stop and ask which link was proved and which was only imagined."]'::jsonb,
  '[{"num":"First","sanskrit":"अधर्माभिभवात्कृष्ण","gist":"From the overpowering of dharma, O Krishna","words":[{"sanskrit":"अधर्म-अभिभवात्","transliteration":"adharma-abhibhavāt","meaning":"from the prevailing of unrighteousness"},{"sanskrit":"कृष्ण","transliteration":"kṛṣṇa","meaning":"O Krishna"}]},{"num":"Second","sanskrit":"प्रदुष्यन्ति कुलस्त्रियः","gist":"The women of the family become corrupted","words":[{"sanskrit":"प्रदुष्यन्ति","transliteration":"praduṣyanti","meaning":"become spoiled, lose their purity"},{"sanskrit":"कुल-स्त्रियः","transliteration":"kula-striyaḥ","meaning":"the women of the family"}]},{"num":"Third","sanskrit":"स्त्रीषु दुष्टासु वार्ष्णेय","gist":"When the women are corrupted, O Varshneya","words":[{"sanskrit":"स्त्रीषु","transliteration":"strīṣu","meaning":"among the women"},{"sanskrit":"दुष्टासु","transliteration":"duṣṭāsu","meaning":"having become corrupted"},{"sanskrit":"वार्ष्णेय","transliteration":"vārṣṇeya","meaning":"O descendant of Vrishni, Krishna"}]},{"num":"Fourth","sanskrit":"जायते वर्णसङ्करः","gist":"Confusion of the social orders arises","words":[{"sanskrit":"जायते","transliteration":"jāyate","meaning":"arises, is born"},{"sanskrit":"वर्ण-सङ्करः","transliteration":"varṇa-saṅkaraḥ","meaning":"mixing and confusion of the varnas"}]}]'::jsonb,
  '[{"word":"अधर्म-अभिभवात्","iast":"adharma-abhibhavāt","meaning":"from the prevailing of unrighteousness"},{"word":"कृष्ण","iast":"kṛṣṇa","meaning":"O Krishna"},{"word":"प्रदुष्यन्ति","iast":"praduṣyanti","meaning":"become spoiled, lose their purity"},{"word":"कुल-स्त्रियः","iast":"kula-striyaḥ","meaning":"the women of the family"},{"word":"स्त्रीषु","iast":"strīṣu","meaning":"among the women"},{"word":"दुष्टासु","iast":"duṣṭāsu","meaning":"having become corrupted"},{"word":"वार्ष्णेय","iast":"vārṣṇeya","meaning":"O descendant of Vrishni, Krishna"},{"word":"जायते","iast":"jāyate","meaning":"arises, is born"},{"word":"वर्ण-सङ्करः","iast":"varṇa-saṅkaraḥ","meaning":"mixing and confusion of the varnas"}]'::jsonb,
  '[{"label":"Work","title":"The restructuring rumour","body":"A rumour of layoffs starts a chain: my team goes, then my income, then my home. Write down what is actually known, then what is guessed. Act on the first list, and speak to someone about the second."},{"label":"Family","title":"Before the argument grows","body":"A small quarrel at home is already becoming a story about how this family is falling apart. Return to the single event, speak about only that, and let the larger story wait until you have rested."}]'::jsonb,
  'Pause. Which worry in your life is a chain of imagined links, and which link are you treating as certain?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 9.32","sanskrit":"स्त्रियो वैश्यास्तथा शूद्रास्तेऽपि यान्ति परां गतिम्","meaning":"Krishna says that women, merchants and labourers, all who take refuge in him, also reach the highest goal. Access to the divine is not limited by birth or station."},{"source":"Bhagavad Gita · 4.13","sanskrit":"चातुर्वर्ण्यं मया सृष्टं गुणकर्मविभागशः","meaning":"The fourfold order is described as based on qualities and action. The Gita points us to conduct and temperament and not to a closed claim of birth."},{"source":"Bhagavad Gita · 5.18","sanskrit":"विद्याविनयसम्पन्ने ब्राह्मणे गवि हस्तिनि","meaning":"The wise see with an equal eye the learned and humble person, the cow, the elephant, the dog and the outcaste. The vision of wisdom does not rank beings by label."}]'::jsonb,
  '[{"question":"Does this verse say that women cause social disorder?","answer":"No. The verse begins with adharma, the overpowering of dharma, as the cause. Arjuna speaks in the social framework of his age, and his words are an expression of fear and not a teaching of the Gita. Later chapters, such as 9.32, affirm that women have equal access to the highest goal."},{"question":"What does varna-sankara mean here?","answer":"It means a mixing or confusion of the social orders. In Arjuna''s worry it stands for the breakdown of the settled roles that held society together. It is one of the fears he lists, and Krishna does not accept it as a reason to abandon duty."},{"question":"What should a seeker learn from this verse?","answer":"Learn to spot a fear chain. Each step may seem sensible, but the whole structure rests on the first assumption, which has not been proved. The Gita invites us to examine that assumption calmly before we let it decide our actions."}]'::jsonb,
  '{"label":"← Gita 1.40","href":"/bhagavad-gita/chapter-1/sloka-40"}'::jsonb,
  '{"label":"Gita 1.42 →","href":"/bhagavad-gita/chapter-1/sloka-42"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the Gita''s wider vision of who may attain the goal (Gita 9.32)","href":"/bhagavad-gita/chapter-9/sloka-32"},{"label":"the vision of equality (Gita 5.18)","href":"/bhagavad-gita/chapter-5/sloka-18"}]'::jsonb,
  ARRAY['bhagavad gita 1.41', 'adharmabhibhavat krishna meaning']::text[],
  861,
  'Bhagavad Gita 1.41 Meaning: Fear and the Chain of Consequences | Project Pranava',
  'Bhagavad Gita 1.41 with Sanskrit, word meanings and an honest reading of Arjuna''s fear-driven reasoning about social disorder, and why Krishna will answer it.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.42 (sloka-42)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  42,
  'BG 1.42',
  'sloka-42',
  '/bhagavad-gita/chapter-1/sloka-42',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 42',
  'अर्जुन उवाच',
  'सङ्करो नरकायैव कुलघ्नानां कुलस्य च ।
पतन्ति पितरो ह्येषां लुप्तपिण्डोदकक्रियाः ॥ १-४२ ॥',
  'saṅkaro narakāyaiva kula-ghnānāṃ kulasya ca
patanti pitaro hy eṣāṃ lupta-piṇḍodaka-kriyāḥ',
  'The ancestors who are waiting at the table',
  'Arjuna said: Such confusion leads only to hell, both for the destroyers of the family and for the family itself. Their ancestors also fall, deprived of the offerings of rice-balls and water.',
  'ProjectPranava Editorial Translation',
  'Arjuna extends his argument backward in time. After describing the confusion of society, he now speaks about the family''s ancestors and the duty of remembering them.',
  'Arjuna''s love reaches in two directions. He grieves for those who stand before him, and he fears for those who came before him.',
  'Arjuna''s love reaches in two directions. He grieves for those who stand before him, and he fears for those who came before him.

There is real tenderness inside this verse. Arjuna is thinking about people who are no longer alive: grandparents, great-grandparents, the long line from which he came. In the world he knew, the living kept a quiet bond with them through shraddha, the offering of rice-balls and water, given with remembrance and thanks. To Arjuna, to break the family is to break that bond, and so the ancestors would fall, left without the offering that sustained the relationship.

We need not accept every detail of his picture to feel what lies beneath it. Gratitude. A person born into a family has received a language, a name, a faith, a way of cooking and a way of grieving, all handed down through many hands. Arjuna feels that to wreck a family is to be ungrateful to every person who gave it to him. That feeling is worth respecting.

But look at how the feeling is being used. He began with fear for his family. Then society. Now the dead. Each new circle adds weight to the same refusal. A mind in sorrow keeps looking for more reasons to hold the position it has already taken, and it is willing to call on the ancestors as witnesses. Notice too the hardness of the words narakaya eva, only to hell. Grief does not speak in measured tones.

The Gita does not dismiss gratitude. It deepens it. Later Krishna tells Arjuna that the sacrifice of knowledge is greater than any sacrifice of material offerings, and that the heart which offers even a leaf, a flower or water with love is received. The question for the seeker is what our remembrance of our elders actually looks like. It can be a ritual performed at the right time. It can also be the way we live, whether we honour in our conduct what they struggled to build.

For a modern reader, the verse suggests a gentle test. Which of my choices would those who raised me be proud of? And which of my fears am I dressing up as loyalty to them? Honest answers to both are the beginning of dharma that is lived and not merely defended.',
  '["There is real tenderness inside this verse. Arjuna is thinking about people who are no longer alive: grandparents, great-grandparents, the long line from which he came. In the world he knew, the living kept a quiet bond with them through shraddha, the offering of rice-balls and water, given with remembrance and thanks. To Arjuna, to break the family is to break that bond, and so the ancestors would fall, left without the offering that sustained the relationship.","We need not accept every detail of his picture to feel what lies beneath it. Gratitude. A person born into a family has received a language, a name, a faith, a way of cooking and a way of grieving, all handed down through many hands. Arjuna feels that to wreck a family is to be ungrateful to every person who gave it to him. That feeling is worth respecting.","But look at how the feeling is being used. He began with fear for his family. Then society. Now the dead. Each new circle adds weight to the same refusal. A mind in sorrow keeps looking for more reasons to hold the position it has already taken, and it is willing to call on the ancestors as witnesses. Notice too the hardness of the words narakaya eva, only to hell. Grief does not speak in measured tones.","The Gita does not dismiss gratitude. It deepens it. Later Krishna tells Arjuna that the sacrifice of knowledge is greater than any sacrifice of material offerings, and that the heart which offers even a leaf, a flower or water with love is received. The question for the seeker is what our remembrance of our elders actually looks like. It can be a ritual performed at the right time. It can also be the way we live, whether we honour in our conduct what they struggled to build.","For a modern reader, the verse suggests a gentle test. Which of my choices would those who raised me be proud of? And which of my fears am I dressing up as loyalty to them? Honest answers to both are the beginning of dharma that is lived and not merely defended."]'::jsonb,
  '[{"num":"First","sanskrit":"सङ्करो नरकायैव","gist":"This confusion leads only to hell","words":[{"sanskrit":"सङ्करः","transliteration":"saṅkaraḥ","meaning":"confusion, mixing"},{"sanskrit":"नरकाय","transliteration":"narakāya","meaning":"to a state of suffering, to hell"},{"sanskrit":"एव","transliteration":"eva","meaning":"indeed, only"}]},{"num":"Second","sanskrit":"कुलघ्नानां कुलस्य च","gist":"For the destroyers of the family and for the family","words":[{"sanskrit":"कुल-घ्नानाम्","transliteration":"kula-ghnānām","meaning":"of those who destroy the family"},{"sanskrit":"कुलस्य","transliteration":"kulasya","meaning":"of the family"},{"sanskrit":"च","transliteration":"ca","meaning":"and"}]},{"num":"Third","sanskrit":"पतन्ति पितरो ह्येषाम्","gist":"Their ancestors fall","words":[{"sanskrit":"पतन्ति","transliteration":"patanti","meaning":"fall"},{"sanskrit":"पितरः","transliteration":"pitaraḥ","meaning":"ancestors, forefathers"},{"sanskrit":"हि","transliteration":"hi","meaning":"indeed"},{"sanskrit":"एषाम्","transliteration":"eṣām","meaning":"of these"}]},{"num":"Fourth","sanskrit":"लुप्तपिण्डोदकक्रियाः","gist":"Their rites of rice-ball and water offerings lapsed","words":[{"sanskrit":"लुप्त","transliteration":"lupta","meaning":"lost, discontinued"},{"sanskrit":"पिण्ड","transliteration":"piṇḍa","meaning":"balls of cooked rice offered in rites"},{"sanskrit":"उदक","transliteration":"udaka","meaning":"water"},{"sanskrit":"क्रियाः","transliteration":"kriyāḥ","meaning":"rites, acts of offering"}]}]'::jsonb,
  '[{"word":"सङ्करः","iast":"saṅkaraḥ","meaning":"confusion, mixing"},{"word":"नरकाय","iast":"narakāya","meaning":"to a state of suffering, to hell"},{"word":"एव","iast":"eva","meaning":"indeed, only"},{"word":"कुल-घ्नानाम्","iast":"kula-ghnānām","meaning":"of those who destroy the family"},{"word":"कुलस्य","iast":"kulasya","meaning":"of the family"},{"word":"च","iast":"ca","meaning":"and"},{"word":"पतन्ति","iast":"patanti","meaning":"fall"},{"word":"पितरः","iast":"pitaraḥ","meaning":"ancestors, forefathers"},{"word":"हि","iast":"hi","meaning":"indeed"},{"word":"एषाम्","iast":"eṣām","meaning":"of these"},{"word":"लुप्त","iast":"lupta","meaning":"lost, discontinued"},{"word":"पिण्ड","iast":"piṇḍa","meaning":"balls of cooked rice offered in rites"},{"word":"उदक","iast":"udaka","meaning":"water"},{"word":"क्रियाः","iast":"kriyāḥ","meaning":"rites, acts of offering"}]'::jsonb,
  '[{"label":"Family","title":"Remembering a grandparent","body":"Light a lamp or sit quietly on a grandparent''s remembrance day. Then do one thing they would have valued, such as visiting an elderly neighbour or finishing a task they began. Gratitude is complete when it becomes action."},{"label":"Life","title":"Fear dressed as loyalty","body":"You refuse a change in your career saying the family would not approve, but you have not asked them. Ask first. Sometimes the fear belongs to us alone, and borrowing an elder''s voice only hides it."}]'::jsonb,
  'Pause. How do you honour those who came before you, in rituals, in conduct, or both?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Taittiriya Upanishad · 1.11","sanskrit":"मातृदेवो भव । पितृदेवो भव","meaning":"Let your mother be as a god to you, let your father be as a god to you. The Upanishad places reverence for parents at the base of a spiritual life."},{"source":"Bhagavad Gita · 9.25","sanskrit":"यान्ति देवव्रता देवान्पितॄन्यान्ति पितृव्रताः","meaning":"Worshippers of the gods go to the gods, and worshippers of the ancestors go to the ancestors. Krishna places the remembrance of ancestors inside the wider path."},{"source":"Bhagavad Gita · 4.33","sanskrit":"श्रेयान्द्रव्यमयाद्यज्ञाज्ज्ञानयज्ञः परन्तप","meaning":"The sacrifice of knowledge is better than a sacrifice of material things. Inner understanding gives the deeper fulfilment to any outward rite."}]'::jsonb,
  '[{"question":"What are pinda and udaka offerings?","answer":"They are the offerings of cooked rice-balls and water made to the ancestors in shraddha rites, traditionally on remembrance days. They express gratitude and keep the bond with those who have passed. Families follow the practice in different ways across India."},{"question":"Why does Arjuna bring up the ancestors?","answer":"His argument now reaches back in time. If the family collapses, he fears the chain of remembrance breaks too. The thought is rooted in love and gratitude, but he is also adding reasons to support a decision his sorrow has already made."},{"question":"How does the Gita see ancestral duty?","answer":"The Gita does not reject it. Krishna places such rites inside a larger view in which knowledge and selfless action are the highest offering. Honouring our elders is complete when it shapes the way we live and not only the rituals we perform."}]'::jsonb,
  '{"label":"← Gita 1.41","href":"/bhagavad-gita/chapter-1/sloka-41"}'::jsonb,
  '{"label":"Gita 1.43 →","href":"/bhagavad-gita/chapter-1/sloka-43"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"offering with a loving heart (Gita 9.26)","href":"/bhagavad-gita/chapter-9/sloka-26"},{"label":"the sacrifice of knowledge (Gita 4.33)","href":"/bhagavad-gita/chapter-4/sloka-33"}]'::jsonb,
  ARRAY['bhagavad gita 1.42', 'sankaro narakayaiva meaning']::text[],
  787,
  'Bhagavad Gita 1.42 Meaning: Ancestors and Inherited Duty | Project Pranava',
  'Bhagavad Gita 1.42 with Sanskrit and word meanings. Arjuna''s worry for ancestors and rites, and the Gita''s deeper idea of gratitude beyond ritual.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.43 (sloka-43)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  43,
  'BG 1.43',
  'sloka-43',
  '/bhagavad-gita/chapter-1/sloka-43',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 43',
  'अर्जुन उवाच',
  'दोषैरेतैः कुलघ्नानां वर्णसङ्करकारकैः ।
उत्साद्यन्ते जातिधर्माः कुलधर्माश्च शाश्वताः ॥ १-४३ ॥',
  'doṣair etaiḥ kula-ghnānāṃ varṇa-saṅkara-kārakaiḥ
utsādyante jāti-dharmāḥ kula-dharmāś ca śāśvatāḥ',
  'What is truly eternal in what we inherit?',
  'Arjuna said: By these faults of the destroyers of the family, which cause confusion of the social orders, the age-old duties of the community and the traditions of the family are uprooted.',
  'ProjectPranava Editorial Translation',
  'Arjuna sums up his earlier fears. He now names what he thinks will be lost in the end: the duties and customs that have been carried by communities and families for generations.',
  'Arjuna is afraid of losing what has lasted for ages. He is right to value it, and he has not yet asked what in his own life lasts longer than any custom.',
  'Arjuna is afraid of losing what has lasted for ages. He is right to value it, and he has not yet asked what in his own life lasts longer than any custom.

This verse completes a small essay. Over the last few verses, Arjuna has moved from the family to the ancestors to society. Now he arrives at the thing he is really protecting: the jati-dharmas and kula-dharmas, the duties of the community and the customs of the family, which he calls shashvata, long-standing.

It is easy to hear only the social rules in these words. But think about what traditions actually do. They hold the lessons of generations in a form that can be passed on without a lecture. A family that sits together to eat, a community that gathers for a festival, a custom of caring for the elderly: these are ways of keeping people attached to something larger than themselves. When a tradition is lost, a quiet kind of knowledge is lost with it. Arjuna''s worry has a real basis.

Now see the word he has chosen: shashvata. Eternal, enduring. He applies it to the customs of a family. Hold that word for a moment, because the Gita is about to use it differently. In the second chapter Krishna will say of the self that it is unborn, constant and eternal, shashvata and ancient, and not slain when the body is slain. Arjuna is grieving the loss of what he thinks is lasting. Krishna will show him what is lasting in a far deeper sense.

This does not make traditions worthless. It places them. They are valuable as vessels, as paths that help people live well and remember what matters. But the vessel is not the water. Where a custom helps us live with truthfulness and care, it deserves protection. Where it is clung to out of fear, the same custom becomes a reason for avoiding the very duty in front of us.

Ask yourself, as a seeker, which of your inherited customs carry living wisdom, and which you keep out of habit. Both can be honoured. But only the first will give you strength on the day when your world shakes, as Arjuna''s is shaking now.',
  '["This verse completes a small essay. Over the last few verses, Arjuna has moved from the family to the ancestors to society. Now he arrives at the thing he is really protecting: the jati-dharmas and kula-dharmas, the duties of the community and the customs of the family, which he calls shashvata, long-standing.","It is easy to hear only the social rules in these words. But think about what traditions actually do. They hold the lessons of generations in a form that can be passed on without a lecture. A family that sits together to eat, a community that gathers for a festival, a custom of caring for the elderly: these are ways of keeping people attached to something larger than themselves. When a tradition is lost, a quiet kind of knowledge is lost with it. Arjuna''s worry has a real basis.","Now see the word he has chosen: shashvata. Eternal, enduring. He applies it to the customs of a family. Hold that word for a moment, because the Gita is about to use it differently. In the second chapter Krishna will say of the self that it is unborn, constant and eternal, shashvata and ancient, and not slain when the body is slain. Arjuna is grieving the loss of what he thinks is lasting. Krishna will show him what is lasting in a far deeper sense.","This does not make traditions worthless. It places them. They are valuable as vessels, as paths that help people live well and remember what matters. But the vessel is not the water. Where a custom helps us live with truthfulness and care, it deserves protection. Where it is clung to out of fear, the same custom becomes a reason for avoiding the very duty in front of us.","Ask yourself, as a seeker, which of your inherited customs carry living wisdom, and which you keep out of habit. Both can be honoured. But only the first will give you strength on the day when your world shakes, as Arjuna''s is shaking now."]'::jsonb,
  '[{"num":"First","sanskrit":"दोषैरेतैः कुलघ्नानाम्","gist":"By these faults of the family-destroyers","words":[{"sanskrit":"दोषैः","transliteration":"doṣaiḥ","meaning":"by faults, by wrongdoings"},{"sanskrit":"एतैः","transliteration":"etaiḥ","meaning":"by these"},{"sanskrit":"कुल-घ्नानाम्","transliteration":"kula-ghnānām","meaning":"of those who destroy the family"}]},{"num":"Second","sanskrit":"वर्णसङ्करकारकैः","gist":"Which cause confusion of the social orders","words":[{"sanskrit":"वर्ण-सङ्कर-कारकैः","transliteration":"varṇa-saṅkara-kārakaiḥ","meaning":"causing mixing and confusion of the varnas"}]},{"num":"Third","sanskrit":"उत्साद्यन्ते जातिधर्माः","gist":"The duties of the community are uprooted","words":[{"sanskrit":"उत्साद्यन्ते","transliteration":"utsādyante","meaning":"are uprooted, are destroyed"},{"sanskrit":"जाति-धर्माः","transliteration":"jāti-dharmāḥ","meaning":"duties and customs of the community"}]},{"num":"Fourth","sanskrit":"कुलधर्माश्च शाश्वताः","gist":"And the age-old family traditions","words":[{"sanskrit":"कुल-धर्माः","transliteration":"kula-dharmāḥ","meaning":"family duties and traditions"},{"sanskrit":"च","transliteration":"ca","meaning":"and"},{"sanskrit":"शाश्वताः","transliteration":"śāśvatāḥ","meaning":"long-standing, lasting"}]}]'::jsonb,
  '[{"word":"दोषैः","iast":"doṣaiḥ","meaning":"by faults, by wrongdoings"},{"word":"एतैः","iast":"etaiḥ","meaning":"by these"},{"word":"कुल-घ्नानाम्","iast":"kula-ghnānām","meaning":"of those who destroy the family"},{"word":"वर्ण-सङ्कर-कारकैः","iast":"varṇa-saṅkara-kārakaiḥ","meaning":"causing mixing and confusion of the varnas"},{"word":"उत्साद्यन्ते","iast":"utsādyante","meaning":"are uprooted, are destroyed"},{"word":"जाति-धर्माः","iast":"jāti-dharmāḥ","meaning":"duties and customs of the community"},{"word":"कुल-धर्माः","iast":"kula-dharmāḥ","meaning":"family duties and traditions"},{"word":"च","iast":"ca","meaning":"and"},{"word":"शाश्वताः","iast":"śāśvatāḥ","meaning":"long-standing, lasting"}]'::jsonb,
  '[{"label":"Tradition","title":"A festival in a busy year","body":"You are too busy for the family festival this year. Before you drop it, ask what it gives: closeness, memory, a pause. If those matter, keep a smaller version of it and let the form change while the purpose survives."},{"label":"Work","title":"The way it has always been done","body":"Your team follows a procedure no one can explain. Before you remove it or defend it, find out why it began. Some old habits hold hidden safeguards, and others only hold dust. Examine, then decide."}]'::jsonb,
  'Pause. Which tradition in your life carries real wisdom for you, and which do you follow only by habit?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.20","sanskrit":"अजो नित्यः शाश्वतोऽयं पुराणो","meaning":"Krishna says that the self is unborn, constant, eternal and ancient. What is truly shashvata is not a custom of the body or society but the self within."},{"source":"Bhagavad Gita · 4.7","sanskrit":"यदा यदा हि धर्मस्य ग्लानिर्भवति भारत","meaning":"Whenever dharma declines, Krishna says, he manifests himself. The Gita assures us that the order of righteousness is protected from above and not only by human effort."},{"source":"Bhagavad Gita · 3.35","sanskrit":"श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात्","meaning":"One''s own duty, even if imperfect, is better than another''s duty done well. Each person must find the path that suits his or her own nature."}]'::jsonb,
  '[{"question":"What are jati-dharma and kula-dharma?","answer":"Jati-dharma means the customs and duties of a community, and kula-dharma means those of a family. Arjuna fears that these shared ways of living, passed down over many generations, will be lost if the war destroys the families that carry them."},{"question":"Why does Arjuna use the word shashvata?","answer":"He calls family traditions shashvata, meaning age-old or lasting, because they have been handed down for generations. The Gita will later teach what is truly shashvata, namely the self, and so Arjuna''s own word prepares the ground for Krishna''s answer."},{"question":"Does the Gita ask us to give up our traditions?","answer":"No. It asks us to understand them. Traditions that carry truthfulness, care and discipline are worth keeping. The Gita only warns us against using a custom as an excuse to avoid an honest duty, which is how Arjuna is using it at this moment."}]'::jsonb,
  '{"label":"← Gita 1.42","href":"/bhagavad-gita/chapter-1/sloka-42"}'::jsonb,
  '{"label":"Gita 1.44 →","href":"/bhagavad-gita/chapter-1/sloka-44"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the self that is truly eternal (Gita 2.20)","href":"/bhagavad-gita/chapter-2/sloka-20"},{"label":"the nature of one''s own duty (Gita 3.35)","href":"/bhagavad-gita/chapter-3/sloka-35"}]'::jsonb,
  ARRAY['bhagavad gita 1.43', 'doshair etaih kulaghnanam meaning']::text[],
  791,
  'Bhagavad Gita 1.43 Meaning: Family and Community Traditions | Project Pranava',
  'Bhagavad Gita 1.43 with Sanskrit, word meanings and what Arjuna fears losing, the traditions of family and community, and what Krishna calls truly lasting.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.44 (sloka-44)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  44,
  'BG 1.44',
  'sloka-44',
  '/bhagavad-gita/chapter-1/sloka-44',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 44',
  'अर्जुन उवाच',
  'उत्सन्नकुलधर्माणां मनुष्याणां जनार्दन ।
नरके नियतं वासो भवतीत्यनुशुश्रुम ॥ १-४४ ॥',
  'utsanna-kula-dharmāṇāṃ manuṣyāṇāṃ janārdana
narake niyataṃ vāso bhavatīty anuśuśruma',
  '''So we have heard'': the weight of borrowed fear',
  'Arjuna said: O Janardana, for people whose family traditions have been destroyed, a long dwelling in hell is certain. So we have heard.',
  'ProjectPranava Editorial Translation',
  'Arjuna reaches the end of his long argument about the family. He closes it with the gravest consequence he can imagine, and he cites teaching handed down by others in support.',
  'Arjuna ends with a warning, and then he tells us where it came from: we have heard. A fear that has only been heard cannot give a man peace.',
  'Arjuna ends with a warning, and then he tells us where it came from: we have heard. A fear that has only been heard cannot give a man peace.

Read the last word of this verse slowly: anushushruma, we have heard, again and again. It is a small phrase, and it quietly changes the status of everything Arjuna has said so far. He is not claiming that he has seen this outcome, or that he has understood it by his own insight. He is passing on what teachers and elders have told him about the fate of families that lose their traditions.

There is nothing wrong with learning from what we hear. Most of what any of us knows comes from others. The difficulty is that heard knowledge can be carried with great confidence while remaining untested. The word niyatam, certain, shows this. Arjuna uses a word of certainty about something that no one in the room has experienced. Fear that comes from hearing tends to be absolute, because it has never met the corrections of real life.

The Gita will return to exactly this point. In the second chapter Krishna says that when Arjuna''s intelligence crosses the thicket of delusion, he will become indifferent to what has been heard and what is yet to be heard. The meaning is not that teachings are useless. It is that the seeker must move from receiving words to realising their truth, from the borrowed to the known. Until that happens, even a good teaching can become a weight on the mind.

We can see the same pattern in our own days. A person is told that a certain path will certainly end in failure, and carries that sentence for years. Someone is told that a certain choice will bring ruin, and the words settle into the mind as if they were a law. Rarely do we ask who said it, on what basis, and whether it applies to us.

Let this verse become a habit of enquiry. Whenever a heavy certainty rises in the mind, ask: do I know this, or have I only heard it? If it has only been heard, hold it lightly until it is tested by understanding. That habit is the beginning of the knowledge the Gita offers.',
  '["Read the last word of this verse slowly: anushushruma, we have heard, again and again. It is a small phrase, and it quietly changes the status of everything Arjuna has said so far. He is not claiming that he has seen this outcome, or that he has understood it by his own insight. He is passing on what teachers and elders have told him about the fate of families that lose their traditions.","There is nothing wrong with learning from what we hear. Most of what any of us knows comes from others. The difficulty is that heard knowledge can be carried with great confidence while remaining untested. The word niyatam, certain, shows this. Arjuna uses a word of certainty about something that no one in the room has experienced. Fear that comes from hearing tends to be absolute, because it has never met the corrections of real life.","The Gita will return to exactly this point. In the second chapter Krishna says that when Arjuna''s intelligence crosses the thicket of delusion, he will become indifferent to what has been heard and what is yet to be heard. The meaning is not that teachings are useless. It is that the seeker must move from receiving words to realising their truth, from the borrowed to the known. Until that happens, even a good teaching can become a weight on the mind.","We can see the same pattern in our own days. A person is told that a certain path will certainly end in failure, and carries that sentence for years. Someone is told that a certain choice will bring ruin, and the words settle into the mind as if they were a law. Rarely do we ask who said it, on what basis, and whether it applies to us.","Let this verse become a habit of enquiry. Whenever a heavy certainty rises in the mind, ask: do I know this, or have I only heard it? If it has only been heard, hold it lightly until it is tested by understanding. That habit is the beginning of the knowledge the Gita offers."]'::jsonb,
  '[{"num":"First","sanskrit":"उत्सन्नकुलधर्माणाम्","gist":"Of those whose family duties are destroyed","words":[{"sanskrit":"उत्सन्न","transliteration":"utsanna","meaning":"destroyed, lost"},{"sanskrit":"कुल-धर्माणाम्","transliteration":"kula-dharmāṇām","meaning":"whose family traditions"}]},{"num":"Second","sanskrit":"मनुष्याणां जनार्दन","gist":"Of such human beings, O Janardana","words":[{"sanskrit":"मनुष्याणाम्","transliteration":"manuṣyāṇām","meaning":"of human beings"},{"sanskrit":"जनार्दन","transliteration":"janārdana","meaning":"O Janardana, Krishna"}]},{"num":"Third","sanskrit":"नरके नियतं वासः","gist":"A fixed dwelling in hell","words":[{"sanskrit":"नरके","transliteration":"narake","meaning":"in hell, in a state of suffering"},{"sanskrit":"नियतम्","transliteration":"niyatam","meaning":"certainly, for a fixed period"},{"sanskrit":"वासः","transliteration":"vāsaḥ","meaning":"dwelling"}]},{"num":"Fourth","sanskrit":"भवतीत्यनुशुश्रुम","gist":"So it happens, thus we have heard","words":[{"sanskrit":"भवति","transliteration":"bhavati","meaning":"happens, comes about"},{"sanskrit":"इति","transliteration":"iti","meaning":"thus"},{"sanskrit":"अनुशुश्रुम","transliteration":"anuśuśruma","meaning":"we have heard again and again"}]}]'::jsonb,
  '[{"word":"उत्सन्न","iast":"utsanna","meaning":"destroyed, lost"},{"word":"कुल-धर्माणाम्","iast":"kula-dharmāṇām","meaning":"whose family traditions"},{"word":"मनुष्याणाम्","iast":"manuṣyāṇām","meaning":"of human beings"},{"word":"जनार्दन","iast":"janārdana","meaning":"O Janardana, Krishna"},{"word":"नरके","iast":"narake","meaning":"in hell, in a state of suffering"},{"word":"नियतम्","iast":"niyatam","meaning":"certainly, for a fixed period"},{"word":"वासः","iast":"vāsaḥ","meaning":"dwelling"},{"word":"भवति","iast":"bhavati","meaning":"happens, comes about"},{"word":"इति","iast":"iti","meaning":"thus"},{"word":"अनुशुश्रुम","iast":"anuśuśruma","meaning":"we have heard again and again"}]'::jsonb,
  '[{"label":"Career","title":"The sentence you were told","body":"Someone once said that people from your background rarely succeed in this field. Ask where the claim came from, how many cases it was based on, and what the people who did succeed did differently."},{"label":"Health","title":"Frightening forwards","body":"A message circulates in your family with alarming claims about a food. Before sharing it, find the source and check it against a trusted expert. Borrowed fear spreads fast, and checking it takes only a few minutes."}]'::jsonb,
  'Pause. Which heavy certainty in your mind began as something you only heard from others?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.52","sanskrit":"तदा गन्तासि निर्वेदं श्रोतव्यस्य श्रुतस्य च","meaning":"When the intellect crosses the thicket of delusion, one becomes indifferent to what has been heard and what is yet to be heard. Real knowing goes beyond mere hearing."},{"source":"Bhagavad Gita · 4.38","sanskrit":"न हि ज्ञानेन सदृशं पवित्रमिह विद्यते","meaning":"There is nothing here as purifying as knowledge. The Gita asks us to prize direct understanding above second-hand belief."},{"source":"Bhagavad Gita · 16.21","sanskrit":"काम: क्रोधस्तथा लोभस्तस्मादेतत्त्रयं त्यजेत्","meaning":"Desire, anger and greed are called the three gates to self-destruction, so they should be given up. The Gita locates the real source of suffering in the mind''s own habits."}]'::jsonb,
  '[{"question":"What does anushushruma mean?","answer":"It means ''we have heard repeatedly'', and it points to knowledge handed down by oral teaching. By using it, Arjuna admits that his claim about hell comes from tradition and not from his own experience, which is an important clue to the nature of his fear."},{"question":"Is the Gita denying that such teachings exist?","answer":"The Gita does not argue about this point here. Its concern is with how Arjuna is using them. He is using heard teachings to justify putting down his duty, and Krishna will lead him toward a clearer knowledge that is not driven by fear."},{"question":"How can I tell borrowed fear from real knowledge?","answer":"Ask three questions: who told me this, what is the evidence, and have I tested it in my own life? If you cannot answer, treat the fear as a question and not as a verdict. The Gita calls this movement from hearsay to understanding the path of knowledge."}]'::jsonb,
  '{"label":"← Gita 1.43","href":"/bhagavad-gita/chapter-1/sloka-43"}'::jsonb,
  '{"label":"Gita 1.45 →","href":"/bhagavad-gita/chapter-1/sloka-45"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"beyond what has been heard (Gita 2.52)","href":"/bhagavad-gita/chapter-2/sloka-52"},{"label":"the purity of knowledge (Gita 4.38)","href":"/bhagavad-gita/chapter-4/sloka-38"}]'::jsonb,
  ARRAY['bhagavad gita 1.44', 'utsanna kula dharmanam meaning']::text[],
  788,
  'Bhagavad Gita 1.44 Meaning: We Have Heard, Fear Without Knowing | Project Pranava',
  'Bhagavad Gita 1.44 with Sanskrit and word meanings. Why Arjuna''s ''we have heard'' shows borrowed fear and how the Gita moves us from hearsay to knowing.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.45 (sloka-45)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  45,
  'BG 1.45',
  'sloka-45',
  '/bhagavad-gita/chapter-1/sloka-45',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 45',
  'अर्जुन उवाच',
  'अहो बत महत्पापं कर्तुं व्यवसिता वयम् ।
यद्राज्यसुखलोभेन हन्तुं स्वजनमुद्यताः ॥ १-४५ ॥',
  'aho bata mahat pāpaṃ kartuṃ vyavasitā vayam
yad rājya-sukha-lobhena hantuṃ svajanam udyatāḥ',
  'When grief turns its judgement against yourself',
  'Arjuna said: Alas, what a great sin we have resolved to commit, that out of greed for the pleasures of kingship we are ready to kill our own kinsmen!',
  'ProjectPranava Editorial Translation',
  'After his long reasoning about family and society, Arjuna turns on himself and his brothers. He calls their determination to fight a sin driven by greed.',
  'Sorrow is hard enough. It becomes heavier when it starts to judge us, and it usually judges us for the wrong thing.',
  'Sorrow is hard enough. It becomes heavier when it starts to judge us, and it usually judges us for the wrong thing.

The cry aho bata, alas, is the most personal sound in the whole chapter. Until now Arjuna has built his case outwardly, pointing to family, ancestors and society. Here the argument turns inward, and he accuses himself. He calls the resolve to fight a mahat papa, a great sin, and names greed for the pleasures of kingship as its cause.

A careful reader will stop at this. Only a few verses ago, Arjuna said he wanted no victory, no kingdom and no pleasure. Now he says that he and his brothers are acting from greed for the pleasures of a kingdom. These two statements cannot both be a full description of him. The truth is that grief has put him in a state where every motive looks guilty. And the history is clear to those who know it: the Pandavas had been cheated of their share, endured thirteen years of exile, and, through Krishna''s own peace mission, asked for no more than five villages before the war began. The Kauravas refused. This was not a war chosen out of greed.

Here we find a lesson that applies to every conscientious person. A sensitive conscience is a gift. But a conscience in distress does not always judge accurately. It can accuse us of the wrong fault, or of a fault we do not have, or magnify a real one beyond its true weight. The result is not wisdom but paralysis. We stop acting because we feel unworthy to act.

The Gita does not ask Arjuna to feel less. It asks him to see more clearly. In the next chapter Krishna will teach him to ask three things of any action: what is the duty here, what is my intention, and am I attached to the fruit? Greed is a matter of intention, and only an honest look inside can find it. Self-reproach cannot do that work, because it is too loud to listen.

So when guilt rises in you, give it a fair hearing and no more than that. Ask what exactly you did, and what you meant. If there is a true fault, correct it. If there is none, put the burden down. In both cases you will be able to act again, which is what the Gita wants for each of us.',
  '["The cry aho bata, alas, is the most personal sound in the whole chapter. Until now Arjuna has built his case outwardly, pointing to family, ancestors and society. Here the argument turns inward, and he accuses himself. He calls the resolve to fight a mahat papa, a great sin, and names greed for the pleasures of kingship as its cause.","A careful reader will stop at this. Only a few verses ago, Arjuna said he wanted no victory, no kingdom and no pleasure. Now he says that he and his brothers are acting from greed for the pleasures of a kingdom. These two statements cannot both be a full description of him. The truth is that grief has put him in a state where every motive looks guilty. And the history is clear to those who know it: the Pandavas had been cheated of their share, endured thirteen years of exile, and, through Krishna''s own peace mission, asked for no more than five villages before the war began. The Kauravas refused. This was not a war chosen out of greed.","Here we find a lesson that applies to every conscientious person. A sensitive conscience is a gift. But a conscience in distress does not always judge accurately. It can accuse us of the wrong fault, or of a fault we do not have, or magnify a real one beyond its true weight. The result is not wisdom but paralysis. We stop acting because we feel unworthy to act.","The Gita does not ask Arjuna to feel less. It asks him to see more clearly. In the next chapter Krishna will teach him to ask three things of any action: what is the duty here, what is my intention, and am I attached to the fruit? Greed is a matter of intention, and only an honest look inside can find it. Self-reproach cannot do that work, because it is too loud to listen.","So when guilt rises in you, give it a fair hearing and no more than that. Ask what exactly you did, and what you meant. If there is a true fault, correct it. If there is none, put the burden down. In both cases you will be able to act again, which is what the Gita wants for each of us."]'::jsonb,
  '[{"num":"First","sanskrit":"अहो बत महत्पापम्","gist":"Alas, a great sin","words":[{"sanskrit":"अहो","transliteration":"aho","meaning":"oh"},{"sanskrit":"बत","transliteration":"bata","meaning":"alas, how sad"},{"sanskrit":"महत्","transliteration":"mahat","meaning":"great"},{"sanskrit":"पापम्","transliteration":"pāpam","meaning":"sin, wrong"}]},{"num":"Second","sanskrit":"कर्तुं व्यवसिता वयम्","gist":"We have resolved to commit","words":[{"sanskrit":"कर्तुम्","transliteration":"kartum","meaning":"to do"},{"sanskrit":"व्यवसिताः","transliteration":"vyavasitāḥ","meaning":"determined, resolved"},{"sanskrit":"वयम्","transliteration":"vayam","meaning":"we"}]},{"num":"Third","sanskrit":"यद्राज्यसुखलोभेन","gist":"That, out of greed for the pleasures of a kingdom","words":[{"sanskrit":"यत्","transliteration":"yat","meaning":"that, because"},{"sanskrit":"राज्य-सुख","transliteration":"rājya-sukha","meaning":"the enjoyment of kingship"},{"sanskrit":"लोभेन","transliteration":"lobhena","meaning":"through greed"}]},{"num":"Fourth","sanskrit":"हन्तुं स्वजनमुद्यताः","gist":"We are ready to kill our own people","words":[{"sanskrit":"हन्तुम्","transliteration":"hantum","meaning":"to kill"},{"sanskrit":"स्वजनम्","transliteration":"svajanam","meaning":"one''s own kinsmen"},{"sanskrit":"उद्यताः","transliteration":"udyatāḥ","meaning":"prepared, risen up"}]}]'::jsonb,
  '[{"word":"अहो","iast":"aho","meaning":"oh"},{"word":"बत","iast":"bata","meaning":"alas, how sad"},{"word":"महत्","iast":"mahat","meaning":"great"},{"word":"पापम्","iast":"pāpam","meaning":"sin, wrong"},{"word":"कर्तुम्","iast":"kartum","meaning":"to do"},{"word":"व्यवसिताः","iast":"vyavasitāḥ","meaning":"determined, resolved"},{"word":"वयम्","iast":"vayam","meaning":"we"},{"word":"यत्","iast":"yat","meaning":"that, because"},{"word":"राज्य-सुख","iast":"rājya-sukha","meaning":"the enjoyment of kingship"},{"word":"लोभेन","iast":"lobhena","meaning":"through greed"},{"word":"हन्तुम्","iast":"hantum","meaning":"to kill"},{"word":"स्वजनम्","iast":"svajanam","meaning":"one''s own kinsmen"},{"word":"उद्यताः","iast":"udyatāḥ","meaning":"prepared, risen up"}]'::jsonb,
  '[{"label":"Self","title":"The harsh inner voice","body":"After a hard decision at work, the inner voice says you are selfish and ambitious. Write down what you actually did and why. Fix any real mistake, and give the rest back to the voice that exaggerates."},{"label":"Family","title":"Choosing for the family''s good","body":"You must take a tough decision that disappoints a relative, such as a move or a boundary. Check your motive honestly. If it is fair, hold it kindly, and do not let their disappointment convince you it was greed."}]'::jsonb,
  'Pause. Where are you blaming yourself harshly, and is the fault real or is it grief speaking?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 3.37","sanskrit":"महाशनो महापाप्मा विद्ध्येनमिह वैरिणम्","meaning":"Krishna names desire and anger as the great devourers and great sinners, the real enemy here. The fault to look for is inside the mind and not in the act of duty."},{"source":"Bhagavad Gita · 2.38","sanskrit":"सुखदुःखे समे कृत्वा लाभालाभौ जयाजयौ","meaning":"Treating pleasure and pain, gain and loss, victory and defeat alike, engage in your duty, and no sin will touch you."},{"source":"Bhagavad Gita · 18.17","sanskrit":"यस्य नाहङ्कृतो भावो बुद्धिर्यस्य न लिप्यते","meaning":"One who is free from the sense of being the doer, whose intelligence is not tainted, is not bound even when acting. Freedom from ego removes the stain of guilt."}]'::jsonb,
  '[{"question":"Were the Pandavas actually fighting out of greed?","answer":"The Mahabharata presents them as seeking what was lawfully theirs after years of injustice and exile. Before the war, they asked through Krishna for only five villages, and Duryodhana refused. Arjuna''s words here express his grief and not an accurate account of their motive."},{"question":"What does mahat papam mean?","answer":"It means a great sin or wrong. Arjuna uses a strong word because of the intensity of his feeling. The Gita will teach him that sin depends on intention and attachment, not on the outward act alone, and that duty done without selfish desire does not bind."},{"question":"How should a seeker handle guilt?","answer":"Look at it calmly. Ask what happened and what was intended. Correct a real fault and make amends where possible. If the guilt exaggerates, put it down. The Gita wants an honest, steady mind, which can do neither when overwhelmed by self-blame."}]'::jsonb,
  '{"label":"← Gita 1.44","href":"/bhagavad-gita/chapter-1/sloka-44"}'::jsonb,
  '{"label":"Gita 1.46 →","href":"/bhagavad-gita/chapter-1/sloka-46"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"the real enemy within (Gita 3.37)","href":"/bhagavad-gita/chapter-3/sloka-37"},{"label":"acting without being bound (Gita 18.17)","href":"/bhagavad-gita/chapter-18/sloka-17"}]'::jsonb,
  ARRAY['bhagavad gita 1.45', 'aho bata mahat papam meaning']::text[],
  818,
  'Bhagavad Gita 1.45 Meaning: A Great Sin We Have Resolved to Commit | Project Pranava',
  'Bhagavad Gita 1.45 with Sanskrit, word meanings and a reading of Arjuna''s self-accusation, and how guilt can blur the difference between greed and duty.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.46 (sloka-46)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  46,
  'BG 1.46',
  'sloka-46',
  '/bhagavad-gita/chapter-1/sloka-46',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 46',
  'अर्जुन उवाच',
  'यदि मामप्रतीकारमशस्त्रं शस्त्रपाणयः ।
धार्तराष्ट्रा रणे हन्युस्तन्मे क्षेमतरं भवेत् ॥ १-४६ ॥',
  'yadi mām apratīkāram aśastraṃ śastra-pāṇayaḥ
dhārtarāṣṭrā raṇe hanyus tan me kṣemataraṃ bhavet',
  'The lowest point of the battlefield',
  'Arjuna said: If the sons of Dhritarashtra, weapons in hand, were to kill me in battle while I am unarmed and unresisting, that would be better for me.',
  'ProjectPranava Editorial Translation',
  'Arjuna''s argument reaches its end. The greatest archer of his age says he would rather stand without resistance and be struck down than raise his bow against his teachers and kin.',
  'A warrior who has never lowered his bow imagines standing without it. This is what sorrow does when it has nowhere else to go.',
  'A warrior who has never lowered his bow imagines standing without it. This is what sorrow does when it has nowhere else to go.

This is the lowest point of the chapter, and it should be read gently. Arjuna, who could hit a bird''s eye from far away and who won the favour of the gods through austerity, now says that the best outcome for him would be to stand with no weapon and no defence and be struck down by his enemies. He calls that kshemataram, more auspicious.

Do not read this as courage, and do not read it as a plan. It is the voice of someone who has reached the end of his strength. Notice the details: unarmed, unresisting, and the others armed. He imagines the whole conflict ending by his own disappearance, because that seems the only way to avoid harming those he loves. Behind the words is not a calm choice but exhaustion, the kind that tells a person that things would be easier if he were not in them.

The pain here is real, and there is no need to argue with it. What matters is that the conclusion it reaches is not the end of the story. The Gita does not let this sentence stand as the last word. The next verse shows him sitting down, silent, and then Krishna begins to speak. He does not scold Arjuna for his weakness. He does not hurry him. He first lets the despair be fully spoken, and then he begins, patiently, to lift him.

This is a model for how we can treat each other. When someone says something heavy, the first work is to let it be said and heard. Advice and answers can follow, once the person feels accompanied. And if the heaviness in this verse sounds familiar to you, if you find that things have lately felt too much, it is a strength and not a weakness to speak with someone you trust, or with a counsellor or doctor. Arjuna did not carry this alone, and neither should you.

Krishna''s later words to him are the Gita''s answer to this verse: uplift yourself by your own self, and do not let yourself sink. The wish to vanish is met by an invitation to rise, with a guide beside you.',
  '["This is the lowest point of the chapter, and it should be read gently. Arjuna, who could hit a bird''s eye from far away and who won the favour of the gods through austerity, now says that the best outcome for him would be to stand with no weapon and no defence and be struck down by his enemies. He calls that kshemataram, more auspicious.","Do not read this as courage, and do not read it as a plan. It is the voice of someone who has reached the end of his strength. Notice the details: unarmed, unresisting, and the others armed. He imagines the whole conflict ending by his own disappearance, because that seems the only way to avoid harming those he loves. Behind the words is not a calm choice but exhaustion, the kind that tells a person that things would be easier if he were not in them.","The pain here is real, and there is no need to argue with it. What matters is that the conclusion it reaches is not the end of the story. The Gita does not let this sentence stand as the last word. The next verse shows him sitting down, silent, and then Krishna begins to speak. He does not scold Arjuna for his weakness. He does not hurry him. He first lets the despair be fully spoken, and then he begins, patiently, to lift him.","This is a model for how we can treat each other. When someone says something heavy, the first work is to let it be said and heard. Advice and answers can follow, once the person feels accompanied. And if the heaviness in this verse sounds familiar to you, if you find that things have lately felt too much, it is a strength and not a weakness to speak with someone you trust, or with a counsellor or doctor. Arjuna did not carry this alone, and neither should you.","Krishna''s later words to him are the Gita''s answer to this verse: uplift yourself by your own self, and do not let yourself sink. The wish to vanish is met by an invitation to rise, with a guide beside you."]'::jsonb,
  '[{"num":"First","sanskrit":"यदि मामप्रतीकारम्","gist":"If I, without resisting","words":[{"sanskrit":"यदि","transliteration":"yadi","meaning":"if"},{"sanskrit":"माम्","transliteration":"mām","meaning":"me"},{"sanskrit":"अप्रतीकारम्","transliteration":"apratīkāram","meaning":"not resisting, not retaliating"}]},{"num":"Second","sanskrit":"अशस्त्रं शस्त्रपाणयः","gist":"Unarmed, while they hold weapons","words":[{"sanskrit":"अशस्त्रम्","transliteration":"aśastram","meaning":"without weapons"},{"sanskrit":"शस्त्र-पाणयः","transliteration":"śastra-pāṇayaḥ","meaning":"with weapons in their hands"}]},{"num":"Third","sanskrit":"धार्तराष्ट्रा रणे हन्युः","gist":"The sons of Dhritarashtra were to kill me in battle","words":[{"sanskrit":"धार्तराष्ट्राः","transliteration":"dhārtarāṣṭrāḥ","meaning":"the sons of Dhritarashtra"},{"sanskrit":"रणे","transliteration":"raṇe","meaning":"in battle"},{"sanskrit":"हन्युः","transliteration":"hanyuḥ","meaning":"might kill"}]},{"num":"Fourth","sanskrit":"तन्मे क्षेमतरं भवेत्","gist":"That would be better for me","words":[{"sanskrit":"तत्","transliteration":"tat","meaning":"that"},{"sanskrit":"मे","transliteration":"me","meaning":"for me"},{"sanskrit":"क्षेमतरम्","transliteration":"kṣemataram","meaning":"more beneficial, safer"},{"sanskrit":"भवेत्","transliteration":"bhavet","meaning":"would be"}]}]'::jsonb,
  '[{"word":"यदि","iast":"yadi","meaning":"if"},{"word":"माम्","iast":"mām","meaning":"me"},{"word":"अप्रतीकारम्","iast":"apratīkāram","meaning":"not resisting, not retaliating"},{"word":"अशस्त्रम्","iast":"aśastram","meaning":"without weapons"},{"word":"शस्त्र-पाणयः","iast":"śastra-pāṇayaḥ","meaning":"with weapons in their hands"},{"word":"धार्तराष्ट्राः","iast":"dhārtarāṣṭrāḥ","meaning":"the sons of Dhritarashtra"},{"word":"रणे","iast":"raṇe","meaning":"in battle"},{"word":"हन्युः","iast":"hanyuḥ","meaning":"might kill"},{"word":"तत्","iast":"tat","meaning":"that"},{"word":"मे","iast":"me","meaning":"for me"},{"word":"क्षेमतरम्","iast":"kṣemataram","meaning":"more beneficial, safer"},{"word":"भवेत्","iast":"bhavet","meaning":"would be"}]'::jsonb,
  '[{"label":"Heart","title":"When someone says they are done","body":"A friend says they cannot keep going and wish it would all stop. Do not hurry to fix it. Stay, listen, and ask how they are. Gently encourage them to speak to someone who can help, and offer to go along."},{"label":"Self","title":"On your own heavy days","body":"If you notice a tired heaviness lasting for days, tell one trusted person plainly. It does not need to be a polished explanation. Being heard is already a step back toward your own strength."}]'::jsonb,
  'Pause. Who can you speak to honestly when everything feels too heavy to carry alone?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 6.5","sanskrit":"उद्धरेदात्मनात्मानं नात्मानमवसादयेत्","meaning":"Lift yourself by your own self, and do not let yourself sink. The Gita invites each person to be their own friend and not their own enemy."},{"source":"Bhagavad Gita · 2.3","sanskrit":"क्षुद्रं हृदयदौर्बल्यं त्यक्त्वोत्तिष्ठ परन्तप","meaning":"Krishna asks Arjuna to give up this petty weakness of heart and rise. The call to stand comes right after the despair is spoken."},{"source":"Bhagavad Gita · 18.66","sanskrit":"अहं त्वा सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः","meaning":"Do not grieve, Krishna says; I will free you from all sins. The Gita closes with a promise of care for the one who surrenders his burden."}]'::jsonb,
  '[{"question":"Is Arjuna thinking of ending his life here?","answer":"He says it would be better to be killed unresisting than to kill his kin. This is an expression of the deepest despair and a refusal to fight, and it should be read with compassion. The Gita responds to it with care, and the verse is not an example to follow."},{"question":"Why does Arjuna want to stay unarmed?","answer":"His love and respect for his teachers and elders is so strong that he cannot imagine harming them. He prefers to be harmed himself. It shows how tightly grief has closed his thinking, which Krishna will gently open in the second chapter."},{"question":"What if I feel this kind of heaviness myself?","answer":"Speak to someone you trust, and consider talking to a counsellor or doctor. Feeling overwhelmed is not a failing. The Gita itself shows that even the greatest warrior needed a guide, and that seeking help is where recovery begins."}]'::jsonb,
  '{"label":"← Gita 1.45","href":"/bhagavad-gita/chapter-1/sloka-45"}'::jsonb,
  '{"label":"Gita 1.47 →","href":"/bhagavad-gita/chapter-1/sloka-47"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"lifting oneself by oneself (Gita 6.5)","href":"/bhagavad-gita/chapter-6/sloka-5"},{"label":"rise above this weakness (Gita 2.3)","href":"/bhagavad-gita/chapter-2/sloka-3"}]'::jsonb,
  ARRAY['bhagavad gita 1.46', 'yadi mam apratikaram meaning']::text[],
  801,
  'Bhagavad Gita 1.46 Meaning: Better to Be Killed Unresisting | Project Pranava',
  'Bhagavad Gita 1.46 with Sanskrit, word meanings and a careful reading of Arjuna''s deepest despair, and why Krishna meets it with care and not with rebuke.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

-- BG 1.47 (sloka-47)
insert into public.verses (
  chapter_id, number, sloka_code, slug, url_path, breadcrumb,
  speaker, sanskrit, transliteration, heading, translation, translation_source,
  context, meaning_lead, explanation, meaning_paragraphs,
  padas, word_meanings, examples, pause_prompt, share_prompt,
  echoes, faqs, prev_link, next_link, chapter_hub_link, related_refs,
  keywords, word_count, seo_title, seo_description, status, updated_at
) values (
  (select c.id from public.chapters c join public.books b on b.id = c.book_id where b.slug = 'bhagavad-gita' and c.number = 1),
  47,
  'BG 1.47',
  'sloka-47',
  '/bhagavad-gita/chapter-1/sloka-47',
  'Bhagavad Gita / Chapter 1 · Arjuna Vishada Yoga / Sloka 47',
  'सञ्जय उवाच',
  'एवमुक्त्वार्जुनः सङ्ख्ये रथोपस्थ उपाविशत् ।
विसृज्य सशरं चापं शोकसंविग्नमानसः ॥ १-४७ ॥',
  'evam uktvārjunaḥ saṅkhye rathopastha upāviśat
visṛjya sa-śaraṃ cāpaṃ śoka-saṃvigna-mānasaḥ',
  'The bow falls, and the teaching begins',
  'Sanjaya said: Having spoken thus on the battlefield, Arjuna cast aside his bow with its arrows and sat down on the seat of the chariot, his mind shaken with grief.',
  'ProjectPranava Editorial Translation',
  'Sanjaya, narrating to Dhritarashtra, closes the first chapter. The warrior who asked Krishna to take his chariot between the armies now sits silent, his weapons laid aside.',
  'The first chapter ends in silence, with a bow on the floor of a chariot. In the Gita''s view, this is not a defeat but the place where a teaching can finally enter.',
  'The first chapter ends in silence, with a bow on the floor of a chariot. In the Gita''s view, this is not a defeat but the place where a teaching can finally enter.

The last verse of the first chapter is very quiet. After forty-six verses of argument, Arjuna stops speaking. He sets down the Gandiva, the great bow that was once a gift from the god of fire, together with his arrows, and sits down on the floor of the chariot. His mind is described with two words: shoka, grief, and samvigna, shaken.

Think about the picture. Only a little earlier, Arjuna had raised his bow and asked Krishna to place the chariot between the two armies so that he could see his opponents. Now the bow is on the ground. All the strength, learning and discipline of a lifetime seem to have gone out of him. Many would see only a failure here. But the title of this chapter, Arjuna Vishada Yoga, the yoga of Arjuna''s despair, tells us something different. Even this grief can become a path.

Why? Because as long as Arjuna had an argument, he had no need of a teacher. He could continue to defend his position with fear, tradition and moral worry. Only when the arguments run out, when he can no longer carry them, does he become ready to ask. In the next chapter he will say it directly: I am your disciple, teach me, I take refuge in you. The bow falls first, and then the question can be asked.

Krishna''s response is also worth noticing. He has watched all of this without interruption. When he finally speaks, he begins with a smile and gives Arjuna not a rebuke but a teaching that starts with the nature of the self. He allowed the despair to be spoken in full. This patience is part of the lesson.

Every seeker has a chapter like this. A time arrives when the usual answers stop working and the old strengths feel useless. If that time comes to you, do not hurry to pick the bow up again. Sit with the question. Find the one who can answer it. The Gita says that this moment of honest helplessness is exactly where wisdom begins, and seventeen more chapters are waiting.',
  '["The last verse of the first chapter is very quiet. After forty-six verses of argument, Arjuna stops speaking. He sets down the Gandiva, the great bow that was once a gift from the god of fire, together with his arrows, and sits down on the floor of the chariot. His mind is described with two words: shoka, grief, and samvigna, shaken.","Think about the picture. Only a little earlier, Arjuna had raised his bow and asked Krishna to place the chariot between the two armies so that he could see his opponents. Now the bow is on the ground. All the strength, learning and discipline of a lifetime seem to have gone out of him. Many would see only a failure here. But the title of this chapter, Arjuna Vishada Yoga, the yoga of Arjuna''s despair, tells us something different. Even this grief can become a path.","Why? Because as long as Arjuna had an argument, he had no need of a teacher. He could continue to defend his position with fear, tradition and moral worry. Only when the arguments run out, when he can no longer carry them, does he become ready to ask. In the next chapter he will say it directly: I am your disciple, teach me, I take refuge in you. The bow falls first, and then the question can be asked.","Krishna''s response is also worth noticing. He has watched all of this without interruption. When he finally speaks, he begins with a smile and gives Arjuna not a rebuke but a teaching that starts with the nature of the self. He allowed the despair to be spoken in full. This patience is part of the lesson.","Every seeker has a chapter like this. A time arrives when the usual answers stop working and the old strengths feel useless. If that time comes to you, do not hurry to pick the bow up again. Sit with the question. Find the one who can answer it. The Gita says that this moment of honest helplessness is exactly where wisdom begins, and seventeen more chapters are waiting."]'::jsonb,
  '[{"num":"First","sanskrit":"एवमुक्त्वार्जुनः सङ्ख्ये","gist":"Having spoken thus, Arjuna, in the battle","words":[{"sanskrit":"एवम्","transliteration":"evam","meaning":"thus"},{"sanskrit":"उक्त्वा","transliteration":"uktvā","meaning":"having spoken"},{"sanskrit":"अर्जुनः","transliteration":"arjunaḥ","meaning":"Arjuna"},{"sanskrit":"सङ्ख्ये","transliteration":"saṅkhye","meaning":"in the battle"}]},{"num":"Second","sanskrit":"रथोपस्थ उपाविशत्","gist":"Sat down on the seat of the chariot","words":[{"sanskrit":"रथ-उपस्थे","transliteration":"ratha-upasthe","meaning":"on the seat of the chariot"},{"sanskrit":"उपाविशत्","transliteration":"upāviśat","meaning":"sat down"}]},{"num":"Third","sanskrit":"विसृज्य सशरं चापम्","gist":"Casting away the bow with its arrows","words":[{"sanskrit":"विसृज्य","transliteration":"visṛjya","meaning":"having thrown aside"},{"sanskrit":"स-शरम्","transliteration":"sa-śaram","meaning":"together with the arrows"},{"sanskrit":"चापम्","transliteration":"cāpam","meaning":"the bow"}]},{"num":"Fourth","sanskrit":"शोकसंविग्नमानसः","gist":"His mind shaken with sorrow","words":[{"sanskrit":"शोक","transliteration":"śoka","meaning":"grief"},{"sanskrit":"संविग्न","transliteration":"saṃvigna","meaning":"agitated, shaken"},{"sanskrit":"मानसः","transliteration":"mānasaḥ","meaning":"whose mind"}]}]'::jsonb,
  '[{"word":"एवम्","iast":"evam","meaning":"thus"},{"word":"उक्त्वा","iast":"uktvā","meaning":"having spoken"},{"word":"अर्जुनः","iast":"arjunaḥ","meaning":"Arjuna"},{"word":"सङ्ख्ये","iast":"saṅkhye","meaning":"in the battle"},{"word":"रथ-उपस्थे","iast":"ratha-upasthe","meaning":"on the seat of the chariot"},{"word":"उपाविशत्","iast":"upāviśat","meaning":"sat down"},{"word":"विसृज्य","iast":"visṛjya","meaning":"having thrown aside"},{"word":"स-शरम्","iast":"sa-śaram","meaning":"together with the arrows"},{"word":"चापम्","iast":"cāpam","meaning":"the bow"},{"word":"शोक","iast":"śoka","meaning":"grief"},{"word":"संविग्न","iast":"saṃvigna","meaning":"agitated, shaken"},{"word":"मानसः","iast":"mānasaḥ","meaning":"whose mind"}]'::jsonb,
  '[{"label":"Learning","title":"When your methods stop working","body":"After years of doing a task one way, it no longer works. Resist the urge to push harder. Put the tool down, admit you need a teacher, and look for someone who has solved this before. Humility is a beginning."},{"label":"Life","title":"After a hard conversation","body":"When a long and painful discussion ends in silence, let the silence be. Do not rush to patch it up. Often the quiet is where both people finally stop defending and start to listen."}]'::jsonb,
  'Pause. What have you been holding onto so tightly that putting it down might finally let you hear an answer?',
  'Share how this verse speaks to your life, or ask about its meaning.',
  '[{"source":"Bhagavad Gita · 2.7","sanskrit":"शिष्यस्तेऽहं शाधि मां त्वां प्रपन्नम्","meaning":"Arjuna says: I am your disciple, I have taken refuge in you, teach me. This is the first request that comes after the bow has fallen."},{"source":"Bhagavad Gita · 2.10","sanskrit":"तमुवाच हृषीकेशः प्रहसन्निव भारत","meaning":"Krishna, smiling as if in gentle amusement, spoke to the grieving Arjuna. The teacher''s first response is calm and kind."},{"source":"Bhagavad Gita · 4.34","sanskrit":"तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया","meaning":"Learn it by humble approach, by sincere questions and by service. The Gita describes the right way for a seeker to approach a teacher."}]'::jsonb,
  '[{"question":"Why is the first chapter called Arjuna Vishada Yoga?","answer":"Vishada means despair or dejection, and yoga here means a path or a discipline. The title suggests that Arjuna''s despair, when brought honestly to a teacher, becomes the start of a path toward understanding. It is the necessary beginning of the Gita''s teaching."},{"question":"What is the Gandiva?","answer":"The Gandiva is Arjuna''s celebrated bow, which the Mahabharata describes as a gift from Agni, the god of fire. When Arjuna sets it down here, it signals that his ability to fight has been overwhelmed by sorrow and doubt."},{"question":"What happens next in the Gita?","answer":"In Chapter 2, Arjuna asks Krishna to be his teacher. Krishna smiles and begins with the nature of the self, which is unborn and cannot be killed, and then introduces the idea of acting without attachment to results, which the later chapters develop fully."}]'::jsonb,
  '{"label":"← Gita 1.46","href":"/bhagavad-gita/chapter-1/sloka-46"}'::jsonb,
  '{"label":"Gita 2.1 →","href":"/bhagavad-gita/chapter-2/sloka-1"}'::jsonb,
  '{"label":"All of Chapter 1","href":"/bhagavad-gita/chapter-1"}'::jsonb,
  '[{"label":"becoming a student (Gita 2.7)","href":"/bhagavad-gita/chapter-2/sloka-7"},{"label":"how to approach a teacher (Gita 4.34)","href":"/bhagavad-gita/chapter-4/sloka-34"}]'::jsonb,
  ARRAY['bhagavad gita 1.47', 'evam uktva arjunah sankhye meaning']::text[],
  779,
  'Bhagavad Gita 1.47 Meaning: Arjuna Lays Down His Bow | Project Pranava',
  'Bhagavad Gita 1.47 with Sanskrit, word meanings and why Arjuna''s lowered bow is where the Gita''s teaching begins. The close of Chapter 1, Arjuna Vishada Yoga.',
  'review'::public.content_status,
  now()
)
on conflict (chapter_id, number) do update set
  sloka_code = excluded.sloka_code,
  slug = excluded.slug,
  url_path = excluded.url_path,
  breadcrumb = excluded.breadcrumb,
  speaker = excluded.speaker,
  sanskrit = excluded.sanskrit,
  transliteration = excluded.transliteration,
  heading = excluded.heading,
  translation = excluded.translation,
  translation_source = excluded.translation_source,
  context = excluded.context,
  meaning_lead = excluded.meaning_lead,
  explanation = excluded.explanation,
  meaning_paragraphs = excluded.meaning_paragraphs,
  padas = excluded.padas,
  word_meanings = excluded.word_meanings,
  examples = excluded.examples,
  pause_prompt = excluded.pause_prompt,
  share_prompt = excluded.share_prompt,
  echoes = excluded.echoes,
  faqs = excluded.faqs,
  prev_link = excluded.prev_link,
  next_link = excluded.next_link,
  chapter_hub_link = excluded.chapter_hub_link,
  related_refs = excluded.related_refs,
  keywords = excluded.keywords,
  word_count = excluded.word_count,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  status = excluded.status,
  updated_at = now();

commit;

-- When ready to publish all 47 Chapter 1 verses publicly, run:
-- update public.verses v
-- set status = 'published', updated_at = now()
-- from public.chapters c
-- join public.books b on b.id = c.book_id
-- where v.chapter_id = c.id and b.slug = 'bhagavad-gita' and c.number = 1;