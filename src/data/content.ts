export const PROFILE = {
  brand: 'BRAINHACKER.ID',
  logo: '/assets/aistudio/Golden_Neural_Brain_Marketing_Logo-removebg-preview_74f2f9dc.png',
  name: 'Hengky Njoto Widjaja, S.E., M.M.',
  shortName: 'Hengky Njoto Widjaja',
  role: 'Modern Business Scientist, Practical Neuromarketing & In-House Training',
  city: 'Bandung, Indonesia',
  contactEmail: 'smartworkshop123@gmail.com',
  portrait: '/assets/aistudio/_J2G3917__1__b9550e60.jpg',
  youtubeChannelName: 'Practical Neuromarketing',
  youtubeHandle: '@business_strategy_consultant',
  youtubeUrl: 'https://www.youtube.com/@business_strategy_consultant',
  youtubePlaylistUrl: 'https://www.youtube.com/playlist?list=PLEVmm_mKm960',
  driveFolderId: '1iBPFEB1vGsgsSDGgWbdLxAHEWdGu2F0V',
  driveFolderUrl:
    'https://drive.google.com/drive/folders/1iBPFEB1vGsgsSDGgWbdLxAHEWdGu2F0V',
  tagline:
    'Membongkar cara kerja otak dan perilaku pelanggan, lalu menerjemahkannya menjadi program in-house training perusahaan, strategi pemasaran, dan keputusan bisnis yang berdampak.',
  bioParagraphs: [
    'Hengky Njoto Widjaja, S.E., M.M. adalah konsultan manajemen, pembicara bisnis, fasilitator in-house training, dan edukator strategi pemasaran berbasis di Bandung yang memadukan ilmu ekonomi manajemen dengan pendekatan perilaku konsumen (Practical Neuromarketing).',
    'Melalui BRAINHACKER.ID, ia membantu perusahaan merancang dan menyelenggarakan program in-house training yang disesuaikan dengan tantangan industri masing-masing — mulai dari penguatan tim pemasaran, penjualan, layanan pelanggan, hingga pengambilan keputusan manajerial agar lebih tajam dan berdampak langsung pada kinerja.',
    'Melalui kanal edukasi Practical Neuromarketing dan seri Laboratorium Perilaku, ia membedah alasan di balik keputusan pembelian manusia di berbagai sektor — mulai dari layanan kesehatan, FMCG, manufaktur cat dan konstruksi, kuliner diet, hingga transformasi bisnis keluarga.',
    'Di ranah organisasi dan pengembangan ekosistem industri, ia aktif berkiprah dalam penguatan kapasitas pelaku usaha menengah serta pernah mengemban amanah sebagai Wakil Ketua Kompartemen Industri Menengah KADIN Jawa Barat.',
  ],
  quote:
    'Konsumen jarang membeli sekadar fitur produk — mereka membeli perlindungan risiko, rasa yakin, dan ketenangan pikiran saat mengambil keputusan.',
};

export interface HeroQuoteItem {
  text: string;
  sourceLabel: string;
  kind: 'video' | 'article';
  targetId: string;
}

export const HERO_QUOTES: HeroQuoteItem[] = [
  {
    text: 'Pelanggan jarang menolak karena harga mahal — mereka mundur karena takut kecewa.',
    sourceLabel: 'Video · Brain Hacker',
    kind: 'video',
    targetId: 'YUssL9pc1kU',
  },
  {
    text: 'Konsumen Indonesia tidak berhenti belanja — mereka sedang mengaudit uang, waktu, energi, dan makna.',
    sourceLabel: 'Video · Konsumen 2027',
    kind: 'video',
    targetId: 'Vq6eD5Gn37o',
  },
  {
    text: 'Diskon tidak pernah menciptakan kesetiaan sejati — pengalaman konsistenlah yang membuat pelanggan kembali.',
    sourceLabel: 'E-Book · Loyalitas Pelanggan',
    kind: 'article',
    targetId: 'rahasia-loyalitas-pelanggan',
  },
  {
    text: 'Jebakan terbesar pebisnis: sangat paham produk, tetapi gagal paham cara konsumen memilih.',
    sourceLabel: 'Video · Brain Hacker',
    kind: 'video',
    targetId: 'xf6PG1Lbn14',
  },
  {
    text: 'Musuh terbesar bisnis sering kali bukan kompetitor, melainkan keputusan impulsif kita sendiri.',
    sourceLabel: 'Video · Warisan Warren Buffett',
    kind: 'video',
    targetId: 'WtQDkAqHM-Q',
  },
  {
    text: 'Pada produk berisiko salah pilih, pelanggan tidak membeli warna — mereka membeli perlindungan dan ketenangan.',
    sourceLabel: 'E-Book · Propan Seri 2',
    kind: 'article',
    targetId: 'the-business-behind-the-color-propan-seri-2',
  },
  {
    text: 'Omzet besar tidak otomatis menyehatkan kas — tumbuh lebih besar belum tentu lebih kuat.',
    sourceLabel: 'E-Book · Bisnis FMCG 2027',
    kind: 'article',
    targetId: 'bisnis-fmcg-2027',
  },
  {
    text: 'Ancaman terbesar bisnis keluarga bukan kompetitor, melainkan kerapuhan tata kelola dari dalam.',
    sourceLabel: 'E-Book · Bisnis Keluarga',
    kind: 'article',
    targetId: 'ancaman-bisnis-keluarga',
  },
  {
    text: 'Yang dijual waralaba bukan sekadar peluang, melainkan kepastian dari sistem yang sudah terbukti.',
    sourceLabel: 'Video · Brain Hacker',
    kind: 'video',
    targetId: 'Q2bKEVKk9uI',
  },
  {
    text: 'Keunggulan teknis saja belum cukup menang — rasa percaya pasien ditentukan sebelum ruang tindakan.',
    sourceLabel: 'E-Book · Klinik Estetika',
    kind: 'article',
    targetId: 'klinik-aesthetic-medicine',
  },
];

export interface CredentialItem {
  value: string;
  label: string;
}

export const KEY_CREDENTIALS: CredentialItem[] = [
  {
    value: '5+ Sektor',
    label: 'Bedah kasus kesehatan, FMCG, ritel, jasa & keluarga',
  },
  {
    value: 'PDF & YouTube',
    label: 'Artikel terbuka siap unduh & seri Laboratorium Perilaku',
  },
];

export interface MethodologyStep {
  index: string;
  title: string;
  summary: string;
  deliverable: string;
}

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    index: '01.',
    title: 'Consumer Brain Audit',
    summary:
      'Memetakan bagaimana pelanggan benar-benar menilai risiko, membandingkan alternatif, dan menetapkan nilai sebelum memutuskan membeli.',
    deliverable: 'Peta motif pembelian & celah persepsi pasar',
  },
  {
    index: '02.',
    title: 'Arsitektur Strategi Nilai',
    summary:
      'Menyusun positioning, struktur penawaran, serta diferensiasi harga agar margin bisnis tetap sehat di tengah persaingan ketat.',
    deliverable: 'Kerangka positioning & model monetisasi',
  },
  {
    index: '03.',
    title: 'Sistem Penjualan & Eksekusi',
    summary:
      'Menerjemahkan temuan perilaku konsumen menjadi sistem tim penjualan, standar layanan, dan alur ekspansi yang terukur.',
    deliverable: 'Panduan implementasi & tata kelola skala',
  },
];

export type VideoCategory =
  | 'Semua'
  | 'Perilaku Konsumen'
  | 'Bedah Bisnis'
  | 'Industri Kesehatan'
  | 'FMCG & Skala';

export type VideoFormat = 'long' | 'short';

export interface YouTubeVideoItem {
  id: string;
  title: string;
  format?: VideoFormat;
  category: Exclude<VideoCategory, 'Semua'>;
  series: string;
  summary: string;
  publishedAt?: string;
  publishedLabel?: string;
  viewCount?: number;
  viewLabel?: string;
}

export const YOUTUBE_VIDEOS: YouTubeVideoItem[] = [
  {
    id: 'Vq6eD5Gn37o',
    title: 'Kenapa Konsumen Indonesia 2027 Punya Uang, Tapi Memilih Kompetitor?',
    category: 'Perilaku Konsumen',
    series: 'Consumer Brain Hackers',
    summary:
      'Membahas pergeseran pola belanja konsumen Indonesia dan cara menyusun audit makna pelanggan agar merek tetap relevan dan dipilih.',
    publishedAt: '2026-12-20',
    viewCount: 2626,
  },
  {
    id: 'AZCe_h9z-GE',
    title:
      'Rahasia Bisnis Ratusan Miliar Catering Diet Yellow Fit Kitchen (Bedah Bisnis)',
    category: 'Bedah Bisnis',
    series: 'Bedah Bisnis',
    summary:
      'Analisis model operasional, pemicu psikologis pelanggan diet, dan struktur pertumbuhan agresif di industri makanan sehat.',
    publishedAt: '2026-12-13',
    viewCount: 146,
  },
  {
    id: 'WtQDkAqHM-Q',
    title: "Warisan Ilmu Warren Buffett's (RIP)",
    category: 'Perilaku Konsumen',
    series: 'Perspektif Strategi',
    summary:
      'Pelajaran abadi seputar disiplin alokasi modal, reputasi bisnis jangka panjang, dan rasionalitas pengambilan keputusan.',
    publishedAt: '2026-12-22',
    viewCount: 339,
  },
  {
    id: 'xfns0x1kh0s',
    title:
      'Masa Depan Bisnis Rumah Sakit 2031: Dari Gedung Megah Menjadi Health Ecosystem!',
    category: 'Industri Kesehatan',
    series: 'Laboratorium Perilaku',
    summary:
      'Strategi transformasi layanan kesehatan dari fokus aset fisik menjadi ekosistem kesehatan berkelanjutan berbasis kepercayaan pasien.',
    publishedAt: '2026-10-16',
    viewCount: 777,
  },
  {
    id: 'SS3z9OT2BTg',
    title:
      'Bisnis Rumah Sakit 2031 Seri 2: Mengubah Data Wearable Menjadi Loyalitas Pasien',
    category: 'Industri Kesehatan',
    series: 'Laboratorium Perilaku',
    summary:
      'Bagaimana rumah sakit memanfaatkan data kesehatan harian untuk membangun hubungan preventif dan retensi pasien jangka panjang.',
    publishedAt: '2026-11-08',
    viewCount: 214,
  },
  {
    id: 'mro48t0TyNA',
    title: 'Propan Seri 2: The Business Behind The Color',
    category: 'Bedah Bisnis',
    series: 'Bedah Bisnis',
    summary:
      'Studi neuromarketing industri konstruksi dan coating: pelanggan tidak sekadar membeli warna, tetapi perlindungan investasi dan ketenangan.',
    publishedAt: '2026-12-04',
    viewCount: 111,
  },
  {
    id: 'KlB7Zauox6c',
    title: 'Klinik Aesthetic Medicine Terbaik, Tak Selalu Menang?',
    category: 'Industri Kesehatan',
    series: 'Laboratorium Perilaku',
    summary:
      'Mengapa keunggulan medis saja belum cukup memenangkan pasar estetika tanpa komunikasi nilai dan pengalaman pasien yang terstruktur.',
    publishedAt: '2026-11-29',
    viewCount: 79,
  },
  {
    id: 'w1HhroaASzM',
    title: 'Bisnis Plan FMCG 2027 - Omzet Besar tapi Untungnya Dimana?',
    category: 'FMCG & Skala',
    series: 'Strategi Profitabilitas',
    summary:
      'Bedah struktur biaya distribusi, perang diskon, dan langkah menjaga margin bersih di bisnis produk konsumsi massal.',
    publishedAt: '2026-11-25',
    viewCount: 176,
  },
  {
    id: 'Uj4PAW3mxZo',
    title:
      'Mengapa Bisnis yang Sudah Untung Justru Diwaralabakan? (Rahasia Psikologi & Sistemnya)',
    category: 'FMCG & Skala',
    series: 'Bedah Bisnis',
    summary:
      'Alasan strategis, kesiapan psikologis pemilik, dan prasyarat sistem operasional di balik keputusan ekspansi waralaba.',
    publishedAt: '2026-12-04',
    viewCount: 218,
  },
  {
    id: 'gVJuZ-D55D4',
    title: 'Ancaman Terbesar Bisnis Keluarga bukan Kompetitor, tapi INI!',
    category: 'FMCG & Skala',
    series: 'Tata Kelola Bisnis',
    summary:
      'Mengidentifikasi friksi internal, kesiapan suksesi lintas generasi, dan tata kelola profesional demi keberlanjutan bisnis keluarga.',
    publishedAt: '2026-10-20',
    viewCount: 769,
  },
];

export type PortfolioSector =
  | 'Semua'
  | 'Kesehatan'
  | 'FMCG & Ritel'
  | 'Brand & Jasa'
  | 'Bisnis Keluarga';

export interface CaseStudyItem {
  id: string;
  index: string;
  sector: Exclude<PortfolioSector, 'Semua'>;
  title: string;
  subtitle: string;
  challenge: string;
  approach: string;
  insight: string;
  relatedVideoId: string;
  relatedVideoLabel: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'health-ecosystem',
    index: '01',
    sector: 'Kesehatan',
    title: 'Transformasi Ekosistem Rumah Sakit 2031',
    subtitle: 'Dari infrastruktur fisik menuju hubungan pasien berkelanjutan',
    challenge:
      'Persaingan fasilitas medis dan tingginya biaya investasi gedung menuntut rumah sakit beralih dari transaksi sesaat menjadi loyalitas pasien jangka panjang.',
    approach:
      'Memadukan sudut pandang Laboratorium Perilaku dengan pemanfaatan data wearable dan sentuhan layanan preventif pascakunjungan.',
    insight:
      'Pasien memilih rumah sakit yang tetap hadir memantau kesehatan mereka bahkan di luar ruang perawatan.',
    relatedVideoId: 'xfns0x1kh0s',
    relatedVideoLabel: 'Masa Depan Bisnis Rumah Sakit 2031',
  },
  {
    id: 'color-psychology',
    index: '02',
    sector: 'Brand & Jasa',
    title: 'Arsitektur Nilai & Warna — Studi Propan',
    subtitle: 'Membedah psikologi keputusan di industri coating & konstruksi',
    challenge:
      'Produk teknis dan bahan bangunan rentan terjebak perang harga ketika komunikasinya hanya berhenti pada spesifikasi fisik.',
    approach:
      'Membingkai ulang proposisi nilai dari sekadar estetika warna menjadi perlindungan aset properti dan ketenangan pikiran pemilik bangunan.',
    insight:
      'Di kategori produk dengan risiko salah pilih yang tinggi, rasa aman mengalahkan selisih harga tipis.',
    relatedVideoId: 'mro48t0TyNA',
    relatedVideoLabel: 'Propan Seri 2: The Business Behind The Color',
  },
  {
    id: 'diet-catering-fmcg',
    index: '03',
    sector: 'FMCG & Ritel',
    title: 'Skalabilitas Catering Diet & Profitabilitas FMCG',
    subtitle: 'Belajar dari model pertumbuhan Yellow Fit Kitchen & FMCG 2027',
    challenge:
      'Banyak brand kuliner dan FMCG mencatat pertumbuhan omzet pesat, namun tergerus margin bersihnya akibat biaya akuisisi serta distribusi.',
    approach:
      'Menganalisis pemicu kebiasaan berlangganan konsumen, disiplin SKU, dan pemisahan tegas antara strategi volume dan strategi margin.',
    insight:
      'Omzet besar tidak otomatis menyehatkan kas; unit economics yang tajam menentukan daya tahan ekspansi.',
    relatedVideoId: 'AZCe_h9z-GE',
    relatedVideoLabel: 'Bedah Bisnis Catering Diet Yellow Fit Kitchen',
  },
  {
    id: 'aesthetic-clinic',
    index: '04',
    sector: 'Kesehatan',
    title: 'Daya Saing Klinik Aesthetic Medicine',
    subtitle: 'Menyelaraskan mutu klinis dengan persepsi kepercayaan pasien',
    challenge:
      'Klinik dengan standar medis dan peralatan terbaik kerap kalah menarik perhatian dibanding kompetitor yang lebih memahami perilaku calon pasien.',
    approach:
      'Mengaudit perjalanan emosional pasien sejak pencarian informasi awal, konsultasi pertama, hingga tindak lanjut perawatan.',
    insight:
      'Keunggulan teknis harus diterjemahkan ke dalam bukti sosial dan rasa percaya yang mudah dirasakan pasien.',
    relatedVideoId: 'KlB7Zauox6c',
    relatedVideoLabel: 'Klinik Aesthetic Medicine Terbaik, Tak Selalu Menang?',
  },
  {
    id: 'family-business-franchise',
    index: '05',
    sector: 'Bisnis Keluarga',
    title: 'Tata Kelola Bisnis Keluarga & Sistem Waralaba',
    subtitle: 'Menyiapkan suksesi dan skalabilitas tanpa kehilangan kendali mutu',
    challenge:
      'Ancaman terbesar bisnis keluarga sering bersumber dari dalam: ketidakjelasan peran generasi penerus dan ketergantungan pada pendiri.',
    approach:
      'Menyusun pemisahan tata kelola profesional, standardisasi operasional, dan evaluasi kesiapan sistem sebelum ekspansi waralaba.',
    insight:
      'Waralaba bukan jalan pintas menutup masalah internal, melainkan pengganda dari sistem yang sudah terbukti stabil.',
    relatedVideoId: 'gVJuZ-D55D4',
    relatedVideoLabel: 'Ancaman Terbesar Bisnis Keluarga',
  },
  {
    id: 'meaning-audit',
    index: '06',
    sector: 'Brand & Jasa',
    title: 'Consumer Meaning Audit 2027',
    subtitle: 'Menjawab mengapa konsumen berdaya beli memilih kompetitor',
    challenge:
      'Merek mapan sering mengira penurunan penjualan semata akibat melemahnya daya beli, padahal perubahan makna dan prioritas pelanggan telah bergeser.',
    approach:
      'Mengkaji ulang alasan emosional, friksi transaksi, serta kesesuaian narasi merek terhadap ekspektasi konsumen Indonesia masa kini.',
    insight:
      'Pelanggan tetap bersedia membayar layak ketika nilai yang diterima terasa relevan dengan identitas dan kebutuhannya.',
    relatedVideoId: 'Vq6eD5Gn37o',
    relatedVideoLabel: 'Kenapa Konsumen Indonesia 2027 Memilih Kompetitor?',
  },
];
