/**
 * 導入実績 (success stories). Taken from the group sending organisation
 * JBBRA's Facebook page (https://www.facebook.com/JBBRAbd), December 2026,
 * translated from Bengali and limited to what each post states. Photos are
 * the posts' own images, stored on the CDN under cases/jbbra/.
 *
 * Every page here is static (built once at deploy), so visitors cause no
 * database or server work.
 */

export type CaseCard = {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  image: string;
  /** Alt text for the photo. */
  alt: string;
  industry: string;
};

export type CaseStory = CaseCard & {
  /** Rows of the profile table on the detail page. */
  profile: [string, string][];
  sections: { heading: string; sub: string; body: string }[];
  /** The original Facebook post. */
  source: string;
};

export const casesPage = {
  pill: "solution",
  title: "バングラデシュ人材の成功事例",
  bgWord: "solution",
  intro: [
    "JBBCとグループの送出機関JBBRA（バングラデシュ政府認定 RL-1587）がご支援した、バングラデシュ人材の最新の成功事例です。",
    "日本語教育・試験対策からビザ取得、入国後のフォローまで、実際の歩みをご紹介します。",
  ],
} as const;

const JBBRA = "JBBRA（バングラデシュ政府認定送出機関 RL-1587）";
const SCHOOL = "Japan Bangla Bridge Language Centre（ダッカ）";

export const caseStories: CaseStory[] = [
  {
    id: "1",
    tag: "特定技能",
    title: "航空（グランドハンドリング）分野で日本の就労ビザを取得",
    excerpt: "JFT-Basic合格から渡航準備まで、一歩ずつ着実に",
    image: "cases/jbbra/aviation-visa-khalid.jpg",
    alt: "日本の就労ビザを取得したカリド・ハサンさん",
    industry: "航空（空港グランドハンドリング）",
    profile: [
      ["人材", "カリド・ハサン（Khalid Hasan）さん"],
      ["在留資格", "特定技能1号（航空分野 空港グランドハンドリング）"],
      ["日本語", "JFT-Basic 合格"],
      ["教育機関", SCHOOL],
      ["送出機関", JBBRA],
    ],
    sections: [
      {
        heading: "背景",
        sub: "日本の空港で働きたいという目標",
        body: "カリドさんは、日本の空港でグランドハンドリング（航空機の誘導、手荷物・貨物の搭降載など）の仕事に就くことを目標に、JBBRAの日本語センターで学習を始めました。航空分野の特定技能には、日本語試験と航空分野の技能評価試験の両方への合格が必要です。",
      },
      {
        heading: "JBBC・JBBRAのサポート",
        sub: "日本語と技能試験の対策を、同じ場所で",
        body: "日本語センターでの日本語学習とJFT-Basic対策に加え、航空グランドハンドリングの専門クラスで技能試験の準備を進めました。合格後は、雇用契約から在留資格認定証明書（COE）の申請、バングラデシュ側の出国手続きまでをJBBRAとJBBCが一貫してサポートしました。",
      },
      {
        heading: "結果",
        sub: "日本の就労ビザを取得",
        body: "JFT-Basicに合格し、必要な手続きをすべて終えて、航空グランドハンドリング分野で日本のビザを取得しました。現在、航空グランドハンドリング技能試験（2027年）に向けた第2期生の講座も進んでいます。",
      },
    ],
    source: "https://www.facebook.com/reel/1212117231570114/",
  },
  {
    id: "2",
    tag: "特定技能",
    title: "航空分野で2人目のビザ取得。継続的な人材輩出へ",
    excerpt: "同じ講座から続く合格者が、受入れ企業様の安心に",
    image: "cases/jbbra/aviation-visa-limon.jpg",
    alt: "日本の就労ビザを取得したナズムル・ハサン・リモンさん",
    industry: "航空（空港グランドハンドリング）",
    profile: [
      ["人材", "ナズムル・ハサン・リモン（Nazmul Hasan Limon）さん"],
      ["在留資格", "特定技能1号（航空分野 空港グランドハンドリング）"],
      ["日本語", "JFT-Basic 合格"],
      ["教育機関", SCHOOL],
      ["送出機関", JBBRA],
    ],
    sections: [
      {
        heading: "背景",
        sub: "人手不足が続く空港の地上業務",
        body: "訪日客の増加で、日本の空港ではグランドハンドリングの人手不足が続いています。リモンさんは、この分野で日本で働くことを目指してJBBRAの講座に参加しました。",
      },
      {
        heading: "JBBC・JBBRAのサポート",
        sub: "試験対策から書類手続きまで一貫支援",
        body: "日本語学習とJFT-Basic対策、航空分野の技能試験対策を受講。合格後は、受入れ準備、COE申請、出国前の手続きまでを一つの窓口で進めました。",
      },
      {
        heading: "結果",
        sub: "日本のビザを取得",
        body: "JFT-Basicに合格し、航空グランドハンドリング分野で日本のビザを取得しました。同じ講座から合格者が続いていることは、継続して人材を受け入れたい企業様にとっての安心材料になっています。",
      },
    ],
    source: "https://www.facebook.com/reel/2060595137941102/",
  },
  {
    id: "3",
    tag: "定着支援",
    title: "日本で働き始めた後も、JBBRAとのつながりが続く",
    excerpt: "渡航後も「家族」として見守る関係づくり",
    image: "cases/jbbra/in-japan-masum.jpg",
    alt: "日本の勤務地で撮影したモハマド・マスム・ビッラさん",
    industry: "日本国内で就労中",
    profile: [
      ["人材", "モハマド・マスム・ビッラ（Mohammad Masum Billah）さん"],
      ["状況", "日本で就労中"],
      ["送出機関", JBBRA],
      ["日本側の支援", "JBBC（登録支援機関 19登-000466）"],
    ],
    sections: [
      {
        heading: "背景",
        sub: "送り出して終わり、にしない",
        body: "外国人材の定着には、入国後の生活や職場への適応を支える仕組みが欠かせません。JBBRAとJBBCは、送り出した一人ひとりと渡航後も連絡を取り合っています。",
      },
      {
        heading: "JBBC・JBBRAのサポート",
        sub: "入国後も相談できる窓口",
        body: "日本での生活が始まった後も、母語（ベンガル語）で相談できる窓口を用意し、困りごとがあればすぐに対応できる体制を取っています。",
      },
      {
        heading: "結果",
        sub: "日本から届いた感謝のメッセージ",
        body: "日本で働き始めたマスムさんから、JBBRAへの感謝を伝える動画メッセージが届きました。人材と送出機関の信頼関係は、職場での前向きな姿勢と長期の定着につながります。",
      },
    ],
    source: "https://www.facebook.com/reel/4504317853217743/",
  },
  {
    id: "4",
    tag: "定着支援",
    title: "日本で活躍するアブドゥル・ハキムさんから届いた声",
    excerpt: "雪の日本で働く姿と、変わらない信頼関係",
    image: "cases/jbbra/in-japan-hakim.jpg",
    alt: "日本の雪景色の中に立つアブドゥル・ハキムさん",
    industry: "日本国内で就労中",
    profile: [
      ["人材", "アブドゥル・ハキム（Abdul Hakim）さん"],
      ["状況", "日本で就労中"],
      ["送出機関", JBBRA],
      ["日本側の支援", "JBBC（登録支援機関 19登-000466）"],
    ],
    sections: [
      {
        heading: "背景",
        sub: "初めての日本での冬",
        body: "バングラデシュから来日した人材にとって、日本の冬や生活習慣は大きな変化です。渡航前の生活オリエンテーションと、入国後のフォローが安心して働き続けるための土台になります。",
      },
      {
        heading: "JBBC・JBBRAのサポート",
        sub: "渡航前教育と入国後のフォロー",
        body: "出国前に日本の生活ルールやマナーを学び、入国後も定期的な連絡で生活と仕事の状況を確認しています。",
      },
      {
        heading: "結果",
        sub: "「JBBRAを忘れない」という声",
        body: "日本で働くハキムさんから、JBBRAへの感謝の動画メッセージが届きました。こうした信頼関係が、受入れ企業様にとっての定着率の高さにつながっています。",
      },
    ],
    source: "https://www.facebook.com/reel/3126321027707964/",
  },
  {
    id: "5",
    tag: "人材育成",
    title: "ネイティブ講師による航空分野の技能試験対策講座",
    excerpt: "JBBRA受講生の技能試験合格率は約90%（JBBRA発表）",
    image: "cases/jbbra/aviation-class-chiaki.jpg",
    alt: "航空グランドハンドリングの授業をするチアキ先生",
    industry: "航空（空港グランドハンドリング）",
    profile: [
      ["講座", "特定技能 航空分野（空港グランドハンドリング）技能試験対策"],
      ["講師", "チアキ先生（Chiaki Hattori、日本人ネイティブ講師）"],
      ["実績", "技能試験合格率 約90%（JBBRA発表）"],
      ["教育機関", SCHOOL],
      ["送出機関", JBBRA],
    ],
    sections: [
      {
        heading: "背景",
        sub: "合格しなければ始まらない技能試験",
        body: "航空分野の特定技能で日本の空港に就職するには、日本語試験に加えて技能評価試験への合格が必要です。専門用語や安全ルールを日本語で理解することが合格の鍵になります。",
      },
      {
        heading: "JBBC・JBBRAのサポート",
        sub: "日本人講師による実践的な授業",
        body: "日本人ネイティブ講師のチアキ先生（Chiaki Hattori）が、技能試験に向けた授業を担当。模擬試験と成績優秀者の表彰で、受講生の学習意欲を高めています。",
      },
      {
        heading: "結果",
        sub: "高い合格率と、日本の空港での就労実績",
        body: "JBBRAによると、受講生の技能試験合格率は約90%に達し、日本の空港での就労につながっています。受入れ企業様には、試験に合格し日本語で業務を理解できる人材をご紹介できます。",
      },
    ],
    source: "https://www.facebook.com/reel/1660878942451354/",
  },
  {
    id: "6",
    tag: "特定技能",
    title: "介護分野で、わずか1か月10日でCOEを取得",
    excerpt: "スピーディーな手続きで、早期の入国を実現",
    image: "cases/jbbra/caregiver-coe-celebration.jpg",
    alt: "COE取得を手作りのケーキで祝う介護人材とチアキ先生",
    industry: "介護",
    profile: [
      ["人材", "トゥンパ・アクテルさん、ファテマトゥズ・ゾーラさん"],
      ["在留資格", "特定技能1号（介護）"],
      ["COE取得まで", "わずか1か月10日"],
      ["教育機関", SCHOOL],
      ["送出機関", JBBRA],
    ],
    sections: [
      {
        heading: "背景",
        sub: "人手が足りない介護の現場に、早く人材を",
        body: "介護の現場では、採用が決まってから入国までの期間をできるだけ短くしたいというご要望が多くあります。在留資格認定証明書（COE）の交付が早いほど、受入れ計画が立てやすくなります。",
      },
      {
        heading: "JBBC・JBBRAのサポート",
        sub: "日本側とバングラデシュ側の手続きを一つの窓口で",
        body: "採用決定後のCOE申請に必要な準備を、日本側のJBBCとバングラデシュ側のJBBRAが連携して進めました。",
      },
      {
        heading: "結果",
        sub: "1か月10日でCOE取得",
        body: "わずか1か月10日でCOEを取得しました。2人は自分たちで作ったケーキで、JBBRAのスタッフと日本人講師のチアキ先生と一緒にお祝いしました。",
      },
    ],
    source: "https://www.facebook.com/reel/1844272726843441/",
  },
  {
    id: "7",
    tag: "定着支援",
    title: "代表が来日し、日本で働く4名の職場と生活を訪問",
    excerpt: "入国後の職場環境・住まい・食事まで直接確認",
    image: "cases/jbbra/japan-visit-4-workers.jpg",
    alt: "日本で働く4名の人材とJBBRA代表の面談の様子",
    industry: "日本国内で就労中",
    profile: [
      ["対象", "日本で就労中の人材4名"],
      ["内容", "職場環境・住居・食事・生活全般の確認と面談"],
      ["訪問者", "JBBRA代表とスタッフ"],
      ["日本側の支援", "JBBC（登録支援機関 19登-000466）"],
    ],
    sections: [
      {
        heading: "背景",
        sub: "入国後こそ、支援の本番",
        body: "外国人材が長く働き続けるためには、仕事だけでなく住まいや食事、人間関係など生活全体が安定していることが大切です。",
      },
      {
        heading: "JBBC・JBBRAのサポート",
        sub: "送出機関の代表が直接訪問",
        body: "JBBRAの代表とスタッフが日本を訪れ、日本で働く4名と直接面談。職場の環境、住まい、食事、日々の困りごとを一人ずつ確認し、必要なときはいつでも相談できることを伝えました。",
      },
      {
        heading: "結果",
        sub: "人材と企業の両方に安心を",
        body: "送出機関と日本側の支援機関が連携して入国後まで見守る体制は、受入れ企業様の負担軽減と人材の定着につながっています。",
      },
    ],
    source:
      "https://www.facebook.com/JBBRAbd/posts/pfbid0WH87d4zwPiMR7LYGHnK1kU5CL6zoVuYJhdycCeS7dpUdfYN2k1Q4bnpWz8yiu3aRl",
  },
  {
    id: "8",
    tag: "特定技能",
    title: "特定技能（介護）で日本の受入れ先に採用決定",
    excerpt: "日本語学習を経て、介護分野の選考を通過",
    image: "cases/jbbra/caregiver-selected-jarin.jpg",
    alt: "特定技能（介護）で採用が決まったジャリン・カーンさん",
    industry: "介護",
    profile: [
      ["人材", "ジャリン・カーン（Jarin Khan）さん"],
      ["在留資格", "特定技能1号（介護）"],
      ["教育機関", SCHOOL],
      ["送出機関", JBBRA],
    ],
    sections: [
      {
        heading: "背景",
        sub: "日本で介護の仕事に就きたい",
        body: "介護分野の特定技能では、日本語試験と介護技能評価試験、介護日本語評価試験への合格が求められます。ジャリンさんは日本の介護現場で働くことを目指して準備を進めました。",
      },
      {
        heading: "JBBC・JBBRAのサポート",
        sub: "日本語学習から選考まで",
        body: "日本語センターでの学習を経て、JBBRAを通じて特定技能（介護）の選考に臨みました。JBBRAでは、日本の面接でよく聞かれる質問への受け答えの練習も行っています。",
      },
      {
        heading: "結果",
        sub: "日本の受入れ先に採用決定",
        body: "特定技能（介護）の選考を通過し、日本での就労に向けて大きく前進しました。",
      },
    ],
    source:
      "https://www.facebook.com/JBBRAbd/posts/pfbid02shc6Kbii2HtumFNpxHfcijWWaMKieiT8h8ho68oQioZXQNZEu7yxUEcApkbvZuSDl",
  },
];

/** Card data for list pages and the sitemap. */
export const caseCards: CaseCard[] = caseStories.map(
  ({ id, tag, title, excerpt, image, alt, industry }) => ({
    id,
    tag,
    title,
    excerpt,
    image,
    alt,
    industry,
  }),
);

export const caseDetailText = {
  relatedHeading: "この事例を見た方はこんな事例も見ています",
  sourceLabel: "元の投稿を見る（JBBRA公式Facebook）",
  cta: { label: "バングラデシュ人材の採用について詳しく見る", href: "/bangladesh-jinzai" },
} as const;
