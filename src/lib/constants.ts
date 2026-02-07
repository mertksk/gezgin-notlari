export const SITE_CONFIG = {
  name: "Gezgin Notları",
  description: "Türkiye ve dünyadan gezi yazıları, fotoğraflar ve rotalar",
  url: "https://gezginnotlari.com",
  author: "Gezgin",
  locale: "tr_TR",
};

export const NAV_ITEMS = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Yazılar", href: "/yazilar" },
  { label: "Kategoriler", href: "/kategoriler" },
  { label: "Galeri", href: "/galeri" },
  { label: "Harita", href: "/harita" },
  { label: "Hakkımda", href: "/hakkimda" },
];

export const UI_TEXT = {
  readMore: "Devamını Oku",
  allPosts: "Tüm Yazılar",
  categories: "Kategoriler",
  recentPosts: "Son Yazılar",
  featuredPosts: "Öne Çıkan Yazılar",
  photoGallery: "Fotoğraf Galerisi",
  travelMap: "Gezi Haritası",
  about: "Hakkımda",
  search: "Ara...",
  noPostsFound: "Henüz yazı bulunamadı.",
  postsInCategory: "yazı",
  readingTime: "dk okuma",
  share: "Paylaş",
  previousPage: "Önceki",
  nextPage: "Sonraki",
  page: "Sayfa",
  of: "/",
  tableOfContents: "İçindekiler",
  photos: "fotoğraf",
  viewOnMap: "Haritada Gör",
  exploreMap: "Haritayı Keşfet",
  allRights: "Tüm hakları saklıdır.",
  home: "Ana Sayfa",
  viewAll: "Tümünü Gör",
  galleryShowcase: "Galeri",
  mapCta: "Gezdiğim yerleri haritada keşfet",
  notFound: "Sayfa bulunamadı",
  notFoundDesc: "Aradığınız sayfa mevcut değil veya taşınmış olabilir.",
  goHome: "Ana Sayfaya Dön",
  copyright: `© ${new Date().getFullYear()} Gezgin Notları`,
};

export const CATEGORIES = [
  { name: "Şehir Gezileri", slug: "sehir-gezileri", icon: "Building2" },
  { name: "Doğa & Kamp", slug: "doga-kamp", icon: "Trees" },
  { name: "Yeme & İçme", slug: "yeme-icme", icon: "UtensilsCrossed" },
  { name: "Tarih & Kültür", slug: "tarih-kultur", icon: "Landmark" },
  { name: "Plaj & Deniz", slug: "plaj-deniz", icon: "Waves" },
  { name: "Rotalar", slug: "rotalar", icon: "Route" },
];

export const POSTS_PER_PAGE = 9;
