import { ServiceItem, TestimonialItem, ConsultationRequest, ContactMessage, SiteSettings } from '../types';

export const initialServices: ServiceItem[] = [
  {
    id: 'svc-1',
    slug: 'love-back',
    titleBn: 'ভালোবাসা ফিরে পাওয়া',
    titleEn: 'Get Lost Love Back',
    subtitleBn: 'হারানো প্রেম, সম্পর্ক পুনরুদ্ধার, প্রেমে সফলতা।',
    subtitleEn: 'Lost love reconciliation, relationship revival and emotional harmony.',
    shortDescBn: 'আপনার প্রিয় মানুষটি কি আপনাকে ভুল বুঝে দূরে চলে গেছে? কামরূপ কামাখ্যার প্রাচীন প্রেম আকর্ষণ ও মোহিত করণ তন্ত্রের মাধ্যমে দূর করা সম্ভব যেকোনো ভুল বোঝাবুঝি।',
    shortDescEn: 'Has your beloved drifted away due to misunderstandings or third-party interference? Ancient Kamakhya love attraction mantras help restore true affection.',
    fullDescBn: 'ভালোবাসার সম্পর্ক মানব জীবনের সবচেয়ে সংবেদনশীল অনুভূতি। অনেক সময় অশুভ গ্রহের দশা, তৃতীয় ব্যক্তির কুদৃষ্টি বা অহংবোধের কারণে মধুর সম্পর্কে ফাটল ধরে। আমাদের গুরুজি প্রাচীন শবর মন্ত্র এবং কামাখ্যা তান্ত্রিক ক্রিয়ার মাধ্যমে প্রেমিক-প্রেমিকার মধ্যে দূরত্ব দূর করে পুনরায় নিবিড় ভালোবাসা ফিরিয়ে আনতে সহায়তা করেন।',
    fullDescEn: 'Love relationships are delicate. Often negative astral transits, evil eyes or outside misunderstandings cause painful separations. Guruji performs ancient Shabar and Kamakhya tantric rituals to dissolve discord and rekindle deep emotional bonding.',
    category: 'love',
    image: '/assets/images/svc_love_back_1790577153916.jpg',
    published: true,
    order: 1,
    benefitsBn: [
      'প্রেমিক/প্রেমিকার মনের রাগ ও ভুল বোঝাবুঝি দূরীকরণ',
      'তৃতীয় ব্যক্তির অন্যায় প্রভাব ও কূটচাল বিনাশ',
      'দীর্ঘদিনের বিচ্ছিন্ন সম্পর্কের পুনর্মিলন',
      'পারস্পরিক আকর্ষণ ও আজীবন বিশ্বস্ততা বৃদ্ধি'
    ],
    benefitsEn: [
      'Dissolving bitterness and misunderstandings',
      'Clearing negative interference from third parties',
      'Reuniting after long periods of silence and heartbreak',
      'Deepening lifelong loyalty and emotional attraction'
    ],
    processBn: [
      '১. উভয়ের জন্মকুণ্ডলী ও শক্তির আভা বিশ্লেষণ',
      '২. নির্দিষ্ট সমস্যা অনুসারে গোপন কামাখ্যা যজ্ঞ ও হোম সংকল্প',
      '৩. আকর্ষণ যন্ত্র সিদ্ধি ও শুভ শক্তির সংযোগ স্থাপন',
      '৪. ফলাফল পর্যবেক্ষণ এবং স্থায়ী সুরক্ষাকবচ প্রদান'
    ],
    processEn: [
      '1. Kundali & Aura energetic diagnosis',
      '2. Customized sacred Kamakhya fire yajna ritual',
      '3. Empowered Attraction Yantra sanctification',
      '4. Ongoing spiritual monitoring & protective shield'
    ],
    faqs: [
      {
        questionBn: 'কতদিনের মধ্যে ভালোবাসার ফল লক্ষ্য করা যায়?',
        questionEn: 'How soon can one notice spiritual results in relationship cases?',
        answerBn: 'সাধারণত তন্ত্র ক্রিয়ার শক্তির প্রভাব ৩ থেকে ৭ দিনের মধ্যে অনুভূত হতে শুরু করে, তবে পরিস্থিতিভেদে সময় পরিবর্তিত হতে পারে।',
        answerEn: 'Typically, positive subtle vibrations emerge within 3 to 7 days depending on the karmic depth.'
      },
      {
        questionBn: 'আমার সব তথ্য কি গোপন থাকবে?',
        questionEn: 'Will my personal details remain strictly confidential?',
        answerBn: 'হ্যাঁ, ১০০% গোপনীয়তা নিশ্চিত করা হয়। আপনার কোনো তথ্য বা নাম কখনো তৃতীয় কারও কাছে প্রকাশ করা হয় না।',
        answerEn: 'Yes, 100% confidentiality is guaranteed. Your identity and communication are strictly protected.'
      }
    ]
  },
  {
    id: 'svc-2',
    slug: 'vashikaran',
    titleBn: 'বশীকরণ',
    titleEn: 'Authentic Vashikaran',
    subtitleBn: 'যাকে চান তাকে আপনার বশে আনুন।',
    subtitleEn: 'Sacred attraction and positive mind-alignment tantra.',
    shortDescBn: 'সঠিক শবর বশীকরণ মন্ত্রের মাধ্যমে যেকোনো অবাধ্য ব্যক্তিকে নিজের অনুকূলে আনুন। এটি সম্পূর্ণ ইতিবাচক এবং প্রাচীন ভারতীয় সিদ্ধিযুক্ত।',
    shortDescEn: 'Channel ancient Shabar Vashikaran vidya to align difficult attitudes and turn unfavorable minds into supportive allies.',
    fullDescBn: 'বশীকরণ একটি অতি প্রাচীন বৈদিক ও তান্ত্রিক বিদ্যা। এটি কোনো মানুষকে ক্ষতি করার জন্য নয়, বরং যখন কোনো আপনজন বিপথে যায়, পরিবারের কথা শোনে না, বা সঙ্গীর মন অন্য কোথাও চলে যায়, তখন তার মনকে সঠিক পথে ফিরিয়ে আনতে সাত্ত্বিক ও রাজসিক বশীকরণ প্রয়োগ করা হয়।',
    fullDescEn: 'Vashikaran is an ancient Vedic spiritual science. When used ethically, it realigns wandering minds, heals alienated spouses or rebellious family members back to harmony and mutual respect.',
    category: 'vashikaran',
    image: '/assets/images/svc_vashikaran_1790577164059.jpg',
    published: true,
    order: 2,
    benefitsBn: [
      'স্বামীর বা স্ত্রীর উদাসীনতা ও অবাধ্যতা নিবারণ',
      'পরিবারের গুরুত্বপূর্ণ ব্যক্তিদের সমর্থন লাভ',
      'শত্রুভাবাপন্ন ব্যক্তির মন নরম করে অনুকূলে আনা',
      'পারিবারিক শান্তি ও শৃঙ্খলা প্রতিষ্ঠা'
    ],
    benefitsEn: [
      'Transforming partner indifference into genuine warmth',
      'Gaining family blessing and elder cooperation',
      'Softening bitter attitudes of stubborn opponents',
      'Establishing domestic calm and mutual respect'
    ],
    processBn: [
      '১. ফটো ও নামের মাধ্যমে গ্রহ ও মানসিক শক্তির পরীক্ষা',
      '২. মধ্যরাতের শবর মহামন্ত্র জপ ও সিদ্ধি ক্রিয়া',
      '৩. তান্ত্রিক রক্ষাসূত্র ও শক্তিচালিত দ্রব্যের প্রয়োগ',
      '৪. ফলাফল স্থায়ীকরণের মন্ত্র দিকনির্দেশনা'
    ],
    processEn: [
      '1. Photographic & energetic astrological alignment',
      '2. Nocturnal Shabar Mahamantra ritual sadhana',
      '3. Sanctified sacred thread and positive energization',
      '4. Long-term protective spiritual guidance'
    ],
    faqs: [
      {
        questionBn: 'বশীকরণে কি কারও কোনো ক্ষতি হয়?',
        questionEn: 'Does authentic Vashikaran cause any harm or side effects?',
        answerBn: 'না। আমাদের গুরুজি কেবল কল্যাণমূলক ও সাত্ত্বিক-তান্ত্রিক রীতি অনুসরণ করেন, যা কোনো বিপরীত পার্শ্বপ্রতিক্রিয়া তৈরি করে না।',
        answerEn: 'No. Guruji strictly practices benevolent Vedic tantra focused on healing, without negative karmic rebound.'
      }
    ]
  },
  {
    id: 'svc-3',
    slug: 'business-growth',
    titleBn: 'ব্যবসায় উন্নতি',
    titleEn: 'Business & Wealth Growth',
    subtitleBn: 'ব্যবসায় বাধা দূর, আর্থিক উন্নতি, লাভ বৃদ্ধি।',
    subtitleEn: 'Remove financial obstacles, expand trade and attract prosperity.',
    shortDescBn: 'দোকান বা ব্যবসায় খরিদ্দার কমে গেছে? প্রতিদ্বন্দ্বীর কুদৃষ্টি বা নজরদোষের কারণে লোকসান হচ্ছে? লক্ষ্মী-কুবের ও তারা দেবীর বিশেষ পূজার মাধ্যমে সমৃদ্ধি অর্জন করুন।',
    shortDescEn: 'Suffering unexpected business losses, client drop-offs, or competitor malice? Ancient Lakshmi-Kuber and Tara tantra unblocks wealth flows.',
    fullDescBn: 'ব্যবসায়ীদের জীবনে প্রায়ই দেখা যায় কঠোর পরিশ্রম সত্ত্বেও কাঙ্ক্ষিত ফল মেলে না। এর পেছনে প্রায়ই থাকে ব্যাবসায়িক স্থানে বন্ধন দোষ, অশুভ নজর অথবা গ্রহের কুপ্রভাব। তারাপীঠ ও কামাখ্যার বিশেষ কুবের ধনলক্ষ্মী ক্রিয়া দ্বারা এই সমস্ত বাধা দূর করে সমৃদ্ধির দরজা খুলে দেওয়া হয়।',
    fullDescEn: 'Hard work often gets throttled by unseen astral blockages, competitors negative energies, or shop ground blockages (bandhan dosha). Through Tarapith and Kamakhya Lakshmi-Kuber sadhana, financial blockages are eliminated.',
    category: 'business',
    image: '/assets/images/svc_business_growth_1790577174537.jpg',
    published: true,
    order: 3,
    benefitsBn: [
      'দোকান ও ব্যবসা প্রতিষ্ঠানের নজরদোষ নিবারণ',
      'আটকে থাকা বকেয়া টাকা ও ঋণ থেকে মুক্তি',
      'নতুন গ্রাহক ও লাভজনক চুক্তির আগমন',
      'প্রতিদ্বন্দ্বীদের কূটকৌশল প্রতিহতকরণ'
    ],
    benefitsEn: [
      'Cleansing business premises of evil eye & ground bandhan',
      'Accelerating recovery of stuck payments and debt relief',
      'Attracting steady footfall and lucrative business contracts',
      'Shielding operations from competitor malice'
    ],
    processBn: [
      '১. ব্যবসায়িক স্থান ও হিসাব নিকাশের দোষ নির্ণয়',
      '২. শ্রী কুবের ও মা তারা মহামায়ার ধনধান্য বৃদ্ধি পূজা',
      '৩. সিদ্ধ মহা লক্ষ্মী কবচ ও স্পর্শমণি যন্ত্র স্থাপন',
      '৪. ব্যবসায়ী প্রতিষ্ঠানের মূল ফটকে তান্ত্রিক সুরক্ষা বন্ধন'
    ],
    processEn: [
      '1. Commercial space energetic and astrological diagnosis',
      '2. Sri Kuber & Maa Tara abundance homa ritual',
      '3. Installation of sanctified Maha Lakshmi Yantra',
      '4. Protective perimeter seal for the establishment'
    ],
    faqs: [
      {
        questionBn: 'অনলাইনে দূর থেকে কি এই পূজা করা সম্ভব?',
        questionEn: 'Can these rituals be conducted for businesses in distant cities?',
        answerBn: 'হ্যাঁ, নাম, গোত্র ও প্রতিষ্ঠানের ছবি সহযোগে সংকল্প করে দূরবর্তীভাবে সিদ্ধি পূজা অনুষ্ঠিত করা হয়।',
        answerEn: 'Yes, distant sankalp rituals with business details, name and gotra are performed with complete efficacy.'
      }
    ]
  },
  {
    id: 'svc-4',
    slug: 'enemy-destruction',
    titleBn: 'শত্রু দমন',
    titleEn: 'Enemy Destruction & Protection',
    subtitleBn: 'শত্রুর ষড়যন্ত্র, বন্ধনজর, শত্রু দমন ও প্রতিরোধ।',
    subtitleEn: 'Shield against conspiracies, neutralize enemies and eliminate fear.',
    shortDescBn: 'গোপন বা প্রকাশ্য শত্রুর অন্যায় অত্যাচারে জর্জরিত? প্রাচীন বগলামুখী ও মা কালীর প্রভাবে শত্রুর মুখস্তম্ভন এবং আপনার পরিবারের পূর্ণ নিরাপত্তা নিশ্চিত করুন।',
    shortDescEn: 'Plagued by treacherous rivals or malicious lawsuits? Maa Baglamukhi and Kali tantra paralyzes enemy plots and secures your peace.',
    fullDescBn: 'শত্রুর ঈর্ষা ও কূটচাল অনেক সময় মানুষের সাজানো সংসার বা কর্মজীবন ধ্বংস করে দেয়। শত্রুর হাত থেকে মুক্তি পেতে এবং তাদের দুষ্ট ষড়যন্ত্র উল্টে দিতে মা বগলামুখী এবং মহাশ্মশান কালীর স্তম্ভন ও উচাটন প্রতিষেধক ক্রিয়া অত্যন্ত ফলদায়ী।',
    fullDescEn: 'Jealous enemies can torment honest people with legal traps and malicious attacks. Guruji employs Maa Baglamukhi stambhana vidya to silence slander and build an impenetrable shield around you.',
    category: 'protection',
    image: '/assets/images/svc_enemy_destruction_1790577185351.jpg',
    published: true,
    order: 4,
    benefitsBn: [
      'মিথ্যা মামলা ও আইনি জটিলতা থেকে নিষ্ক্রমণ',
      'শত্রুর মুখ ও মানসিক ক্ষমতা স্তম্ভন (নিষ্ক্রিয়করণ)',
      'পরশ্রীকাতর ব্যক্তিদের কুদৃষ্টি প্রতিহতকরণ',
      'পরিবার ও সম্পত্তির ওপর সম্পূর্ণ রক্ষাকবচ'
    ],
    benefitsEn: [
      'Protection against fraudulent litigations and false charges',
      'Stambhana (paralyzing) of enemy conspiracies',
      'Neutralizing malicious envy and covert sabotage',
      'Fortifying family assets and physical well-being'
    ],
    processBn: [
      '১. শত্রুর ষড়যন্ত্রের মাত্রা ও গ্রহের প্রভাব চিহ্নিতকরণ',
      '২. শ্রী বগলামুখী শত্রু বিনাশিনী যজ্ঞ অনুষ্ঠান',
      '৩. মহাশ্মশান কালি প্রতিরক্ষামূলক বন্ধন ক্রিয়া',
      '৪. অজেয় রুদ্রকবচ ধারণ'
    ],
    processEn: [
      '1. Enemy energy mapping and astrological risk diagnosis',
      '2. Sri Baglamukhi protective fire invocation',
      '3. Mahakali occult counter-balancing shield',
      '4. Bestowal of sanctified Rudra defensive amulet'
    ],
    faqs: [
      {
        questionBn: 'শত্রু দমন কি আইনের পরিপন্থী কোনো কাজ?',
        questionEn: 'Is this spiritual work ethical and legal?',
        answerBn: 'এটি সম্পূর্ণ আত্মরক্ষামূলক আধ্যাত্মিক সাধনা। আমরা কেবল আপনাকে সুরক্ষা প্রদান করি এবং শত্রুর অন্যায় আক্রমণ ব্যর্থ করি।',
        answerEn: 'It is strictly defensive spiritual protection designed to nullify unjust harm and protect the innocent.'
      }
    ]
  },
  {
    id: 'svc-5',
    slug: 'marriage-problem',
    titleBn: 'বিবাহে বাধা দূর',
    titleEn: 'Marriage Obstacle Removal',
    subtitleBn: 'বিবাহে বাধা, দেরি, পারিবারিক সমস্যা দূর।',
    subtitleEn: 'Overcome marriage delays, manglik dosha, and parental friction.',
    shortDescBn: 'বয়স বেড়ে যাচ্ছে কিন্তু ভালো সম্বন্ধ আসছে না? সম্বন্ধ পাকা হয়েও বারবার ভেঙে যাচ্ছে? মা কাত্যায়নী ও বৃহস্পতির দৈব প্রতিকারে দ্রুত শুভ বিবাহের পথ সুগম করুন।',
    shortDescEn: 'Experiencing heart-wrenching delays, broken proposals, or marital discord? Maa Katyayani rituals remove obstacles to timely, blissful marriage.',
    fullDescBn: 'বিবাহ মানব জীবনের অত্যন্ত গুরুত্বপূর্ণ একটি অধ্যায়। মাঙ্গলিক দোষ, নাড়ী দোষ, কালসর্প বা পিতৃদোষের কারণে অনেক সময় যোগ্য পাত্র-পাত্রীর বিবাহে মারাত্মক বিলম্ব ঘটে। মা কাত্যায়নীর বিশেষ বরণ পূজা এবং দোষ খণ্ডন ক্রিয়ার সাহায্যে সব বাধা নিমেষে দূর হয়।',
    fullDescEn: 'Planetary afflictions like Manglik dosha, Nadi dosha, or pitru dosha often disrupt marital timing. Through Maa Katyayani rituals and targeted Vedic remedies, favorable alliances materialize smoothly.',
    category: 'love',
    image: '/assets/images/svc_marriage_problem_1790577197982.jpg',
    published: true,
    order: 5,
    benefitsBn: [
      'বিবাহের পাকা কথা ভেঙে যাওয়ার দোষ নিবারণ',
      'পছন্দের পাত্র/পাত্রীর সাথে বিবাহের সম্মতি লাভ',
      'বিবাহিত জীবনে দাম্পত্য কলহ ও অশান্তির অবসান',
      'মঙ্গল ও রাহুর প্রতিকূল প্রভাব খণ্ডন'
    ],
    benefitsEn: [
      'Preventing repeated collapse of marriage negotiations',
      'Securing family acceptance for inter-caste or love marriages',
      'Restoring marital bliss and mutual tenderness',
      'Neutralizing severe Manglik and Rahu obstructions'
    ],
    processBn: [
      '১. বর ও কনের কুষ্ঠি বিচার ও দোষ নির্ণয়',
      '২. অষ্টোত্তর শত মা কাত্যায়নী বিবাহ সিদ্ধি যজ্ঞ',
      '৩. গুরু বৃহস্পতি ও শুক্রের বলবর্দ্ধক প্রক্রিয়া',
      '৪. শুভ পরিণয় রক্ষাকবচ প্রদান'
    ],
    processEn: [
      '1. In-depth astrological compatibility and dosha auditing',
      '2. Maa Katyayani 108 sacred chant sanctification',
      '3. Strengthening planetary beneficence of Jupiter & Venus',
      '4. Auspicious Vivaha Raksha talisman dispatch'
    ],
    faqs: [
      {
        questionBn: 'প্রেমের বিয়েতে পরিবারের অমত থাকলে কি কাজ হবে?',
        questionEn: 'Will this help if families oppose our love marriage?',
        answerBn: 'হ্যাঁ, পারস্পরিক শ্রদ্ধা ও পরিবারের মন পরিবর্তন করার বহু সফল দৃষ্টান্ত আমাদের রয়েছে।',
        answerEn: 'Yes, our rituals have softened parental reluctance and earned family blessings for hundreds of couples.'
      }
    ]
  },
  {
    id: 'svc-6',
    slug: 'career-job',
    titleBn: 'কর্ম ও চাকরি',
    titleEn: 'Career & Government Job Success',
    subtitleBn: 'চাকরির সমস্যা, পদোন্নতি, ব্যবসায়িক স্থায়িত্ব ও সফলতা।',
    subtitleEn: 'Unlock career breakthroughs, promotions, competitive exams and interviews.',
    shortDescBn: 'বহু চেষ্টা ও পরীক্ষা সত্ত্বেও সরকারি বা বেসরকারি চাকরি হচ্ছে না? অফিসে বসের সাথে বনিবনা নেই বা প্রমোশন আটকে আছে? সূর্য ও শনি দোষ খণ্ডনে সাফল্য অর্জন করুন।',
    shortDescEn: 'Struggling through competitive exams, job insecurity, or office politics? Surya and Shani remedial rituals clear roadblocks to professional glory.',
    fullDescBn: 'কর্মক্ষেত্রে সাফল্য কেবল মেধার ওপর নির্ভর করে না; ভাগ্যের অনুকূল বাতাসও প্রয়োজন হয়। গ্রহের দুর্বল অবস্থান বা দশম ভাবের প্রতিবন্ধকতা দূর করতে তান্ত্রিক রাজযোগ ও সূর্য সাধনার মাধ্যমে অভাবনীয় অগ্রগতি সম্ভব।',
    fullDescEn: 'Professional excellence requires karmic alignment. When the 10th house is afflicted by Rahu or debilitated Saturn, talent alone stalls. Ancient Rajayoga tantric infusions activate career momentum.',
    category: 'career',
    image: '/assets/images/svc_career_job_1790577214587.jpg',
    published: true,
    order: 6,
    benefitsBn: [
      'সরকারি ও বেসরকারি চাকরির ইন্টারভিউয়ে সফলতার হার বৃদ্ধি',
      'অফিসে উর্ধ্বতন কর্তৃপক্ষের সুদৃষ্টি ও প্রমোশন লাভ',
      'চাকরি হারানো বা বদলি সংক্রান্ত উদ্বেগ থেকে মুক্তি',
      'বিদেশে কাজের সুযোগ প্রাপ্তিতে সহায়তা'
    ],
    benefitsEn: [
      'Heightened success in competitive examinations & job interviews',
      'Winning management respect, recognition and swift promotions',
      'Shielding against layoffs, political sabotages and demotions',
      'Clearing planetary hurdles for overseas employment'
    ],
    processBn: [
      '১. দশম ভাব ও সূর্য-শনির অবস্থান নিবিড়ভাবে মূল্যায়ন',
      '২. শ্রী মাতঙ্গী ও আদিত্য হৃদয় তান্ত্রিক সংকল্প',
      '৩. কর্মসিদ্ধি যন্ত্র অভিষেক ও প্রাণ প্রতিষ্ঠা',
      '৪. সঠিক রত্ন ও রুদ্রাক্ষ পরামর্শ'
    ],
    processEn: [
      '1. Kundali 10th house & planetary transit diagnostic',
      '2. Sri Matangi & Aditya Tantra sankalp ceremony',
      '3. Consecration of Karma Siddhi Yantra',
      '4. Personalized sacred Rudraksha energized guidance'
    ],
    faqs: [
      {
        questionBn: 'আমি কি প্রতিযোগিতামূলক পরীক্ষায় সুবিধা পাব?',
        questionEn: 'Does this help with mental focus for competitive exams?',
        answerBn: 'হ্যাঁ, এটি একাগ্রতা, আত্মবিশ্বাস ও গ্রহীয় সমর্থন বৃদ্ধি করে আপনার সফলতার পথ খুলে দেয়।',
        answerEn: 'Yes, it stabilizes mental acuity, removes examination anxiety, and bolsters auspicious astral tides.'
      }
    ]
  },
  {
    id: 'svc-7',
    slug: 'health-life',
    titleBn: 'স্বাস্থ্য ও জীবন',
    titleEn: 'Spiritual Health & Vitality',
    subtitleBn: 'অসুখ, মানসিক চাপ, নেতিবাচক শক্তি দূর।',
    subtitleEn: 'Alleviate unexplained ailments, chronic depression, and astral heaviness.',
    shortDescBn: 'ডাক্তারি পরীক্ষায় কোনো রোগ ধরা পড়ছে না অথচ শরীর সর্বদাই অসুস্থ ও অবসাদগ্রস্ত থাকে? এটি হতে পারে তান্ত্রিক বন্ধন বা অশুভ শক্তির প্রভাব। মহামৃত্যুঞ্জয় ক্রিয়া দ্বারা আরোগ্য লাভ করুন।',
    shortDescEn: 'Suffering from chronic exhaustion and unexplainable pain despite medical clearances? Mahamrityunjaya tantra dissolves unseen negative psychic burdens.',
    fullDescBn: 'কখনও কখনও মানব শরীরে এমন শারীরিক বা মানসিক ক্লান্তি দেখা দেয় যার কোনো স্পষ্ট চিকিৎসা ব্যাখ্যা থাকে না। গৃহের বাস্তুদোষ বা কারও নেতিবাচক শক্তির আঘাত দূর করতে ভগবান শিবের মহামৃত্যুঞ্জয় মন্ত্র এবং ধন্বন্তরি সাধনা শরীর ও মনে নবপ্রাণের সঞ্চার করে। (বিশেষ দ্রষ্টব্য: এটি সর্বদা চিকিৎসকের চিকিৎসার পরিপূরক আধ্যাত্মিক শান্তি প্রক্রিয়া)।',
    fullDescEn: 'Unseen astral impurities or generational vastu afflictions can drain life force. Vedic Mahamrityunjaya and Dhanvantari ceremonies invoke restorative vital energy, bringing serene balance to mind and soul.',
    category: 'life',
    image: '/assets/images/svc_health_life_1790577227563.jpg',
    published: true,
    order: 7,
    benefitsBn: [
      'অকারণ ভয়, দুঃস্বপ্ন ও মানসিক অবসাদ থেকে চিরমুক্তি',
      'গৃহ ও শরীরে ইতিবাচক ও পবিত্র শক্তির সঞ্চার',
      'দীর্ঘদিনের দীর্ঘস্থায়ী ক্লান্তি ও আলস্য নিবারণ',
      'পরিবারের সদস্যদের ওপর সার্বিক আরোগ্য সুরক্ষা'
    ],
    benefitsEn: [
      'Relief from unexplainable panic, nightmares and chronic lethargy',
      'Infusing home and personal aura with sacred positive prana',
      'Dissolving persistent mental gloom and spiritual exhaustion',
      'Enfolding entire family in divine healing armor'
    ],
    processBn: [
      '১. শরীর ও গৃহের আভা (Aura) স্ক্যানিং',
      '২. লক্ষাধিক মহামৃত্যুঞ্জয় রুদ্রাভিষেক অনুষ্ঠান',
      '৩. বাস্তু দোষ নিবারক পবিত্র হোম ভস্ম বিতরণ',
      '৪. স্বাস্থ্যবর্ধক আরোগ্য রক্ষাকবচ প্রদান'
    ],
    processEn: [
      '1. Comprehensive personal & home aura scan',
      '2. Sacred Rudrabhishekam Mahamrityunjaya ritual',
      '3. Blessing and delivery of sacred sanctified bhasma',
      '4. Consecrated Arogya Raksha Kavach'
    ],
    faqs: [
      {
        questionBn: 'ডাক্তারের ওষুধ চলার সাথে সাথে কি এই পূজা করা যাবে?',
        questionEn: 'Can this run alongside ongoing medical treatments?',
        answerBn: 'অবশ্যই। আমরা চিকিৎসকের পরামর্শ ও চিকিৎসার প্রতি পূর্ণ শ্রদ্ধাশীল; এটি আধ্যাত্মিক শক্তি ও মানসিক শান্তি বৃদ্ধির প্রক্রিয়া।',
        answerEn: 'Absolutely. We always advise following medical advice; spiritual rituals fortify mental grit and vital prana.'
      }
    ]
  },
  {
    id: 'svc-8',
    slug: 'tona-totka',
    titleBn: 'টোনা-টোটকা ও নজরদোষ',
    titleEn: 'Evil Eye & Occult Shield (Tona-Totka)',
    subtitleBn: 'নজরদোষণ, কুচক্র, কালাজাদু থেকে সম্পূর্ণ মুক্তি।',
    subtitleEn: 'Neutralize black magic curses, witchcraft, and malicious hexes permanently.',
    shortDescBn: 'আপনার পরিবার বা সন্তানের ওপর কি কারও অশুভ দৃষ্টি পড়েছে? হঠাৎ করে সব কাজে বাধা, ঘরে অশান্তি বা রোগ লেগেই থাকছে? প্রাচীন টোটকা ও তান্ত্রিক কাটানের মাধ্যমে এখনই মুক্ত হোন।',
    shortDescEn: 'Is your household haunted by constant discord, unexplained breakdowns, or dark spells? Ancient Tarapith counter-tantra shatters evil eye permanently.',
    fullDescBn: 'কালাজাদু ও নজরদোষ কোনো কাল্পনিক বিষয় নয়; নেতিবাচক চিন্তা ও কুপ্রবৃত্তি অনেক সময় প্রবল অমঙ্গল বয়ে আনে। তারাপীঠের মহাশ্মশানের কঠোর তান্ত্রিক কাটান ক্রিয়ার দ্বারা সকল প্রকার অশুভ ভূত-প্রেত বা বশীকরণ কুপ্রভাব চিরতরে ধ্বংস করা হয়।',
    fullDescEn: 'Malicious psychic projections and occult hexes can ravage prosperity. Employing authentic Tarapith smashan tantra, Guruji cuts and cleanses all forms of negative sorcery, returning peace to your sanctuary.',
    category: 'protection',
    image: '/assets/images/svc_tona_totka_1790577239172.jpg',
    published: true,
    order: 8,
    benefitsBn: [
      'যেকোনো প্রকার কালাজাদু ও বাণ মারার ক্রিয়া সমূলে উৎপাটন',
      'শিশুদের নজরদোষ ও ঘনঘন অসুস্থ হওয়া দূরীকরণ',
      'গৃহের অশুভ ছায়া ও অশান্তিকর অনুভূতির বিনাশ',
      'আজীবন স্থায়ী পঞ্চমুখী বজরংবলী ও মা কালী সুরক্ষাকবচ'
    ],
    benefitsEn: [
      'Complete eradication of evil hexes, black spells and curses',
      'Protecting children and vulnerable persons from evil eye',
      'Clearing eerie atmospheres and heavy negative entities from homes',
      'Lifelong Panchamukhi Hanuman & Mahakali unyielding armor'
    ],
    processBn: [
      '১. লক্ষণ বিচার ও কালাজাদুর গভীরতা নির্ণয়',
      '২. তারাপীঠ মহাশ্মশানে বিশেষ কাটান ও দহন ক্রিয়া',
      '৩. গৃহ ও পরিবারের চার কোণে অদৃশ্য রক্ষাব্যূহ স্থাপন',
      '৪. সিদ্ধ ভৈরব সুরক্ষাকবচ ধারণ'
    ],
    processEn: [
      '1. Comprehensive hex and astral interference diagnosis',
      '2. Tarapith midnight counter-tantric purification sacrifice',
      '3. Energetic 4-corner boundary seal of the premises',
      '4. Wearing of consecrated Bhairava protective amulet'
    ],
    faqs: [
      {
        questionBn: 'কালাজাদু কাটার পর কি পুনরায় কেউ ক্ষতি করতে পারবে?',
        questionEn: 'Can someone re-curse me after the cleansing?',
        answerBn: 'না। আমাদের প্রদত্ত মহাকবচ একবার ধারণ করলে কোনো কুশক্তি তার ভেতরে প্রবেশ করতে পারে না।',
        answerEn: 'No. The bestowed Maha Kavach acts as a permanent psychic mirror, deflecting any future curses back to source.'
      }
    ]
  }
];

export const initialTestimonials: TestimonialItem[] = [
  {
    id: 'test-1',
    nameBn: 'সুদীপ্তা দে',
    nameEn: 'Sudipta Dey',
    locationBn: 'সল্টলেক, কলকাতা',
    locationEn: 'Salt Lake, Kolkata',
    reviewBn: '“আমি সত্যিই বিশ্বাস করতে পারিনি, কিন্তু আমার হারানো প্রেম ৩ সপ্তাহের মধ্যে নিজে থেকেই ফোন করে ফিরে এসেছে। আমার জীবনের সব আশা শেষ হয়ে গিয়েছিল। ধন্যবাদ শ্রদ্ধেয় গুরুজি।”',
    reviewEn: '"I honestly was skeptical, but my estranged partner called and returned to my life within 3 weeks. Guruji restored light when all hope felt lost. Deepest gratitude!"',
    serviceBn: 'ভালোবাসা ফিরে পাওয়া',
    serviceEn: 'Love Back Consultation',
    rating: 5,
    date: '14 Sep 2026',
    published: true
  },
  {
    id: 'test-2',
    nameBn: 'রাজীব সাহা',
    nameEn: 'Rajeev Saha',
    locationBn: 'শিলিগুড়ি, পশ্চিমবঙ্গ',
    locationEn: 'Siliguri, West Bengal',
    reviewBn: '“ব্যবসায়ে বহু সমস্যা ছিল, কোটি টাকার দেনা ও প্রতিদ্বন্দ্বীর কূটচালে দোকান বন্ধের উপক্রম হয়েছিল। গুরুজির দেওয়া কুবের যজ্ঞের পর এখন সব ঠিক হয়েছে। সত্যিই কাজ করে!”',
    reviewEn: '"Our wholesale business was crumbling under sudden heavy debt. After Guruji’s Kuber Yajna and shop unblocking ritual, our sales surged back. Unbelievable relief."',
    serviceBn: 'ব্যবসায় উন্নতি',
    serviceEn: 'Business Prosperity',
    rating: 5,
    date: '28 Aug 2026',
    published: true
  },
  {
    id: 'test-3',
    nameBn: 'অনিতা মণ্ডল',
    nameEn: 'Anita Mondal',
    locationBn: 'হাওড়া, পশ্চিমবঙ্গ',
    locationEn: 'Howrah, West Bengal',
    reviewBn: '“আমার জীবনে এত শান্তি আগে কখনো ছিল না। গুরুজির আশীর্বাদে সব বদলে গেছে! আমার মেয়ের বিয়ে ৫ বছর ধরে আটকে ছিল, কোনো কথাই টিকত না। আজ সে সুখে ঘর করছে।”',
    reviewEn: '"My daughter’s wedding had been blocked for 5 agonizing years with proposals failing at the last moment. Guruji’s Katyayani remedy made her marriage happen with a wonderful family!"',
    serviceBn: 'বিবাহ বাধা দূর',
    serviceEn: 'Marriage Obstacle Removal',
    rating: 5,
    date: '02 Sep 2026',
    published: true
  },
  {
    id: 'test-4',
    nameBn: 'অরিন্দম মুখোপাধ্যায়',
    nameEn: 'Arindam Mukherjee',
    locationBn: 'বর্ধমান',
    locationEn: 'Burdwan',
    reviewBn: '“পরিবারে দীর্ঘদিন ধরে এক অদ্ভুত নেতিবাচক পরিবেশ আর একের পর এক রোগ লেগেই ছিল। গুরুজির তান্ত্রিক কাটানের পর ঘর থেকে সেই ভারী অন্ধকার কেটে গেছে।”',
    reviewEn: '"A heavy cloud of sudden sickness and eerie dread had afflicted our household for months. Guruji’s Tarapith cleansing lifted the weight in a single night."',
    serviceBn: 'টোনা-টোটকা ও নজরদোষ',
    serviceEn: 'Evil Eye Neutralization',
    rating: 5,
    date: '19 Sep 2026',
    published: true
  }
];

export const initialSiteSettings: SiteSettings = {
  websiteName: 'KALAA JADU',
  taglineBn: 'তন্ত্র • মন্ত্র • কালাজাদু বিশেষজ্ঞ',
  taglineEn: 'Tantra • Mantra • Black Magic Specialist',
  phone: '+91 98765 43210',
  whatsappNumber: '+919876543210',
  whatsappDefaultMsg: 'Hello KALAA JADU, I would like to consult Guruji regarding my problem. Name: , Service: ',
  email: 'contact@kalaajadu.com',
  addressBn: 'তারাপীঠ মহাশ্মশান সংলগ্ন আশ্রম ও প্রধান কার্যালয়: দক্ষিণ কলকাতা, পশ্চিমবঙ্গ ৭০০০০০',
  addressEn: 'Tarapith Ashram & Principal Consultation Sanctum: South Kolkata, West Bengal 700029, India',
  workingHoursBn: '২৪x৭ আধ্যাত্মিক সেবা ও হোয়াটসঅ্যাপ হেল্পলাইন',
  workingHoursEn: '24/7 Spiritual Guidance & Direct WhatsApp Helpline',
  heroBadgeBn: '১০০% গোপনীয়তা | বাস্তব তন্ত্র | কার্যকর সমাধান',
  heroBadgeEn: 'REAL TANTRA | REAL SOLUTIONS | 100% CONFIDENTIAL',
  heroTitleMainBn: 'আপনার সমস্যার সমাধান',
  heroTitleMainEn: 'The Solution To Your Deepest Life Crises',
  heroTitleRedBn: 'কালো জাদুতে',
  heroTitleRedEn: 'In Ancient Tantra & Kalaa Jadu',
  heroSubtextBn: 'যে সমস্যাই হোক, সমাধান আছে... শুধু দরকার সঠিক তন্ত্র মন্ত্র এবং অভিজ্ঞ গুরুজির!',
  heroSubtextEn: 'Whatever the obstacle, an ancient spiritual remedy exists... with authentic Shabar Vidya and Guruji’s guidance!',
  videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  facebookUrl: 'https://facebook.com',
  instagramUrl: 'https://instagram.com',
  youtubeUrl: 'https://youtube.com',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14742.668729377484!2d88.3424!3d22.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02772594a11273%3A0xe96c4d7ec6bfa62e!2sKalighat%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  enableFloatingWhatsApp: true,
  heroBannerUrl: '/assets/images/hero_guruji_tantra_1790577086688.jpg',
  logoUrl: '/assets/images/kalaajadu_logo_transparent.svg',
  gurujiPhotoUrl: '/assets/images/guruji_portrait_1790577120687.jpg',
  gurujiTitleBn: 'তান্ত্রিক শিরোমণি গুরুদেব',
  gurujiTitleEn: 'Tantrik Shiromani Gurudev',
  gurujiNameBn: 'শ্রদ্ধেয় গুরুজি',
  gurujiNameEn: 'Venerated Guruji',
  gurujiExperienceBn: '৩০+ বছরের আধ্যাত্মিক সাধনা ও সিদ্ধি',
  gurujiExperienceEn: '30+ Years Tantra Sadhana & Siddhi',
  gurujiQuoteBn: '“যেখানে মানুষের চেষ্টা শেষ হয়, সেখান থেকেই তন্ত্রের মহাশক্তি কাজ শুরু করে।”',
  gurujiQuoteEn: '"Where human efforts reach an impasse, the ancient power of authentic Tantra begins."',
  gurujiBioBn: 'শ্রদ্ধেয় গুরুজি আসামের কামরূপ কামাখ্যা এবং বীরভূমের মহাপবিত্র তারাপীঠ মহাশ্মশানে বহু বৎসর কঠোর মৌন ও নিশাব্রত সাধনা সম্পন্ন করেছেন। শবর মন্ত্র, শ্রীবিদ্যা এবং বামমার্গের নিগূঢ় তত্ত্বসিদ্ধি অর্জন করে তিনি নিঃস্বার্থভাবে আর্ত মানুষের কল্যাণে আত্মনিয়োগ করেছেন।',
  gurujiBioEn: 'Having spent decades in intense nocturnal tapasya at Kamakhya Peeth and Tarapith Cremation Grounds, Guruji mastered rare Shabar mantras, Sri Vidya, and protective occult rites. His life is devoted to removing suffering and protecting the afflicted.',
  proofBannerUrl: '/assets/images/altar_proof_banner_1790577099294.jpg',
  proofTitleBn: 'প্রমাণ সহ সমাধান',
  proofTitleEn: 'Guaranteed Spiritual Remedies',
  proofDescBn: 'আমরা বহু বছরের অভিজ্ঞতাসম্পন্ন তান্ত্রিক ও কালাজাদু বিশেষজ্ঞদের একটি দল, যারা প্রাচীন তন্ত্র মন্ত্রের সাহায্যে আপনার সমস্যা সমাধানে পাশে আছি।',
  proofDescEn: 'With decades of austere Tantra Sadhana at Tarapith and Kamakhya, our team dispels generational curses and untangles the deepest relationship, business, and health dilemmas.',
  footerTagline: 'Tantra • Mantra • Black Magic Specialist | Your Problem... Our Power...',
  copyrightText: '© 2026 KALAA JADU. All Rights Reserved.',
  disclaimerText: '*এই সাইটের সমস্ত তথ্য ও পরামর্শ আধ্যাত্মিক বিশ্বাসের ওপর প্রতিষ্ঠিত। চিকিৎসা বা আইনি বিকল্প হিসেবে এটি বিবেচিত নয়।',
  guruDakshinaAmount: 151,
  guruDakshinaCurrency: 'INR (₹)',
  guruDakshinaQrUrl: '/assets/images/guru_dakshina_qr_1790579690317.jpg',
  paymentInstructionsBn: 'Cash, PhonePe, Google Pay, Paytm বা যেকোনো UPI অ্যাপের মাধ্যমে নির্ধারিত ১৫১ ₹ গুরুদক্ষিণা পাঠিয়ে Transaction ID অথবা রেফারেন্স প্রদান করুন।',
  paymentInstructionsEn: 'Pay fixed ₹151 Guru Dakshina via Cash, PhonePe, Google Pay, Paytm, or Another UPI and submit your Transaction ID / Reference below.',
  paymentAccountDetails: 'Google Pay / PhonePe / Paytm: 9876543210 | UPI ID: kalaajadu@upi | Cash (নগদ) Accepted in-person',
  trustBoxes: [
    {
      id: 'tb-1',
      titleBn: '১০০% গোপনীয়তা',
      titleEn: '100% Confidentiality',
      subtitleBn: 'আপনার পরিচয় সম্পূর্ণ গোপন',
      subtitleEn: 'Your privacy is our priority',
      icon: 'shield'
    },
    {
      id: 'tb-2',
      titleBn: 'অভিজ্ঞ গুরুজি',
      titleEn: 'Experienced Guruji',
      subtitleBn: 'বহু বছরের পরীক্ষিত অভিজ্ঞতা',
      subtitleEn: 'Years of proven result',
      icon: 'temple'
    },
    {
      id: 'tb-3',
      titleBn: 'সিদ্ধ মন্ত্র ও তন্ত্র',
      titleEn: 'Powerful Mantras',
      subtitleBn: 'প্রাচীন কামাখ্যা ও তারাপীঠ বিদ্যা',
      subtitleEn: 'Ancient Tantra Vidya',
      icon: 'trident'
    },
    {
      id: 'tb-4',
      titleBn: '২৪/৭ সহায়তা',
      titleEn: '24/7 Support',
      subtitleBn: 'যেকোনো সময় হোয়াটসঅ্যাপে যোগাযোগ',
      subtitleEn: 'Always here for you',
      icon: 'support'
    },
    {
      id: 'tb-5',
      titleBn: 'নিশ্চিত দিশা ও সুফল',
      titleEn: 'Guaranteed Guidance',
      subtitleBn: 'সঠিক বিধির মাধ্যমে নিশ্চিত ফল',
      subtitleEn: 'With proper guidance',
      icon: 'guarantee'
    }
  ]
};

export const initialConsultations: ConsultationRequest[] = [];

export const initialMessages: ContactMessage[] = [];
