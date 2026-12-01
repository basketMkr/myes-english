/* Discorsi da preparare per le prove orali e scritte. Le parti tra **asterischi** sono i tempi verbali da notare. */
const SPEECHES = [
  {
    id: 'achievement-degree',
    tag: 'Revision 10 · Lesson 10.3 D',
    title: 'My greatest achievement',
    sub: 'La laurea: racconto con i narrative tenses e il Past Perfect Continuous.',
    prompts: [
      'What did you achieve?',
      'How did you feel before you started?',
      'What motivated you?',
      'What did you have to do to prepare/train for it?',
      'How did you feel while you were doing it?',
      'How long did it take you?',
      'How did you feel afterwards?'
    ],
    text: [
      "When I was nineteen, my academic record wasn't great, but I had a real hunger to study computer science. I **had always been** passionate about programming: two years earlier, a friend of mine **had introduced** me to that world, and for several months I **had been teaching** myself.",
      "At the beginning I **was** excited but also quite nervous, because I **had never studied** anything so technical at university level. What motivated me was the idea of turning my passion into a career.",
      "It **wasn't** easy. I **had to** study for hours every day, and while I **was preparing** for my exams, I often **felt** exhausted. Some subjects were really challenging.",
      "It **took** me three years of hard work and sacrifice, but I finally **got** my bachelor's degree. By the time I graduated, I **had been studying** almost non-stop for three years.",
      "Afterwards, I **felt** really proud of myself. I also **felt** relieved, because I **had been working** towards that goal for so long. For me, it **was** a huge achievement."
    ],
    mistakes: [
      ['scholar path', 'academic record', 'scholar = studioso (falso amico)'],
      ['introduced me in', 'introduced me to', 'introduce someone TO something'],
      ['studying self-taught', 'teaching myself', 'self-taught è un aggettivo: I was self-taught'],
      ['sacrifices and wet', 'sacrifices and sweat', 'wet = bagnato · sweat /swet/ = sudore'],
      ['bachelor degree', "bachelor's degree", "serve la 's"],
      ['for me was', 'it was', 'in inglese il soggetto non si omette mai'],
      ['I always had', 'I had always had', 'prima dei 19 anni → Past Perfect']
    ]
  },
  {
    id: 'future-10-years', paired: true,
    tag: 'Revision 10 · Lesson 10.4 A',
    title: "In 10 years' time",
    sub: 'Le tue risposte corrette all\'esercizio sui futuri: future continuous, future perfect, I doubt / I think.',
    prompts: [
      "What do you think you'll be doing in 10 years' time? (will be + -ing)",
      "What do you think you'll have done in 10 years' time? (will have + participio)",
      "How do you think your city / your country / the world will have changed in 50 years' time? (I hope… / I doubt… / I think…)"
    ],
    text: [
      "In ten years' time, **I'll be living** in a different house by the sea. **I'll** probably **have had** a child.",
      "In 50 years' time, I think there **will be** lots of robots in the streets, and robots **will have replaced** many jobs.",
      "I **doubt** that in 50 years' time people **will still be driving** cars."
    ],
    mistakes: [
      ['another house', 'a different house', 'another = un\'altra in più · different = diversa'],
      ['near the sea', 'by the sea', 'collocazione fissa: al mare = by the sea'],
      ['I thing', 'I think', 'think /θɪŋk/, lingua tra i denti · thing = cosa'],
      ['the world will have been several robot', 'there will be lots of robots', '"ci saranno" = there will be · plurale dopo several / lots of'],
      ['will have + participio = evento fisso futuro', 'azione GIÀ FINITA entro un momento futuro', 'avrò fatto · l\'evento in agenda è il Present Continuous'],
      ['I will be frying to London', 'I will be flying to London', 'fly = volare · fry = friggere']
    ]
  },
  {
    id: 'future-phrasal-10-4-b', paired: true,
    tag: 'Revision 10 · Lesson 10.4 B',
    title: 'Futuri + phrasal verbs (soluzioni del PDF)',
    sub: 'Le risposte ufficiali dell\'esercizio B: phrasal verbs al future perfect o al future continuous.',
    prompts: [
      "By this time next year, I'll ______ painting as a serious hobby. (take up)",
      "By the end of the month, I'll ______ junk food, and I won't miss it. (cut down on)",
      "Don't worry! Tomorrow at the event, you'll ______ at riding a unicycle with the rest of us. (have a go)",
      "In a few months, Sarah will ______ after saving enough to rent her own place. (stand on your own two feet)",
      "In two weeks, I'll ______ trying to learn this song if I can't play it properly by then. (give up)"
    ],
    text: [
      "By this time next year, **I'll have taken up** painting as a serious hobby.",
      "By the end of the month, **I'll have cut down on** junk food, and I won't miss it.",
      "Don't worry! Tomorrow at the event, **you'll be having a go** at riding a unicycle with the rest of us.",
      "In a few months, Sarah **will be standing on her own two feet** after saving enough to rent her own place.",
      "In two weeks, **I'll have given up** trying to learn this song if I can't play it properly by then."
    ],
    mistakes: [
      ["I'll have pay back", "I'll have paid back", 'dopo have sempre il participio (terza colonna)'],
      ["by next year, I'll take up", "by next year, I'll have taken up", 'by + momento futuro = will have + participio']
    ]
  },
  {
    id: 'oral-10-1-c', paired: true,
    tag: 'Esame orale · Lesson 10.1 C',
    title: 'By the age of 15 / 25',
    sub: 'Past Perfect. Risposte modello da adattare alla tua vita.',
    prompts: [
      'What had you done by the age of 15?',
      'What had you learnt to do?',
      "What hadn't you done?",
      'What had you done by the age of 25?',
      "Is there anything you wish you hadn't done?"
    ],
    text: [
      "By the age of fifteen, I **had** already **started** playing the guitar, and I **had been** to quite a few places in Italy with my family.",
      "I **had learnt** to swim and ride a bike, and I **had** just **started** learning English at school.",
      "I **hadn't travelled** abroad on my own yet, and I **had never lived** away from my parents.",
      "By the age of twenty-five, I **had graduated** from university and I **had** already **started** working in IT.",
      "I wish I **hadn't wasted** so much time at school. If I **had studied** harder, I **would have had** more options."
    ],
    mistakes: [
      ['two years ago (nel racconto al passato)', 'two years before / earlier', 'ago conta da adesso'],
      ['he already had gone', 'he had already gone', 'already va tra had e il participio'],
      ['I hadn\'t never', 'I had never / I hadn\'t ever', 'una sola negazione']
    ]
  },
  {
    id: 'oral-10-2-b', paired: true,
    tag: 'Esame orale · Lesson 10.2 B',
    title: 'What do you think happened?',
    sub: 'Modal perfects per le deduzioni: must have (100%), might / could have (50%), can\'t have (0%).',
    prompts: [
      'Nobody has seen the leader of your country for two weeks. Why not?',
      'The pizza delivery boy arrived eight times with pizza you didn\'t order.',
      'You had a strange rash all over your body. What caused it?',
      'Someone stole your diary. Your ex was in Austria. Who did it?',
      'Your sister has organised a family gathering for some "big news". What is it?'
    ],
    text: [
      "He **might have been** ill, or he **may have had** a family emergency. He **can't have left** the country without anyone noticing. Something serious **must have happened**.",
      "Someone **must have made** a mistake with the orders. It **might have been** a joke by one of my friends. I **can't have ordered** them myself: I was asleep!",
      "I **might have touched** something I'm allergic to, like a new soap. It **can't have been** the food, because I didn't eat anything unusual. It **must have been** an allergic reaction.",
      "My ex **can't have done** it, because they were in Austria. A neighbour **might have seen** something. It **must have been** someone who knew where I kept it.",
      "She **might have got** engaged, or she **could have found** a job abroad. She **must have decided** to tell us all together."
    ],
    mistakes: [
      ["It mustn't have been", "It can't have been", 'il contrario di must have è can\'t have'],
      ['It can\'t been', 'It can\'t have been', 'tre pezzi: modale + have + participio'],
      ['I might have left in the car', 'I must have left them in the car', '"devo averle" = sicurezza = must']
    ]
  },
  {
    id: 'oral-10-3-b', paired: true,
    tag: 'Esame orale · Lesson 10.3 B',
    title: 'Feelings and emotions',
    sub: 'Narrative tenses + aggettivi -ed / -ing. Risposte modello da adattare.',
    prompts: [
      'Describe a time when you felt exhilarated.',
      'What situations do you find particularly distressing? Why?',
      'Talk about a boring event you had to attend. How did you handle it?',
      "What was the most exciting news you've ever received?",
      "Discuss a challenging task you've completed recently.",
      'Share a situation where you were annoyed.',
      'Reflect on a time when you felt upset. How did you manage your emotions?'
    ],
    text: [
      "When I **finished** the Via degli Dei, I **felt** exhilarated. We **had been walking** for three days, and arriving in Florence **was** an exhilarating moment.",
      "I find it distressing when someone I love is ill, because I feel I can't do anything to help.",
      "Once I **had to** attend a three-hour meeting that **was** incredibly boring. I **was** so bored that I **started** taking notes just to stay awake.",
      "The most exciting news I've ever received **was** a job offer. I **had been waiting** for an answer for weeks, so I **was** really excited.",
      "Recently I **had to** coordinate a project with a very tight deadline. It **was** challenging because the requirements **kept** changing.",
      "I **was** really annoyed when my train **was** cancelled. I **had been waiting** on the platform for forty minutes!",
      "I **was** upset when a project I **had been working** on for months **was** cancelled. I **talked** to a friend and **went** for a long walk to calm down."
    ],
    mistakes: [
      ['I was boring', 'I was bored', '-ed = come mi sento · -ing = la cosa che lo provoca'],
      ['exchilarating', 'exhilarating', '/ɪɡˈzɪləreɪtɪŋ/ "ig-ZI-la-rei-ting"'],
      ['When they told me, I had worked', 'When they told me, I was working', '"stavo lavorando" = in corso → Past Continuous']
    ]
  },
  {
    id: 'oral-10-5-c', paired: true,
    tag: 'Esame orale · Lesson 10.5 C',
    title: 'If things had been different…',
    sub: 'Mixed conditional (risultato adesso → would + base) e 3rd conditional (risultato passato → would have + participio).',
    prompts: [
      'How would your life be different if you had picked up English as a child?',
      'If you had studied a different subject, what job would you be doing now?',
      'If you had married your first boyfriend / girlfriend, how would your life be different?',
      'Is there anything you would have done differently in your life? Do you have any regrets?',
      "Has fate intervened in your life? How would your life be different if you hadn't had those lucky breaks?"
    ],
    text: [
      "If I **had picked up** English as a child, I **would speak** it fluently now, and I **wouldn't need** to take this course!",
      "If I **had studied** economics, I **would** probably **be working** in a bank now.",
      "If I **had married** my first girlfriend, my life **would be** completely different. I probably **wouldn't live** in Bologna.",
      "Yes, I **would have travelled** more when I was younger. I wish I **had spent** a year abroad.",
      "Yes. If a friend of mine **hadn't introduced** me to programming, I **wouldn't be working** in IT today."
    ],
    mistakes: [
      ['If I would have known', 'If I had known', 'mai would nella parte con if'],
      ["I'd have bought a bigger house now", "I'd have a bigger house now", 'con now → would + base (mixed)'],
      ["we wouldn't bought", "we wouldn't have bought", 'tre pezzi anche al negativo']
    ]
  },
  {
    id: 'oral-10-5-d', paired: true,
    tag: 'Esame orale · Lesson 10.5 D',
    title: 'Learning languages',
    sub: 'Vocabolario della lezione: pick up, immersion, past your prime, spot patterns, have a shot at.',
    prompts: [
      'Do you find it easy to pick up languages?',
      'How have you learnt the languages you speak: by full immersion, or by memorising?',
      'Can you be past your prime when it comes to learning languages?',
      'Do you tend to spot patterns in a language easily?',
      'Which language would you like to have a shot at learning?'
    ],
    text: [
      "Not really. I **pick up** words quite easily when I hear them, but grammar takes me much longer.",
      "At school I **learnt** English mostly by memorising rules and lists. Now **I'm trying** to learn through immersion: films, podcasts and real conversations.",
      "I don't think you can ever be past your prime. Adults learn differently from children, but they can still learn very well if they're motivated.",
      "Yes, I tend to spot patterns quite easily, probably because of my background in programming.",
      "**I'd love** to have a shot at learning Chinese, especially because **I'm planning** a trip to China."
    ],
    mistakes: [
      ['pick up = raccogliere (sempre)', 'pick up a language = impararla senza studiarla', 'per caso, ascoltando'],
      ['If I can, I\'d…', 'If I could, I\'d…', 'nella parte con if va il passato (can → could)']
    ]
  }
];
