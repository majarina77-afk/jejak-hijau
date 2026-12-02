export const CHATBOT_URL =
  'https://n8n-n8n.htrkd2.easypanel.host/webhook/jejakhijau-zerowaste-chat/chat';

export const INSTAGRAM_HANDLE = '@jejakhijau.eco';
export const INSTAGRAM_URL = 'https://instagram.com/jejakhijau.eco';

export const HERO_IMAGE =
  '/src/assets/images/hero_zerowaste_home_1796188937460.jpg';

export const UPCYCLING_IMAGE =
  '/src/assets/images/upcycling_glass_jars_1796188938964.jpg';

export interface EducationChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export interface EducationSwap {
  from: string;
  to: string;
  impact: string;
}

export interface EducationModule {
  id: 'prinsip' | 'upcycling' | 'mikroplastik';
  number: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  principleQuote: string;
  explanation: string;
  image?: string;
  imageAlt?: string;
  swaps: EducationSwap[];
  checklist: EducationChecklistItem[];
}

export const EDUCATION_MODULES: EducationModule[] = [
  {
    id: 'prinsip',
    number: '01.',
    category: 'Prinsip Dasar',
    readTime: '3 menit baca',
    title: 'Prinsip Awal Zero Waste: Habiskan Barang Lama Sebelum Membeli Baru',
    summary:
      'Gaya hidup minim sampah bukan soal langsung mengganti seluruh isi rumah dengan barang serba bambu, melainkan memaksimalkan apa yang sudah kamu miliki.',
    principleQuote:
      'Barang paling ramah lingkungan adalah barang yang sudah ada di rumahmu dan terus kamu gunakan hingga akhir masa pakainya.',
    explanation:
      'Kesalahan paling umum saat memulai zero waste adalah membuang wadah plastik atau peralatan lama yang masih layak pakai demi membeli versi ramah lingkungan. Pendekatan yang benar adalah audit isi rumah, habiskan stok produk lama sampai tuntas, lalu ganti secara bertahap dengan alternatif minim sampah hanya ketika benar-benar habis atau rusak.',
    swaps: [
      {
        from: 'Langsung membeli set wadah baru',
        to: 'Habiskan & pakai wadah yang sudah ada sampai rusak',
        impact: 'Mencegah sampah konsumsi dini & hemat anggaran bulanan',
      },
      {
        from: 'Membeli barang eco-friendly impulsif',
        to: 'Terapkan jeda 7 hari & daftar kebutuhan prioritas',
        impact: 'Mengurangi barang tak terpakai di dapur dan kamar mandi',
      },
    ],
    checklist: [
      {
        id: 'prinsip-1',
        label: 'Lakukan audit cepat 10 menit di dapur dan kamar mandi',
        detail: 'Catat 3 jenis sampah sekali pakai yang paling sering menumpuk setiap minggu.',
      },
      {
        id: 'prinsip-2',
        label: 'Habiskan produk lama hingga tetes terakhir',
        detail: 'Tambahkan sedikit air hangat pada botol sabun yang hampir habis sebelum mengganti ke sabun batang.',
      },
      {
        id: 'prinsip-3',
        label: 'Siapkan satu kantong kain yang sudah ada di dekat pintu',
        detail: 'Biasakan membawa tas belanja sendiri sebelum memutuskan membeli tas lipat baru.',
      },
    ],
  },
  {
    id: 'upcycling',
    number: '02.',
    category: 'Upcycling Dapur',
    readTime: '4 menit baca',
    title: 'Menyulap Toples Kaca & Botol Bekas Menjadi Wadah Dapur Estetik',
    summary:
      'Jangan buang toples selai, botol saus, atau kemasan kaca kopi. Dengan sedikit sentuhan, barang bekas ini bisa menjadi rak bumbu rapi tanpa biaya.',
    principleQuote:
      'Kaca tidak menyerap bau, bebas BPA, dan dapat digunakan berulang kali seumur hidup sebagai penyimpan bahan kering.',
    explanation:
      'Toples kaca bekas selai, madu, atau bumbu instan sebenarnya punya kualitas kedap udara yang sangat baik. Cukup rendam dalam air hangat bersabun untuk melunakkan label, bersihkan sisa lem membandel dengan campuran minyak sayur dan baking soda (1:1), lalu sterilkan dengan air panas sebelum diisi garam, kopi, teh, atau rempah dapur.',
    image: UPCYCLING_IMAGE,
    imageAlt:
      'Deretan toples kaca dan botol kaca bekas yang telah dibersihkan dan diisi pasta, rempah, teh, serta biji kopi di rak kayu dapur',
    swaps: [
      {
        from: 'Bungkus plastik bumbu yang mudah tumpah',
        to: 'Toples selai & botol kaca bekas berlabel kertas kraft',
        impact: 'Dapur lebih rapi, bumbu tahan kering lebih lama, nol biaya beli wadah',
      },
      {
        from: 'Membuang botol kaca setelah sekali pakai',
        to: 'Sterilisasi & manfaatkan untuk minyak, kecap, atau stok kering',
        impact: 'Memperpanjang siklus pakai material kaca secara nyata di rumah',
      },
    ],
    checklist: [
      {
        id: 'upcycling-1',
        label: 'Rendam toples bekas di air hangat selama 15 menit',
        detail: 'Kertas label akan mudah terkelupas tanpa merusak permukaan kaca.',
      },
      {
        id: 'upcycling-2',
        label: 'Hapus sisa lem dengan pasta minyak sayur & baking soda',
        detail: 'Gosok lembut 1 menit lalu bilas dengan sabun cuci piring nabati.',
      },
      {
        id: 'upcycling-3',
        label: 'Keringkan sempurna & beri label nama bahan',
        detail: 'Gunakan tali rami atau potongan kertas bekas agar seragam dan mudah ditemukan saat memasak.',
      },
    ],
  },
  {
    id: 'mikroplastik',
    number: '03.',
    category: 'Kesehatan & Lingkungan',
    readTime: '4 menit baca',
    title: 'Bahaya Mikroplastik Harian di Kamar Mandi & Dapur',
    summary:
      'Partikel plastik berukuran di bawah 5 mm diam-diam terlepas setiap hari dari spons sintetis, bulu sikat gigi plastik usang, hingga kemasan sekali pakai.',
    principleQuote:
      'Mengurangi gesekan plastik di area basah rumah adalah langkah paling efektif menjaga kualitas air dan kesehatan keluarga.',
    explanation:
      'Setiap kali kita menggosok piring dengan spons busa poliuretan atau mencuci kain lap berbahan poliester, ribuan serpihan mikroplastik terlepas ke saluran air dan berakhir di rantai makanan laut. Di kamar mandi, sikat gigi plastik konvensional, kapas sintetis sekali pakai, dan botol sabun plastik menumpuk menjadi ratusan gram limbah plastik setiap tahun per individu.',
    swaps: [
      {
        from: 'Spons cuci piring busa sintetis (poliuretan)',
        to: 'Spons loofah alami (oyong kering) & sabun cuci nabati',
        impact: '100% dapat dikompos setelah rusak dan bebas lepasan mikroplastik',
      },
      {
        from: 'Sikat gigi plastik & kapas sekali pakai',
        to: 'Sikat gigi gagang bambu & kapas wajah katun reusable',
        impact: 'Memangkas ratusan kapas dan 4 sikat plastik per orang per tahun',
      },
    ],
    checklist: [
      {
        id: 'mikroplastik-1',
        label: 'Periksa kondisi spons cuci piring di wastafel',
        detail: 'Jika mulai hancur dan rontok, ganti ke spons loofah alami agar tidak melepas serpihan busa.',
      },
      {
        id: 'mikroplastik-2',
        label: 'Ganti kebiasaan pembersih wajah ke kapas kain',
        detail: 'Cuci kapas reusable di dalam kantong jaring bersama cucian harian.',
      },
      {
        id: 'mikroplastik-3',
        label: 'Beralih ke sabun batang organik tanpa botol plastik',
        detail: 'Simpan di atas tatakan kayu berlubang agar sabun kering merata dan lebih awet.',
      },
    ],
  },
];

export type ProductCategory = 'semua' | 'paket' | 'dapur' | 'kamar-mandi';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'semua'>;
  categoryLabel: string;
  itemCountLabel: string;
  price: number;
  shortDescription: string;
  includedItems: string[];
  ecoBenefit: string;
  image: string;
  imageAlt: string;
  isBestValue?: boolean;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'starter-kit',
    name: 'Zero Waste Starter Kit',
    category: 'paket',
    categoryLabel: 'Paket Pemula',
    itemCountLabel: '4 Item Esensial',
    price: 149000,
    shortDescription:
      'Tas belanja lipat katun, tumbler stainless, kotak makan bambu, dan alat makan kayu untuk aktivitas harian bebas sekali pakai.',
    includedItems: [
      'Tas belanja lipat katun organik unbleached',
      'Tumbler stainless steel anti karat (500 ml)',
      'Kotak makan serat bambu dengan tali pengikat',
      'Set alat makan kayu (sendok, garpu) + pouch linen',
    ],
    ecoBenefit:
      'Membantu menghindari rata-rata 250+ kantong, gelas, dan kemasan makan sekali pakai dalam setahun.',
    image: '/src/assets/images/product_starter_kit_1796188939200.jpg',
    imageAlt:
      'Zero Waste Starter Kit berisi tas belanja katun lipat, tumbler stainless steel, kotak makan bambu, dan alat makan kayu',
  },
  {
    id: 'dapur-bebas-mikroplastik',
    name: 'Dapur Bebas Mikroplastik Set',
    category: 'dapur',
    categoryLabel: 'Perawatan Dapur',
    itemCountLabel: '2 Item Nabati',
    price: 45000,
    shortDescription:
      'Spons loofah alami dan sabun cuci piring nabati padat untuk dapur bersih tanpa lepasan mikroplastik.',
    includedItems: [
      '2 pcs spons loofah alami (serat buah oyong kering)',
      '1 batang sabun cuci piring nabati padat bebas SLS',
    ],
    ecoBenefit:
      '100% bahan nabati yang lembut di tangan, aman untuk saluran air, dan dapat dikompos setelah masa pakai berakhir.',
    image: '/src/assets/images/product_kitchen_set_1796188941792.jpg',
    imageAlt:
      'Dapur Bebas Mikroplastik Set berisi dua spons loofah alami bertali rami dan sabun cuci piring nabati padat di atas tatakan bambu',
  },
  {
    id: 'bathroom-eco-set',
    name: 'Bathroom Eco-Set',
    category: 'kamar-mandi',
    categoryLabel: 'Kamar Mandi',
    itemCountLabel: '3 Item Organik',
    price: 65000,
    shortDescription:
      'Sikat gigi bambu, sabun batang organik, dan kapas wajah reusable dengan kantong cuci jaring katun.',
    includedItems: [
      'Sikat gigi gagang bambu alami bulu halus',
      'Sabun batang organik oat & ekstrak herbal alami',
      'Set kapas wajah katun reusable + kantong cuci jaring',
    ],
    ecoBenefit:
      'Menggantikan botol sabun cair plastik dan ratusan lembar kapas sekali pakai di rutinitas perawatan harian.',
    image: '/src/assets/images/product_bathroom_set_1796188942009.jpg',
    imageAlt:
      'Bathroom Eco-Set berisi sikat gigi bambu, sabun batang organik hijau sage, dan tumpukan kapas wajah reusable dengan kantong jaring',
  },
  {
    id: 'eco-daily-bundle',
    name: 'Eco-Daily Bundle Hemat Akhir Bulan',
    category: 'paket',
    categoryLabel: 'Paket Lengkap',
    itemCountLabel: 'Hemat Rp60.000',
    price: 199000,
    shortDescription:
      'Paket lengkap harian untuk transisi minim sampah dari rumah hingga aktivitas luar dalam satu kemasan kardus daur ulang.',
    includedItems: [
      'Tumbler stainless + kotak makan bambu + tas belanja lipat',
      'Spons loofah alami untuk kebutuhan dapur',
      'Sabun batang organik + sikat gigi bambu',
      'Dikemas bebas plastik dengan kertas sarang lebah & boks kraft',
    ],
    ecoBenefit:
      'Solusi paling hemat untuk memulai kebiasaan minim sampah menyeluruh di dapur, kamar mandi, dan perjalanan.',
    image: '/src/assets/images/product_daily_bundle_1796188942588.jpg',
    imageAlt:
      'Eco-Daily Bundle Hemat Akhir Bulan berisi tumbler sage, kotak makan bambu, tas katun, spons loofah, sabun organik, dan sikat gigi bambu dalam boks kraft',
    isBestValue: true,
  },
];

export interface ConsultationScenario {
  id: string;
  topicLabel: string;
  userQuestion: string;
  assistantReply: string;
  actionTip: string;
}

export const CONSULTATION_SCENARIOS: ConsultationScenario[] = [
  {
    id: 'pemula',
    topicLabel: 'Mulai dari nol',
    userQuestion:
      'Halo JejakHijau! Aku baru mau mulai zero waste tapi budget masih pas-pasan dan tinggal di kos. Harus mulai dari mana ya?',
    assistantReply:
      'Halo! Bagus banget langkah awalnya. Untuk anak kos, kamu tidak perlu beli barang baru dulu. Mulai dari 3 kebiasaan gratis: (1) bawa botol minum & wadah sendiri saat beli makan dekat kos, (2) simpan toples kaca bekas kopi/selai buat wadah snack, dan (3) tolak sendok plastik saat pesan antar.',
    actionTip:
      'Jika nanti spons cuci piringmu sudah rusak, baru ganti ke Dapur Bebas Mikroplastik Set (Rp45.000) yang awet berbulan-bulan.',
  },
  {
    id: 'upcycling',
    topicLabel: 'Ide upcycling toples',
    userQuestion:
      'Di rumah banyak banget toples kaca bekas selai dan botol saus tapi lemnya susah hilang. Ada cara gampang?',
    assistantReply:
      'Mudah banget! Rendam toples di air hangat + sedikit sabun selama 15 menit, kelupas kertasnya, lalu oleskan campuran 1 sdm minyak goreng + 1 sdm baking soda ke sisa lem. Diamkan 5 menit, gosok pakai kain bekas, lalu bilas. Kaca langsung bening dan siap jadi wadah bumbu estetik!',
    actionTip:
      'Tambahkan label kertas bekas diikat tali rami supaya rak dapur terlihat seragam tanpa perlu beli stiker plastik.',
  },
  {
    id: 'produk',
    topicLabel: 'Rekomendasi paket',
    userQuestion:
      'Kalau mau ganti perlengkapan dapur sekaligus bawa bekal ke kantor, mending pilih Starter Kit atau Eco-Daily Bundle?',
    assistantReply:
      'Kalau fokusmu hanya mobilitas kantor (bekal, kopi, belanja), Zero Waste Starter Kit (Rp149.000) sudah sangat pas. Tapi kalau sekalian mau mulai bebas mikroplastik di dapur dan kamar mandi, Eco-Daily Bundle (Rp199.000) jauh lebih hemat karena kamu dapat paket lengkap harian dalam satu pengiriman.',
    actionTip:
      'Klik tombol konsultasi untuk diskusi kebutuhan spesifik rumahmu bersama Asisten AI JejakHijau 1-on-1.',
  },
];

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}
