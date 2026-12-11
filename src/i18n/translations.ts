export type Locale = "tr" | "en";

export type ProjectCategoryId =
  | "all"
  | "web"
  | "desktop-oop"
  | "python-algo"
  | "qa-test";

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
  categoryId: Exclude<ProjectCategoryId, "all">;
  categoryLabel: string;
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

export const SHARED_CONFIG = {
  name: "Yakup Durmuş",
  initials: "YD",
  cvUrl: "#cv-indir",
  githubUsername: "yakupdurmus61",
  social: {
    github: "https://github.com/yakupdurmus61",
    githubDisplay: "github.com/yakupdurmus61",
    linkedin: "https://www.linkedin.com/in/yakup-durmu%C5%9F-573505336/",
    linkedinDisplay: "linkedin.com/in/yakup-durmuş",
    email: "y.durmus2929@gmail.com",
  },
} as const;

export interface TranslationBundle {
  meta: {
    title: string;
  };
  nav: {
    links: { label: string; href: string }[];
    openMenu: string;
    closeMenu: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    switchToLight: string;
    switchToDark: string;
    lightThemeTitle: string;
    darkThemeTitle: string;
    languageSwitchLabel: string;
  };
  hero: {
    availability: string;
    location: string;
    role: string;
    summary: string;
    viewProjects: string;
    downloadCv: string;
    contactMe: string;
    cvNoticePrefix: string;
    cvNoticeMid: string;
    cvNoticeSuffix: string;
  };
  terminal: {
    fileName: string;
    interactiveBadge: string;
    specs: {
      universityLabel: string;
      universityValue: string;
      universitySub: string;
      specialtyLabel: string;
      specialtyValue: string;
      focusLabel: string;
      focusValue: string;
      communityLabel: string;
      communityValue: string;
    };
    pillars: {
      webCloud: string;
      csharpOop: string;
      sqlErp: string;
    };
    inputPlaceholder: string;
    inputAriaLabel: string;
    commandsLabel: string;
    quickCommands: string[];
    helpItems: { cmd: string; desc: string }[];
    emailLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    unknownPrefix: string;
    unknownSuffix: string;
    helpCmd: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    degreeLabel: string;
    university: string;
    department: string;
    grade: string;
    educationDescription: string;
    disciplineLabel: string;
    disciplineValue: string;
    focusAreas: { title: string; description: string }[];
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
    categories: SkillCategory[];
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    categories: { id: ProjectCategoryId; label: string }[];
    featuredBadge: string;
    highlightsLabel: string;
    viewDetails: string;
    githubLabel: string;
    liveDemoLabel: string;
    placeholderNotice: (projectName: string, label: string) => string;
    items: ProjectItem[];
  };
  modal: {
    closeAria: string;
    problemHeading: string;
    architectureHeading: string;
    highlightsHeading: string;
    linksHeading: string;
    githubRepoButton: string;
    liveDemoButton: string;
    escHint: string;
  };
  github: {
    liveBadge: string;
    eyebrow: string;
    title: string;
    errorTitle: string;
    errorDescription: string;
    goToProfile: string;
    publicReposLabel: string;
    followersLabel: string;
    dataSourceLabel: string;
    latestReposSub: string;
    noDescription: string;
    generalLanguage: string;
  };
  events: {
    eyebrow: string;
    title: string;
    description: string;
    items: EventItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    githubDesc: string;
    linkedinDesc: string;
    emailTitle: string;
    emailDesc: string;
    copyAria: string;
    copyLabel: string;
    copiedLabel: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      privacyNote: string;
      submitButton: string;
      errorRequired: string;
      errorInvalidEmail: string;
      successTitle: string;
      successDescription: string;
      sendAnother: string;
    };
  };
  footer: {
    builtWith: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  tr: {
    meta: {
      title:
        "Yakup Durmuş | Bilişim Sistemleri Mühendisliği & Yazılım Geliştirici",
    },
    nav: {
      links: [
        { label: "Hakkımda", href: "#hakkimda" },
        { label: "Yetenekler", href: "#yetenekler" },
        { label: "Projeler", href: "#projeler" },
        { label: "Etkinlikler & Deneyim", href: "#etkinlikler" },
        { label: "İletişim", href: "#iletisim" },
      ],
      openMenu: "Menüyü aç",
      closeMenu: "Menüyü kapat",
      mainNavLabel: "Ana navigasyon",
      mobileNavLabel: "Mobil navigasyon",
      switchToLight: "Aydınlık temaya geç",
      switchToDark: "Karanlık temaya geç",
      lightThemeTitle: "Aydınlık Tema",
      darkThemeTitle: "Karanlık Tema",
      languageSwitchLabel: "Dil seçimi",
    },
    hero: {
      availability: "Staj ve proje iş birliklerine açık",
      location: "Muğla, Türkiye",
      role: "Bilişim Sistemleri Mühendisliği Öğrencisi | Yazılım Geliştirici",
      summary:
        "Web ve masaüstü yazılım geliştirme, nesne yönelimli programlama (OOP) ve lojistik/otomasyon sistemleri üzerine projeler üreten bir mühendislik öğrencisiyim.",
      viewProjects: "Projelerimi İncele",
      downloadCv: "CV İndir (PDF)",
      contactMe: "İletişime Geç",
      cvNoticePrefix: "CV bağlantısı yer tutucudur. PDF dosyanızı ",
      cvNoticeMid: " klasörüne ekleyip ",
      cvNoticeSuffix: " üzerinden güncelleyebilirsiniz.",
    },
    terminal: {
      fileName: "profil.ozet",
      interactiveBadge: "interaktif",
      specs: {
        universityLabel: "ÜNİVERSİTE",
        universityValue: "Muğla Sıtkı Koçman Üni.",
        universitySub: "Bilişim Sistemleri Müh. (2. Sınıf)",
        specialtyLabel: "UZMANLIK",
        specialtyValue: "Web, Masaüstü & OOP",
        focusLabel: "ODAK",
        focusValue: "Lojistik, Otomasyon & ERP",
        communityLabel: "TOPLULUK",
        communityValue: "GDG Antalya Katılımcısı",
      },
      pillars: {
        webCloud: "Web & Bulut",
        csharpOop: "C# & OOP",
        sqlErp: "SQL & ERP",
      },
      inputPlaceholder: "help yazın...",
      inputAriaLabel: "Terminal komutu girin",
      commandsLabel: "Komutlar:",
      quickCommands: [
        "help",
        "hakkimda",
        "projeler",
        "yetenekler",
        "iletisim",
        "clear",
      ],
      helpItems: [
        { cmd: "hakkimda", desc: "Biyografi ve eğitim bilgisi" },
        { cmd: "projeler", desc: "Öne çıkan projeler ve GitHub linkleri" },
        { cmd: "yetenekler", desc: "Kategorize teknik yetenekler" },
        { cmd: "iletisim", desc: "E-posta ve sosyal medya linkleri" },
        { cmd: "clear", desc: "Terminal geçmişini temizle" },
      ],
      emailLabel: "E-posta: ",
      githubLabel: "GitHub: ",
      linkedinLabel: "LinkedIn: ",
      unknownPrefix: "Komut bulunamadı: ",
      unknownSuffix: ". Mevcut komutlar için ",
      helpCmd: "help",
    },
    about: {
      eyebrow: "Hakkımda & Eğitim",
      title: "Mühendislik Yaklaşımı ve Akademik Altyapı",
      description:
        "Gerçek dünya problemlerini çözen yazılım mimarileri, veritabanı yönetimi, ERP entegrasyon süreçleri ve kullanıcı dostu arayüzler geliştirmeye odaklanıyorum.",
      degreeLabel: "Lisans Eğitimi",
      university: "Muğla Sıtkı Koçman Üniversitesi",
      department: "Bilişim Sistemleri Mühendisliği",
      grade: "2. Sınıf",
      educationDescription:
        "Mühendislik temelini modern yazılım geliştirme pratikleriyle birleştirerek ölçeklenebilir sistemler ve sürdürülebilir mimariler üzerine çalışıyorum.",
      disciplineLabel: "Odak Disiplini",
      disciplineValue: "Sistem Analizi & Yazılım",
      focusAreas: [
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
      ],
    },
    skills: {
      eyebrow: "Teknik Yetenekler",
      title: "Teknoloji Yığını ve Mühendislik Araçları",
      description:
        "Web, masaüstü yazılım geliştirme, veritabanı mimarisi ve sürüm kontrol süreçlerinde aktif olarak kullandığım diller ve teknolojiler.",
      categories: [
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
      ],
    },
    projects: {
      eyebrow: "Öne Çıkan Projeler",
      title: "Geliştirdiğim Sistemler ve Çalışmalar",
      description:
        "Lojistik otomasyonu, nesne yönelimli masaüstü yazılımları ve oyun kalite güvence (QA) süreçlerinde ürettiğim projeler. Mimari detaylar için kartlara tıklayabilirsiniz.",
      categories: [
        { id: "all", label: "Tümü" },
        { id: "web", label: "Web" },
        { id: "desktop-oop", label: "Masaüstü & OOP" },
        { id: "python-algo", label: "Python & Algoritma" },
        { id: "qa-test", label: "QA & Test" },
      ],
      featuredBadge: "Öne Çıkan",
      highlightsLabel: "Öne Çıkan Özellikler",
      viewDetails: "Detayları İncele",
      githubLabel: "GitHub",
      liveDemoLabel: "Canlı Demo",
      placeholderNotice: (projectName, label) =>
        `${projectName} için "${label}" bağlantısı yer tutucudur. src/i18n/translations.ts dosyasından güncelleyebilirsiniz.`,
      items: [
        {
          id: "furkan-home",
          title: "Furkan Home – Sipariş Takip ve Tersine Lojistik Sistemi",
          shortTitle: "Furkan Home",
          categoryId: "web",
          categoryLabel: "Web",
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
          categoryId: "desktop-oop",
          categoryLabel: "Masaüstü & OOP",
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
          categoryId: "web",
          categoryLabel: "Web",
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
          categoryId: "desktop-oop",
          categoryLabel: "Masaüstü & OOP",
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
          categoryId: "python-algo",
          categoryLabel: "Python & Algoritma",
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
          categoryId: "qa-test",
          categoryLabel: "QA & Test",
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
      ],
    },
    modal: {
      closeAria: "Detay penceresini kapat",
      problemHeading: "1. Çözülen Problem",
      architectureHeading: "2. Mimari ve Teknik Detaylar",
      highlightsHeading: "3. Öne Çıkan Özellikler",
      linksHeading: "4. Bağlantılar",
      githubRepoButton: "GitHub Deposu",
      liveDemoButton: "Canlı Demo",
      escHint: "Kapatmak için ESC",
    },
    github: {
      liveBadge: "Canlı API",
      eyebrow: "GitHub Aktivitesi",
      title: "Açık Kaynak ve Güncel Depolar",
      errorTitle: "GitHub Canlı İstatistikleri Şu An Yüklenemedi",
      errorDescription:
        "GitHub API istek limiti veya geçici bağlantı sorunu nedeniyle anlık veriler çekilemedi. Tüm açık depolarımı ve son güncellemelerimi doğrudan profilimden inceleyebilirsiniz.",
      goToProfile: "GitHub Profiline Git",
      publicReposLabel: "Toplam Açık Repo",
      followersLabel: "Takipçi",
      dataSourceLabel: "Veri Kaynağı",
      latestReposSub: "Son güncellenen 4 depo",
      noDescription: "Bu depo için henüz açıklama eklenmemiş.",
      generalLanguage: "Genel",
    },
    events: {
      eyebrow: "Etkinlikler & Deneyim",
      title: "Teknoloji Toplulukları ve Etkinlikler",
      description:
        "Sektör profesyonelleriyle bilgi paylaşımında bulunduğum, teknik atölyeler ve geliştirici buluşmalarına aktif katılım sağladığım topluluk etkinlikleri.",
      items: [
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
      ],
    },
    contact: {
      eyebrow: "İletişim",
      title: "İletişime Geçin",
      description:
        "Staj fırsatları, yazılım projeleri, teknik iş birlikleri veya herhangi bir soru için doğrudan mesaj bırakabilir ya da sosyal bağlantılarımdan ulaşabilirsiniz.",
      githubDesc: "Açık kaynak projeler ve kod depoları",
      linkedinDesc: "Profesyonel profil ve akademik ağ",
      emailTitle: "E-posta",
      emailDesc: "Doğrudan iletişim için e-posta adresi",
      copyAria: "E-posta adresini kopyala",
      copyLabel: "Kopyala",
      copiedLabel: "Kopyalandı",
      form: {
        nameLabel: "Ad Soyad",
        namePlaceholder: "Örn. Ahmet Yılmaz",
        emailLabel: "E-posta Adresi",
        emailPlaceholder: "ornek@eposta.com",
        messageLabel: "Mesajınız",
        messagePlaceholder:
          "Proje, staj veya iş birliği detaylarınızı paylaşabilirsiniz...",
        privacyNote: "Bilgileriniz yalnızca geri dönüş amacıyla kullanılır.",
        submitButton: "Mesaj Gönder",
        errorRequired: "Lütfen tüm alanları eksiksiz doldurun.",
        errorInvalidEmail: "Lütfen geçerli bir e-posta adresi girin.",
        successTitle: "Mesajınız Başarıyla Gönderildi",
        successDescription:
          "İlginiz için teşekkür ederim. Mesajınızı inceleyip en kısa sürede e-posta adresiniz üzerinden size dönüş yapacağım.",
        sendAnother: "Yeni Mesaj Gönder",
      },
    },
    footer: {
      builtWith: "Next.js & Tailwind CSS ile geliştirildi.",
      backToTop: "Yukarı Çık",
    },
  },

  en: {
    meta: {
      title:
        "Yakup Durmuş | Information Systems Engineering & Software Developer",
    },
    nav: {
      links: [
        { label: "About", href: "#hakkimda" },
        { label: "Skills", href: "#yetenekler" },
        { label: "Projects", href: "#projeler" },
        { label: "Events & Community", href: "#etkinlikler" },
        { label: "Contact", href: "#iletisim" },
      ],
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      mainNavLabel: "Main navigation",
      mobileNavLabel: "Mobile navigation",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      lightThemeTitle: "Light Mode",
      darkThemeTitle: "Dark Mode",
      languageSwitchLabel: "Language switcher",
    },
    hero: {
      availability: "Open to internships & collaborations",
      location: "Muğla, Turkey",
      role: "Information Systems Engineering Student | Software Developer",
      summary:
        "Engineering student building practical web and desktop software, object-oriented architectures (OOP), and logistics/automation systems.",
      viewProjects: "Explore Projects",
      downloadCv: "Download CV (PDF)",
      contactMe: "Get in Touch",
      cvNoticePrefix: "The CV link is a placeholder. Add your PDF inside ",
      cvNoticeMid: " and update ",
      cvNoticeSuffix: " to enable direct download.",
    },
    terminal: {
      fileName: "profile.summary",
      interactiveBadge: "interactive",
      specs: {
        universityLabel: "UNIVERSITY",
        universityValue: "Muğla Sıtkı Koçman Univ.",
        universitySub: "Information Systems Eng. (Sophomore)",
        specialtyLabel: "SPECIALTY",
        specialtyValue: "Web, Desktop & OOP",
        focusLabel: "FOCUS",
        focusValue: "Logistics, Automation & ERP",
        communityLabel: "COMMUNITY",
        communityValue: "GDG Antalya Member",
      },
      pillars: {
        webCloud: "Web & Cloud",
        csharpOop: "C# & OOP",
        sqlErp: "SQL & ERP",
      },
      inputPlaceholder: "type help...",
      inputAriaLabel: "Enter terminal command",
      commandsLabel: "Commands:",
      quickCommands: [
        "help",
        "about",
        "projects",
        "skills",
        "contact",
        "clear",
      ],
      helpItems: [
        { cmd: "about", desc: "Short biography & education details" },
        { cmd: "projects", desc: "Featured projects & GitHub links" },
        { cmd: "skills", desc: "Categorized technical stack" },
        { cmd: "contact", desc: "Email & social profiles" },
        { cmd: "clear", desc: "Clear terminal history" },
      ],
      emailLabel: "Email: ",
      githubLabel: "GitHub: ",
      linkedinLabel: "LinkedIn: ",
      unknownPrefix: "Command not found: ",
      unknownSuffix: ". Type ",
      helpCmd: "help",
    },
    about: {
      eyebrow: "About & Education",
      title: "Engineering Mindset & Academic Foundation",
      description:
        "I focus on designing software architectures that solve real-world operational problems, backed by solid database management, ERP integration workflows, and clean user interfaces.",
      degreeLabel: "Bachelor's Degree",
      university: "Muğla Sıtkı Koçman University",
      department: "Information Systems Engineering",
      grade: "2nd Year",
      educationDescription:
        "Combining core engineering fundamentals with modern software practices to build maintainable, scalable applications and clean system architectures.",
      disciplineLabel: "Core Discipline",
      disciplineValue: "Systems Analysis & Software",
      focusAreas: [
        {
          title: "Software Architecture",
          description:
            "Layered, maintainable, and object-oriented (OOP) system designs tailored to solve real-world domain challenges.",
        },
        {
          title: "Database Management",
          description:
            "Relational data modeling, SQL query optimization, Row Level Security (RLS) policies, and role-based access control.",
        },
        {
          title: "ERP Integration Workflows",
          description:
            "Connecting retail and logistics operations end-to-end with enterprise ERP platforms such as Logo ERP.",
        },
        {
          title: "User-Focused Interfaces",
          description:
            "Fast, accessible, and intuitive interface design across both modern web apps and Windows desktop environments.",
        },
      ],
    },
    skills: {
      eyebrow: "Technical Skills",
      title: "Technology Stack & Engineering Tools",
      description:
        "Programming languages, frameworks, cloud platforms, and tools I actively use across web, desktop, and database engineering.",
      categories: [
        {
          id: "diller",
          title: "Languages",
          subtitle: "Systems, application, and data-layer languages",
          icon: "code",
          items: ["C#", "C", "Python", "Java", "SQL", "HTML", "CSS"],
        },
        {
          id: "masaustu-mimari",
          title: "Desktop & Architecture",
          subtitle: "Modular software design and desktop automation",
          icon: "layers",
          items: [
            "Windows Forms",
            "Object-Oriented Programming (OOP)",
            "Class Libraries",
          ],
        },
        {
          id: "web-bulut",
          title: "Web & Cloud",
          subtitle: "Modern deployment, managed databases, and access security",
          icon: "cloud",
          items: [
            "Supabase",
            "Vercel",
            "GitHub",
            "RLS & Role-Based Access Control",
          ],
        },
        {
          id: "araclar-tasarim",
          title: "Tools & Design",
          subtitle: "IDE workflow, version control, and UI prototyping",
          icon: "wrench",
          items: ["Visual Studio", "Figma", "Git"],
        },
      ],
    },
    projects: {
      eyebrow: "Featured Projects",
      title: "Systems & Engineering Work",
      description:
        "Selected work spanning logistics automation, object-oriented desktop applications, Python tooling, and game QA testing. Click any card to inspect the architectural case study.",
      categories: [
        { id: "all", label: "All" },
        { id: "web", label: "Web" },
        { id: "desktop-oop", label: "Desktop & OOP" },
        { id: "python-algo", label: "Python & Algorithms" },
        { id: "qa-test", label: "QA & Testing" },
      ],
      featuredBadge: "Featured",
      highlightsLabel: "Key Features",
      viewDetails: "View Details",
      githubLabel: "GitHub",
      liveDemoLabel: "Live Demo",
      placeholderNotice: (projectName, label) =>
        `The "${label}" link for ${projectName} is a placeholder. You can update it in src/i18n/translations.ts.`,
      items: [
        {
          id: "furkan-home",
          title: "Furkan Home – Order Tracking & Reverse Logistics System",
          shortTitle: "Furkan Home",
          categoryId: "web",
          categoryLabel: "Web",
          badge: "End-to-End Web & ERP",
          description:
            "End-to-end web platform managing a retail business's complete order lifecycle, return/exchange workflows, and last-mile delivery operations.",
          highlights: [
            "Customer-specific transparent tracking link & photo-based issue reporting",
            "Role-based staff authorization powered by RLS",
            "Last-Mile Logistics delivery clustering & shortest-route mapping",
            "Phase 2: C# Windows Forms & Logo ERP integration",
          ],
          technologies: ["Supabase", "Vercel", "GitHub", "C#", "Logo ERP"],
          githubUrl: "https://github.com/yakupdurmus61",
          demoUrl: "#canli-demo-furkan-home",
          featured: true,
          caseStudy: {
            problem:
              "Post-purchase delivery scheduling, damaged/missing item claims, and return-exchange workflows in retail were previously handled over fragmented phone calls and messages—reducing customer visibility and slowing down field operations.",
            architectureSummary:
              "Engineered a two-phase hybrid architecture uniting cloud-native relational database security with field logistics optimization and enterprise ERP synchronization.",
            architecturePoints: [
              "Strict data isolation across customer, warehouse, dispatch, and admin roles via Supabase PostgreSQL Row Level Security (RLS).",
              "Last-Mile Logistics module grouping nearby deliveries and mapping optimal shortest routes for field drivers.",
              "Tokenized public customer tracking links paired with cloud-backed photo issue and reverse-logistics claim intake.",
              "Phase 2 desktop bridge built with C# Windows Forms to synchronize orders and inventory with Logo ERP.",
            ],
          },
        },
        {
          id: "ekoatik",
          title: "Smart Recycling Management (EkoAtik Automation)",
          shortTitle: "EkoAtik Automation",
          categoryId: "desktop-oop",
          categoryLabel: "Desktop & OOP",
          badge: "UN SDG 11 • Desktop OOP",
          description:
            "Points-and-rewards desktop recycling automation aligned with UN Sustainable Development Goal 11 (Sustainable Cities and Communities).",
          highlights: [
            "Multi-role authentication & access control",
            "Dedicated C# Class Library separating business logic",
            "Inheritance, Abstract Classes, Interfaces, and Polymorphism architecture",
          ],
          technologies: ["C#", "Windows Forms", "Class Library", "OOP"],
          githubUrl: "https://github.com/yakupdurmus61/EkoAtikOtomasyonu",
          caseStudy: {
            problem:
              "Urban recycling initiatives needed a structured desktop system to incentivize citizen participation, calculate accurate waste-category points, and manage admin/user roles reliably.",
            architectureSummary:
              "Decoupled core business logic from the presentation layer inside a reusable C# Class Library built strictly on object-oriented design principles.",
            architecturePoints: [
              "Abstract Classes defining shared core state and contracts for waste types and user domain models.",
              "Interfaces decoupling point calculation, reward redemption, and authentication behaviors for extensibility.",
              "Inheritance and Polymorphism enabling each waste category to compute dynamic weight-to-point ratios cleanly.",
              "Windows Forms presentation layer enforcing role-based views and login validation.",
            ],
          },
        },
        {
          id: "0217-defteri",
          title: "02.17 Defteri – Poetry Publishing & Archive Platform",
          shortTitle: "02.17 Defteri",
          categoryId: "web",
          categoryLabel: "Web",
          badge: "GitHub • Python Web",
          description:
            "A versatile Python-powered web platform where personal and amateur poets can publish, organize, and archive their literary works.",
          highlights: [
            "Dedicated poetry publishing and personal archive structure",
            "Distraction-free publishing flow for amateur writers",
            "Modular Python-based project structure",
          ],
          technologies: ["Python", "Web", "GitHub"],
          githubUrl: "https://github.com/yakupdurmus61/02.17defteri",
          caseStudy: {
            problem:
              "Amateur poets and independent writers lacked a minimal, distraction-free personal web space to archive and publish their poems in a structured catalog.",
            architectureSummary:
              "Built a modular Python web structure focused on clean reading ergonomics and organized literary archiving.",
            architecturePoints: [
              "Separated content storage, listing, and rendering modules inside a maintainable Python codebase.",
              "Designed a calm, typography-first publishing layout tailored for personal and community contributions.",
              "Maintained as an open-source GitHub repository ready for iterative feature expansion.",
            ],
          },
        },
        {
          id: "oop-interface-abstract",
          title: "OOP Interface & Abstract Class Library",
          shortTitle: "OOP Interface & Abstract",
          categoryId: "desktop-oop",
          categoryLabel: "Desktop & OOP",
          badge: "GitHub • C# Architecture",
          description:
            "Multi-project C# / .NET solution demonstrating Abstract Classes, Interfaces, and isolated Class Libraries for reusable object-oriented architecture.",
          highlights: [
            "Isolated Abstract and Interface Class Libraries",
            "Multi-project Visual Studio solution architecture (.slnx)",
            "Extensible, loosely coupled object-oriented design patterns",
          ],
          technologies: ["C#", "OOP", "Class Library", "Visual Studio"],
          githubUrl:
            "https://github.com/yakupdurmus61/OOP-Interface-Abstract-Odev",
          caseStudy: {
            problem:
              "Preventing code duplication and tight coupling in growing C# applications requires clean abstraction boundaries modeled across multi-project .NET solutions.",
            architectureSummary:
              "Structured a multi-project Visual Studio solution (Interface_Odev.slnx) contrasting and combining Abstract Classes and Interfaces in dedicated libraries.",
            architecturePoints: [
              "Two standalone reusable libraries (`Abstract_OdevLibrary` and `Interface_OdevLibrary`) cleanly separated from executable clients.",
              "Abstract base classes enforcing shared defaults alongside mandatory overridden domain methods.",
              "Interfaces enabling capability composition and dependency inversion across client modules.",
            ],
          },
        },
        {
          id: "algo-proje",
          title: "Role-Based Banking & Account Automation (algo_proje)",
          shortTitle: "algo_proje",
          categoryId: "python-algo",
          categoryLabel: "Python & Algorithms",
          badge: "GitHub • Python",
          description:
            "Algorithms course final project built in Python featuring role-based access control (RBAC), JSON data persistence, and timestamped audit logs.",
          highlights: [
            "Permission matrix enforcing distinct User and Admin privileges",
            "Persistent account & balance storage via JSON (hesaplar.json)",
            "Deposit/withdrawal workflows, password management, and timestamped transaction logs",
          ],
          technologies: ["Python", "JSON", "OOP", "Algorithms"],
          githubUrl: "https://github.com/yakupdurmus61/algo_proje",
          caseStudy: {
            problem:
              "Designing a lightweight account management automation with strict role separation, persistent balances, and auditable transaction histories without requiring an external database server.",
            architectureSummary:
              "Implemented an object-oriented Python `Bank` engine combining a centralized RBAC permission matrix with UTF-8 JSON persistence.",
            architecturePoints: [
              "Centralized `_check(action)` authorization gate verifying every operation against the `user` / `admin` permission dictionary.",
              "UTF-8 JSON file persistence (`hesaplar.json`) safely loading and saving account state across sessions.",
              "Structured per-account transaction logs automatically stamped with `datetime` timestamps for every balance update.",
            ],
          },
        },
        {
          id: "qa-beta-testing",
          title: "Mobile & Indie Game QA & Beta Testing",
          shortTitle: "QA & Beta Testing",
          categoryId: "qa-test",
          categoryLabel: "QA & Testing",
          badge: "Quality Assurance",
          description:
            "End-to-end beta testing and quality assurance for mobile and indie titles including Car Racer 3D, Breakout35, and Breakout39.",
          highlights: [
            "Gameplay mechanics & balance evaluation",
            "Video-recorded bug reproduction reporting",
            "Direct resolution tracking & regression checks with developers",
          ],
          technologies: ["QA Testing", "Bug Reporting"],
          githubUrl: "https://github.com/yakupdurmus61",
          caseStudy: {
            problem:
              "Pre-release mobile and indie builds required systematic playtesting to catch physics anomalies, level-design edge cases, and device-specific defects before launch.",
            architectureSummary:
              "Executed exploratory test sessions, structured reproduction reports with screen recordings, and iterative regression verification alongside developers.",
            architecturePoints: [
              "Collision, physics, and edge-case validation across Car Racer 3D, Breakout35, and Breakout39 test builds.",
              "Actionable defect tickets detailing exact reproduction steps, expected vs. actual outcomes, and video evidence.",
              "Post-patch regression testing and gameplay feel feedback to verify clean fixes.",
            ],
          },
        },
      ],
    },
    modal: {
      closeAria: "Close project details modal",
      problemHeading: "1. Problem Solved",
      architectureHeading: "2. Architecture & Technical Details",
      highlightsHeading: "3. Key Features",
      linksHeading: "4. Links",
      githubRepoButton: "GitHub Repository",
      liveDemoButton: "Live Demo",
      escHint: "Press ESC to close",
    },
    github: {
      liveBadge: "Live API",
      eyebrow: "GitHub Activity",
      title: "Open Source & Recent Repositories",
      errorTitle: "Unable to Load Live GitHub Stats Right Now",
      errorDescription:
        "Live data could not be fetched due to GitHub API rate limits or a temporary connection issue. You can browse all public repositories and recent commits directly on my profile.",
      goToProfile: "Visit GitHub Profile",
      publicReposLabel: "Public Repos",
      followersLabel: "Followers",
      dataSourceLabel: "Data Source",
      latestReposSub: "4 most recently updated repos",
      noDescription: "No description provided for this repository yet.",
      generalLanguage: "General",
    },
    events: {
      eyebrow: "Events & Community",
      title: "Tech Communities & Events",
      description:
        "Developer conferences, hands-on workshops, and technical meetups where I engage with the engineering community and stay sharp on modern practices.",
      items: [
        {
          id: "devfest-antalya",
          title: "GDG Antalya DevFest Attendee",
          organization: "GDG Antalya",
          type: "Conference & Community",
          summary:
            "Technical talks and community networking focused on modern software architecture, cloud technologies, and emerging developer trends.",
        },
        {
          id: "ai-assistant-workshop",
          title: "AI Assistant Hands-On Workshop",
          organization: "GDG Antalya",
          type: "Hands-On Workshop",
          summary:
            "Practical workshop covering AI assistant development workflows, prompt engineering, and real-world application integration.",
        },
        {
          id: "cybersecurity-meetup",
          title: "Cybersecurity Meetup",
          organization: "GDG Antalya",
          type: "Technical Meetup",
          summary:
            "Knowledge-sharing session focused on application security, secure software engineering practices, and modern threat awareness.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Get in Touch",
      description:
        "Feel free to send a direct message or reach out via my social profiles for internship opportunities, software projects, or technical collaborations.",
      githubDesc: "Open-source repositories and codebases",
      linkedinDesc: "Professional profile and academic network",
      emailTitle: "Email",
      emailDesc: "Direct email address for inquiries",
      copyAria: "Copy email address",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      form: {
        nameLabel: "Full Name",
        namePlaceholder: "e.g. Alex Carter",
        emailLabel: "Email Address",
        emailPlaceholder: "you@example.com",
        messageLabel: "Your Message",
        messagePlaceholder:
          "Share details about an internship, project, or collaboration...",
        privacyNote: "Your details are only used to reply to your inquiry.",
        submitButton: "Send Message",
        errorRequired: "Please fill in all fields before submitting.",
        errorInvalidEmail: "Please enter a valid email address.",
        successTitle: "Message Sent Successfully",
        successDescription:
          "Thank you for reaching out. I will review your message and get back to you via email as soon as possible.",
        sendAnother: "Send Another Message",
      },
    },
    footer: {
      builtWith: "Built with Next.js & Tailwind CSS.",
      backToTop: "Back to Top",
    },
  },
};
