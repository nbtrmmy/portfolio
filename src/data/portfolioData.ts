/**
 * All text and works on the site live here.
 *
 * - Add a work: add one object to `works`. Card, tags, modal and both
 *   languages update on their own.
 * - Add an experiment: add one object to `experiments`. The Playground
 *   section stays hidden while the array is empty.
 * - Media files go in `public/media/`.
 */

export type Locale = "en" | "ja";
export type Localized = Record<Locale, string>;

export type Media = {
  /** 16:9 loop, e.g. "/media/Inex.mp4". Leave out to show the placeholder. */
  video?: string;
  /** Still image shown before the video loads. */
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

export type Experiment = {
  id: string;
  title: Localized;
  tools: string[];
  note: Localized;
  media: Media;
};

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

/** Playground section. Hidden while this is empty. */
export const experiments: Experiment[] = [];

export const ui = {
  selectedWorks: { en: "Selected Works", ja: "主な作品" },
  playground: { en: "Playground", ja: "実験" },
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
