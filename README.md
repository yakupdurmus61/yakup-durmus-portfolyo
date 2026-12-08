# Yakup Durmuş – Kişisel CV & Portfolyo

Next.js (App Router), React, TypeScript ve Tailwind CSS ile geliştirilmiş modern, mobil uyumlu (responsive) ve Karanlık/Aydınlık (Dark/Light) tema destekli kişisel CV ve portfolyo web sitesi.

## Özellikler

- **Minimalist & Mühendislik Odaklı Tasarım:** Yüksek kontrastlı bento grid ve kart yapısı
- **Karanlık / Aydınlık Tema:** `next-themes` ile sistem tercihine uyumlu ve tek tıkla değiştirilebilir tema desteği
- **Glassmorphism Sabit Menü:** Masaüstü ve mobil uyumlu yapışkan üst navigasyon
- **Filtrelenebilir Proje Vitrini:** Kategori bazlı etkileşimli filtreleme ve detaylı proje kartları
- **Yumuşak Animasyonlar:** `framer-motion` ile abartısız kaydırma geçişleri ve hover efektleri
- **Kolay Güncellenebilir İçerik:** Tüm metinler, projeler, yetenekler ve bağlantılar `src/data/portfolio.ts` dosyasında merkezi olarak yönetilir
- **SEO Uyumlu:** Türkçe meta etiketleri, Open Graph ve Twitter kartları

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açarak siteyi görüntüleyebilirsiniz.

## İçeriği ve Bağlantıları Güncelleme

Tüm kişisel bilgileri, sosyal medya bağlantılarını (`[GITHUB_LINK]`, `[LINKEDIN_LINK]`, `[EMAIL_ADRESI]`), projeleri ve etkinlikleri tek yerden güncellemek için:

- `src/data/portfolio.ts` dosyasını düzenleyin.
- PDF CV dosyanızı `public/yakup-durmus-cv.pdf` yoluna ekleyip `SITE_CONFIG.cvUrl` değerini `"/yakup-durmus-cv.pdf"` yapın.

## Vercel ile Yayınlama

1. Projeyi GitHub deponuza gönderin (`git push`).
2. [Vercel](https://vercel.com) panelinden **Add New Project** seçeneğiyle deponuzu bağlayın.
3. Framework olarak **Next.js** otomatik algılanacaktır; **Deploy** butonuna tıklayarak yayınlayın.
