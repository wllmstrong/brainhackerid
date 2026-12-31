export type ArticleCategory =
  | 'Semua'
  | 'Perilaku Konsumen'
  | 'Bedah Bisnis'
  | 'Industri Kesehatan'
  | 'Strategi Harga'
  | 'Tata Kelola';

export interface ArticleItem {
  id: string;
  index: string;
  category: Exclude<ArticleCategory, 'Semua'>;
  title: string;
  fileName: string;
  excerpt: string;
  driveFileId: string;
  driveUrl: string;
  bitlyUrl: string;
  thumbnail?: string;
  thumbnailAlt?: string;
  coverTone: 'navy' | 'crimson' | 'charcoal' | 'slate';
  relatedVideoId?: string;
  relatedVideoTitle?: string;
}

export const ARTICLES: ArticleItem[] = [
  {
    id: 'wajah-baru-konsumen-2027',
    index: '01',
    category: 'Perilaku Konsumen',
    title: 'Wajah Baru Konsumen Indonesia 2027',
    fileName: 'Ebook_Wajah_Baru_Konsumen_Indonesia_2027.pdf',
    excerpt:
      'Membedah pergeseran makna belanja konsumen Indonesia: mengapa segmen yang tetap memiliki daya beli justru beralih ke kompetitor, dan bagaimana melakukan audit relevansi merek.',
    driveFileId: '1HoAecBhnERwJZX9BttXF1aSlsfWXGvXv',
    driveUrl:
      'https://drive.google.com/file/d/1HoAecBhnERwJZX9BttXF1aSlsfWXGvXv/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Wajah_Baru_Konsumen_Indonesia_2027',
    thumbnail: '/src/assets/images/article_consumer_mind_1798692246234.jpg',
    thumbnailAlt: 'Suasana pusat perbelanjaan modern Indonesia',
    coverTone: 'navy',
    relatedVideoId: 'Vq6eD5Gn37o',
    relatedVideoTitle:
      'Kenapa Konsumen Indonesia 2027 Punya Uang, Tapi Memilih Kompetitor?',
  },
  {
    id: 'hospital-to-health-ecosystem-2031',
    index: '02',
    category: 'Industri Kesehatan',
    title: 'Hospital to Health Ecosystem 2031',
    fileName: 'Ebook_Hospital_to_Health_Ecosystem_2031.pdf',
    excerpt:
      'Peta jalan transformasi rumah sakit masa depan dari sekadar gedung megah menjadi ekosistem kesehatan preventif yang mendampingi pasien secara berkelanjutan.',
    driveFileId: '1zNexqJt-kHcfgmgxe9K6yePwn4LlPbZJ',
    driveUrl:
      'https://drive.google.com/file/d/1zNexqJt-kHcfgmgxe9K6yePwn4LlPbZJ/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Hospital_to_Health_Ecosystem_2031',
    thumbnail: '/src/assets/images/article_hospital_ecosystem_1798692246567.jpg',
    thumbnailAlt: 'Ruang konsultasi rumah sakit modern dan perangkat wearable',
    coverTone: 'slate',
    relatedVideoId: 'xfns0x1kh0s',
    relatedVideoTitle:
      'Masa Depan Bisnis Rumah Sakit 2031: Dari Gedung Megah Menjadi Health Ecosystem!',
  },
  {
    id: 'yellow-fit-kitchen',
    index: '03',
    category: 'Bedah Bisnis',
    title: 'Yellow Fit Kitchen — Practical Neuromarketing',
    fileName: 'Ebook_Yellow_Fit_Kitchen_Practical_Neuromarketing.pdf',
    excerpt:
      'Bedah model bisnis ratusan miliar di balik katering diet sehat: kebiasaan berlangganan, penyederhanaan keputusan harian konsumen, dan disiplin operasional dapur produksi.',
    driveFileId: '1FKPbmnvI5oFbUx0T6iPrt-1vFb-y7xch',
    driveUrl:
      'https://drive.google.com/file/d/1FKPbmnvI5oFbUx0T6iPrt-1vFb-y7xch/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Yellow_Fit_Kitchen',
    thumbnail: '/src/assets/images/article_diet_catering_1798692247620.jpg',
    thumbnailAlt: 'Kotak makanan katering diet sehat tertata simetris',
    coverTone: 'crimson',
    relatedVideoId: 'AZCe_h9z-GE',
    relatedVideoTitle:
      'Rahasia Bisnis Ratusan Miliar Catering Diet Yellow Fit Kitchen (Bedah Bisnis)',
  },
  {
    id: 'the-business-behind-the-color-propan-seri-2',
    index: '04',
    category: 'Bedah Bisnis',
    title: 'The Business Behind The Color — Propan Seri 2',
    fileName: 'Ebook_The Business Behind The Color-Propan-Seri-2.pdf',
    excerpt:
      'Membedah psikologi keputusan pembelian di industri cat dan coating: bagaimana pelanggan sesungguhnya membeli perlindungan aset serta ketenangan pikiran, bukan sekadar warna.',
    driveFileId: '1pvBo2--f5acDp0C6lzgJHThrQZfiQ2uG',
    driveUrl:
      'https://drive.google.com/file/d/1pvBo2--f5acDp0C6lzgJHThrQZfiQ2uG/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_TheBusinessBehindTheColor-Propan-Seri-2',
    thumbnail: '/src/assets/images/article_color_architecture_1798692247577.jpg',
    thumbnailAlt: 'Sampel palet warna cat dan tekstur plester di meja arsitek',
    coverTone: 'charcoal',
    relatedVideoId: 'mro48t0TyNA',
    relatedVideoTitle: 'Propan Seri 2: The Business Behind The Color',
  },
  {
    id: 'klinik-aesthetic-medicine',
    index: '05',
    category: 'Industri Kesehatan',
    title: 'Practical Neuromarketing: Klinik Aesthetic Medicine',
    fileName: 'Ebook_Practical_Neuromarketing_Klinik_Aesthetic_Medicine.pdf',
    excerpt:
      'Mengapa klinik dengan dokter dan teknologi terbaik tidak selalu memenangkan pasar? Analisis persepsi kepercayaan dan pengalaman non-medis yang menentukan pilihan pasien.',
    driveFileId: '15bV9cxzdOd4vQLxhRTG5am_GD9vEV-MZ',
    driveUrl:
      'https://drive.google.com/file/d/15bV9cxzdOd4vQLxhRTG5am_GD9vEV-MZ/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Klinik_Aesthetic_Medicine',
    thumbnail: '/src/assets/images/article_aesthetic_clinic_1798692247987.jpg',
    thumbnailAlt: 'Interior ruang tunggu klinik estetika modern yang tenang',
    coverTone: 'navy',
    relatedVideoId: 'KlB7Zauox6c',
    relatedVideoTitle: 'Klinik Aesthetic Medicine Terbaik, Tak Selalu Menang?',
  },
  {
    id: 'ancaman-bisnis-keluarga',
    index: '06',
    category: 'Tata Kelola',
    title: 'Ancaman Bisnis Keluarga Bukan Kompetitor',
    fileName: 'Ebook_Ancaman_Bisnis_Keluarga_Bukan_Kompetitor_Final.pdf',
    excerpt:
      'Menelaah risiko internal, ketergantungan pada figur pendiri, dan strategi tata kelola lintas generasi agar bisnis keluarga tetap kokoh melewati masa transisi.',
    driveFileId: '1nhTHbeZQyLhzLjmZR1WUX7558LjTEKCx',
    driveUrl:
      'https://drive.google.com/file/d/1nhTHbeZQyLhzLjmZR1WUX7558LjTEKCx/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Ancaman_Bisnis_Keluarga',
    thumbnail: '/src/assets/images/article_family_business_1798692248170.jpg',
    thumbnailAlt: 'Ruang rapat eksekutif perusahaan keluarga bernuansa kayu',
    coverTone: 'charcoal',
    relatedVideoId: 'gVJuZ-D55D4',
    relatedVideoTitle:
      'Ancaman Terbesar Bisnis Keluarga bukan Kompetitor, tapi INI!',
  },
  {
    id: 'bisnis-fmcg-2027',
    index: '07',
    category: 'Bedah Bisnis',
    title: 'Bisnis FMCG 2027: Tumbuh Lebih Besar Belum Tentu Lebih Kuat',
    fileName: 'Ebook_Bisnis_FMCG_2027_Tumbuh_Lebih_Besar_Belum_Tentu_Lebih_Kuat.pdf',
    excerpt:
      'Analisis struktur biaya distribusi, jebakan diskon agresif, serta prinsip menjaga margin bersih agar pertumbuhan omzet FMCG benar-benar menyehatkan arus kas.',
    driveFileId: '14CI0T9RL77CF_sFBAsYzwLB-rIkZUc_x',
    driveUrl:
      'https://drive.google.com/file/d/14CI0T9RL77CF_sFBAsYzwLB-rIkZUc_x/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Bisnis_FMCG_2027',
    coverTone: 'navy',
    relatedVideoId: 'w1HhroaASzM',
    relatedVideoTitle: 'Bisnis Plan FMCG 2027 - Omzet Besar tapi Untungnya Dimana?',
  },
  {
    id: 'luxury-brand',
    index: '08',
    category: 'Perilaku Konsumen',
    title: 'Bongkar Rahasia Otak di Balik Luxury Brand',
    fileName: 'Ebook_Bongkar_Rahasia_Otak_Dibalik_Luxury_Brand.pdf',
    excerpt:
      'Mengungkap bagaimana merek mewah membangun sinyal status, kelangkaan, dan persepsi nilai tinggi sehingga harga premium terasa rasional di benak pembeli.',
    driveFileId: '1oc0Ju2feercBur0SVg43Upmu6kuOJEdM',
    driveUrl:
      'https://drive.google.com/file/d/1oc0Ju2feercBur0SVg43Upmu6kuOJEdM/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Bongkar_Rahasia_Otak_Dibalik_Luxury_Brand',
    coverTone: 'charcoal',
  },
  {
    id: 'kenapa-rp99000-lebih-murah',
    index: '09',
    category: 'Strategi Harga',
    title: 'Kenapa Rp99.000 Terasa Lebih Murah?',
    fileName: 'Ebook_Kenapa_Rp99000_Terasa_Lebih_Murah.pdf',
    excerpt:
      'Membedah mekanisme psikologi angka, efek jangkar harga, dan bias kognitif yang membuat selisih seribu rupiah mampu mengubah keputusan transaksi.',
    driveFileId: '1NO5N1OetxJt9YV08wGNcohbGO8a3iGID',
    driveUrl:
      'https://drive.google.com/file/d/1NO5N1OetxJt9YV08wGNcohbGO8a3iGID/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Kenapa_Rp99000_Terasa_Lebih_Murah',
    coverTone: 'crimson',
  },
  {
    id: 'mengapa-bisnis-diwaralabakan',
    index: '10',
    category: 'Tata Kelola',
    title: 'Mengapa Bisnis yang Sudah Untung Justru Diwaralabakan?',
    fileName: 'Ebook_Mengapa_Bisnis_Menguntungkan_Diwaralabakan.pdf',
    excerpt:
      'Mengulas logika strategis, kesiapan psikologis pemilik, serta standar sistem operasional yang wajib matang sebelum memperluas skala lewat waralaba.',
    driveFileId: '1vCIlv4dVjmgEmeWquwy2htFfqWNg4gyB',
    driveUrl:
      'https://drive.google.com/file/d/1vCIlv4dVjmgEmeWquwy2htFfqWNg4gyB/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Mengapa_Bisnis_Menguntungkan_Diwaralabakan',
    coverTone: 'slate',
    relatedVideoId: 'Uj4PAW3mxZo',
    relatedVideoTitle:
      'Mengapa Bisnis yang Sudah Untung Justru Diwaralabakan? (Rahasia Psikologi & Sistemnya)',
  },
  {
    id: 'netflix-ai',
    index: '11',
    category: 'Perilaku Konsumen',
    title: 'Practical Neuromarketing: Netflix & AI',
    fileName: 'Ebook_Practical_Neuromarketing_Netflix_AI.pdf',
    excerpt:
      'Belajar dari sistem rekomendasi dan personalisasi berbasis AI dalam mempertahankan perhatian, mengurangi kelelahan memilih, dan memicu keterlibatan berkelanjutan.',
    driveFileId: '11iy-EdikjbQ-WY3uLeMYnc5FYn2jZQkN',
    driveUrl:
      'https://drive.google.com/file/d/11iy-EdikjbQ-WY3uLeMYnc5FYn2jZQkN/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Netflix_AI',
    coverTone: 'navy',
  },
  {
    id: 'psikologi-warna',
    index: '12',
    category: 'Perilaku Konsumen',
    title: 'Practical Neuromarketing: Psikologi Warna',
    fileName: 'Ebook_Practical_Neuromarketing_Psikologi_Warna.pdf',
    excerpt:
      'Panduan memahami bagaimana warna memengaruhi kesan pertama, emosi bawah sadar, dan tingkat kepercayaan pelanggan terhadap identitas merek Anda.',
    driveFileId: '15cGakVF6eULup2HEhrWN-aGzJNA7rBys',
    driveUrl:
      'https://drive.google.com/file/d/15cGakVF6eULup2HEhrWN-aGzJNA7rBys/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Psikologi_Warna',
    coverTone: 'crimson',
  },
  {
    id: 'rahasia-loyalitas-pelanggan',
    index: '13',
    category: 'Perilaku Konsumen',
    title: 'Practical Neuromarketing: Rahasia Loyalitas Pelanggan',
    fileName: 'Ebook_Practical_Neuromarketing_Rahasia_Loyalitas_Pelanggan.pdf',
    excerpt:
      'Mengapa diskon tidak pernah menciptakan kesetiaan sejati? Mengurai pemicu emosional dan pengalaman konsisten yang membuat pelanggan terus kembali.',
    driveFileId: '1o4JFSbn7rGbLNO9GuDsJnbTAnhY7lZXN',
    driveUrl:
      'https://drive.google.com/file/d/1o4JFSbn7rGbLNO9GuDsJnbTAnhY7lZXN/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Rahasia_Loyalitas_Pelanggan',
    coverTone: 'slate',
  },
  {
    id: 'strategi-marketing-panik',
    index: '14',
    category: 'Strategi Harga',
    title: 'Practical Neuromarketing: Strategi Marketing Panik',
    fileName: 'Ebook_Practical_Neuromarketing_Strategi_Marketing_Panik.pdf',
    excerpt:
      'Membedah risiko keputusan promosi reaktif saat penjualan turun dan cara mengganti reaksi panik menjadi kerangka diagnosa pasar yang tenang dan terukur.',
    driveFileId: '1zGGRyi_6ifFKtSHamNvsMi6zq1T66Uzk',
    driveUrl:
      'https://drive.google.com/file/d/1zGGRyi_6ifFKtSHamNvsMi6zq1T66Uzk/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_trategi_Marketing_Panik',
    coverTone: 'crimson',
  },
  {
    id: 'surveillance-pricing',
    index: '15',
    category: 'Strategi Harga',
    title: 'Practical Neuromarketing: Surveillance Pricing',
    fileName: 'Ebook_Practical_Neuromarketing_Surveillance_Pricing.pdf',
    excerpt:
      'Mengupas fenomena penetapan harga dinamis berbasis data perilaku serta dampaknya terhadap rasa keadilan dan kepercayaan konsumen jangka panjang.',
    driveFileId: '1tfzmRXuFCstrdvFah0Hdmsjt4z5E1dNl',
    driveUrl:
      'https://drive.google.com/file/d/1tfzmRXuFCstrdvFah0Hdmsjt4z5E1dNl/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Surveillance_Pricing',
    coverTone: 'charcoal',
  },
  {
    id: 'warisan-warren-buffett',
    index: '16',
    category: 'Tata Kelola',
    title: 'Practical Neuromarketing: Warisan Warren Buffett',
    fileName: 'Ebook_Practical_Neuromarketing_Warisan_Warren_Buffett.pdf',
    excerpt:
      'Pelajaran abadi dari disiplin alokasi modal, kesabaran jangka panjang, serta perlindungan reputasi bisnis di tengah tekanan keputusan jangka pendek.',
    driveFileId: '1yy9ez2dICwso-xlNvIyfUCLHYBs-UdFX',
    driveUrl:
      'https://drive.google.com/file/d/1yy9ez2dICwso-xlNvIyfUCLHYBs-UdFX/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Warisan_Warren_Buffett',
    coverTone: 'navy',
    relatedVideoId: 'WtQDkAqHM-Q',
    relatedVideoTitle: "Warisan Ilmu Warren Buffett's (RIP)",
  },
  {
    id: 'rahasia-otak-tukang-propan',
    index: '17',
    category: 'Bedah Bisnis',
    title: 'Rahasia Otak Tukang — Studi Propan',
    fileName: 'Ebook_Rahasia_Otak_Tukang_Propan.pdf',
    excerpt:
      'Memahami cara tukang dan aplikator lapangan mengambil keputusan rekomendasi produk cat — jembatan paling menentukan antara produsen dan pemilik bangunan.',
    driveFileId: '14AxKtt5nG9QTHvVTedvJGlHXmOQdQb81',
    driveUrl:
      'https://drive.google.com/file/d/14AxKtt5nG9QTHvVTedvJGlHXmOQdQb81/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Rahasia_Otak_Tukang_Propan',
    coverTone: 'slate',
  },
  {
    id: 'rahasia-psikologi-marketing-uniqlo',
    index: '18',
    category: 'Bedah Bisnis',
    title: 'Rahasia Psikologi Marketing UNIQLO',
    fileName: 'Ebook_Rahasia_Psikologi_Marketing_UNIQLO.pdf',
    excerpt:
      'Bagaimana desain toko minimalis, kejelasan fungsi pakaian, dan strategi LifeWear menyederhanakan keputusan belanja sekaligus membangun frekuensi kunjungan tinggi.',
    driveFileId: '1RsR_x15hHvwQCJ69y29_DxUfsq8eaT4B',
    driveUrl:
      'https://drive.google.com/file/d/1RsR_x15hHvwQCJ69y29_DxUfsq8eaT4B/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Rahasia_Psikologi_Marketing_UNIQLO',
    coverTone: 'crimson',
  },
  {
    id: 'rumah-sakit-masa-depan-seri-2',
    index: '19',
    category: 'Industri Kesehatan',
    title: 'Rumah Sakit Masa Depan Seri 2: Data Wearable & Loyalitas',
    fileName: 'Ebook_Rumah_Sakit_Masa_Depan_Seri_2.pdf',
    excerpt:
      'Lanjutan seri strategi kesehatan 2031: merancang pengalaman layanan berbasis pemantauan data wearable untuk mengubah kunjungan tunggal menjadi loyalitas pasien.',
    driveFileId: '1zvuTaowwCLbOTwHtKA7TvQmkMdchOvNr',
    driveUrl:
      'https://drive.google.com/file/d/1zvuTaowwCLbOTwHtKA7TvQmkMdchOvNr/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Rumah_Sakit_Masa_Depan_Seri_2',
    coverTone: 'navy',
    relatedVideoId: 'SS3z9OT2BTg',
    relatedVideoTitle:
      'Bisnis Rumah Sakit 2031 Seri 2: Mengubah Data Wearable Menjadi Loyalitas Pasien',
  },
  {
    id: 'starbucks-code-kopi-rp60000',
    index: '20',
    category: 'Strategi Harga',
    title: 'The Starbucks Code: Mengapa Kopi Rp60.000 Tetap Dibeli?',
    fileName: 'Ebook_Starbucks_Code_Kopi_Rp60000',
    excerpt:
      'Membongkar kode psikologis di balik keberhasilan menjual produk harian dengan harga premium melalui penciptaan ruang ketiga, ritual, dan identitas sosial.',
    driveFileId: '1HeaFPdeaUm8GI6a-eW8dkSGGxjcZFdiZ',
    driveUrl:
      'https://drive.google.com/file/d/1HeaFPdeaUm8GI6a-eW8dkSGGxjcZFdiZ/view?usp=sharing',
    bitlyUrl: 'https://bit.ly/Ebook_Starbucks_Code',
    coverTone: 'charcoal',
  },
];
