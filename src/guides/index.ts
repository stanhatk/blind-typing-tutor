import type { InterfaceLanguage } from "../translations";
import type { KeyboardLayoutId } from "../types/keyboard";

/**
 * Long-form "how to learn touch typing" guides for interface languages whose
 * searches favour guides over tools. Served at /{interfaceLang}/{slug}.
 */
export interface Guide {
  interfaceLang: InterfaceLanguage;
  slug: string;
  layoutId: KeyboardLayoutId; // Finger table is built from this layout
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: GuideSection[];
  fingerTable: {
    afterSection: number; // Index of the section the table follows
    finger: string; // Column header
    keys: string; // Column header
    fingerNames: [string, string, string, string, string, string, string, string];
  };
  practice: {
    heading: string;
    words: string;
    phrases: string;
    custom: string;
  };
}

interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export const GUIDES: Guide[] = [
  {
    interfaceLang: "de",
    slug: "10-finger-schreiben-lernen",
    layoutId: "de-de",
    title: "10-Finger-Schreiben lernen: Anleitung und Übungen | Tipptrainer",
    description:
      "10-Finger-System lernen: Grundstellung ASDF JKLÖ, welcher Finger welche Taste drückt, 4-Wochen-Plan und kostenlose Übungen zum Blindtippen, ohne Anmeldung.",
    h1: "10-Finger-Schreiben lernen",
    intro:
      "Beim 10-Finger-Schreiben tippst du mit allen zehn Fingern, ohne auf die Tastatur zu schauen. Wer das System beherrscht, schreibt schneller, macht weniger Fehler und achtet beim Tippen auf den Bildschirm statt auf die Hände. Diese Anleitung erklärt die Grundstellung auf der deutschen QWERTZ-Tastatur, die Zuordnung der Finger und einen einfachen Übungsplan.",
    sections: [
      {
        heading: "Die Grundstellung",
        paragraphs: [
          "Lege die Finger der linken Hand auf A, S, D und F, die der rechten auf J, K, L und Ö. Die Daumen ruhen über der Leertaste. Auf F und J fühlst du kleine Erhebungen: Daran finden die Zeigefinger die Grundstellung, ohne dass du hinsiehst. Nach jedem Anschlag kehrt der Finger in diese Position zurück.",
        ],
      },
      {
        heading: "Welcher Finger drückt welche Taste?",
        paragraphs: [
          "Jeder Finger ist für eine schräg verlaufende Spalte von Tasten zuständig. Die Zeigefinger übernehmen je zwei Spalten, weil sie am beweglichsten sind. Großbuchstaben tippst du, indem du die Umschalttaste mit dem kleinen Finger der anderen Hand drückst.",
        ],
      },
      {
        heading: "Übungsplan für vier Wochen",
        list: [
          "Woche 1: nur die Grundreihe. Tippe einzelne Buchstaben und kurze Wörter aus A, S, D, F, J, K, L und Ö, langsam und ohne Hinsehen.",
          "Woche 2: die obere Reihe von Q bis Ü dazu. Übe kurze, häufige Wörter wie „die“, „der“ und „und“.",
          "Woche 3: die untere Reihe von Y bis M sowie Komma und Punkt. Wechsle zu langen Wörtern.",
          "Woche 4: ganze Sätze mit Großschreibung und Satzzeichen. Achte auf einen gleichmäßigen Rhythmus.",
        ],
        paragraphs: [
          "Übe täglich 10 bis 15 Minuten. Kurze, regelmäßige Einheiten festigen das Fingergedächtnis besser als eine lange Sitzung pro Woche.",
        ],
      },
      {
        heading: "Übungen zum Zehnfingersystem",
        list: [
          "Grundreihe: „das“, „falls“, „lös“, „klag“. Die Zeigefinger bleiben auf F und J, bis sie gebraucht werden.",
          "Wechsel nach oben: „der“, „wer“, „zeit“, „quer“. Nach jedem Buchstaben zurück in die Grundstellung.",
          "Wechsel nach unten: „man“, „nach“, „bank“, „vom“.",
          "Umschalttaste: „Der Tag“, „Im Haus“, „Am Abend“. Die Umschalttaste drückt immer die andere Hand.",
          "Blind tippen: Blende die Bildschirmtastatur aus und tippe dieselben Wörter noch einmal aus dem Gedächtnis.",
        ],
        paragraphs: [
          "Tippe jede Reihe fünfmal langsam und erst dann schneller. Liegt die Genauigkeit unter etwa 95 %, geh einen Schritt zurück. Der Trainer zählt deine Minuten für heute und die Tage in Folge.",
        ],
      },
      {
        heading: "Umlaute und ß",
        paragraphs: [
          "Ö liegt rechts neben L, Ä rechts neben Ö, Ü rechts neben P und ß rechts neben der Null. Alle vier tippt der rechte kleine Finger, der dadurch mehr zu tun hat als auf einer englischen Tastatur. Plane deshalb eigene Übungen mit Umlauten ein.",
        ],
      },
      {
        heading: "Typische Fehler",
        list: [
          "Auf die Tastatur schauen: Decke die Hände notfalls ab und nutze die Bildschirmtastatur als Hilfe.",
          "Zu schnell anfangen: Genauigkeit zuerst, das Tempo kommt von allein.",
          "Finger nicht zur Grundstellung zurückführen: Dann landen die nächsten Anschläge daneben.",
          "Die kleinen Finger schonen: Gerade sie brauchen Training, für Umlaute, ß und die Umschalttaste.",
        ],
      },
    ],
    fingerTable: {
      afterSection: 1,
      finger: "Finger",
      keys: "Tasten",
      fingerNames: [
        "Linker kleiner Finger",
        "Linker Ringfinger",
        "Linker Mittelfinger",
        "Linker Zeigefinger",
        "Rechter Zeigefinger",
        "Rechter Mittelfinger",
        "Rechter Ringfinger",
        "Rechter kleiner Finger",
      ],
    },
    practice: {
      heading: "Jetzt üben",
      words: "Mit deutschen Wörtern üben",
      phrases: "Mit deutschen Sätzen üben",
      custom: "Mit eigenem Text üben",
    },
  },
  {
    interfaceLang: "ru",
    slug: "slepaya-pechat",
    layoutId: "ru-ru",
    title: "Слепая печать: как научиться печатать вслепую | Тренажёр",
    description:
      "Как освоить слепую десятипальцевую печать: исходная позиция ФЫВА ОЛДЖ, какой палец нажимает какую клавишу, план на четыре недели и бесплатные упражнения на русском.",
    h1: "Как научиться слепой печати",
    intro:
      "Слепая печать — это набор текста всеми десятью пальцами, не глядя на клавиатуру. Освоив её, вы печатаете быстрее, ошибаетесь реже и смотрите на текст, а не на руки. Здесь описаны исходная позиция на русской раскладке ЙЦУКЕН, распределение клавиш по пальцам и простой план занятий.",
    sections: [
      {
        heading: "Исходная позиция",
        paragraphs: [
          "Пальцы левой руки лежат на клавишах Ф, Ы, В и А, правой — на О, Л, Д и Ж. Большие пальцы — над пробелом. На клавишах А и О есть небольшие выступы: по ним указательные пальцы находят исходную позицию на ощупь. После каждого нажатия палец возвращается на своё место.",
        ],
      },
      {
        heading: "Какой палец нажимает какую клавишу",
        paragraphs: [
          "Каждый палец отвечает за наклонный столбец клавиш. Указательные пальцы берут по два столбца, потому что они самые подвижные. Заглавные буквы набирайте, нажимая Shift мизинцем другой руки.",
        ],
      },
      {
        heading: "План на четыре недели",
        list: [
          "Неделя 1: только основной ряд. Печатайте отдельные буквы и короткие слова из Ф, Ы, В, А, О, Л, Д и Ж — медленно и не глядя.",
          "Неделя 2: добавьте верхний ряд от Й до Ъ. Тренируйте частые короткие слова: «не», «на», «что».",
          "Неделя 3: нижний ряд от Я до Ю, точка и запятая. Переходите к длинным словам.",
          "Неделя 4: целые предложения с заглавными буквами и знаками препинания. Следите за ровным ритмом.",
        ],
        paragraphs: [
          "Занимайтесь по 10–15 минут каждый день. Короткие регулярные занятия закрепляют мышечную память лучше, чем одно долгое занятие в неделю.",
        ],
      },
      {
        heading: "Буква Ё и знаки препинания",
        paragraphs: [
          "Ё находится слева от единицы, её нажимает левый мизинец. Точка и запятая в русской раскладке стоят на одной клавише в нижнем ряду, рядом с правым Shift: точка — без Shift, запятая — с Shift. Обе нажимает правый мизинец.",
        ],
      },
      {
        heading: "Частые ошибки",
        list: [
          "Подглядывать на клавиатуру: при необходимости прикройте руки и ориентируйтесь на экранную клавиатуру.",
          "Гнаться за скоростью: сначала точность, скорость придёт сама.",
          "Не возвращать пальцы в исходную позицию: тогда следующие нажатия промахиваются.",
          "Беречь мизинцы: им достаются Й, Ё, Я, З, Х, Ъ, Ж, Э и Shift, поэтому их нужно тренировать отдельно.",
        ],
      },
    ],
    fingerTable: {
      afterSection: 1,
      finger: "Палец",
      keys: "Клавиши",
      fingerNames: [
        "Левый мизинец",
        "Левый безымянный",
        "Левый средний",
        "Левый указательный",
        "Правый указательный",
        "Правый средний",
        "Правый безымянный",
        "Правый мизинец",
      ],
    },
    practice: {
      heading: "Начните тренировку",
      words: "Тренировка на русских словах",
      phrases: "Тренировка на русских фразах",
      custom: "Тренировка на своём тексте",
    },
  },
  {
    interfaceLang: "en",
    slug: "how-to-learn-touch-typing",
    layoutId: "en-us",
    title: "How to Learn Touch Typing: Finger Placement and 4-Week Plan",
    description:
      "Learn to type without looking at the keyboard: home row position, which finger presses which key, a four-week practice plan and free blind typing exercises.",
    h1: "How to learn touch typing",
    intro:
      "This guide explains what touch typing is and how to learn it. It covers the home row on a QWERTY keyboard, which finger presses which key, and a simple plan for the first four weeks.",
    sections: [
      {
        heading: "What is touch typing?",
        paragraphs: [
          "Touch typing, also called blind typing, means typing with all ten fingers without looking at the keyboard. Each finger starts from a fixed place on the home row and always presses the same keys, so your hands find every letter from memory.",
          "People who hunt and peck look for each key and usually type with two to four fingers. With touch typing your eyes stay on the text, so you notice mistakes sooner and lose less time moving between the screen and your hands.",
        ],
      },
      {
        heading: "Start from the home row",
        paragraphs: [
          "Rest the fingers of your left hand on A, S, D and F, and the fingers of your right hand on J, K, L and the semicolon. Both thumbs rest above the space bar. F and J have small raised marks, so your index fingers can find the position without your eyes. After every key, bring the finger back to its place.",
        ],
      },
      {
        heading: "Which finger presses which key",
        paragraphs: [
          "Each finger looks after a slanted column of keys. The index fingers take two columns each, because they move most easily. For a capital letter, hold Shift with the little finger of the other hand.",
        ],
      },
      {
        heading: "A four-week practice plan",
        list: [
          "Week 1: the home row only. Type single letters and short words such as “ask”, “fall” and “glass”, slowly and without looking.",
          "Week 2: add the top row, Q to P. Practice short, common words such as “the”, “you” and “with”.",
          "Week 3: add the bottom row, Z to M, with the comma and period. Move on to long words.",
          "Week 4: type whole sentences with capitals and punctuation, and aim for an even rhythm.",
        ],
        paragraphs: [
          "Ten minutes a day is enough. Short daily sessions build the habit better than one long session a week. The trainer counts today’s minutes and your days in a row, so you can see whether you are keeping it up.",
        ],
      },
      {
        heading: "How to stop looking at the keyboard",
        list: [
          "Look at the on-screen keyboard instead of your hands. It highlights the next key and the finger to use.",
          "When you lose your place, feel for the marks on F and J rather than looking down.",
          "Slow down until you can type a line without looking, even if it feels far too slow.",
          "Once you know the keys, hide the on-screen keyboard and type from memory.",
        ],
      },
      {
        heading: "Accuracy first, then speed",
        paragraphs: [
          "Every mistake costs time twice: once to notice it and once to correct it. If your accuracy falls below about 95%, slow down. Expect to be slower than before for the first weeks: you are replacing an old habit, and your previous speed comes back as the new one settles.",
        ],
      },
    ],
    fingerTable: {
      afterSection: 2,
      finger: "Finger",
      keys: "Keys",
      fingerNames: [
        "Left little finger",
        "Left ring finger",
        "Left middle finger",
        "Left index finger",
        "Right index finger",
        "Right middle finger",
        "Right ring finger",
        "Right little finger",
      ],
    },
    practice: {
      heading: "Start practicing",
      words: "Practice with English words",
      phrases: "Practice with English sentences",
      custom: "Practice with your own text",
    },
  },
  {
    interfaceLang: "uk",
    slug: "slipyi-druk",
    layoutId: "uk-ua",
    title: "Сліпий друк: як навчитися друкувати наосліп | Тренажер",
    description:
      "Як опанувати сліпий десятипальцевий друк: вихідна позиція ФІВА ОЛДЖ, який палець натискає яку клавішу, план на чотири тижні та безкоштовні вправи українською.",
    h1: "Як навчитися сліпого друку",
    intro:
      "Сліпий друк — це набір тексту всіма десятьма пальцями, не дивлячись на клавіатуру. Ваші очі залишаються на тексті, тож ви швидше помічаєте помилки й не витрачаєте час на пошук літер. Тут описано вихідну позицію на українській розкладці, розподіл клавіш між пальцями та простий план занять.",
    sections: [
      {
        heading: "Вихідна позиція",
        paragraphs: [
          "Пальці лівої руки лежать на клавішах Ф, І, В та А, правої — на О, Л, Д та Ж. Великі пальці — над пробілом. На клавішах А та О є невеликі виступи: за ними вказівні пальці знаходять вихідну позицію на дотик. Після кожного натискання палець повертається на своє місце.",
        ],
      },
      {
        heading: "Який палець натискає яку клавішу",
        paragraphs: [
          "Кожен палець відповідає за похилий стовпець клавіш. Вказівні пальці беруть по два стовпці, бо вони найрухливіші. Щоб набрати велику літеру, натискайте Shift мізинцем іншої руки.",
        ],
      },
      {
        heading: "План на чотири тижні",
        list: [
          "Тиждень 1: лише основний ряд. Друкуйте окремі літери та короткі слова з Ф, І, В, А, О, Л, Д і Ж — повільно й не дивлячись на руки.",
          "Тиждень 2: додайте верхній ряд від Й до Ї. Тренуйте короткі часті слова: «не», «на», «що».",
          "Тиждень 3: нижній ряд від Я до Ю, крапка та кома. Переходьте до довгих слів.",
          "Тиждень 4: цілі речення з великими літерами та розділовими знаками. Стежте за рівним ритмом.",
        ],
        paragraphs: [
          "Достатньо 10 хвилин на день. Короткі щоденні заняття закріплюють навичку краще, ніж одне довге на тиждень. Тренажер рахує хвилини за сьогодні та дні поспіль, тож видно, чи тримаєте ви темп.",
        ],
      },
      {
        heading: "Літери Ґ, Є, Ї та апостроф",
        paragraphs: [
          "Літеру Є натискає правий мізинець: вона праворуч від Ж. Ї — у верхньому ряду праворуч від Х, теж під правим мізинцем. Ґ у Windows набирають як Г із правою клавішею Alt (AltGr), а на деяких клавіатурах для неї є окрема клавіша поруч із лівим Shift. Апостроф — ліворуч від одиниці, під лівим мізинцем.",
          "Крапка й кома стоять на одній клавіші біля правого Shift: крапка — без Shift, кома — із Shift.",
        ],
      },
      {
        heading: "Типові помилки",
        list: [
          "Підглядати на клавіатуру: за потреби прикрийте руки й орієнтуйтеся на екранну клавіатуру.",
          "Гнатися за швидкістю: спершу точність, швидкість прийде сама.",
          "Не повертати пальці у вихідну позицію: тоді наступні натискання потрапляють повз.",
          "Берегти мізинці: на них припадають Й, Ф, Я, З, Х, Ї, Ж, Є та Shift, тому їх варто тренувати окремо.",
        ],
      },
    ],
    fingerTable: {
      afterSection: 1,
      finger: "Палець",
      keys: "Клавіші",
      fingerNames: [
        "Лівий мізинець",
        "Лівий підмізинний",
        "Лівий середній",
        "Лівий вказівний",
        "Правий вказівний",
        "Правий середній",
        "Правий підмізинний",
        "Правий мізинець",
      ],
    },
    practice: {
      heading: "Почніть тренування",
      words: "Вправи з українськими словами",
      phrases: "Вправи з українськими реченнями",
      custom: "Вправи з власним текстом",
    },
  },
  {
    interfaceLang: "zh",
    slug: "mangda-zhifa",
    layoutId: "zh-cn",
    title: "盲打怎么练：键盘指法图解与四周练习计划 | 免费在线练习",
    description:
      "盲打入门指南：基准键位 ASDF JKL;、每个手指负责哪些键、拼音盲打技巧和四周练习计划，并附免费在线盲打练习，无需注册。",
    h1: "盲打怎么练：指法与练习计划",
    intro:
      "盲打是指用十个手指打字，不看键盘。眼睛一直看着屏幕，能更快发现错误，也不用在键盘和屏幕之间来回切换。本文介绍基准键位、手指分工、拼音盲打的要点，以及一个四周练习计划。",
    sections: [
      {
        heading: "基准键位",
        paragraphs: [
          "左手四指依次放在 A、S、D、F 上，右手四指依次放在 J、K、L 和分号键上，两个拇指放在空格键上方。F 键和 J 键上有小凸起，食指可以靠触觉找到位置，不用低头看。每次按键后，手指都要回到原位。",
        ],
      },
      {
        heading: "手指分工",
        paragraphs: [
          "每个手指负责一列斜向排列的按键。食指最灵活，所以各负责两列。输入大写字母时，用另一只手的小指按住 Shift 键。",
        ],
      },
      {
        heading: "四周练习计划",
        list: [
          "第 1 周：只练中间一排。用“字母”难度慢慢打，不看键盘。",
          "第 2 周：加入上排 Q 到 P，练习常用短词的拼音。",
          "第 3 周：加入下排 Z 到 M，开始练习较长的词。",
          "第 4 周：练习完整的句子，保持均匀的节奏。",
        ],
        paragraphs: [
          "每天练 10 分钟就够了。每天短时间练习，比每周集中练一次更容易形成肌肉记忆。练习页面会记录今天的练习时间和连续天数。",
        ],
      },
      {
        heading: "拼音盲打要点",
        list: [
          "把常见的声母和韵母当作一个整体来练，例如 zh、ch、sh、ang、ing、ong。",
          "拼音中 A、E、I、N、G 出现得很多，先把这几个键练熟。",
          "使用拼音输入法时，ü 通常用 V 键输入，例如“女”输入 nv。",
          "本站的中文练习只需输入拼音字母，不用选字，可以专心练指法。练习时请把输入法切换到英文状态。",
        ],
      },
      {
        heading: "常见错误",
        list: [
          "低头看键盘：看屏幕上的键盘提示，必要时用布盖住双手。",
          "一开始就追求速度：先保证准确率，速度会自然提高。",
          "手指不回到基准键位：接下来的按键就容易出错。",
          "小指用得太少：P、Q、A、Z 和 Shift 都要靠小指，需要单独练习。",
        ],
      },
    ],
    fingerTable: {
      afterSection: 1,
      finger: "手指",
      keys: "按键",
      fingerNames: [
        "左手小指",
        "左手无名指",
        "左手中指",
        "左手食指",
        "右手食指",
        "右手中指",
        "右手无名指",
        "右手小指",
      ],
    },
    practice: {
      heading: "开始练习",
      words: "用中文词语练习",
      phrases: "用中文句子练习",
      custom: "用自己的文本练习",
    },
  },
];

export function getGuide(interfaceLang: string, slug: string): Guide | undefined {
  return GUIDES.find((g) => g.interfaceLang === interfaceLang && g.slug === slug);
}

export function getGuideForLanguage(interfaceLang: string): Guide | undefined {
  return GUIDES.find((g) => g.interfaceLang === interfaceLang);
}
