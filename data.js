// Начальный набор каталога видеоблогеров (только блогеры со своим сайтом)
const BLOGGERS = [
  {
    name: "MrBeast", niche: "Развлечения", desc: "Самый популярный видеоблогер мира: масштабные челленджи, раздачи денег и благотворительные проекты.",
    subs: 340000000, site: "https://www.mrbeast.store", channel: "https://www.youtube.com/@MrBeast", tags: ["челленджи", "благотворительность"], color: "#e63946"
  },
  {
    name: "Dude Perfect", niche: "Развлечения", desc: "Команда из пятерых друзей: трюки с мячом, спортивные челленджи и зрелищные эксперименты.",
    subs: 60000000, site: "https://www.dudeperfect.com", channel: "https://www.youtube.com/@DudePerfect", tags: ["спорт", "трюки"], color: "#457b9d"
  },
  {
    name: "Marques Brownlee (MKBHD)", niche: "Наука и техника", desc: "Технообозреватель №1: смартфоны, гаджеты, электромобили и качественные обзоры продуктов.",
    subs: 19000000, site: "https://mkbhd.com", channel: "https://www.youtube.com/@mkbhd", tags: ["техника", "обзоры"], color: "#2a9d8f"
  },
  {
    name: "Logan Paul", niche: "Влоги", desc: "Блогер и предприниматель: влоги, боксёрские поединки и шоу-проекты.",
    subs: 23000000, site: "https://www.impaulsive.com", channel: "https://www.youtube.com/@LoganPaul", tags: ["влоги", "бокс"], color: "#f4a261"
  },
  {
    name: "Dream", niche: "Игры", desc: "Маскот Майнкрафта: спидран-челленджи, соревнования с друзьями и мангант-влоги.",
    subs: 35000000, site: "https://dream.shop", channel: "https://www.youtube.com/@Dream", tags: ["майнкрафт", "челленджи"], color: "#6a994e"
  },
  {
    name: "Kurzgesagt", niche: "Наука и техника", desc: "Анимационные ролики о космосе, науке, медицине и будущем человечества.",
    subs: 23000000, site: "https://kurzgesagt.org", channel: "https://www.youtube.com/@kurzgesagt", tags: ["наука", "анимация"], color: "#0096c7"
  },
  {
    name: "Wylsacom", niche: "Наука и техника", desc: "Валентин Петухов — обзоры техники, электромобилей и гаджетов на русском языке.",
    subs: 11000000, site: "https://wylsacom.com", channel: "https://www.youtube.com/@Wylsacom", tags: ["техника", "обзоры"], color: "#2a9d8f"
  },
  {
    name: "Дудь", niche: "Влоги", desc: "Юрий Дудь: документальные интервью с известными людьми и расследования.",
    subs: 10000000, site: "https://vdud.com", channel: "https://www.youtube.com/@vdud", tags: ["интервью", "документалистика"], color: "#f4a261"
  },
  {
    name: "BadComedian", niche: "Юмор", desc: "Евгений Баженов: обзоры на российские фильмы с сарказмом и монтажом.",
    subs: 8000000, site: "https://badcomedian.ru", channel: "https://www.youtube.com/@BadComedian", tags: ["обзоры", "кино"], color: "#6c757d"
  },
  {
    name: "Ай, Как Просто!", niche: "Юмор", desc: "Стас: видео, разборы и документальные проекты на видеохостинге Сасфликс.",
    subs: 12000000, site: "https://sasflix.ru", channel: "https://www.youtube.com/@aikakprosto", tags: ["лайфхаки", "скетчи"], color: "#6c757d"
  },
  {
    name: "Джо Роган", niche: "Подкасты", desc: "Джо Роган: подкасты на темы спорта, UFC, здоровья и общества.",
    subs: 17000000, site: "https://www.joerogan.com", channel: "https://www.youtube.com/@joerogan", tags: ["подкасты", "спорт"], color: "#b56576"
  }
];
