/**
 * Public site configuration. Safe to import from client components.
 */
export const siteConfig = {
  name: "JBBC",
  brandEn: "Japan Bangla Bridge",
  legalName: "Japan Bangla Bridge Corporation",
  legalNameJa: "ジャパンバングラブリッジ株式会社",
  /** Full home-page title: the main search phrases first, then the brand. */
  defaultTitle:
    "バングラデシュ人材の採用・紹介｜特定技能｜JBBC（ジャパンバングラブリッジ株式会社）",
  description:
    "バングラデシュ人材の採用・紹介ならJBBC（ジャパンバングラブリッジ株式会社）。有料職業紹介・登録支援機関として、特定技能・技能実習・高度人材の紹介から入国手続き、日本語教育、就業後の定着支援まで一貫サポート。東京・ダッカの自社拠点で安心の外国人採用を。",
  keywords: [
    "バングラデシュ人材",
    "バングラデシュ人材 採用",
    "バングラデシュ人材紹介",
    "バングラデシュ人 採用 支援",
    "バングラデシュ人 雇用",
    "バングラデシュ 登録支援機関",
    "特定技能 バングラデシュ",
    "外国人材 採用",
    "特定技能 人材紹介",
    "技能実習 バングラデシュ",
    "高度人材 バングラデシュ",
    "登録支援機関 東京",
    "ジャパンバングラブリッジ",
    "JBBC",
    "Japan Bangla Bridge Corporation",
    "Specified Skilled Worker Bangladesh",
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jbbc.co.jp",
  locale: "ja_JP",
  ogImage: "/og-image.jpg",
  /** Token from Google Search Console's HTML-tag method. Public by design. */
  googleSiteVerification: "Npx9kIz-X7XQeWccbMDCcZOKBkzUTrqwaUG8CwmAHbk",
  foundingDate: "2010-11-10",
  address: {
    postalCode: "160-0023",
    region: "東京都",
    locality: "新宿区",
    street: "西新宿7丁目22-39 興亜第二ビル 703",
  },
  /** Licences shown on the company profile; repeated in structured data. */
  licences: {
    employmentAgency: "13-ユ-316416",
    registeredSupportOrg: "19登-000466",
  },
  /**
   * Sister company in Bangladesh: the government-licensed sending
   * organisation. jbbra.com targets 送出機関 / 技能実習 / 育成就労 searches;
   * this site targets バングラデシュ人材 採用・紹介 so the two do not compete.
   */
  sendingOrg: {
    name: "Japan Bangla Bridge Recruiting Agency Ltd.",
    short: "JBBRA",
    licence: "RL-1587",
    url: "https://jbbra.com/",
  },
  contact: {
    email: "info@jbbc.co.jp",
    phoneJp: "03-6279-1289",
    faxJp: "03-6279-1287",
    phoneBd: "+8801707020644",
  },
} as const;

export type SiteConfig = typeof siteConfig;
