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
    id: 'future-10-years',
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
    id: 'future-phrasal-10-4-b',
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
  }
];
