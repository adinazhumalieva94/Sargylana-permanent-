export interface Service {
  id: string;
  titleRu: string;
  titleEn: string;
  price: string;
  durationRu: string;
  durationEn: string;
  descriptionRu: string;
  descriptionEn: string;
  featuresRu: string[];
  featuresEn: string[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  textRu: string;
  textEn: string;
  serviceRu: string;
  serviceEn: string;
  date: string;
}

export interface FAQItem {
  id: string;
  questionRu: string;
  questionEn: string;
  answerRu: string;
  answerEn: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'brows' | 'lips' | 'all';
  beforeUrl: string;
  afterUrl: string;
}

export const servicesData: Service[] = [
  {
    id: 'brows',
    titleRu: 'Пудровые Брови (Ombre Powder Brows)',
    titleEn: 'Ombre Powder Brows',
    price: '$450',
    durationRu: '2.5 часа',
    durationEn: '2.5 hours',
    descriptionRu: 'Современная бесконтактная техника теневого напыления. Создает эффект естественных, ухоженных бровей с мягким градиентом. Без боли, отеков и синевы со временем.',
    descriptionEn: 'Modern non-contact shadow shading technique. Creates the effect of natural, well-groomed eyebrows with a soft gradient. Painless, swelling-free, and guaranteed no color change over time.',
    featuresRu: [
      'Безболезненная техника (используется аппликационная анестезия)',
      'Эффект держится от 1.5 до 2 лет',
      'Естественный вид сразу после процедуры',
      'Одноразовые стерильные картриджи премиум-класса'
    ],
    featuresEn: [
      'Painless technique (highly effective topical anesthesia used)',
      'Effect lasts from 1.5 to 2 years',
      'Natural healed look immediately after procedure',
      'Single-use sterile premium class cartridges'
    ]
  },
  {
    id: 'lips',
    titleRu: 'Акварельные Губы (Lip Blush / Aquarelle)',
    titleEn: 'Aquarelle Lip Blush',
    price: '$500',
    durationRu: '3 часа',
    durationEn: '3 hours',
    descriptionRu: 'Насыщение губ мягким, естественным пигментом. Возвращает четкий контур, маскирует асимметрию, придает сочность и визуальный объем. Идеальный тон каждый день без помады.',
    descriptionEn: 'Infusing lips with soft, natural pigment. Restores clear definition, conceals asymmetry, provides juiciness and visual volume. Perfect tint every single day without lipstick.',
    featuresRu: [
      'Визуальное увеличение объема и сочности',
      'Исправление легкой асимметрии и бледности губ',
      'Стойкость цвета от 2 до 3 лет',
      'Широкая палитра премиальных нюдовых и сочных оттенков'
    ],
    featuresEn: [
      'Visual increase of lip fullness and freshness',
      'Correction of minor asymmetry and pale/faded borders',
      'Color durability from 2 to 3 years',
      'Wide palette of premium nude and rich shades'
    ]
  },
  {
    id: 'correction',
    titleRu: 'Коррекция (Touch-Up / Refinement)',
    titleEn: 'Touch-Up / Touch-Up',
    price: '$200',
    durationRu: '1.5 часа',
    durationEn: '1.5 hours',
    descriptionRu: 'Рекомендуемая повторная процедура через 1–2 месяца. Позволяет закрепить пигмент, доработать насыщенность, исправить возможные пробелы после заживления и продлить эффект.',
    descriptionEn: 'Recommended follow-up session within 1-2 months. Secures pigment, refines saturation, corrects minor gaps after healing, and significantly extends the duration of the effect.',
    featuresRu: [
      'Обязательно для идеального долгосрочного результата',
      'Финальная прорисовка и фиксация пигмента',
      'Коррекция насыщенности по вашему желанию'
    ],
    featuresEn: [
      'Essential for an ideal long-term result',
      'Final touch and pigment retention setting',
      'Saturation adjustment based on your preferences'
    ]
  }
];

export const reviewsData: Review[] = [
  {
    id: '1',
    name: 'Мария К.',
    rating: 5,
    textRu: 'Делала пудровые брови у мастера в Чикаго. Результат превзошел все ожидания! Форма идеальная, цвет подобрали под мой цветотип. Очень мягкое напыление, зажили за 5 дней без корок. Огромное спасибо за профессионализм и уютную атмосферу!',
    textEn: 'I did ombre powder brows with the master in Chicago. The result exceeded all expectations! The shape is perfect, and the color was chosen precisely to match my type. Very soft shading, healed in 5 days without crusts. Thank you so much for the professionalism and cozy atmosphere!',
    serviceRu: 'Пудровые Брови',
    serviceEn: 'Ombre Powder Brows',
    date: '15.06.2026'
  },
  {
    id: '2',
    name: 'Elena S.',
    rating: 5,
    textRu: 'Сделала здесь акварельные губы и я просто влюблена! Цвет невероятно естественный, губы выглядят объемнее и всегда свежие. Салон идеально чистый, стерильный и современный. Мастер объясняла каждый шаг. Очень рекомендую всем в Чикаго!',
    textEn: 'I had my Lip Blush done here and I am absolutely in love! The color is incredibly natural, my lips look fuller and always fresh. The salon is beautifully clean, very sterile and modern. The master explained every step. Highly recommend to everyone in Chicago!',
    serviceRu: 'Акварельные Губы',
    serviceEn: 'Aquarelle Lip Blush',
    date: '02.06.2026'
  },
  {
    id: '3',
    name: 'Анна В.',
    rating: 5,
    textRu: 'Замечательный русскоязычный мастер! Очень долго искала профессионала в Чикаго и счастлива, что нашла. Сделали коррекцию бровей и губы. Процедура прошла абсолютно безболезненно. Качество пигментов на высоте, ничего не поменяло цвет со временем. 10 из 10!',
    textEn: 'Wonderful Russian-speaking master! I looked for a true professional in Chicago for a long time and I am so happy I found her. We did brows touch-up and lips. The procedure was absolutely painless. The pigment quality is top-notch, no color shift over time. 10 out of 10!',
    serviceRu: 'Брови + Губы (Комплекс)',
    serviceEn: 'Brows + Lips Combo',
    date: '28.05.2026'
  },
  {
    id: '4',
    name: 'Olga T.',
    rating: 5,
    textRu: 'Лучший мастер перманентного макияжа в Чикаго. Профессиональная, аккуратная, использует современное оборудование. Мои пудровые брови выглядят настолько реалистично, что экономят мне 15 минут каждое утро. Мастер говорит на русском и английском, это очень удобно!',
    textEn: 'The best permanent makeup artist in Chicago. Professional, gentle, uses state-of-the-art tools. My ombre brows look so realistic and saved me 15 minutes every morning. The master speaks Russian and English, which was very helpful!',
    serviceRu: 'Пудровые Брови',
    serviceEn: 'Ombre Powder Brows',
    date: '10.05.2026'
  }
];

export const faqData: FAQItem[] = [
  {
    id: 'faq-1',
    questionRu: 'Больно ли делать перманентный макияж?',
    questionEn: 'Is permanent makeup painful?',
    answerRu: 'Процедура абсолютно комфортна! Мы используем современную высокоэффективную аппликационную анестезию (крем и гель вторичного действия), которая полностью блокирует чувствительность. Большинство клиентов чувствуют лишь легкое щекотание или вибрацию.',
    answerEn: 'The procedure is completely comfortable! We use modern highly effective topical anesthesia (numbing cream and secondary gel) which completely blocks sensitivity. Most clients feel only a light tickle or slight vibration.'
  },
  {
    id: 'faq-2',
    questionRu: 'Сколько держится эффект бровей и губ?',
    questionEn: 'How long does the eyebrow and lip effect last?',
    answerRu: 'Пудровые брови держатся от 1.5 до 2 лет, акварельные губы — от 2 до 3 лет. Стойкость зависит от типа кожи, возраста, обмена веществ и образа жизни (например, частоты пребывания на солнце).',
    answerEn: 'Ombre powder brows last from 1.5 to 2 years, while lip blush lasts from 2 to 3 years. Durability depends on your skin type, age, metabolism, and lifestyle (e.g. sun exposure).'
  },
  {
    id: 'faq-3',
    questionRu: 'Нужна ли коррекция и когда её делать?',
    questionEn: 'Is a touch-up necessary and when should it be done?',
    answerRu: 'Да, коррекция (Touch-up) через 4–6 недель после первой процедуры обязательна в 90% случаев. Это связано с тем, что после первого заживления организм может вывести часть пигмента (остается 40-70% цвета). Коррекция позволяет добиться идеальной насыщенности и равномерности, удваивая срок носки.',
    answerEn: 'Yes, a touch-up (correction) 4-6 weeks after the initial procedure is recommended in 90% of cases. After the initial healing, the body may naturally shed some pigment (leaving about 40-70% retention). The touch-up allows us to achieve ideal saturation and uniformity, doubling the wear time.'
  },
  {
    id: 'faq-4',
    questionRu: 'Как проходит процесс заживления?',
    questionEn: 'What is the healing process like?',
    answerRu: 'В первые 1-2 дня цвет может казаться ярче обычного — это норма. На 3-4 день начинается легкое незаметное шелушение (без страшных корок). К 5-7 дню шелушение завершается. Окончательный цвет стабилизируется в течение 3-4 недель, становясь мягким и натуральным.',
    answerEn: 'In the first 1-2 days, the color may seem brighter than normal - this is completely expected. On days 3-4, light, barely noticeable peeling begins (no scary hard scabs). By day 5-7, peeling finishes. The final color stabilizes over 3-4 weeks, turning soft and natural.'
  },
  {
    id: 'faq-5',
    questionRu: 'Какие пигменты и оборудование вы используете?',
    questionEn: 'What pigments and equipment do you use?',
    answerRu: 'Мы работаем исключительно на сертифицированном премиальном оборудовании США и используем гипоаллергенные пигменты премиум-класса, которые со временем не уходят в нежелательные цвета (красный, синий, зеленый), а мягко и равномерно светлеют.',
    answerEn: 'We work exclusively with US-certified premium equipment and use premium hypoallergenic pigments that do not shift into unwanted hues (red, blue, green) over time. Instead, they gently and evenly fade.'
  },
  {
    id: 'faq-6',
    questionRu: 'Каковы противопоказания к процедуре?',
    questionEn: 'What are the contraindications to the procedure?',
    answerRu: 'Основные противопоказания: инсулинозависимый сахарный диабет, плохая свертываемость крови, келоидные рубцы, обострение кожных заболеваний в зоне нанесения, беременность и период лактации (первые 3-4 месяца), простуда и высокая температура.',
    answerEn: 'Main contraindications include: insulin-dependent diabetes, poor blood clotting, keloid scars, flare-ups of skin diseases in the application area, pregnancy and breastfeeding (first 3-4 months), cold symptoms or fever.'
  }
];
