/**
 * All text and works on the site live here.
 *
 * - Add a work: add one object to `works`. Card, tags, modal and both
 *   languages update on their own.
 * - Add a smaller work: add one object to `experiments`. The section stays
 *   hidden while the array is empty.
 * - Media files go in `public/media/`.
 */

export type Locale = "en" | "ja";
export type Localized = Record<Locale, string>;

export type Media = {
  /** 16:9 loop, e.g. "/media/Inex.mp4". Leave out to show the placeholder. */
  video?: string;
  /** Still image shown before the video loads, or on its own without one. */
  poster?: string;
};

export type WorkLink = { label: Localized; href: string };

export type Work = {
  id: string;
  title: Localized;
  year: string;
  summary: Localized;
  role: Localized;
  team: Localized;
  award?: Localized;
  tags: string[];
  media: Media;
  links: WorkLink[];
  detail: {
    background: Localized;
    approach: Localized;
    architecture: Localized[];
  };
};

export type Section = { title: Localized; body: Localized };

export type Picture = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
};

export type Experiment = {
  id: string;
  title: Localized;
  year: string;
  tags: string[];
  note: Localized;
  media: Media;
  links: WorkLink[];
  /** Text blocks in the modal, in order. */
  sections: Section[];
  /** Extra stills at the end of the modal. */
  pictures?: Picture[];
};

const concept: Localized = { en: "Concept", ja: "コンセプト" };
const highlights: Localized = { en: "Highlights", ja: "工夫した点" };

const same = (text: string): Localized => ({ en: text, ja: text });

const liveDemo: Localized = same("Live Demo");
const github: Localized = same("GitHub");

export const profile = {
  name: "Nobuteru Mamiya",
  /** Drawn large in the hero, one line per item. */
  heroLines: ["NOBUTERU", "MAMIYA"],
  title: "Design Engineer & Creative Technologist",
  statement: {
    en: "I take ideas from interface design to working software, building fast with AI. I also make interactive visuals and sound with TouchDesigner, cameras and sensors.",
    ja: "UI設計から実装まで、AIを使って素早く形にします。TouchDesignerやカメラ、センサーを使った、体験型の映像と音も制作しています。",
  } satisfies Localized,
  coreStack: [
    "TypeScript",
    "Next.js",
    "Python",
    "TouchDesigner",
    "Figma",
    "AI Prototyping",
  ],
  email: "nbtrmmy@gmail.com",
  /** Leave `href` empty to hide a link. */
  socials: [
    { label: "GitHub", href: "https://github.com/nbtrmmy" },
    { label: "X", href: "" },
  ],
};

export const works: Work[] = [
  {
    id: "inex",
    title: same("inEX"),
    year: "2026",
    summary: {
      en: "Draw, speak or shake your phone, and light and sound answer on a shared screen.",
      ja: "スマホで描く、声を出す、振る。その動きに、共有スクリーンの光と音がすぐに応える体験。",
    },
    role: { en: "Lead developer", ja: "開発リード" },
    team: { en: "Team: 英語ってSA, Ez", ja: "チーム「英語ってSA, Ez」" },
    tags: ["Three.js", "Tone.js", "Socket.IO", "Node.js"],
    media: { video: "/media/Inex.mp4", poster: "/media/Inex.jpg" },
    links: [
      { label: liveDemo, href: "https://inex-2026.netlify.app" },
      { label: github, href: "https://github.com/nbtrmmy/inex" },
    ],
    detail: {
      background: {
        en: "Told to “express yourself freely”, many people freeze. inEX starts smaller, with things anyone can already do: draw a line, make a sound, shake a hand.",
        ja: "「自由に表現して」と言われると、手が止まる人は多い。inEXは、線を描く、声を出す、手を振るという、誰でもできる動きから始まる。",
      },
      approach: {
        en: "The phone is only a controller; the expression happens on the shared screen. There is no app to install and no mode to choose, so drawing, voice and motion all work at the same time.",
        ja: "スマホはコントローラーに徹し、表現はすべて共有スクリーンに出す。アプリのインストールもモード選びもなく、描く・声・振るを同時に使える。",
      },
      architecture: [
        {
          en: "Phone browser reads touch, microphone level and motion",
          ja: "スマホのブラウザで、タッチ・マイクの音量・動きを読み取る",
        },
        {
          en: "Node.js and Socket.IO relay the input in real time",
          ja: "Node.js と Socket.IO が、入力をリアルタイムで中継する",
        },
        {
          en: "Three.js draws the particles and Tone.js plays the sound",
          ja: "Three.js が粒子を描き、Tone.js が音を鳴らす",
        },
      ],
    },
  },
  {
    id: "kouseki",
    title: { en: "Kouseki", ja: "鉱跡" },
    year: "2026",
    summary: {
      en: "A school festival installation. Each ore you connect adds a layer of sound and visuals to the room.",
      ja: "文化祭の空間展示。鉱石をつなぐたびに、音と映像のレイヤーが部屋に重なっていく。",
    },
    role: {
      en: "Visuals (TouchDesigner) and audio (Ableton Live), AI-driven development",
      ja: "ビジュアル(TouchDesigner)とオーディオ(Ableton Live)。AI駆動で開発",
    },
    team: { en: "Team: intera", ja: "チーム「intera」" },
    tags: ["TouchDesigner", "Ableton Live", "MediaPipe", "Kinect v2"],
    media: { video: "/media/Kouseki.mp4", poster: "/media/Kouseki.jpg" },
    links: [],
    detail: {
      background: {
        en: "One dark classroom, one projector and glowing ores. The goal was a space that visitors complete themselves, instead of one they only look at.",
        ja: "暗くした教室に、プロジェクター1台と光る鉱石。見るだけでなく、来た人の手で完成していく空間を目指した。",
      },
      approach: {
        en: "Ten ores each hold one sound and one visual layer, so every connection is seen and heard at once. Visitors' bodies also appear on the screen and move with the visuals.",
        ja: "10個の鉱石に、音と映像のレイヤーを1つずつ割り当てた。つないだ結果が、目と耳に同時に届く。来場者の体も画面に現れ、映像と一緒に動く。",
      },
      architecture: [
        {
          en: "Kinect v2 color camera feeds MediaPipe for body tracking",
          ja: "Kinect v2 のカラー映像から、MediaPipe で体の動きを読み取る",
        },
        {
          en: "TouchDesigner switches and blends ten visual layers",
          ja: "TouchDesigner で、10個の映像レイヤーを切り替えて重ねる",
        },
        {
          en: "Ableton Live plays the matching ten sound layers",
          ja: "Ableton Live で、対応する10個の音を鳴らす",
        },
      ],
    },
  },
  {
    id: "darupoyo",
    title: { en: "Darupoyo", ja: "だるぽよ" },
    year: "2026",
    summary: {
      en: "A phone app that turns chores into play with friends, and stays kind on the days you can't do them.",
      ja: "だるい家事を、友だちとの遊びに変えるスマホアプリ。できなかった日も、やさしく肯定してくれる。",
    },
    role: { en: "UI/UX design and development", ja: "UI/UX設計・開発" },
    team: { en: "Team of 4: 温玉", ja: "4人チーム「温玉」" },
    award: {
      en: "LGTM Award, DevFest GDGoC Japan Hackathon 2026 (Regional Day)",
      ja: "DevFest GDGoC Japan Hackathon 2026 Regional Day「LGTM賞」",
    },
    tags: ["Vite", "FastAPI", "Firebase", "Gemini", "MediaPipe"],
    media: { video: "/media/Darupoyo.mp4", poster: "/media/Darupoyo.jpg" },
    links: [
      { label: liveDemo, href: "https://darupoyo.web.app" },
      { label: github, href: "https://github.com/ontama-karaage/darupoyo" },
      {
        label: { en: "Article (JP)", ja: "記事" },
        href: "https://www.dhw.ac.jp/now/list/students/20261221-devfest2026/",
      },
    ],
    detail: {
      background: {
        en: "Living alone, chores are easy to skip and easy to feel bad about. Built in a six-day hackathon, Darupoyo accepts those days instead of pushing you.",
        ja: "一人暮らしの家事は、さぼりやすく、落ち込みやすい。6日間のハッカソンで作った「だるぽよ」は、急かさずに、その日ごと受け入れる。",
      },
      approach: {
        en: "Up to six friends share a virtual house. Laundry is a rhythm game, taking out the trash is a pose, and an AI “gal” praises you. Even a day off, a “darupoyo”, lights up your room.",
        ja: "最大6人の友だちと、バーチャルなシェアハウスで暮らす。洗濯はリズムゲーム、ゴミ出しはポーズ。AIのギャルがほめてくれる。何もできない日も「だるぽよ」を押せば、部屋の明かりがつく。",
      },
      architecture: [
        {
          en: "MediaPipe checks poses and sounds on the device",
          ja: "MediaPipe が、ポーズと音を端末の中で判定する",
        },
        {
          en: "FastAPI on Cloud Run, with Firestore for real-time updates",
          ja: "Cloud Run 上の FastAPI と、Firestore のリアルタイム更新",
        },
        {
          en: "Gemini on Vertex AI writes the praise",
          ja: "Vertex AI の Gemini が、ほめ言葉を書く",
        },
      ],
    },
  },
];

/** Smaller works. Hidden while this is empty. */
export const experiments: Experiment[] = [
  {
    id: "pokemon-type-matchup",
    title: same("Pokémon Type Matchup"),
    year: "2026",
    tags: ["React", "TypeScript", "Motion"],
    note: {
      en: "Pick the opponent's types and see which attacks work best.",
      ja: "相手のタイプを選ぶと、効果的な攻撃がすぐにわかるアプリ。",
    },
    media: { video: "/media/Pokemon.mp4", poster: "/media/Pokemon.jpg" },
    links: [
      { label: liveDemo, href: "https://pokemon-type-matchup-one.vercel.app" },
    ],
    sections: [
      {
        title: concept,
        body: {
          en: "In a battle there is no time to read a type chart. Choose one or two types, and the best attacks come up straight away.",
          ja: "対戦中に、相性表をじっくり見る時間はない。相手のタイプを1つか2つ選ぶだけで、有効な攻撃がすぐに出てくる。",
        },
      },
      {
        title: highlights,
        body: {
          en: "Results are grouped by strength, from 4x down to 0x, so the best choice is always at the top. Types animate as you select them, and the app works in English, Chinese and Japanese.",
          ja: "結果は4倍から0倍まで効果の大きい順に並び、いちばん良い選択肢がいつも上に来る。選んだタイプはなめらかに動き、英語・中国語・日本語に対応している。",
        },
      },
    ],
  },
  {
    id: "integlish",
    title: same("Integlish"),
    year: "2026",
    tags: ["Figma", "HTML", "CSS", "JavaScript"],
    note: {
      en: "A concept site for learning English in one connected flow.",
      ja: "英語学習を一つの流れにまとめる、コンセプトサイト。",
    },
    media: { video: "/media/Integlish.mp4", poster: "/media/Integlish.jpg" },
    links: [{ label: liveDemo, href: "https://nbtrmmy.github.io/integlish/" }],
    sections: [
      {
        title: concept,
        body: {
          en: "The idea came from my own experience of studying English, and from asking what an ideal learning flow would look like. Knowledge, practice and qualifications sit in one place.",
          ja: "自分の英語学習の経験を振り返り、理想の学習の流れを考えたことから生まれた。知識、実践、資格を一つの場所にまとめている。",
        },
      },
      {
        title: highlights,
        body: {
          en: "I designed it in Figma, then built it with plain HTML, CSS and JavaScript, without a framework.",
          ja: "Figmaでデザインし、フレームワークを使わずに、HTML、CSS、JavaScriptだけで実装した。",
        },
      },
    ],
  },
  {
    id: "akihabara",
    title: { en: "A Walk and Akihabara Station", ja: "さんぽと秋葉原駅" },
    year: "2026",
    tags: ["After Effects"],
    note: {
      en: "Moving type for the excitement of stepping off the train.",
      ja: "電車を降りる瞬間の高揚感を、文字の動きで表した。",
    },
    media: { video: "/media/Akihabara.mp4", poster: "/media/Akihabara.jpg" },
    links: [],
    sections: [
      {
        title: concept,
        body: {
          en: "The Yamanote and Keihin-Tohoku lines run high above Akihabara, where the sky opens up between the buildings. To me, the thrill of stepping off the train there is a moment of freedom.",
          ja: "秋葉原駅の山手線と京浜東北線は高いところを走り、ビルに囲まれながらも空がよく開けている。電車を降りて目的地に着いたときの高揚感を、自由な瞬間と捉えた。",
        },
      },
      {
        title: highlights,
        body: {
          en: "The motion takes its cues from the train announcement and the Yamanote Line departure melody. The type leaps out into the bright air of a city full of pop culture.",
          ja: "電車のアナウンスと、山手線の発車メロディがモチーフ。ポップカルチャーに囲まれた街の明るい空気へ飛び出していく感じを、文字の動きにした。",
        },
      },
    ],
  },
  {
    id: "dontsuttatata",
    title: { en: "Dontsuttatata", ja: "どんつったたた" },
    year: "2024",
    tags: ["After Effects", "GarageBand"],
    note: {
      en: "Rushing, stopping, swelling: a feeling in motion and sound. I made both.",
      ja: "焦り、止まり、ふくらむ気持ちの緩急。映像も音も自作。",
    },
    media: {
      video: "/media/Dontsuttatata.mp4",
      poster: "/media/Dontsuttatata.jpg",
    },
    links: [
      {
        label: { en: "Watch with sound", ja: "音ありで見る" },
        href: "https://www.youtube.com/watch?v=8nHvaicbL94",
      },
    ],
    sections: [
      {
        title: concept,
        body: {
          en: "The rise and fall of a mind caught in a fast rush of anxiety. It stops, speeds up, and suddenly grows.",
          ja: "速い焦燥感の中で揺れる、気持ちの緩急を表した。止まったり、早まったり、急に大きくなったりする。",
        },
      },
      {
        title: highlights,
        body: {
          en: "Shapes fade away or rush at the screen to sharpen the contrast. Among the drums, one electronic beep of a different texture marks the moment when the mind freezes.",
          ja: "フェードアウトさせたり、急に画面へ迫らせたりして、緩急の激しさを強調した。ドラムの中に「ピー」という質の違う電子音を入れ、頭の中が固まり、思考が止まった感じを表している。",
        },
      },
    ],
  },
  {
    id: "crossed-axis-crest",
    title: { en: "Crossed Axis Crest", ja: "交軸紋" },
    year: "2026",
    tags: ["Illustrator"],
    note: {
      en: "A family crest that turns calligraphy brushstrokes into geometry.",
      ja: "書の筆致を、幾何学的な形に組み直した家紋。",
    },
    media: { poster: "/media/Crest.jpg" },
    links: [],
    sections: [
      {
        title: concept,
        body: {
          en: "This family crest embodies a family whose members maintain steadfast individual cores while honoring one another’s individuality and remaining deeply connected.",
          ja: "家族一人ひとりが揺るぎない軸を持ちながら、互いの個性を尊重し、深く結びつく姿を表現した家紋。",
        },
      },
      {
        title: highlights,
        body: {
          en: "Inspired by the brushstrokes of Japanese calligraphy, the dense ink pools and sharp brush flicks are reinterpreted as geometric forms. Moreover, two organic axes intersect boldly at the center.",
          ja: "書の筆致に着想を得て、力強い墨だまりと鋭いはねを幾何学的な形へと再構成した。また、二つの有機的な軸を中央で大胆に交差させた。",
        },
      },
    ],
    pictures: [
      {
        src: "/media/CrestSheet.jpg",
        width: 1131,
        height: 1600,
        alt: {
          en: "Presentation sheet with the crest, its concept and highlights",
          ja: "家紋とコンセプト、工夫した点をまとめたシート",
        },
      },
    ],
  },
  {
    id: "fill-the-world",
    title: same("Fill the World"),
    year: "2026",
    tags: ["Illustrator"],
    note: {
      en: "Sharp lettering over bursts of ink, for talent that won't be contained.",
      ja: "尖った文字とインクのしぶきで、縛られない個性を表したロゴ。",
    },
    media: { poster: "/media/FillTheWorld.jpg" },
    links: [],
    sections: [
      {
        title: concept,
        body: {
          en: "Ink fills an empty space, the way each person's talent can fill the world. The sharp edges stand for what makes each of us stand out.",
          ja: "何もない空間を、インクで満たしていく。文字の尖りは、一人ひとりの才能や個性を表している。",
        },
      },
      {
        title: highlights,
        body: {
          en: "Bold, angular lettering is cut out of bright splashes of ink, for a feeling of release. I drew it in both English and Japanese.",
          ja: "太く角ばった文字を、カラフルなインクのしぶきから白く抜き、縛られない開放感を出した。英語版と日本語版の両方を制作した。",
        },
      },
    ],
    pictures: [
      {
        src: "/media/FillTheWorldKanji.jpg",
        width: 1200,
        height: 836,
        alt: {
          en: "Japanese version in color",
          ja: "日本語版のロゴ（カラー）",
        },
      },
      {
        src: "/media/FillTheWorldMono.jpg",
        width: 1200,
        height: 836,
        alt: { en: "Japanese version in black", ja: "日本語版のロゴ（白黒）" },
      },
    ],
  },
];

export const ui = {
  selectedWorks: { en: "Selected Works", ja: "主な作品" },
  playground: { en: "More Works", ja: "その他の作品" },
  contact: { en: "Contact", ja: "連絡先" },
  coreStack: { en: "Core Stack", ja: "使用技術" },
  background: { en: "Background", ja: "背景" },
  approach: { en: "Approach", ja: "アプローチ" },
  architecture: { en: "Architecture", ja: "実装構成" },
  role: { en: "Role", ja: "担当" },
  award: { en: "Award", ja: "受賞" },
  close: { en: "Close", ja: "閉じる" },
  copyEmail: same("Copy Email"),
  copied: same("Copied!"),
  copyFailed: { en: "Couldn't copy", ja: "コピーできません" },
  noVideo: { en: "Video coming soon", ja: "動画は準備中" },
  toggleTheme: {
    en: "Switch light and dark theme",
    ja: "ライトとダークを切り替える",
  },
  language: { en: "Language", ja: "言語" },
  skip: { en: "Skip to works", ja: "作品へ移動" },
} satisfies Record<string, Localized>;
