export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: "code" | "layers" | "cloud" | "wrench";
  items: string[];
}

export interface ProjectCaseStudy {
  problem: string;
  architectureSummary: string;
  architecturePoints: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: "Web" | "Masaüstü & OOP" | "Python & Algoritma" | "QA & Test";
  badge: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  featured?: boolean;
  caseStudy: ProjectCaseStudy;
}

export interface EventItem {
  id: string;
  title: string;
  organization: string;
  type: string;
  summary: string;
}

export const SITE_CONFIG = {
  name: "Yakup Durmuş",
  initials: "YD",
  role: "Bilişim Sistemleri Mühendisliği Öğrencisi | Yazılım Geliştirici",
  shortRole: "Yazılım Geliştirici",
  location: "Muğla, Türkiye",
  availability: "Staj ve proje iş birliklerine açık",
  summary:
    "Web ve masaüstü yazılım geliştirme, nesne yönelimli programlama (OOP) ve lojistik/otomasyon sistemleri üzerine projeler üreten bir mühendislik öğrencisiyim.",
  cvUrl: "#cv-indir", // Gerçek PDF dosyanızı public/yakup-durmus-cv.pdf yoluna ekleyip "/yakup-durmus-cv.pdf" olarak güncelleyebilirsiniz.
  githubUsername: "yakupdurmus61",
  social: {
    github: "https://github.com/yakupdurmus61",
    githubDisplay: "github.com/yakupdurmus61",
    linkedin: "https://www.linkedin.com/in/yakup-durmu%C5%9F-573505336/",
    linkedinDisplay: "linkedin.com/in/yakup-durmuş",
    email: "y.durmus2929@gmail.com",
  },
} as const;

export const NAV_LINKS = [
  { label: "Hakkımda", href: "#hakkimda" },
  { label: "Yetenekler", href: "#yetenekler" },
  { label: "Projeler", href: "#projeler" },
  { label: "Etkinlikler & Deneyim", href: "#etkinlikler" },
  { label: "İletişim", href: "#iletisim" },
] as const;

export const EDUCATION = {
  university: "Muğla Sıtkı Koçman Üniversitesi",
  department: "Bilişim Sistemleri Mühendisliği",
  grade: "2. Sınıf",
  description:
    "Mühendislik temelini modern yazılım geliştirme pratikleriyle birleştirerek ölçeklenebilir sistemler ve sürdürülebilir mimariler üzerine çalışıyorum.",
} as const;

export const FOCUS_AREAS = [
  {
    title: "Yazılım Mimarisi",
    description:
      "Gerçek dünya problemlerini çözen, bakımı kolay, katmanlı ve nesne yönelimli (OOP) sistem tasarımları.",
  },
  {
    title: "Veritabanı Yönetimi",
    description:
      "İlişkisel veri modelleme, SQL optimizasyonu, RLS politikaları ve rol bazlı güvenli erişim yapıları.",
  },
  {
    title: "ERP Entegrasyon Süreçleri",
    description:
      "Perakende ve lojistik iş akışlarını kurumsal ERP yazılımlarıyla (Logo ERP) uçtan uca bütünleştirme.",
  },
  {
    title: "Kullanıcı Dostu Arayüzler",
    description:
      "Hem web hem de masaüstü ortamlarında yüksek erişilebilirlikli, hızlı ve sezgisel arayüz deneyimleri.",
  },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "diller",
    title: "Diller",
    subtitle: "Sistem, web ve veri katmanı dilleri",
    icon: "code",
    items: ["C#", "C", "Python", "Java", "SQL", "HTML", "CSS"],
  },
  {
    id: "masaustu-mimari",
    title: "Masaüstü & Mimari",
    subtitle: "Modüler yazılım tasarımı ve masaüstü otomasyon",
    icon: "layers",
    items: [
      "Windows Forms",
      "Nesne Yönelimli Programlama (OOP)",
      "Sınıf Kütüphaneleri (Class Library)",
    ],
  },
  {
    id: "web-bulut",
    title: "Web & Bulut",
    subtitle: "Modern dağıtım, veri tabanı ve erişim güvenliği",
    icon: "cloud",
    items: [
      "Supabase",
      "Vercel",
      "GitHub",
      "RLS & Rol Bazlı Yetkilendirme",
    ],
  },
  {
    id: "araclar-tasarim",
    title: "Araçlar & Tasarım",
    subtitle: "Geliştirme ortamı, sürüm kontrolü ve arayüz prototipleme",
    icon: "wrench",
    items: ["Visual Studio", "Figma", "Git"],
  },
];

export const PROJECT_CATEGORIES = [
  "Tümü",
  "Web",
  "Masaüstü & OOP",
  "Python & Algoritma",
  "QA & Test",
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "furkan-home",
    title: "Furkan Home – Sipariş Takip ve Tersine Lojistik Sistemi",
    shortTitle: "Furkan Home",
    category: "Web",
    badge: "Uçtan Uca Web & ERP",
    description:
      "Bir perakende işletmesinin sipariş yaşam döngüsünü, iade/değişim süreçlerini ve teslimat operasyonlarını uçtan uca yöneten web uygulaması.",
    highlights: [
      "Müşteriye özel şeffaf takip linki ve fotoğraflı sorun bildirimi",
      "Rol bazlı personel yetkilendirme (RLS)",
      "Last-Mile Logistics teslimat gruplama ve en kısa rota haritalama",
      "Faz 2: C# Windows Forms & Logo ERP entegrasyonu",
    ],
    technologies: ["Supabase", "Vercel", "GitHub", "C#", "Logo ERP"],
    githubUrl: "https://github.com/yakupdurmus61",
    demoUrl: "#canli-demo-furkan-home",
    featured: true,
    caseStudy: {
      problem:
        "Perakende mağazacılıkta sipariş sonrası teslimat planlaması, hasarlı/eksik ürün bildirimleri ve iade-değişim süreçleri genellikle dağınık telefon ve mesaj trafiğiyle yürütüldüğünden hem müşteri şeffaflığı hem de saha operasyon verimliliği düşüyordu.",
      architectureSummary:
        "Bulut tabanlı ilişkisel veritabanı güvenliği ile saha lojistiği ve kurumsal ERP entegrasyonunu birleştiren iki fazlı hibrit mimari tasarlandı.",
      architecturePoints: [
        "Supabase PostgreSQL üzerinde Row Level Security (RLS) politikaları ile müşteri, depo personeli, sevkiyat ve yönetici rollerine sıkı veri izolasyonu.",
        "Last-Mile Logistics modülü ile yakın bölge teslimatlarının gruplanması ve en kısa rota haritalama akışı.",
        "Müşteriye özel şeffaf takip bağlantısı ve bulut depolama destekli fotoğraflı sorun/iade kayıt mekanizması.",
        "Faz 2 mimarisinde C# Windows Forms istemcisi üzerinden Logo ERP ile sipariş ve stok senkronizasyonu.",
      ],
    },
  },
  {
    id: "ekoatik",
    title: "Akıllı Geri Dönüşüm Yönetimi (EkoAtik Otomasyonu)",
    shortTitle: "EkoAtik Otomasyonu",
    category: "Masaüstü & OOP",
    badge: "SDG 11 • Masaüstü OOP",
    description:
      "BM Sürdürülebilir Kalkınma Amacı 11 (Sürdürülebilir Şehirler ve Topluluklar) doğrultusunda geliştirilen, puan ve ödül sistemi tabanlı masaüstü geri dönüşüm otomasyonu.",
    highlights: [
      "Çoklu kullanıcı rolü ve giriş doğrulama",
      "Özel Sınıf Kütüphanesi (Class Library)",
      "Kalıtım, Soyut Sınıflar, Arayüzler (Interfaces) ve Çok Biçimlilik (Polymorphism) mimarisi",
    ],
    technologies: ["C#", "Windows Forms", "Class Library", "OOP"],
    githubUrl: "https://github.com/yakupdurmus61/EkoAtikOtomasyonu",
    caseStudy: {
      problem:
        "Kentsel geri dönüşüm süreçlerinde vatandaş katılımını ölçmek, atık türlerine göre doğru puanlama yapmak ve yönetici-kullanıcı rollerini tek bir masaüstü otomasyonda düzenli biçimde takip etmek gerekiyordu.",
      architectureSummary:
        "İş mantığı kullanıcı arayüzünden tamamen ayrılarak özel bir C# Sınıf Kütüphanesi (Class Library) içinde nesne yönelimli prensiplerle kurgulandı.",
      architecturePoints: [
        "Soyut Sınıflar (Abstract Classes) ile temel atık ve kullanıcı modellerinin ortak davranışlarının tanımlanması.",
        "Arayüzler (Interfaces) aracılığıyla puan hesaplama, ödül yönetimi ve doğrulama sözleşmelerinin gevşek bağlı (loosely coupled) kurgulanması.",
        "Kalıtım (Inheritance) ve Çok Biçimlilik (Polymorphism) ile farklı atık kategorilerinin kendi ağırlık/puan katsayılarını dinamik olarak hesaplaması.",
        "Windows Forms sunum katmanı ile rol bazlı ekran yetkilendirmesi ve kimlik doğrulama akışı.",
      ],
    },
  },
  {
    id: "0217-defteri",
    title: "02.17 Defteri – Şiir Yayınlama ve Arşiv Platformu",
    shortTitle: "02.17 Defteri",
    category: "Web",
    badge: "GitHub • Python Web",
    description:
      "Kişisel şiirlerin ve amatör şairlerin eserlerini düzenli biçimde yayımlayıp depolayabileceği çok yönlü Python tabanlı web platformu.",
    highlights: [
      "Şiir paylaşımı ve kişisel eser arşivleme yapısı",
      "Amatör yazarlar için erişilebilir içerik yayınlama deneyimi",
      "Python tabanlı modüler proje mimarisi",
    ],
    technologies: ["Python", "Web", "GitHub"],
    githubUrl: "https://github.com/yakupdurmus61/02.17defteri",
    caseStudy: {
      problem:
        "Amatör şairlerin ve yazarların eserlerini sade, dikkat dağıtmayan ve düzenli biçimde arşivleyip paylaşabilecekleri kişisel bir dijital yayın ortamına ihtiyaç duyuluyordu.",
      architectureSummary:
        "Python ekosistemi üzerinde okuma ve arşivleme deneyimini merkeze alan, genişletilebilir modüler web uygulama yapısı oluşturuldu.",
      architecturePoints: [
        "İçerik kayıt, listeleme ve görüntüleme akışlarının Python tabanlı modüler bileşenlerle ayrıştırılması.",
        "Kişisel ve topluluk katkılarına uygun, sade ve okuma odaklı içerik organizasyonu.",
        "GitHub sürüm kontrolü ile sürekli geliştirilebilir açık kaynak depo yapısı.",
      ],
    },
  },
  {
    id: "oop-interface-abstract",
    title: "OOP Arayüz & Soyut Sınıf Kütüphanesi",
    shortTitle: "OOP Interface & Abstract",
    category: "Masaüstü & OOP",
    badge: "GitHub • C# Mimari",
    description:
      "C# ve .NET ortamında Soyut Sınıflar (Abstract Classes), Arayüzler (Interfaces) ve ayrıştırılmış Sınıf Kütüphaneleri (Class Library) üzerine kurgulanan çok projeli OOP çözümü.",
    highlights: [
      "Ayrı Abstract ve Interface Sınıf Kütüphaneleri (Class Library)",
      "Çok katmanlı Visual Studio çözüm yapısı (.slnx)",
      "Genişletilebilir ve tekrar kullanılabilir nesne yönelimli tasarım",
    ],
    technologies: ["C#", "OOP", "Class Library", "Visual Studio"],
    githubUrl: "https://github.com/yakupdurmus61/OOP-Interface-Abstract-Odev",
    caseStudy: {
      problem:
        "Büyüyen C# uygulamalarında kod tekrarını önlemek, bağımlılıkları azaltmak ve soyutlama prensiplerini gerçek bir çok projeli Visual Studio çözümünde uygulamalı olarak modellemek amaçlandı.",
      architectureSummary:
        "Abstract ve Interface yaklaşımlarının farklarını ve birlikte kullanım senaryolarını izole eden çok projeli .NET çözüm mimarisi (Interface_Odev.slnx) kuruldu.",
      architecturePoints: [
        "Abstract_OdevLibrary ve Interface_OdevLibrary adında iki ayrı tekrar kullanılabilir Sınıf Kütüphanesi (Class Library).",
        "Soyut sınıflar ile paylaşılan temel mantık ve zorunlu alt sınıf metotlarının (abstract methods) uygulanması.",
        "Arayüzler ile çoklu yetenek kazandırma ve bağımlılıkların uygulama projelerinden soyutlanması.",
      ],
    },
  },
  {
    id: "algo-proje",
    title: "Rol Bazlı Bankacılık & Hesap Otomasyonu (algo_proje)",
    shortTitle: "algo_proje",
    category: "Python & Algoritma",
    badge: "GitHub • Python",
    description:
      "Algoritma dersi final projesi kapsamında Python ile geliştirilen, JSON tabanlı kalıcı veri yönetimine ve rol bazlı yetkilendirmeye sahip bankacılık konsol otomasyonu.",
    highlights: [
      "User ve Admin rolleri için ayrı yetki matrisi kontrolü",
      "JSON dosyası (hesaplar.json) ile kalıcı hesap ve bakiye kaydı",
      "Para yatırma/çekme, şifre yönetimi ve zaman damgalı işlem geçmişi",
    ],
    technologies: ["Python", "JSON", "OOP", "Algoritma"],
    githubUrl: "https://github.com/yakupdurmus61/algo_proje",
    caseStudy: {
      problem:
        "Harici bir veritabanı sunucusuna bağımlı olmadan güvenli rol ayrımı, kalıcı bakiye takibi ve denetlenebilir işlem geçmişi sunan hafif bir hesap yönetim otomasyonu geliştirilmesi hedeflendi.",
      architectureSummary:
        "Python Bank sınıfı merkezinde nesne yönelimli durum yönetimi, yetki matrisi (RBAC) ve JSON kalıcılık katmanı tasarlandı.",
      architecturePoints: [
        "YETKİ sözlüğü üzerinden user ve admin rollerinin her işlem öncesi merkezi `_check(action)` metodundan doğrulanması.",
        "`hesaplar.json` dosyasına UTF-8 destekli atomik okuma/yazma ile kalıcı veri saklama.",
        "Her finansal hareketin `datetime` zaman damgasıyla hesap içi işlem günlüğüne (log) kaydedilmesi.",
      ],
    },
  },
  {
    id: "qa-beta-testing",
    title: "Mobil & Indie Oyun Test Süreçleri (QA & Beta Testing)",
    shortTitle: "QA & Beta Testing",
    category: "QA & Test",
    badge: "Kalite Güvence",
    description:
      "Car Racer 3D, Breakout35 ve Breakout39 gibi mobil/indie oyunların beta test süreçlerinin yürütülmesi.",
    highlights: [
      "Oynanış mekaniği değerlendirmesi",
      "Video kayıtlı hata (bug) raporlama",
      "Geliştiricilerle çözüm takibi",
    ],
    technologies: ["QA Testing", "Bug Reporting"],
    githubUrl: "https://github.com/yakupdurmus61",
    caseStudy: {
      problem:
        "Yayın öncesi mobil ve indie oyunlarda fizik motoru tutarsızlıkları, bölüm dengesizlikleri ve cihaz kaynaklı hataların son kullanıcıya ulaşmadan tespit edilmesi gerekiyordu.",
      architectureSummary:
        "Sistematik keşif testleri, tekrar edilebilir hata adımları ve video kanıtlı geri bildirim döngüsü ile kalite güvence süreci yürütüldü.",
      architecturePoints: [
        "Car Racer 3D, Breakout35 ve Breakout39 sürümlerinde uç durum (edge-case) ve çarpışma/mekanik testleri.",
        "Hataların tekrar adımları, beklenen/gerçekleşen davranış ve ekran kaydı ile geliştiricilere raporlanması.",
        "Düzeltme sürümleri sonrasında regresyon doğrulaması ve oynanış akışı geri bildirimleri.",
      ],
    },
  },
];

export const EVENTS: EventItem[] = [
  {
    id: "devfest-antalya",
    title: "GDG Antalya DevFest Katılımcısı",
    organization: "GDG Antalya",
    type: "Konferans & Topluluk",
    summary:
      "Güncel yazılım mimarileri, bulut teknolojileri ve geliştirici ekosistemindeki yeni trendler üzerine teknik oturumlar ve topluluk etkileşimi.",
  },
  {
    id: "ai-assistant-workshop",
    title: "Yapay Zeka Asistanı Atölyesi",
    organization: "GDG Antalya",
    type: "Uygulamalı Atölye",
    summary:
      "Yapay zeka tabanlı asistan geliştirme süreçleri, istem mühendisliği ve pratik uygulama entegrasyonu üzerine uygulamalı çalışma.",
  },
  {
    id: "cybersecurity-meetup",
    title: "Siber Güvenlik Buluşması",
    organization: "GDG Antalya",
    type: "Teknik Buluşma",
    summary:
      "Uygulama güvenliği, güvenli yazılım geliştirme yaklaşımları ve güncel siber güvenlik pratikleri üzerine teknik paylaşım etkinliği.",
  },
];
