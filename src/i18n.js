import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const getInitialLang = () => {
  try {
    const saved = localStorage.getItem("h5_lang");
    if (saved && ["id", "en", "ja"].includes(saved)) return saved;
  } catch {
    // ignore storage access issues
  }
  return "id";
};

const resources = {
  id: {
    translation: {
      nav: {
        home: "Beranda",
        about: "Tentang",
        theater: "Teater",
        shows: "Siaran",
        members: "Member",
        goods: "Merch",
        tickets: "Tiket",
        events: "Event",
        fanClub: "Fan Club",
        profile: "Profil",
        searchPlaceholder: "Cari member, merch, konser, atau halaman...",
        searchShort: "Cari...",
      },
      common: {
        watchMv: "Putar Lagu & Visualizer",
        meetMembers: "Kenali Member",
        getTickets: "Beli Tiket",
        tourSchedule: "Jadwal Tur",
        viewAllProducts: "Lihat Semua Produk",
        addToCart: "Tambah ke Keranjang",
        added: "Ditambahkan",
        joinFanClub: "Gabung Fan Club",
        visitStore: "Buka Toko Resmi",
        quickSearch: "Pencarian Cepat",
        close: "Tutup",
      },
      home: {
        badge: "PORTAL RESMI IDOL • 2026",
        heroDesc:
          "Lima suara, satu panggung. Jelajahi jadwal tur dunia 2026, teater permanen, profil lengkap kelima member, serta merchandise resmi H5-Revolution.",
        statsMembers: "Member Resmi",
        statsStages: "Panggung Teater",
        statsFans: "Penggemar",
        countdownTitle: "REVOLUTION HORIZON: JAKARTA FINALE",
        countdownSub:
          "Indonesia Arena GBK, Jakarta • Presale Fan Club & Paket VIP Soundcheck resmi dibuka.",
        latestInfo: "INFO TERBARU",
        latestRelease: "RILIS TERBARU & STAGE AUDIO",
        meetTheMembers: "KENALI MEMBER",
        popularMerch: "MERCH POPULER",
        liveMoments: "MOMEN PANGGUNG",
        ctaTitle: "Gabung ke Revolusi",
        ctaDesc:
          "Daftar sebagai anggota resmi untuk akses tiket presale, e-ticket QR, photocard binder 3D, dan kontrol lightstick konser.",
      },
      footer: {
        desc: "Portal resmi H5-Revolution: jadwal konser, tiket teater permanen, merchandise resmi, dan komunitas penggemar.",
        groupStage: "Grup & Panggung",
        storeTickets: "Toko & Tiket",
        fanExperience: "Pengalaman Fans",
        supportInfo: "Bantuan & Info",
      },
    },
  },
  en: {
    translation: {
      nav: {
        home: "Home",
        about: "About",
        theater: "Theater",
        shows: "Shows",
        members: "Members",
        goods: "Goods",
        tickets: "Tickets",
        events: "Events",
        fanClub: "Fan Club",
        profile: "Profile",
        searchPlaceholder: "Search members, merch, concerts, or pages...",
        searchShort: "Search...",
      },
      common: {
        watchMv: "Play Stage Track",
        meetMembers: "Meet Members",
        getTickets: "Get Tickets",
        tourSchedule: "Tour Schedule",
        viewAllProducts: "View All Products",
        addToCart: "Add to Cart",
        added: "Added",
        joinFanClub: "Join Fan Club",
        visitStore: "Visit Merch Store",
        quickSearch: "Quick Search",
        close: "Close",
      },
      home: {
        badge: "OFFICIAL IDOL PORTAL • 2026",
        heroDesc:
          "Five voices, one stage. Explore the 2026 world tour schedule, permanent theater shows, full member profiles, and official H5-Revolution goods.",
        statsMembers: "Official Members",
        statsStages: "Theater Stages",
        statsFans: "Revolutionaries",
        countdownTitle: "REVOLUTION HORIZON: JAKARTA FINALE",
        countdownSub:
          "Indonesia Arena GBK, Jakarta • Fan Club Presale & VIP Soundcheck Packages are now open.",
        latestInfo: "LATEST INFO",
        latestRelease: "LATEST RELEASE & STAGE AUDIO",
        meetTheMembers: "MEET THE MEMBERS",
        popularMerch: "POPULAR MERCH",
        liveMoments: "LIVE MOMENTS",
        ctaTitle: "Join the Revolution",
        ctaDesc:
          "Become an official member for early ticket presales, QR e-tickets, 3D photocard binder, and live lightstick sync.",
      },
      footer: {
        desc: "Official portal for H5-Revolution: tour dates, permanent theater passes, official merchandise, and digital fan community.",
        groupStage: "Group & Stage",
        storeTickets: "Store & Tickets",
        fanExperience: "Fan Experience",
        supportInfo: "Support & Info",
      },
    },
  },
  ja: {
    translation: {
      nav: {
        home: "ホーム",
        about: "グループ紹介",
        theater: "劇場公演",
        shows: "配信ライブ",
        members: "メンバー",
        goods: "グッズ",
        tickets: "チケット",
        events: "イベント",
        fanClub: "ファンクラブ",
        profile: "マイページ",
        searchPlaceholder: "メンバー、グッズ、ライブを検索...",
        searchShort: "検索...",
      },
      common: {
        watchMv: "ステージ音源を再生",
        meetMembers: "メンバーを見る",
        getTickets: "チケット購入",
        tourSchedule: "ツアースケジュール",
        viewAllProducts: "すべての商品を見る",
        addToCart: "カートに追加",
        added: "追加済み",
        joinFanClub: "ファンクラブ入会",
        visitStore: "公式ストアへ",
        quickSearch: "クイック検索",
        close: "閉じる",
      },
      home: {
        badge: "公式アイドルポータル • 2026",
        heroDesc:
          "5つの声、ひとつのステージ。2026ワールドツアー日程、常設劇場スケジュール、全メンバープロフィール、公式グッズをお届けします。",
        statsMembers: "公式メンバー",
        statsStages: "劇場ステージ",
        statsFans: "ファン数",
        countdownTitle: "REVOLUTION HORIZON: ジャカルタ公演",
        countdownSub:
          "インドネシア・アリーナGBK • ファンクラブ先行＆VIPサウンドチェック受付中。",
        latestInfo: "最新情報",
        latestRelease: "最新リリース＆ステージ音源",
        meetTheMembers: "メンバー紹介",
        popularMerch: "人気グッズ",
        liveMoments: "ライブアーカイブ",
        ctaTitle: "革命に参加しよう",
        ctaDesc:
          "公式ファンクラブに入会して、先行チケット、電子QRパス、3Dフォトカードバインダーを体験しよう。",
      },
      footer: {
        desc: "H5-Revolution公式ポータル：ツアー情報、劇場チケット、公式グッズ、ファンコミュニティ。",
        groupStage: "グループ＆ステージ",
        storeTickets: "ストア＆チケット",
        fanExperience: "ファン体験",
        supportInfo: "サポート＆規約",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: getInitialLang(),
  fallbackLng: "id",
  interpolation: { escapeValue: false },
});

export const setAppLanguage = (lang) => {
  i18n.changeLanguage(lang);
  try {
    localStorage.setItem("h5_lang", lang);
  } catch {
    // ignore storage errors
  }
};

export default i18n;
