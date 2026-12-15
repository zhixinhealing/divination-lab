/*
 * 作品清單 —— 新增作品只要改這個檔案
 * --------------------------------------------------
 * category：分類名稱（相同名稱會排在同一區）
 * icon    ：圖示名稱，可用 tarot / lenormand / deity / redthread / casebook / moon / star / crystal
 * title   ：作品名稱
 * desc    ：一句話介紹
 * url     ：作品網址（尚未提供時留空字串，按鈕會顯示「即將開放」）
 */
window.CATEGORIES = [
  { name: "西方占卜", en: "Western Divination", mark: "☾" },
  { name: "東方指引", en: "Eastern Guidance", mark: "✧" },
  { name: "實戰工具", en: "Practical Tools", mark: "✦" }
];

window.WORKS = [
  {
    category: "西方占卜",
    icon: "tarot",
    title: "塔羅牌義手冊",
    desc: "78 張偉特塔羅的正逆位牌義與解牌筆記，另有牌陣、每日抽牌日記與復盤紀錄。",
    url: "https://zhixinhealing.github.io/tarot-handbook-friend/"
  },
  {
    category: "西方占卜",
    icon: "lenormand",
    title: "雷諾曼講義版",
    desc: "36 張雷諾曼牌義與課堂筆記，可查兩張牌組合、比較牌卡，搭配牌陣與闖關練習。",
    url: "https://zhixinhealing.github.io/lenormand/"
  },
  {
    category: "東方指引",
    icon: "deity",
    title: "神佛卡進階指南",
    desc: "52 張神佛卡完整牌義，可用號碼、神明名或關鍵字查詢，也能隨機抽一張。",
    url: "https://zhixinhealing.github.io/buddhist-oracle-cards/"
  },
  {
    category: "東方指引",
    icon: "redthread",
    title: "月老靈籤查詢",
    desc: "第零籤到第一百籤，中英對照。輸入籤號、籤文或關鍵詞，點籤即可看完整解說。",
    url: "https://zhixinhealing.github.io/Chinese-Yuelao-Love-Oracle/"
  },
  {
    category: "實戰工具",
    icon: "casebook",
    title: "朋友版占卜個案簿",
    desc: "記錄每一次占卜的問題、牌面與心得，累積屬於自己的解讀經驗。",
    url: "https://zhixinhealing.github.io/case-book-friend/"
  }
];
