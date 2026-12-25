/* ==========================================================
   Содержание урока. Всё, что видит ученик, лежит здесь.
   kind: warmup | pack | desk | flip | words | choose | quiz |
         match | order | fix | type | checklist | speak
   ========================================================== */

const LESSON = {

  /* ---------- ЭТАП 1 ---------- */
  1: [
    {
      id: 's1-warmup',
      kind: 'warmup',
      star: true,
      title: 'Шесть вопросов',
      instr: 'Открывай карточку, отвечай вслух, переходи к следующей. Подсказка внутри — не готовый ответ, а опора.',
      doneText: 'все карточки открыты',
      cards: [
        { q: 'Do you like travelling?', a: ['Yes, I do.', 'No, I don\'t. I like staying at home.', 'I like travelling a lot.'] },
        { q: 'Do you like Christmas?', a: ['Yes, I do. I like Christmas.', 'I like the lights and the food.'] },
        { q: 'What country do you want to visit?', a: ['I want to visit Italy.', 'I want to visit Japan.', 'I want to visit the USA.'] },
        { q: 'Do you know the USA?', a: ['Yes, I know the USA.', 'No, I don\'t. But I know the UK.'] },
        { q: 'Are you from Russia?', a: ['Yes, I am. I am from Russia.', 'I am from Russia. I live in Moscow.'] },
        { q: 'Is Japan in Asia?', a: ['Yes, it is. Japan is in Asia.', 'Yes. Japan and China are in Asia.'] }
      ]
    }
  ],

  /* ---------- ЭТАП 2 ---------- */
  2: [
    {
      id: 's2-pack',
      kind: 'pack',
      star: true,
      title: 'Положи в чемодан',
      instr: 'Нажимай на предметы, которые нужны в поездке. Нужно шесть. Остальные остаются дома — и у каждого есть причина.',
      doneText: 'чемодан собран',
      items: [
        { en: 'suitcase', ru: 'чемодан', icon: 'i-suitcase', ok: true },
        { en: 'passport', ru: 'паспорт', icon: 'i-passport', ok: true },
        { en: 'ticket', ru: 'билет', icon: 'i-ticket', ok: true },
        { en: 'boarding pass', ru: 'посадочный талон', icon: 'i-boarding', ok: true },
        { en: 'airport', ru: 'аэропорт', icon: 'i-plane', ok: true },
        { en: 'hotel', ru: 'отель', icon: 'i-hotel', ok: true },
        { en: 'piano', ru: 'пианино', icon: 'i-piano', ok: false, why: 'Пианино в чемодан не влезет.' },
        { en: 'cat', ru: 'кот', icon: 'i-cat', ok: false, why: 'Кот пусть ждёт дома.' },
        { en: 'sofa', ru: 'диван', icon: 'i-sofa', ok: false, why: 'Диван остаётся в комнате.' },
        { en: 'lamp', ru: 'лампа', icon: 'i-lamp', ok: false, why: 'Лампа уже есть в отеле.' },
        { en: 'flowers', ru: 'цветы', icon: 'i-flower', ok: false, why: 'Цветы не пройдут контроль.' },
        { en: 'snowman', ru: 'снеговик', icon: 'i-snowman', ok: false, why: 'Снеговик растает в аэропорту.' }
      ]
    },
    {
      id: 's2-flip',
      kind: 'flip',
      star: true,
      title: 'Шесть слов наизнанку',
      instr: 'Переверни каждую карточку. На обороте — перевод и как это произносится. Проговори слово вслух, пока смотришь.',
      doneText: 'все карточки перевёрнуты',
      cards: [
        { en: 'suitcase', ru: 'чемодан', say: '[СУУТ-кейс]' },
        { en: 'passport', ru: 'паспорт', say: '[ПААС-пот]' },
        { en: 'ticket', ru: 'билет', say: '[ТИК-ит]' },
        { en: 'boarding pass', ru: 'посадочный талон', say: '[БОО-динг пасс]' },
        { en: 'airport', ru: 'аэропорт', say: '[ЭЭА-пот]' },
        { en: 'hotel', ru: 'отель', say: '[хоу-ТЭЛ]' }
      ]
    },
    {
      id: 's2-check',
      kind: 'quiz',
      star: true,
      title: 'Проверь себя',
      instr: 'Выбери английское слово. Если сомневаешься — вспомни картинку из чемодана.',
      doneText: 'пять из пяти',
      questions: [
        { q: 'посадочный талон', options: ['passport', 'boarding pass', 'ticket'], answer: 1 },
        { q: 'чемодан', options: ['hotel', 'suitcase', 'cat'], answer: 1 },
        { q: 'паспорт', options: ['passport', 'ticket', 'airport'], answer: 0 },
        { q: 'место, где ты спишь в другом городе', options: ['airport', 'ticket', 'hotel'], answer: 2 },
        { q: 'билет', options: ['ticket', 'suitcase', 'boarding pass'], answer: 0 }
      ]
    }
  ],

  /* ---------- ЭТАП 3 ---------- */
  3: [
    {
      id: 's3-desk',
      kind: 'desk',
      star: true,
      title: 'Найди на столе',
      instr: 'Стол перед вылетом. Найди два предмета — по очереди, как просит задание.',
      doneText: 'оба предмета найдены',
      items: [
        { en: 'passport', ru: 'паспорт', icon: 'i-passport' },
        { en: 'boarding pass', ru: 'посадочный талон', icon: 'i-boarding' },
        { en: 'ticket', ru: 'билет', icon: 'i-ticket' },
        { en: 'menu', ru: 'меню', icon: 'i-menu' },
        { en: 'map', ru: 'карта', icon: 'i-map' },
        { en: 'coffee', ru: 'кофе', icon: 'i-cup' },
        { en: 'cake', ru: 'торт', icon: 'i-cake' },
        { en: 'flowers', ru: 'цветы', icon: 'i-flower' },
        { en: 'cat', ru: 'кот', icon: 'i-cat' }
      ],
      find: [
        { target: 'passport', prompt: 'Нажми на паспорт' },
        { target: 'boarding pass', prompt: 'Теперь нажми на посадочный талон' }
      ]
    },
    {
      id: 's3-board',
      kind: 'quiz',
      star: true,
      title: 'Табло рейсов',
      instr: 'Прочитай табло и ответь на вопросы. Рейс в 10:30 — тот самый.',
      doneText: 'табло прочитано',
      board: {
        caption: 'Departures · сегодня',
        head: ['Flight', 'To', 'Gate', 'Time'],
        rows: [
          ['BA 214', 'Rome', '4', '10:30'],
          ['SU 118', 'Berlin', '7', '11:15'],
          ['AA 905', 'New York', '2', '12:40'],
          ['BA 331', 'London', '5', '13:05']
        ]
      },
      questions: [
        { q: 'Where does flight BA 214 go?', options: ['Rome', 'Berlin', 'New York'], answer: 0 },
        { q: 'What gate is the flight to New York?', options: ['Gate 7', 'Gate 2', 'Gate 5'], answer: 1 },
        { q: 'What time is the flight to Berlin?', options: ['10:30', '11:15', '12:40'], answer: 1 },
        { q: 'The flight to London is at gate ___.', options: ['2', '4', '5'], answer: 2 }
      ]
    },
    {
      id: 's3-tobe',
      kind: 'choose',
      star: true,
      title: 'Кто откуда',
      instr: 'Вставь am, is или are. Смотри на подлежащее: I → am, he / she / it → is, you / we / they → are.',
      doneText: 'шесть из шести',
      options: ['am', 'is', 'are'],
      questions: [
        { text: 'I ___ from Russia.', answer: 0 },
        { text: 'She ___ from Spain.', answer: 1 },
        { text: 'They ___ from Italy.', answer: 2 },
        { text: 'We ___ at the airport.', answer: 2 },
        { text: 'He ___ from the USA.', answer: 1 },
        { text: 'You ___ from the UK.', answer: 2 }
      ]
    },
    {
      id: 's3-fix',
      kind: 'fix',
      star: true,
      title: 'Find and fix the mistake',
      instr: 'В каждом предложении одна ошибка. Нажми на неверное слово, потом выбери правильное.',
      doneText: 'все четыре исправлены',
      items: [
        { words: ['She', 'are', 'from', 'Spain.'], wrong: 1, options: ['am', 'is', 'are'], answer: 1 },
        { words: ['They', 'is', 'from', 'Italy.'], wrong: 1, options: ['am', 'is', 'are'], answer: 2 },
        { words: ['He', 'am', 'from', 'the', 'USA.'], wrong: 1, options: ['am', 'is', 'are'], answer: 1 },
        { words: ['I', 'is', 'from', 'Russia.'], wrong: 1, options: ['am', 'is', 'are'], answer: 0 }
      ]
    }
  ],

  /* ---------- ЭТАП 4 ---------- */
  4: [
    {
      id: 's4-match',
      kind: 'match',
      star: true,
      title: 'Страна и национальность',
      instr: 'Нажми на страну, потом на подходящую национальность. Шесть пар — и звезда.',
      doneText: 'шесть пар',
      leftTitle: 'Country',
      rightTitle: 'Nationality',
      pairs: [
        { l: 'the USA', r: 'American' },
        { l: 'the UK', r: 'British' },
        { l: 'Japan', r: 'Japanese' },
        { l: 'China', r: 'Chinese' },
        { l: 'Italy', r: 'Italian' },
        { l: 'Spain', r: 'Spanish' }
      ]
    },
    {
      id: 's4-guess',
      kind: 'quiz',
      star: true,
      title: 'Угадай страну',
      instr: 'Четыре загадки. Читай подсказки и выбирай страну.',
      doneText: 'четыре из четырёх',
      questions: [
        { q: 'People speak Chinese here. Beijing is here. Pandas live here.', options: ['China', 'Japan', 'the UK'], answer: 0 },
        { q: 'This country is an island. Big Ben is here. People speak English.', options: ['the USA', 'the UK', 'Italy'], answer: 1 },
        { q: 'Tacos are from this country.', options: ['Spain', 'Mexico', 'Brazil'], answer: 1 },
        { q: 'The Statue of Liberty is here. New York is here.', options: ['the USA', 'the UK', 'China'], answer: 0 }
      ]
    },
    {
      id: 's4-tf',
      kind: 'quiz',
      star: true,
      variant: 'tf',
      title: 'True or false',
      instr: 'Правда или нет. Читай внимательно — два предложения похожи, но разные.',
      doneText: 'шесть из шести',
      questions: [
        { q: 'The Statue of Liberty is in Italy.', options: ['True', 'False'], answer: 1, why: 'The Statue of Liberty is in the USA.' },
        { q: 'The Eiffel Tower is in the USA.', options: ['True', 'False'], answer: 1, why: 'The Eiffel Tower is in France.' },
        { q: 'Beijing is in China.', options: ['True', 'False'], answer: 0 },
        { q: 'Chinese people are from Japan.', options: ['True', 'False'], answer: 1, why: 'Chinese people are from China. People from Japan are Japanese.' },
        { q: 'Both Japan and China are in Asia.', options: ['True', 'False'], answer: 0 },
        { q: 'The UK and the USA are the same country.', options: ['True', 'False'], answer: 1, why: 'The UK is London, the USA is New York.' }
      ]
    },
    {
      id: 's4-type',
      kind: 'type',
      star: true,
      title: 'Закончи предложение',
      instr: 'Напиши национальность. Большая буква не важна — проверка не строгая.',
      doneText: 'четыре из четырёх',
      questions: [
        { text: 'She is from Japan. She is', answer: 'Japanese', hint: 'Japan → Japan___' },
        { text: 'They are from China. They are', answer: 'Chinese', hint: 'China → Chin___' },
        { text: 'He is from Germany. He is', answer: 'German', hint: 'Germany → German' },
        { text: 'We are from Russia. We are', answer: 'Russian', hint: 'Russia → Russia___' }
      ]
    },
    {
      id: 's4-pron',
      kind: 'speak',
      star: true,
      title: 'Произношение',
      instr: 'Три слова, на которых мы спотыкаемся. Прочитай вслух, я послушаю.',
      doneText: 'прочитано вслух',
      cards: [
        { w: 'China', ipa: '/ˈtʃaɪnə/', ru: 'ЧАЙ-на', tip: 'не «чина» — в начале звук ч' },
        { w: 'Chinese', ipa: '/ˌtʃaɪˈniːz/', ru: 'чай-НИЗ', tip: 'ударение в конце, длинная и' },
        { w: 'German', ipa: '/ˈdʒɜːmən/', ru: 'ДЖЁ-ман', tip: 'первый звук — дж, как в judge' }
      ],
      action: 'Мы прочитали все три'
    }
  ],

  /* ---------- ЭТАП 5 ---------- */
  5: [
    {
      id: 's5-menu',
      kind: 'words',
      star: false,
      title: 'Меню',
      instr: 'Два слова здесь новые, остальные ты уже знаешь. Посмотри и назови вслух то, что хочешь заказать.',
      words: [
        { en: 'menu', ru: 'меню', say: '[МЭ-нью]', isNew: true },
        { en: 'hot chocolate', ru: 'горячий шоколад', say: '[хот ЧО-ко-лейт]', isNew: true },
        { en: 'tea', ru: 'чай', say: '[тии]' },
        { en: 'coffee', ru: 'кофе', say: '[КО-фи]' },
        { en: 'cake', ru: 'торт, пирожное', say: '[кейк]' }
      ]
    },
    {
      id: 's5-order',
      kind: 'order',
      star: true,
      title: 'Собери заказ',
      instr: 'Нажимай на слова по порядку. Получится фраза, которую можно сказать официанту.',
      doneText: 'два заказа собраны',
      sentences: [
        { chips: ['I', 'want', 'hot chocolate', 'and', 'cake', '.'], hint: 'Сначала кто, потом что хочет.' },
        { chips: ['I', 'like', 'tea', 'and', 'cake', '.'], hint: 'I like — мне нравится.' }
      ]
    },
    {
      id: 's5-speak',
      kind: 'speak',
      star: true,
      title: 'Скажи вслух',
      instr: 'Закажи то, что выберешь. Две фразы — и достаточно.',
      doneText: 'заказ сделан',
      cards: [
        { w: 'I want ___ , please.', ipa: 'I want hot chocolate, please.', ru: 'Я хочу ___, пожалуйста.' },
        { w: 'It is very good.', ipa: 'It is very good.', ru: 'Это очень вкусно.' }
      ],
      action: 'Заказ сделан вслух'
    }
  ],

  /* ---------- ЭТАП 6 ---------- */
  6: [
    {
      id: 's6-choose',
      kind: 'choose',
      star: true,
      title: '1. Choose am / is / are',
      instr: 'Шесть предложений. Смотри, кто впереди — от этого зависит форма.',
      doneText: 'шесть из шести',
      options: ['am', 'is', 'are'],
      questions: [
        { text: 'She ___ from Japan.', answer: 1 },
        { text: 'They ___ from China.', answer: 2 },
        { text: 'Both Japan and China ___ in Asia.', answer: 2 },
        { text: 'My friend ___ from Brazil.', answer: 1 },
        { text: 'We ___ from Russia.', answer: 2 },
        { text: 'I ___ not from the USA.', answer: 0 }
      ]
    },
    {
      id: 's6-neg',
      kind: 'choose',
      star: true,
      title: '2. Make it negative',
      instr: 'Выбери отрицательную форму. is not → isn\'t, are not → aren\'t, am not → am not.',
      doneText: 'пять из пяти',
      options: ['isn\'t', 'aren\'t', 'am not'],
      questions: [
        { text: 'She ___ from Japan.', answer: 0 },
        { text: 'They ___ from China.', answer: 1 },
        { text: 'I ___ from the USA.', answer: 2 },
        { text: 'He ___ American.', answer: 0 },
        { text: 'We ___ from Spain.', answer: 1 }
      ]
    },
    {
      id: 's6-order',
      kind: 'order',
      star: true,
      title: '3. Put the words in order',
      instr: 'Собери утверждение из слов. Точка уже стоит — она последняя.',
      doneText: 'четыре предложения',
      sentences: [
        { chips: ['She', 'is', 'from', 'Japan', '.'], hint: 'Кто → форма to be → откуда.' },
        { chips: ['They', 'are', 'from', 'China', '.'], hint: 'They всегда с are.' },
        { chips: ['They', 'are', 'both', 'Italian', '.'], hint: 'both ставим после are.' },
        { chips: ['I', 'am', 'from', 'Russia', '.'], hint: 'I всегда с am.' }
      ]
    },
    {
      id: 's6-questions',
      kind: 'order',
      star: true,
      title: '4. Make questions',
      instr: 'В вопросе форма to be выходит вперёд. Собери три вопроса.',
      doneText: 'три вопроса',
      sentences: [
        { chips: ['Is', 'she', 'American', '?'], hint: 'Is + she + ...' },
        { chips: ['Are', 'they', 'from', 'Brazil', '?'], hint: 'Are + they + ...' },
        { chips: ['Is', 'he', 'from', 'the USA', '?'], hint: 'the USA — с артиклем the.' }
      ]
    },
    {
      id: 's6-fix',
      kind: 'fix',
      star: true,
      title: '5. Find the mistake',
      instr: 'Четыре предложения с ошибкой. Нажми на неверное слово, потом выбери правильное.',
      doneText: 'все четыре исправлены',
      items: [
        { words: ['They', 'is', 'from', 'Brazil', '.'], wrong: 1, options: ['am', 'is', 'are'], answer: 2 },
        { words: ['She', 'are', 'British', '.'], wrong: 1, options: ['am', 'is', 'are'], answer: 1 },
        { words: ['Is', 'they', 'from', 'Japan', '?'], wrong: 1, options: ['Is', 'Are', 'Am'], answer: 1 },
        { words: ['We', 'am', 'from', 'Russia', '.'], wrong: 1, options: ['am', 'is', 'are'], answer: 2 }
      ]
    }
  ],

  /* ---------- ЭТАП 7 ---------- */
  7: [
    {
      id: 's7-postcards',
      kind: 'postcards',
      star: false,
      title: 'Три открытки-подсказки',
      instr: 'Готового рассказа нет. Есть три начала — бери любое и продолжай своим.',
      cards: [
        { title: 'Начало', lines: ['I am from Russia. I am in ___ now.', 'This city is beautiful.'] },
        { title: 'Человек рядом', lines: ['This is Anna. She is from ___.', 'She is ___. She is not from ___.'] },
        { title: 'Двое', lines: ['They are from ___. They are not from ___.', 'Are they ___? Both of them are ___.'] }
      ]
    },
    {
      id: 's7-build',
      kind: 'order',
      star: true,
      title: 'Собери каркас',
      instr: 'Три предложения, без которых рассказ не соберётся. Потом замени страны на свои.',
      doneText: 'каркас собран',
      sentences: [
        { chips: ['She', 'is', 'from', 'Spain', '.'], hint: 'Утверждение о человеке.' },
        { chips: ['They', 'are', 'not', 'American', '.'], hint: 'Отрицание: are not.' },
        { chips: ['Are', 'they', 'from', 'Japan', '?'], hint: 'Вопрос: are впереди.' }
      ]
    },
    {
      id: 's7-check',
      kind: 'checklist',
      star: true,
      title: 'Всё на месте?',
      instr: 'Отмечай пункты по мере того, как говоришь. Это твой план рассказа, а не тест.',
      doneText: 'все пункты',
      items: [
        { t: 'Страна', n: 'I am in Italy now. / This country is Japan.' },
        { t: 'Национальность', n: 'She is Japanese. He is Italian.' },
        { t: 'Человек или люди', n: 'He is from Brazil. They are from China.' },
        { t: 'Одно отрицание', n: 'They are not American. / She isn\'t from the UK.' },
        { t: 'Один вопрос', n: 'Is he from the USA? / Are they Spanish?' },
        { t: 'Слово both', n: 'Both girls are from Spain. / They are both Italian.' }
      ]
    },
    {
      id: 's7-speak',
      kind: 'speak',
      star: true,
      title: 'Расскажи',
      instr: 'Четыре–шесть предложений вслух. Не читай — говори. Если не хватает слова, вернись к чек-листу.',
      doneText: 'рассказ прозвучал',
      action: 'Рассказ готов'
    }
  ]
};
