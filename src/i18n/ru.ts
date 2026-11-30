interface ProjectItem {
  id: string;
  name: string;
  desc: string;
  tags: string[];
  demo: string;
  demoLabel?: string;
  repo: string;
  screens: string[];
  status: 'ready' | 'wip';
}

/**
 * RU-словарь — source of truth (спека §7.1). en.ts типизируется typeof ru.
 * Ключи с пометкой TODO(owner) — данные, которых нет в брифе: не заполнять
 * выдумкой, закрыть перед деплоем (спека §7.4).
 */
export const ru = {
  meta: {
    title: 'Егор Двойняков — Frontend-разработчик',
    description:
      'Егор Двойняков — frontend-разработчик: React, TypeScript, three.js. Проекты, опыт, контакты.',
  },
  nav: {
    setContents: 'СОСТАВ КОМПЛЕКТА',
    cadOn: 'Выключить CAD-курсор',
    cadOff: 'Включить CAD-курсор',
    theme: 'ИЗМ. 01',
    themeAria: 'Сменить тему (синька ↔ ватман)',
    nail: 'ПРИБИТЬ',
    lang: 'EN',
    langAria: 'Switch to English',
    sheets: [
      { id: 'sheet-01', label: '00 ТИТУЛ' },
      { id: 'sheet-02', label: '01 СПЕЦИФИКАЦИЯ' },
      { id: 'sheet-03', label: '02 ОПЫТ' },
      { id: 'sheet-04', label: '03 ТЕХНОЛОГИИ' },
      { id: 'sheet-05', label: '04 ПРОЕКТЫ' },
      { id: 'sheet-06', label: '05 ДИПЛОМЫ' },
      { id: 'sheet-07', label: '06 КОНТАКТЫ' },
      { id: 'sheet-08', label: '07 ИЗМ.' },
    ],
  },
  hero: {
    kicker: 'ЧЕРТЁЖ № 2026-Ф1',
    kickerNote: 'ЭКЗ. ЕДИНСТВ.',
    nameLines: ['ЕГОР', 'ДВОЙНЯКОВ'],
    role: 'FRONTEND-РАЗРАБОТЧИК • 20 ЛЕТ • НИЖНИЙ НОВГОРОД',
    photoAlt: 'Егор Двойняков за рабочим столом, рука на столе',
    callouts: ['Г. НИЖНИЙ НОВГОРОД → 56.3°N', 'H 2047 PX • МАСШТАБ 1:1'],
    stamp: {
      drawn: 'РАЗРАБ.',
      drawnBy: 'ДВОЙНЯКОВ Е.',
      checked: 'ПРОВ.',
      checkedBy: 'ВЫ',
      sheet: 'ЛИСТ 0 — ЛИСТОВ 8',
      dateLabel: 'ДАТА',
    },
    pencil: '',
    contactsAria: 'Контакты в шапке листа',
    errTodo: '// TODO: не забыть поставить градиент\n// на белой теме',
  },
  about: {
    kicker: 'ЛИСТ 01 / ОБО МНЕ',
    title: 'СПЕЦИФИКАЦИЯ',
    ageLabel: 'ВОЗРАСТ:',
    age: '20',
    note: 'Специализируюсь на различных интерфейсах: от игровой логики на three.js до сложных корпоративных систем. Бывает, на третьем часу ночи код всё ещё выдаёт ошибку, а наутро она исчезает сама - за это и люблю, и ненавижу свою профессию. Основной и любимый стек - React и TypeScript.',
    annotate: ['исчезает сама', 'React и TypeScript'],
    tableHead: { pos: 'ПОЗ.', name: 'НАИМЕНОВАНИЕ', years: 'ГОДЫ' },
    positions: [
      {
        pos: '1',
        name: 'НРТК, г. Нижний Новгород — «Информационные системы и программирование», среднее профессиональное',
        years: '2022–2026',
      },
      {
        pos: '2',
        name: 'Нетология — курс «Frontend-разработчик»',
        years: '2023–2024',
      },
    ],
    pencil: '',
  },
  experience: {
    kicker: 'ЛИСТ 02 / ОПЫТ',
    title: 'МОНТАЖНАЯ ОСЬ',
    nowMark: 'Н.В.',
    expandAria: 'Подробнее о месте работы',
    nodes: [
      {
        period: '05.2024–08.2024',
        org: 'WONDERTALES',
        points: [
          'Платформа интерактивных сказок',
          'Vue.js: новые страницы и компоненты',
          'Новая логика для сайтов, улучшение UI',
        ],
      },
      {
        period: '08.2024–н.в.',
        org: 'КОРСОФТ',
        points: [
          'Сайты-лендинги компании с дочерними страницами',
          'Образовательная веб-система на базе Moodle',
          'Angular: система мониторинга роботов-уборщиков Pixel',
          'Работа с шаблоном Apache Superset',
        ],
      },
      {
        period: '04.2025–10.2025',
        org: 'ФРИЛАНС',
        points: [
          'Образовательный сайт для подготовки к ЕГЭ — GetEge',
          'Web view для телеграм-бота Ways: 2d-движок pixi.js',
          'Система детерминизма и сидов',
          'Оптимизация и поддержка существующих систем',
        ],
      },
      {
        period: '04.2026–н.в.',
        org: 'ЦЭМП МОСКВЫ',
        points: [
          'Веб-система контроля и управления',
          'Продумывание и внедрение UI/UX-дизайна',
          'Аналитика существующих решений',
        ],
      },
    ],
  },
  tech: {
    kicker: 'ЛИСТ 03 / ТЕХНОЛОГИИ',
    title: 'ПЕРЕЧЕНЬ ЭЛЕМЕНТОВ',
    hint: 'НАВЕДИ КУРСОР — ПАУЗА • КЛИК — ЗАКРЕПИТЬ',
    chips: [
      'JavaScript',
      'TypeScript',
      'HTML5/CSS3',
      'SCSS',
      'Tailwind',
      'React',
      'Zustand',
      'Vue',
      'Angular',
      'Next.js',
      'three.js/WebGL',
      'pixi.js',
      'Phaser',
      'Godot',
      'Node.js',
      'Express',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'Git',
      'Vite',
      'Jest',
      'C',
      'Java',
    ],
    pencil: 'наведи — подсветится',
  },
  projects: {
    kicker: 'ЛИСТ 04 / ПРОЕКТЫ',
    title: 'ВЕДОМОСТЬ ПРОЕКТОВ',
    unit: 'ИЗД.',
    demo: 'ДЕМО',
    repo: 'РЕПО',
    prev: 'Предыдущий кадр',
    next: 'Следующий кадр',
    counterAria: 'Номер кадра',
    wipStamp: 'В РАЗРАБОТКЕ',
    zoomAria: 'Открыть кадр на весь экран',
    close: 'ЗАКРЫТЬ',
    soon: 'itch.io — скоро',
    pencil: 'вживую лучше',
    items: [
      {
        id: '01',
        name: 'EVOLUTION-ONLINE',
        desc: 'Браузерная игра-эволюция. Живой WebGL-мир на three.js и cannon-es, персистентность на pglite (Postgres в WASM), auth и протестированный игровой движок. От механик мутаций до сохранения мира — всё в браузере.',
        tags: ['React', 'TypeScript', 'three.js', 'cannon-es', 'pglite'],
        demo: 'https://evolution-online.vercel.app',
        repo: 'https://github.com/jegorRegularUser/evolution-online',
        screens: ['evolution-online', 'evolution-online-2', 'evolution-online-3'],
        status: 'ready' as const,
      },
      {
        id: '02',
        name: 'INTELLIGENT-TRAILS',
        desc: 'Дипломный проект из колледжа: планировщик прогулок на Next.js, построенный через сервисы Яндекса, overpass api и алгоритмы построения маршрутов.',
        tags: ['Next.js', 'TypeScript', 'Яндекс API', 'Overpass API'],
        demo: 'https://jegors-intelligent-trails.vercel.app',
        repo: 'https://github.com/jegorRegularUser/intelligent-trails',
        screens: [
          'intelligent-trails',
          'intelligent-trails-2',
          'intelligent-trails-5',
          'intelligent-trails-3',
        ],
        status: 'ready' as const,
      },
      {
        id: '03',
        name: 'BORROWED VESSELS',
        desc: 'Карточный roguelike на Godot, где ты не герой, а голос в его голове. Сражайся, становись сильнее и достигай целей, одновременно борясь с владельцем этого тела. Тебе решать: будешь ли ты сотрудничать с ним или подчинишь его волю себе.',
        tags: ['Godot', 'GDScript', 'card-battle'],
        demo: 'https://jegorregularuser.itch.io/borrowed-vessels',
        demoLabel: 'ИГРАТЬ В ДЕМО НА ITCH.IO',
        repo: '',
        screens: [
          'borrowed-vessels-battle',
          'borrowed-vessels-choice',
          'borrowed-vessels-deck',
          'borrowed-vessels-intro',
        ],
        status: 'ready' as const,
      },
    ] as ProjectItem[],
  },
  diplomas: {
    kicker: 'ЛИСТ 05 / ДИПЛОМЫ',
    title: 'ПРИЛОЖЕНИЕ А',
    doc: 'ДОК.',
    close: 'ЗАКРЫТЬ',
    lightboxAria: 'Просмотр документа',
    pencil: 'мама хранит оригиналы',
    items: [
      { file: 'atomic', caption: 'AtomicHack — 5 место' },
      { file: 'digit', caption: 'Цифровой прорыв 2023' },
      { file: 'mezhdunarodnyy-apk', caption: 'ЦТ АПК — 1 место' },
      { file: 'mininser', caption: 'Minin Code — сертификат' },
      { file: 'minindipl', caption: 'Minin Code — диплом' },
      { file: 'bjs', caption: 'BJS' },
      { file: 'netology-basic-js', caption: 'Нетология — Basic JavaScript' },
      { file: 'netology-html', caption: 'Нетология — HTML' },
      { file: 'netology-mobile', caption: 'Нетология — Mobile' },
      { file: 'graf', caption: 'Graf' },
      { file: 'mobile', caption: 'Mobile' },
    ],
  },
  contacts: {
    kicker: 'ЛИСТ 06 / СВЯЗЬ',
    title: 'КОНТАКТЫ',
    telegram: { label: 'TELEGRAM', value: '@panteloma', href: 'https://t.me/panteloma' },
    email: {
      label: 'EMAIL',
      value: 'dvoinyakovegor00@gmail.com',
      href: 'mailto:dvoinyakovegor00@gmail.com',
    },
    github: {
      label: 'GITHUB',
      value: 'jegorRegularUser',
      href: 'https://github.com/jegorRegularUser',
    },
    telLabel: 'TEL',
    phoneMask: '+7 (всё) не_так_просто',
    phoneNote: 'НЕ ПУБЛИКУЕТСЯ',
    reveal: 'РАСКРЫТЬ',
    copy: 'КОПИРОВАТЬ',
    copied: 'СКОПИРОВАНО',
    copiedAria: 'Скопировано в буфер обмена',
    approved: 'УТВЕРЖДЕНО К СБОРКЕ',
    binAria: 'Корзина',
    pencil: 'пишите, не кусаюсь',
  },
  footer: {
    kicker: 'ЛИСТ 07 / РЕГИСТРАЦИЯ ИЗМЕНЕНИЙ',
    head: { izm: 'ИЗМ.', sheets: 'ЛИСТЫ', content: 'СОДЕРЖАНИЕ', date: 'ДАТА' },
    rows: [
      {
        izm: '01',
        sheets: 'все',
        content: 'выпущен комплект чертежей 2026-Ф1',
        date: '07.11.2026',
      },
      { izm: '02', sheets: 'все', content: 'ревизия по результатам приёмки', date: '07.11.2026' },
      {
        izm: '03',
        sheets: '01, 02, 03',
        content: 'правка стилей: титул, монтажная ось, перечень элементов',
        date: '08.11.2026',
      },
      { izm: '04', sheets: '04', content: 'новое описание Borrowed Vessels', date: '08.11.2026' },
    ],
    dynamic: {
      theme: 'наложена ИЗМ.: синька ↔ ватман',
      lang: 'заменён язык комплекта',
      phone: 'позиция TEL разобрана на детали',
      button: 'штамп ИЗМ. 01 сорван с креплений',
      nailed: 'кнопка темы прибита на место гвоздями',
    },
    note: 'ЛИСТОВ 8 • МАСШТАБ 1:1',
    copyright: '© 2026 ЕГОР ДВОЙНЯКОВ',
  },
  bsod: {
    face: ':(',
    title: 'На вашем сайте возникла проблема, и его необходимо перезагрузить.',
    note: 'Мы лишь собираем некоторые сведения об ошибке, а затем автоматически выполним перезагрузку.',
    percent: 'Выполнено: ',
    support: 'Дополнительные сведения об этой проблеме: ',
    link: '2026-f1/stopcode',
    stopcode: 'Стоп-код: THEME_BUTTON_NOT_FOUND',
    failed: 'Сбойный модуль: theme-btn.dll',
  },
  aria: {
    skip: 'К содержимому',
    region: 'Комплект чертежей',
    main: 'Основное содержимое',
  },
};

export type Dict = typeof ru;
