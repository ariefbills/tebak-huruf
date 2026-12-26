import { CategoryId, CategoryMeta, DifficultyLevel, WordEntry } from '../types/game';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'NEGARA',
    label: 'Negara',
    description: 'Berbagai negara di Asia, Eropa, Afrika, hingga Amerika.',
    accentHex: '#1D4ED8',
    softBg: '#EFF6FF',
    borderHex: '#BFDBFE',
    iconName: 'Globe2',
  },
  {
    id: 'BUNGA',
    label: 'Bunga',
    description: 'Bunga hias indah, harum, dan langka dari Nusantara dan dunia.',
    accentHex: '#BE185D',
    softBg: '#FDF2F8',
    borderHex: '#FBCFE8',
    iconName: 'Flower2',
  },
  {
    id: 'TUMBUHAN',
    label: 'Tumbuhan',
    description: 'Pohon, tanaman obat, rempah, buah, dan flora khas.',
    accentHex: '#059669',
    softBg: '#ECFDF5',
    borderHex: '#A7F3D0',
    iconName: 'Leaf',
  },
  {
    id: 'HEWAN',
    label: 'Hewan',
    description: 'Satwa darat, laut, udara, hingga fauna endemik Indonesia.',
    accentHex: '#B45309',
    softBg: '#FFFBEB',
    borderHex: '#FDE68A',
    iconName: 'PawPrint',
  },
  {
    id: 'TOKOH',
    label: 'Tokoh',
    description: 'Pahlawan nasional, ilmuwan, penemu, dan figur inspiratif.',
    accentHex: '#4338CA',
    softBg: '#EEF2FF',
    borderHex: '#C7D2FE',
    iconName: 'Landmark',
  },
  {
    id: 'KOTA',
    label: 'Kota',
    description: 'Kota besar dan bersejarah di Indonesia maupun mancanegara.',
    accentHex: '#0369A1',
    softBg: '#F0F9FF',
    borderHex: '#BAE6FD',
    iconName: 'Building2',
  },
  {
    id: 'ACARA TV',
    label: 'Acara TV',
    description: 'Program televisi ikonik, kuis, edukasi, dan hiburan keluarga.',
    accentHex: '#7C3AED',
    softBg: '#F5F3FF',
    borderHex: '#DDD6FE',
    iconName: 'Tv',
  },
  {
    id: 'FILM',
    label: 'Film',
    description: 'Film populer Indonesia dan dunia yang ramah semua kalangan.',
    accentHex: '#DC2626',
    softBg: '#FEF2F2',
    borderHex: '#FECACA',
    iconName: 'Film',
  },
  {
    id: 'OLAHRAGA',
    label: 'Olahraga',
    description: 'Cabang olahraga, istilah pertandingan, dan aktivitas fisik.',
    accentHex: '#0F766E',
    softBg: '#F0FDFA',
    borderHex: '#99F6E4',
    iconName: 'Trophy',
  },
  {
    id: 'MAKANAN',
    label: 'Makanan',
    description: 'Kuliner khas Nusantara dan hidangan favorit dunia.',
    accentHex: '#C2410C',
    softBg: '#FFF7ED',
    borderHex: '#FED7AA',
    iconName: 'Utensils',
  },
  {
    id: 'PROFESI',
    label: 'Profesi',
    description: 'Pekerjaan mulia, keahlian kreatif, dan profesi modern.',
    accentHex: '#334155',
    softBg: '#F1F5F9',
    borderHex: '#CBD5E1',
    iconName: 'Briefcase',
  },
  {
    id: 'CAMPURAN',
    label: 'Campuran',
    description: 'Acak seru dari seluruh 11 kategori sekaligus!',
    accentHex: '#0F172A',
    softBg: '#F8FAFC',
    borderHex: '#CBD5E1',
    iconName: 'Shuffle',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>
);

export const WORD_BANK: WordEntry[] = [
  // ===================== NEGARA =====================
  // Level 1 (1 kata)
  { word: 'INDONESIA', category: 'NEGARA', level: 1, hint: 'Negara kepulauan terbesar di dunia', fact: 'Memiliki lebih dari 17.000 pulau dari Sabang sampai Merauke.' },
  { word: 'JEPANG', category: 'NEGARA', level: 1, hint: 'Dijuluki Negeri Matahari Terbit', fact: 'Ibu kotanya Tokyo dan terkenal dengan bunga sakura serta kereta cepat Shinkansen.' },
  { word: 'BRASIL', category: 'NEGARA', level: 1, hint: 'Negara terbesar di Amerika Selatan', fact: 'Memiliki sebagian besar Hutan Amazon dan rekor juara Piala Dunia terbanyak.' },
  { word: 'MESIR', category: 'NEGARA', level: 1, hint: 'Terkenal dengan Piramida dan Sungai Nil', fact: 'Salah satu peradaban tertua di dunia yang berdiri di benua Afrika.' },
  { word: 'ITALIA', category: 'NEGARA', level: 1, hint: 'Bentuk petanya seperti sepatu bot', fact: 'Asal makanan pizza, pasta, serta memiliki Menara Miring Pisa.' },
  { word: 'PERANCIS', category: 'NEGARA', level: 1, hint: 'Ikon utamanya adalah Menara Eiffel', fact: 'Ibu kotanya Paris dan dikenal sebagai pusat mode serta seni dunia.' },
  { word: 'AUSTRALIA', category: 'NEGARA', level: 1, hint: 'Benua sekaligus negara di selatan Indonesia', fact: 'Habitat asli kanguru dan koala dengan terumbu karang Great Barrier Reef.' },
  { word: 'THAILAND', category: 'NEGARA', level: 1, hint: 'Dijuluki Negeri Gajah Putih', fact: 'Satu-satunya negara Asia Tenggara yang tidak pernah dijajah bangsa Eropa.' },
  { word: 'KANADA', category: 'NEGARA', level: 1, hint: 'Benderanya bergambar daun maple merah', fact: 'Negara terluas kedua di dunia setelah Rusia dan memiliki jutaan danau.' },
  { word: 'SPANYOL', category: 'NEGARA', level: 1, hint: 'Terkenal dengan tarian Flamenco dan kota Madrid', fact: 'Memiliki gereja ikonik Sagrada Familia di Barcelona.' },
  // Level 2 (2 kata)
  { word: 'KOREA SELATAN', category: 'NEGARA', level: 2, hint: 'Ibu kotanya Seoul dan terkenal dengan kimchi', fact: 'Sangat maju dalam bidang teknologi, animasi, musik, dan perfilman.' },
  { word: 'ARAB SAUDI', category: 'NEGARA', level: 2, hint: 'Tempat kota suci Mekkah dan Madinah berada', fact: 'Terletak di Semenanjung Arab dan sebagian besar wilayahnya berupa padang pasir.' },
  { word: 'AFRIKA SELATAN', category: 'NEGARA', level: 2, hint: 'Negara Nelson Mandela di ujung selatan Afrika', fact: 'Satu-satunya negara di dunia yang memiliki tiga ibu kota.' },
  { word: 'AMERIKA SERIKAT', category: 'NEGARA', level: 2, hint: 'Memiliki Patung Liberty di New York', fact: 'Terdiri dari 50 negara bagian yang membentang dari Samudra Atlantik ke Pasifik.' },
  { word: 'SELANDIA BARU', category: 'NEGARA', level: 2, hint: 'Negara pulau dekat Australia dengan burung kiwi', fact: 'Dikenal dengan pegunungan hijau yang menjadi lokasi syuting film fantasi terkenal.' },
  { word: 'TIMOR LESTE', category: 'NEGARA', level: 2, hint: 'Negara tetangga di timur Nusa Tenggara', fact: 'Meraih kemerdekaan penuh pada tahun 2002 dengan ibu kota Dili.' },
  // Level 3 (3 kata)
  { word: 'UNI EMIRAT ARAB', category: 'NEGARA', level: 3, hint: 'Federasi tempat gedung Burj Khalifa berada', fact: 'Terdiri dari tujuh emirat termasuk Abu Dhabi dan Dubai.' },
  { word: 'BOSNIA DAN HERZEGOVINA', category: 'NEGARA', level: 3, hint: 'Negara di Semenanjung Balkan beribu kota Sarajevo', fact: 'Dikenal dengan jembatan batu bersejarah di kota Mostar.' },
  { word: 'TRINIDAD DAN TOBAGO', category: 'NEGARA', level: 3, hint: 'Negara dua pulau di kawasan Laut Karibia', fact: 'Tempat lahirnya musik calypso dan alat musik steelpan.' },

  // ===================== BUNGA =====================
  // Level 1 (1 kata)
  { word: 'MELATI', category: 'BUNGA', level: 1, hint: 'Bunga putih kecil harum lambang puspa bangsa', fact: 'Melati putih resmi menjadi Puspa Bangsa Indonesia sejak 1990.' },
  { word: 'MAWAR', category: 'BUNGA', level: 1, hint: 'Bunga berduri yang melambangkan kasih sayang', fact: 'Terdapat lebih dari 300 spesies mawar dengan warna yang sangat beragam.' },
  { word: 'ANGGREK', category: 'BUNGA', level: 1, hint: 'Bunga eksotis yang sering menempel di batang pohon', fact: 'Anggrek bulan adalah salah satu bunga nasional Indonesia.' },
  { word: 'TULIP', category: 'BUNGA', level: 1, hint: 'Bunga berbentuk cangkir ikon negeri Belanda', fact: 'Awalnya berasal dari Asia Tengah sebelum populer di Eropa.' },
  { word: 'SAKURA', category: 'BUNGA', level: 1, hint: 'Bunga merah muda yang mekar saat musim semi di Jepang', fact: 'Tradisi menikmati mekarnya bunga ini disebut Hanami.' },
  { word: 'TERATAI', category: 'BUNGA', level: 1, hint: 'Bunga cantik yang tumbuh mengapung di air', fact: 'Daunnya memiliki lapisan lilin khusus agar selalu tetap kering dan bersih.' },
  { word: 'KAMBOJA', category: 'BUNGA', level: 1, hint: 'Sering dijumpai di Bali dengan kelopak putih kuning', fact: 'Dalam bahasa Inggris bunga ini disebut Frangipani atau Plumeria.' },
  { word: 'LAVENDER', category: 'BUNGA', level: 1, hint: 'Bunga ungu beraroma menenangkan untuk aromaterapi', fact: 'Aroma alaminya juga dikenal efektif membantu mengusir nyamuk.' },
  { word: 'KENANGA', category: 'BUNGA', level: 1, hint: 'Bunga kuning kehijauan bahan minyak wangi alami', fact: 'Menjadi flora identitas Provinsi Sumatra Utara.' },
  // Level 2 (2 kata)
  { word: 'BUNGA MATAHARI', category: 'BUNGA', level: 2, hint: 'Bunga kuning besar yang mengikuti arah sinar surya', fact: 'Bijinya dapat diolah menjadi kuaci maupun minyak goreng sehat.' },
  { word: 'BUNGA SEPATU', category: 'BUNGA', level: 2, hint: 'Bunga tropis dengan putik panjang menjulur', fact: 'Juga menjadi bunga kebangsaan negara tetangga Malaysia.' },
  { word: 'ANGGREK BULAN', category: 'BUNGA', level: 2, hint: 'Dijuluki Puspa Pesona Indonesia', fact: 'Mekarnya bisa bertahan sangat lama dibanding bunga potong lain.' },
  { word: 'SEDAP MALAM', category: 'BUNGA', level: 2, hint: 'Bunga putih yang semakin harum saat malam tiba', fact: 'Sering dijadikan hiasan meja dan rangkaian pada acara tradisional.' },
  { word: 'KEMBANG KERTAS', category: 'BUNGA', level: 2, hint: 'Nama lain dari bunga bugenvil yang tipis berwarna', fact: 'Bagian berwarna cerahnya sebenarnya adalah daun pelindung, bukan kelopak bunga.' },
  // Level 3 (3 kata)
  { word: 'BUNGA BANGKAI RAKSASA', category: 'BUNGA', level: 3, hint: 'Bunga sangat tinggi endemik hutan Sumatra', fact: 'Dikenal secara ilmiah sebagai Amorphophallus titanum dengan aroma khas saat mekar.' },
  { word: 'BUNGA TELANG UNGU', category: 'BUNGA', level: 3, hint: 'Bunga merambat yang sering diseduh jadi teh biru', fact: 'Warnanya akan berubah menjadi ungu kemerahan bila ditetesi air jeruk nipis.' },
  { word: 'BUNGA EDELWEIS JAWA', category: 'BUNGA', level: 3, hint: 'Bunga abadi yang tumbuh di puncak gunung tinggi', fact: 'Dilindungi undang-undang agar tidak dipetik sembarangan oleh pendaki.' },

  // ===================== TUMBUHAN =====================
  // Level 1 (1 kata)
  { word: 'BAMBU', category: 'TUMBUHAN', level: 1, hint: 'Rumput raksasa beruas yang disukai panda', fact: 'Beberapa jenis bambu bisa tumbuh hingga hampir satu meter dalam sehari.' },
  { word: 'KELAPA', category: 'TUMBUHAN', level: 1, hint: 'Dijuluki pohon seribu guna di pesisir pantai', fact: 'Dari akar, batang, daun, hingga buahnya semua bermanfaat bagi manusia.' },
  { word: 'KAKTUS', category: 'TUMBUHAN', level: 1, hint: 'Tanaman berduri yang tahan hidup di gurun kering', fact: 'Menyimpan air di dalam batangnya yang tebal untuk bertahan tanpa hujan.' },
  { word: 'Beringin', category: 'TUMBUHAN', level: 1, hint: 'Pohon rindang berakar gantung lambang persatuan', fact: 'Dapat hidup ratusan tahun dan menjadi tempat berteduh alami yang sejuk.' },
  { word: 'PANDAN', category: 'TUMBUHAN', level: 1, hint: 'Daun panjang hijau pemberi aroma wangi pada kue', fact: 'Sangat populer dalam kuliner Asia Tenggara sebagai pewarna alami.' },
  { word: 'JAHE', category: 'TUMBUHAN', level: 1, hint: 'Rimpang hangat bahan wedang tradisional Indonesia', fact: 'Dikenal sejak ribuan tahun lalu sebagai rempah dapur dan obat alami.' },
  { word: 'MANGROVE', category: 'TUMBUHAN', level: 1, hint: 'Tumbuhan pesisir penahan abrasi dan ombak laut', fact: 'Akar bakau menjadi tempat berkembang biak ikan kecil dan kepiting.' },
  { word: 'KUNYIT', category: 'TUMBUHAN', level: 1, hint: 'Rimpang berwarna kuning jingga bahan jamu dan kari', fact: 'Mengandung kurkumin yang memberi warna cerah sekaligus bermanfaat bagi tubuh.' },
  { word: 'PINUS', category: 'TUMBUHAN', level: 1, hint: 'Pohon tinggi berdaun jarum di kawasan pegunungan', fact: 'Getahnya diolah menjadi gondorukem dan minyak terpentin.' },
  // Level 2 (2 kata)
  { word: 'LIDAH BUAYA', category: 'TUMBUHAN', level: 2, hint: 'Tanaman berdaging tebal berisi gel sejuk untuk kulit', fact: 'Kandungan air di dalam daunnya mencapai sekitar 95 persen.' },
  { word: 'KANTONG SEMAR', category: 'TUMBUHAN', level: 2, hint: 'Tanaman karnivora pemakan serangga khas hutan tropis', fact: 'Bentuk kantongnya berfungsi sebagai perangkap alami bagi serangga.' },
  { word: 'PUTRI MALU', category: 'TUMBUHAN', level: 2, hint: 'Daunnya langsung menguncup begitu disentuh tangan', fact: 'Gerakan menutup daun ini disebut seismonasti untuk melindungi diri.' },
  { word: 'POHON JATI', category: 'TUMBUHAN', level: 2, hint: 'Pohon penghasil kayu kuat dan tahan rayap', fact: 'Banyak tumbuh di hutan Pulau Jawa dan bernilai ekonomi tinggi.' },
  { word: 'SERAI WANGI', category: 'TUMBUHAN', level: 2, hint: 'Tanaman dapur beraroma segar mirip lemon', fact: 'Sering digunakan dalam masakan rendang, soto, serta minyak atsiri.' },
  // Level 3 (3 kata)
  { word: 'POHON KAYU MANIS', category: 'TUMBUHAN', level: 3, hint: 'Kulit batangnya dikeringkan menjadi rempah manis aromatik', fact: 'Indonesia adalah salah satu penghasil rempah ini terbesar di dunia.' },
  { word: 'POHON KELAPA SAWIT', category: 'TUMBUHAN', level: 3, hint: 'Tumbuhan perkebunan penghasil minyak nabati serbaguna', fact: 'Satu tandan buahnya dapat berisi ratusan hingga ribuan butir buah.' },
  { word: 'TANAMAN DAUN DEWA', category: 'TUMBUHAN', level: 3, hint: 'Tumbuhan obat tradisional yang populer di pekarangan', fact: 'Mudah ditanam di pot dan daunnya bertekstur lembut.' },

  // ===================== HEWAN =====================
  // Level 1 (1 kata)
  { word: 'KOMODO', category: 'HEWAN', level: 1, hint: 'Kadal purba raksasa endemik Nusa Tenggara Timur', fact: 'Merupakan kadal terbesar yang masih hidup di planet Bumi.' },
  { word: 'CENDRAWASIH', category: 'HEWAN', level: 1, hint: 'Burung berbulu indah dijuluki burung surga dari Papua', fact: 'Burung jantan memiliki tarian khusus yang memukau untuk menarik pasangan.' },
  { word: 'ORANGUTAN', category: 'HEWAN', level: 1, hint: 'Kera besar berbulu cokelat kemerahan di Kalimantan', fact: 'Namanya berasal dari bahasa Melayu yang berarti manusia hutan.' },
  { word: 'JERAPAH', category: 'HEWAN', level: 1, hint: 'Mamalia darat tertinggi di dunia berleher panjang', fact: 'Lidahnya bisa mencapai panjang 45 cm untuk menjangkau daun tinggi.' },
  { word: 'PINGUIN', category: 'HEWAN', level: 1, hint: 'Burung laut tidak bisa terbang yang ahli berenang', fact: 'Sebagian besar spesiesnya hidup di belahan Bumi selatan.' },
  { word: 'KANGURU', category: 'HEWAN', level: 1, hint: 'Hewan berkantung yang melompat dengan kaki belakang', fact: 'Anak kanguru yang baru lahir ukurannya sangat kecil sebesar kacang.' },
  { word: 'CHEETAH', category: 'HEWAN', level: 1, hint: 'Kucing besar tercepat di daratan Afrika', fact: 'Dapat berlari kencang melebihi 100 kilometer per jam dalam jarak pendek.' },
  { word: 'BEKANTAN', category: 'HEWAN', level: 1, hint: 'Monyet berhidung panjang maskot Provinsi Kalimantan Selatan', fact: 'Pandai berenang dan memiliki selaput tipis di antara jari kakinya.' },
  { word: 'PANDA', category: 'HEWAN', level: 1, hint: 'Beruang hitam putih yang gemar memakan bambu', fact: 'Menghabiskan hingga 12 jam setiap hari hanya untuk makan.' },
  // Level 2 (2 kata)
  { word: 'HARIMAU SUMATRA', category: 'HEWAN', level: 2, hint: 'Kucing besar belang satu-satunya yang tersisa di Indonesia', fact: 'Pola belang pada tubuhnya unik seperti sidik jari manusia.' },
  { word: 'ELANG JAWA', category: 'HEWAN', level: 2, hint: 'Burung pemangsa berjambul yang menginspirasi lambang Garuda', fact: 'Termasuk satwa langka yang hidup di hutan pegunungan Pulau Jawa.' },
  { word: 'KUDA NIL', category: 'HEWAN', level: 2, hint: 'Mamalia besar Afrika yang gemar berendam di sungai', fact: 'Meski bertubuh besar, ia mampu berlari cepat di daratan.' },
  { word: 'BERUANG MADU', category: 'HEWAN', level: 2, hint: 'Beruang terkecil di dunia dengan tanda kuning di dada', fact: 'Menjadi maskot Kota Balikpapan di Kalimantan Timur.' },
  { word: 'LUMBA LUMBA', category: 'HEWAN', level: 2, hint: 'Mamalia laut cerdas yang bernapas dengan paru-paru', fact: 'Berkomunikasi menggunakan suara klik dan siulan melalui ekolokasi.' },
  // Level 3 (3 kata)
  { word: 'BADAK JAWA LANGKA', category: 'HEWAN', level: 3, hint: 'Satwa bercula satu yang dilindungi di Ujung Kulon', fact: 'Populasinya kini hanya tinggal di Taman Nasional Ujung Kulon, Banten.' },
  { word: 'BURUNG JALAK BALI', category: 'HEWAN', level: 3, hint: 'Burung putih bermata biru khas Pulau Dewata', fact: 'Suara kicauannya yang merdu menjadikannya fauna identitas Provinsi Bali.' },
  { word: 'PENYU HIJAU LAUT', category: 'HEWAN', level: 3, hint: 'Reptil laut penjelajah samudra yang bertelur di pantai', fact: 'Selalu kembali ke pantai tempat ia menetas untuk bertelur.' },

  // ===================== TOKOH =====================
  // Level 1 (1 kata)
  { word: 'SOEKARNO', category: 'TOKOH', level: 1, hint: 'Presiden pertama dan proklamator kemerdekaan Indonesia', fact: 'Lahir di Surabaya dan dikenal luas sebagai orator ulung dunia.' },
  { word: 'SUDIRMAN', category: 'TOKOH', level: 1, hint: 'Panglima besar TNI pertama yang bergerilya di atas tandu', fact: 'Menjadi simbol keteguhan dan pengorbanan perjuangan kemerdekaan.' },
  { word: 'HABIBIE', category: 'TOKOH', level: 1, hint: 'Presiden ketiga Indonesia pakar teknik pesawat terbang', fact: 'Dikenal dengan julukan Bapak Teknologi Indonesia.' },
  { word: 'EINSTEIN', category: 'TOKOH', level: 1, hint: 'Fisikawan jenius penemu teori relativitas', fact: 'Persamaan terkenalnya E = mc² mengubah cara pandang fisika modern.' },
  { word: 'KARTINI', category: 'TOKOH', level: 1, hint: 'Pelopor kebangkitan dan pendidikan perempuan Nusantara', fact: 'Hari lahirnya diperingati setiap 21 April sebagai Hari Kartini.' },
  { word: 'DIPONEGORO', category: 'TOKOH', level: 1, hint: 'Pangeran gagah pemimpin Perang Jawa 1825 sampai 1830', fact: 'Dikenal dengan jubah putih dan sorban khasnya saat berjuang.' },
  { word: 'PATTIMURA', category: 'TOKOH', level: 1, hint: 'Pahlawan nasional pemberani dari kepulauan Maluku', fact: 'Nama aslinya Thomas Matulessy yang memimpin perlawanan di Saparua.' },
  { word: 'NEWTON', category: 'TOKOH', level: 1, hint: 'Ilmuwan yang terinspirasi apel jatuh untuk hukum gravitasi', fact: 'Juga merumuskan tiga hukum gerak dasar dalam ilmu fisika.' },
  // Level 2 (2 kata)
  { word: 'MOHAMMAD HATTA', category: 'TOKOH', level: 2, hint: 'Wakil Presiden pertama sekaligus Bapak Koperasi Indonesia', fact: 'Bersama Soekarno memproklamasikan kemerdekaan pada 17 Agustus 1945.' },
  { word: 'DEWI SARTIKA', category: 'TOKOH', level: 2, hint: 'Tokoh pendiri Sakola Istri di Bandung Jawa Barat', fact: 'Diakui sebagai pahlawan nasional atas jasanya di bidang pendidikan.' },
  { word: 'LEONARDO DAVINCI', category: 'TOKOH', level: 2, hint: 'Pelukis Mona Lisa sekaligus penemu serba bisa era Renaisans', fact: 'Selain melukis, ia menggambar rancangan awal helikopter dan sepeda.' },
  { word: 'CUT NYAK DIEN', category: 'TOKOH', level: 2, hint: 'Pahlawan perempuan tangguh dari tanah Aceh', fact: 'Terus memimpin perlawanan melawan penjajah meski kondisi fisiknya menua.' },
  { word: 'MARIE CURIE', category: 'TOKOH', level: 2, hint: 'Ilmuwan perempuan pertama peraih dua Hadiah Nobel', fact: 'Menemukan unsur kimia polonium dan radium yang berjasa di dunia medis.' },
  // Level 3 (3 kata)
  { word: 'KI HAJAR DEWANTARA', category: 'TOKOH', level: 3, hint: 'Bapak Pendidikan Nasional pencetus Tut Wuri Handayani', fact: 'Tanggal lahirnya 2 Mei diperingati setiap tahun sebagai Hari Pendidikan Nasional.' },
  { word: 'JENDERAL AHMAD YANI', category: 'TOKOH', level: 3, hint: 'Pahlawan revolusi dan tokoh penting militer Indonesia', fact: 'Namanya kini diabadikan menjadi banyak nama jalan dan bandara di Indonesia.' },
  { word: 'THOMAS ALVA EDISON', category: 'TOKOH', level: 3, hint: 'Penemu bola lampu pijar dan fonograf dari Amerika', fact: 'Memiliki lebih dari seribu hak paten penemuan sepanjang hidupnya.' },

  // ===================== KOTA =====================
  // Level 1 (1 kata)
  { word: 'JAKARTA', category: 'KOTA', level: 1, hint: 'Kota metropolitan dengan ikon Monumen Nasional', fact: 'Dikenal dengan budaya Betawi dan kuliner kerak telor yang khas.' },
  { word: 'BANDUNG', category: 'KOTA', level: 1, hint: 'Dijuluki Kota Kembang dan Paris van Java', fact: 'Dikelilingi pegunungan sejuk dan bersejarah dengan Gedung Sate.' },
  { word: 'SURABAYA', category: 'KOTA', level: 1, hint: 'Dijuluki Kota Pahlawan di Jawa Timur', fact: 'Ikonnya adalah patung ikan sura dan buaya di depan kebun binatang.' },
  { word: 'YOGYAKARTA', category: 'KOTA', level: 1, hint: 'Kota pelajar dengan Jalan Malioboro dan Keraton', fact: 'Memiliki warisan budaya Jawa yang kental serta kuliner gudeg.' },
  { word: 'MAKASSAR', category: 'KOTA', level: 1, hint: 'Kota terbesar di Sulawesi dengan Pantai Losari', fact: 'Terkenal dengan kapal tradisional Pinisi dan kuliner coto.' },
  { word: 'TOKYO', category: 'KOTA', level: 1, hint: 'Ibu kota negara Jepang yang super modern', fact: 'Salah satu kota metropolitan terpadat dan teraman di dunia.' },
  { word: 'LONDON', category: 'KOTA', level: 1, hint: 'Ibu kota Inggris dengan menara jam Big Ben', fact: 'Dikenal dengan bus tingkat merah dan Sungai Thames.' },
  { word: 'PARIS', category: 'KOTA', level: 1, hint: 'Kota Cahaya tempat Museum Louvre berada', fact: 'Berdiri indah di tepian Sungai Seine di negara Perancis.' },
  // Level 2 (2 kata)
  { word: 'BANDA ACEH', category: 'KOTA', level: 2, hint: 'Kota di ujung barat dengan Masjid Raya Baiturrahman', fact: 'Dijuluki Serambi Mekkah karena sejarah panjang keislamannya.' },
  { word: 'BUKIT TINGGI', category: 'KOTA', level: 2, hint: 'Kota sejuk Sumatra Barat ikon Jam Gadang', fact: 'Dikelilingi ngarai indah Ngarai Sianok yang memukau.' },
  { word: 'NEW YORK', category: 'KOTA', level: 2, hint: 'Dijuluki Big Apple dengan Central Park luas', fact: 'Menjadi markas besar Perserikatan Bangsa-Bangsa.' },
  { word: 'KUALA LUMPUR', category: 'KOTA', level: 2, hint: 'Ibu kota Malaysia dengan Menara Kembar Petronas', fact: 'Namanya secara harfiah berarti pertemuan sungai berlumpur.' },
  { word: 'LABUAN BAJO', category: 'KOTA', level: 2, hint: 'Gerbang wisata menuju Taman Nasional Komodo', fact: 'Terkenal dengan pemandangan matahari terbenam di bukit-bukitnya.' },
  // Level 3 (3 kata)
  { word: 'RIO DE JANEIRO', category: 'KOTA', level: 3, hint: 'Kota pesisir Brasil dengan patung di Bukit Corcovado', fact: 'Terkenal dengan Pantai Copacabana dan festival karnaval meriah.' },
  { word: 'HO CHI MINH', category: 'KOTA', level: 3, hint: 'Kota terbesar di Vietnam bagian selatan', fact: 'Sebelumnya dikenal dengan nama historis Saigon.' },
  { word: 'KOTA BATU MALANG', category: 'KOTA', level: 3, hint: 'Kota wisata apel sejuk di dataran tinggi Jawa Timur', fact: 'Dikelilingi gunung Arjuno, Panderman, dan banyak taman edukasi.' },

  // ===================== ACARA TV =====================
  // Level 1 (1 kata)
  { word: 'BOLANG', category: 'ACARA TV', level: 1, hint: 'Acara petualangan edukatif bocah dari berbagai daerah', fact: 'Singkatan dari Bocah Petualang yang memperkenalkan budaya Nusantara.' },
  { word: 'SINETRON', category: 'ACARA TV', level: 1, hint: 'Drama berseri khas layar kaca Indonesia', fact: 'Singkatan dari sinema elektronik yang tayang sejak era 1990-an.' },
  { word: 'BERITA', category: 'ACARA TV', level: 1, hint: 'Tayangan informasi peristiwa terkini setiap hari', fact: 'Membantu masyarakat mengetahui perkembangan nasional dan dunia.' },
  { word: 'KARTUN', category: 'ACARA TV', level: 1, hint: 'Acara animasi favorit anak-anak di akhir pekan', fact: 'Diproduksi dari rangkaian gambar gerak penuh warna dan pesan moral.' },
  { word: 'DOKUMENTER', category: 'ACARA TV', level: 1, hint: 'Program faktual tentang alam, sejarah, atau sains', fact: 'Menggabungkan visual asli dengan narasi informatif yang mendalam.' },
  { word: 'TALENTA', category: 'ACARA TV', level: 1, hint: 'Ajang pencarian bakat bernyanyi atau menari di TV', fact: 'Melibatkan juri profesional serta dukungan suara dari penonton.' },
  // Level 2 (2 kata)
  { word: 'LAPOR PAK', category: 'ACARA TV', level: 2, hint: 'Program komedi berlatar ruang kantor polisi', fact: 'Dikenal dengan dialog spontan dan bintang tamu yang beragam.' },
  { word: 'MASTER CHEF', category: 'ACARA TV', level: 2, hint: 'Kompetisi memasak paling bergengsi di televisi', fact: 'Peserta ditantang meracik hidangan lezat dalam waktu yang ketat.' },
  { word: 'KICK ANDY', category: 'ACARA TV', level: 2, hint: 'Bincang-bincang inspiratif dengan tokoh berdedikasi', fact: 'Dipandu oleh jurnalis senior dengan kisah kemanusiaan menyentuh.' },
  { word: 'JEJAK PETUALANG', category: 'ACARA TV', level: 2, hint: 'Eksplorasi keindahan alam dan tradisi pelosok Indonesia', fact: 'Mengajak penonton mengenal keanekaragaman suku serta lingkungan.' },
  { word: 'KELUARGA CEMARA', category: 'ACARA TV', level: 2, hint: 'Serial klasik hangat tentang arti kebersamaan keluarga', fact: 'Pesan utamanya adalah harta paling berharga adalah keluarga.' },
  { word: 'SI UNYIL', category: 'ACARA TV', level: 2, hint: 'Serial boneka legendaris karya Pak Raden dan kawan-kawan', fact: 'Pernah sangat populer dengan versi edukasi sains dan pabrik.' },
  // Level 3 (3 kata)
  { word: 'DUNIA DALAM BERITA', category: 'ACARA TV', level: 3, hint: 'Program berita malam ikonik di TVRI sejak lama', fact: 'Menjadi tontonan wajib informasi mancanegara selama puluhan tahun.' },
  { word: 'SI BOLANG PETUALANG', category: 'ACARA TV', level: 3, hint: 'Petualangan anak-anak desa mengenal alam sekitar', fact: 'Setiap episodenya berpindah ke provinsi berbeda di seluruh Indonesia.' },
  { word: 'ON THE SPOT', category: 'ACARA TV', level: 3, hint: 'Acara kompilasi daftar fakta unik dari seluruh dunia', fact: 'Sering menampilkan tujuh hal menarik dalam satu topik.' },
  { word: 'MY TRIP ADVENTURE', category: 'ACARA TV', level: 3, hint: 'Program wisata menjelajahi pantai dan gunung Nusantara', fact: 'Turut mempopulerkan banyak destinasi wisata alam tersembunyi.' },

  // ===================== FILM =====================
  // Level 1 (1 kata)
  { word: 'AVATAR', category: 'FILM', level: 1, hint: 'Film fiksi ilmiah di planet Pandora berwarna biru', fact: 'Menjadi salah satu film dengan pendapatan terbesar sepanjang masa.' },
  { word: 'TITANIC', category: 'FILM', level: 1, hint: 'Kisah legendaris kapal pesiar besar yang menabrak es', fact: 'Meraih 11 piala Oscar pada tahun 1998.' },
  { word: 'FROZEN', category: 'FILM', level: 1, hint: 'Animasi dua saudara Anna dan Elsa berkekuatan es', fact: 'Lagu utamanya sangat terkenal di seluruh dunia.' },
  { word: 'INTERSTELLAR', category: 'FILM', level: 1, hint: 'Petualangan luar angkasa menembus lubang cacing', fact: 'Digarap dengan konsultasi ilmuwan fisika teoretis sungguhan.' },
  { word: 'DILAN', category: 'FILM', level: 1, hint: 'Kisah remaja berlatar Kota Bandung era 1990-an', fact: 'Diadaptasi dari novel populer karya Pidi Baiq.' },
  { word: 'UPIN', category: 'FILM', level: 1, hint: 'Saudara kembar animasi ceria asal negeri jiran', fact: 'Selalu mengenakan kaus kuning bergambar huruf U.' },
  { word: 'ALADDIN', category: 'FILM', level: 1, hint: 'Kisah lampu ajaib dan jin biru di kota Agrabah', fact: 'Terkenal dengan adegan karpet terbang dan lagu tema yang ikonik.' },
  { word: 'GLADIATOR', category: 'FILM', level: 1, hint: 'Film epik berlatar arena Colosseum Romawi kuno', fact: 'Menceritakan keberanian seorang jenderal mempertahankan keadilan.' },
  { word: 'SHREK', category: 'FILM', level: 1, hint: 'Animasi ogre hijau ramah bersama keledai jenaka', fact: 'Memenangkan penghargaan Film Animasi Terbaik Oscar pertama.' },
  // Level 2 (2 kata)
  { word: 'LASKAR PELANGI', category: 'FILM', level: 2, hint: 'Perjuangan sepuluh anak sekolah di Pulau Belitung', fact: 'Menginspirasi jutaan penonton agar berani bermimpi besar.' },
  { word: 'TOY STORY', category: 'FILM', level: 2, hint: 'Mainan Woody dan Buzz yang hidup saat manusia pergi', fact: 'Menjadi film animasi komputer penuh pertama di dunia.' },
  { word: 'FINDING NEMO', category: 'FILM', level: 2, hint: 'Ayah ikan badut mencari anaknya melintasi samudra', fact: 'Memperlihatkan indahnya terumbu karang Great Barrier Reef.' },
  { word: 'JURASSIC PARK', category: 'FILM', level: 2, hint: 'Taman pulau penuh dinosaurus hasil rekayasa sains', fact: 'Memukau dunia dengan efek visual dinosaurus realistis tahun 1993.' },
  { word: 'SANG PEMIMPI', category: 'FILM', level: 2, hint: 'Sekuel kisah Ikal dan Arai mengejar beasiswa ke Eropa', fact: 'Mengangkat pesan tentang kerja keras dan persahabatan sejati.' },
  // Level 3 (3 kata)
  { word: 'NEGERI LIMA MENARA', category: 'FILM', level: 3, hint: 'Kisah persahabatan santri dengan mantra man jadda wajada', fact: 'Diadaptasi dari novel inspiratif laris karya Ahmad Fuadi.' },
  { word: 'THE LION KING', category: 'FILM', level: 3, hint: 'Kisah Simba sang pangeran singa di padang sabana', fact: 'Menjadi salah satu film animasi musikal paling dicintai lintas generasi.' },
  { word: 'KUNGFU PANDA EMPAT', category: 'FILM', level: 3, hint: 'Petualangan Po sang pendekar naga melanjutkan misi', fact: 'Menggabungkan humor hangat dengan nilai kebijaksanaan Timur.' },
  { word: 'HABIBIE DAN AINUN', category: 'FILM', level: 3, hint: 'Kisah cinta dan pengabdian Presiden ketiga Indonesia', fact: 'Menyentuh hati jutaan penonton saat dirilis di bioskop.' },

  // ===================== OLAHRAGA =====================
  // Level 1 (1 kata)
  { word: 'BADMINTON', category: 'OLAHRAGA', level: 1, hint: 'Olahraga raket dan kok kebanggaan Indonesia', fact: 'Indonesia berulang kali meraih medali emas Olimpiade di cabang ini.' },
  { word: 'RENANG', category: 'OLAHRAGA', level: 1, hint: 'Olahraga air dengan gaya bebas, punggung, dada, kupu-kupu', fact: 'Melatih hampir seluruh otot tubuh sekaligus ramah bagi sendi.' },
  { word: 'BASKET', category: 'OLAHRAGA', level: 1, hint: 'Memasukkan bola oranye ke dalam ring tinggi', fact: 'Diciptakan oleh James Naismith pada tahun 1891.' },
  { word: 'PANAHAN', category: 'OLAHRAGA', level: 1, hint: 'Membidik sasaran bulat memakai busur dan anak panah', fact: 'Sangat melatih fokus, ketenangan napas, dan postur tubuh.' },
  { word: 'CATUR', category: 'OLAHRAGA', level: 1, hint: 'Olahraga strategi di atas papan 64 kotak hitam putih', fact: 'Diakui secara resmi sebagai olahraga otak internasional.' },
  { word: 'ATLETIK', category: 'OLAHRAGA', level: 1, hint: 'Induk olahraga berisi lari, lompat, dan lempar', fact: 'Menjadi cabang tertua yang dipertandingkan sejak Olimpiade kuno.' },
  { word: 'VOLI', category: 'OLAHRAGA', level: 1, hint: 'Olahraga memukul bola melintasi net dengan enam pemain per tim', fact: 'Diciptakan pada tahun 1895 sebagai permainan tim yang minim benturan.' },
  { word: 'TENIS', category: 'OLAHRAGA', level: 1, hint: 'Memukul bola kuning melewati net di lapangan keras atau rumput', fact: 'Sistem skornya unik yaitu 15, 30, 40, dan deuce.' },
  { word: 'FUTSAL', category: 'OLAHRAGA', level: 1, hint: 'Sepak bola dalam ruangan dengan lima pemain per tim', fact: 'Bola yang dipakai lebih kecil dan tidak terlalu memantul.' },
  // Level 2 (2 kata)
  { word: 'SEPAK BOLA', category: 'OLAHRAGA', level: 2, hint: 'Olahraga paling populer dengan 11 pemain tiap tim', fact: 'Dimainkan selama dua babak masing-masing 45 menit.' },
  { word: 'PENCAK SILAT', category: 'OLAHRAGA', level: 2, hint: 'Seni bela diri tradisional warisan budaya Indonesia', fact: 'Diakui UNESCO sebagai Warisan Budaya Takbenda Dunia.' },
  { word: 'BULU TANGKIS', category: 'OLAHRAGA', level: 2, hint: 'Nama bahasa Indonesia untuk cabang olahraga badminton', fact: 'Pukulan smash dalam olahraga ini bisa melesat di atas 400 km/jam.' },
  { word: 'TENIS MEJA', category: 'OLAHRAGA', level: 2, hint: 'Juga dikenal sebagai pingpong dengan bet kecil', fact: 'Membutuhkan refleks tangan dan konsentrasi mata yang sangat cepat.' },
  { word: 'ANGKAT BESI', category: 'OLAHRAGA', level: 2, hint: 'Lomba kekuatan dengan angkatan snatch dan clean and jerk', fact: 'Atlet Indonesia sering berjaya di pentas Olimpiade cabang ini.' },
  // Level 3 (3 kata)
  { word: 'LARI JARAK JAUH', category: 'OLAHRAGA', level: 3, hint: 'Nomor lari yang menguji daya tahan tubuh tinggi', fact: 'Termasuk nomor 5.000 meter, 10.000 meter, hingga maraton.' },
  { word: 'SENAM LANTAI RITMIK', category: 'OLAHRAGA', level: 3, hint: 'Gerakan kelenturan di matras selaras dengan irama', fact: 'Melatih keseimbangan, kekuatan inti, dan koordinasi tubuh.' },
  { word: 'BOLA VOLI PANTAI', category: 'OLAHRAGA', level: 3, hint: 'Pertandingan voli seru dua lawan dua di atas pasir', fact: 'Resmi menjadi cabang Olimpiade sejak tahun 1996.' },

  // ===================== MAKANAN =====================
  // Level 1 (1 kata)
  { word: 'RENDANG', category: 'MAKANAN', level: 1, hint: 'Olahan daging rempah santan khas Minangkabau', fact: 'Berulang kali dinobatkan sebagai salah satu hidangan terlezat di dunia.' },
  { word: 'GUDEG', category: 'MAKANAN', level: 1, hint: 'Masakan nangka muda manis gurih khas Yogyakarta', fact: 'Dimasak perlahan selama berjam-jam dengan santan dan gula aren.' },
  { word: 'PEMPEK', category: 'MAKANAN', level: 1, hint: 'Olahan ikan dan sagu asal Palembang disajikan dengan cuko', fact: 'Jenisnya beragam seperti kapal selam, lenjer, dan adaan.' },
  { word: 'RAWON', category: 'MAKANAN', level: 1, hint: 'Sup daging berkuah hitam khas Jawa Timur', fact: 'Warna hitam pekat alaminya berasal dari rempah bernama kluwek.' },
  { word: 'MARTABAK', category: 'MAKANAN', level: 1, hint: 'Camilan malam favorit ada versi manis dan telur', fact: 'Di beberapa daerah versi manisnya disebut terang bulan.' },
  { word: 'PIZZA', category: 'MAKANAN', level: 1, hint: 'Roti pipih panggang bertopping keju dan tomat dari Italia', fact: 'Pizza Margherita mengambil warna bendera Italia: hijau, putih, merah.' },
  { word: 'SUSHI', category: 'MAKANAN', level: 1, hint: 'Nasi cuka gulung nori khas negara Jepang', fact: 'Biasanya disantap bersama sedikit wasabi dan kecap asin.' },
  { word: 'BAKWAN', category: 'MAKANAN', level: 1, hint: 'Gorengan sayur renyah favorit teman minum teh', fact: 'Di Jawa Barat sering disebut bala-bala dan di Surabaya disebut ote-ote.' },
  // Level 2 (2 kata)
  { word: 'NASI GORENG', category: 'MAKANAN', level: 2, hint: 'Menu sarapan dan malam khas dengan kecap manis', fact: 'Bumbu sederhana bawang dan cabai membuatnya digemari di mancanegara.' },
  { word: 'SATE PADANG', category: 'MAKANAN', level: 2, hint: 'Sate daging berkuah kuning kental pedas berempah', fact: 'Disajikan hangat bersama potongan ketupat dan taburan bawang goreng.' },
  { word: 'GADO GADO', category: 'MAKANAN', level: 2, hint: 'Salad sayuran rebus Indonesia disiram bumbu kacang', fact: 'Kaya serat dan protein nabati dari tahu, tempe, dan telur.' },
  { word: 'SOTO BETAWI', category: 'MAKANAN', level: 2, hint: 'Soto daging berkuah santan atau susu gurih dari Jakarta', fact: 'Biasanya ditambah emping melinjo dan acar segar.' },
  { word: 'KERAK TELOR', category: 'MAKANAN', level: 2, hint: 'Hidangan ketan dan telur bebek panggang khas Betawi', fact: 'Dimasak terbalik di atas wajan di bara api arang.' },
  // Level 3 (3 kata)
  { word: 'AYAM BETUTU BALI', category: 'MAKANAN', level: 3, hint: 'Ayam utuh berempah base genep khas Pulau Dewata', fact: 'Dimasak lama hingga bumbu meresap sempurna sampai ke tulang.' },
  { word: 'BUBUR MANADO SEHAT', category: 'MAKANAN', level: 3, hint: 'Bubur beras warna-warni labu kuning dan sayuran segar', fact: 'Juga terkenal dengan sebutan Tinutuan yang sangat bergizi.' },
  { word: 'ES PISANG IJO', category: 'MAKANAN', level: 3, hint: 'Hidangan dingin pisang dibalut adonan hijau khas Makassar', fact: 'Disajikan dengan bubur sumsum lembut, sirup merah, dan es serut.' },

  // ===================== PROFESI =====================
  // Level 1 (1 kata)
  { word: 'ARSITEK', category: 'PROFESI', level: 1, hint: 'Perancang bentuk bangunan, rumah, dan tata ruang', fact: 'Menggabungkan estetika seni dengan perhitungan kekuatan teknik.' },
  { word: 'ASTRONOT', category: 'PROFESI', level: 1, hint: 'Penjelajah luar angkasa yang terlatih tinggi', fact: 'Berlatih di bawah air untuk membiasakan diri dengan kondisi tanpa gravitasi.' },
  { word: 'DOKTER', category: 'PROFESI', level: 1, hint: 'Tenaga medis yang memeriksa dan mengobati pasien', fact: 'Mengucapkan sumpah profesi untuk selalu mengutamakan kemanusiaan.' },
  { word: 'GURU', category: 'PROFESI', level: 1, hint: 'Pahlawan tanpa tanda jasa di ruang kelas', fact: 'Membimbing generasi muda menguasai ilmu dan budi pekerti.' },
  { word: 'PILOT', category: 'PROFESI', level: 1, hint: 'Pengemudi pesawat terbang di angkasa', fact: 'Selalu memeriksa daftar keselamatan panjang sebelum lepas landas.' },
  { word: 'APOTEKER', category: 'PROFESI', level: 1, hint: 'Ahli peracikan dan dosis obat yang aman', fact: 'Memastikan pasien mendapatkan penjelasan cara pakai obat yang tepat.' },
  { word: 'NAHKODA', category: 'PROFESI', level: 1, hint: 'Pemimpin tertinggi di atas sebuah kapal laut', fact: 'Bertanggung jawab penuh atas navigasi dan keselamatan seluruh awak.' },
  { word: 'PROGRAMMER', category: 'PROFESI', level: 1, hint: 'Pembuat aplikasi dan sistem memakai kode komputer', fact: 'Menciptakan perangkat lunak mulai dari gim hingga layanan perbankan.' },
  // Level 2 (2 kata)
  { word: 'PEMADAM KEBAKARAN', category: 'PROFESI', level: 2, hint: 'Pahlawan penolong saat terjadi api atau bencana darurat', fact: 'Selain memadamkan api, mereka juga membantu penyelamatan satwa.' },
  { word: 'DESAINER GRAFIS', category: 'PROFESI', level: 2, hint: 'Pencipta karya visual poster, logo, dan ilustrasi', fact: 'Memadukan warna, tipografi, dan tata letak agar pesan mudah dipahami.' },
  { word: 'DOKTER GIGI', category: 'PROFESI', level: 2, hint: 'Spesialis kesehatan gigi, gusi, dan rongga mulut', fact: 'Menyarankan pemeriksaan rutin setidaknya dua kali setiap tahun.' },
  { word: 'PENULIS BUKU', category: 'PROFESI', level: 2, hint: 'Pencipta kisah fiksi maupun ilmu pengetahuan tertulis', fact: 'Memulai setiap karya besarnya dari imajinasi dan riset teliti.' },
  { word: 'JURU MASAK', category: 'PROFESI', level: 2, hint: 'Koki profesional pengolah aneka hidangan restoran', fact: 'Bekerja cekatan menjaga cita rasa dan kebersihan dapur.' },
  // Level 3 (3 kata)
  { word: 'PENGATUR LALU LINTAS', category: 'PROFESI', level: 3, hint: 'Petugas yang memastikan arus kendaraan tertib dan aman', fact: 'Menggunakan peluit dan isyarat tangan di persimpangan sibuk.' },
  { word: 'DOKTER HEWAN KLINIK', category: 'PROFESI', level: 3, hint: 'Tenaga medis penyayang yang merawat satwa sakit', fact: 'Menangani berbagai hewan mulai dari kucing hingga satwa liar.' },
  { word: 'TEKNISI ENERGI SURYA', category: 'PROFESI', level: 3, hint: 'Pemasang dan perawat panel listrik tenaga matahari', fact: 'Profesi masa depan penting untuk energi bersih ramah lingkungan.' },
];

// Filter out any accidental placeholder entries and verify word-count matches level
export const CLEAN_WORD_BANK: WordEntry[] = WORD_BANK.filter((entry) => {
  if (!entry.fact || entry.hint.startsWith('Wait') || entry.hint.startsWith('Replace')) {
    return false;
  }
  const normalized = entry.word.toUpperCase().replace(/[^A-Z\s]/g, '').replace(/\s+/g, ' ').trim();
  const wordCount = normalized.split(' ').length;
  return wordCount === entry.level;
}).map((entry) => ({
  ...entry,
  word: entry.word.toUpperCase().replace(/[^A-Z\s]/g, '').replace(/\s+/g, ' ').trim(),
}));

export function getWordsForPool(category: CategoryId, level: DifficultyLevel): WordEntry[] {
  return CLEAN_WORD_BANK.filter((w) => {
    const matchLevel = w.level === level;
    const matchCat = category === 'CAMPURAN' ? true : w.category === category;
    return matchLevel && matchCat;
  });
}

export function pickRandomWord(
  category: CategoryId,
  level: DifficultyLevel,
  usedWords: Set<string>
): WordEntry {
  const pool = getWordsForPool(category, level);
  const unused = pool.filter((w) => !usedWords.has(w.word));
  const source = unused.length > 0 ? unused : pool;
  if (source.length === 0) {
    // Ultimate fallback across all levels in category
    const catPool = CLEAN_WORD_BANK.filter((w) =>
      category === 'CAMPURAN' ? true : w.category === category
    );
    return catPool[Math.floor(Math.random() * catPool.length)];
  }
  return source[Math.floor(Math.random() * source.length)];
}

export function getCategoryCounts(category: CategoryId): {
  total: number;
  byLevel: Record<DifficultyLevel, number>;
} {
  const filtered = CLEAN_WORD_BANK.filter((w) =>
    category === 'CAMPURAN' ? true : w.category === category
  );
  return {
    total: filtered.length,
    byLevel: {
      1: filtered.filter((w) => w.level === 1).length,
      2: filtered.filter((w) => w.level === 2).length,
      3: filtered.filter((w) => w.level === 3).length,
    },
  };
}
