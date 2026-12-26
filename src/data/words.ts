import { BaseCategoryId, CategoryId, DifficultyLevel, WordEntry } from '../types/game';
import { CATEGORIES, CATEGORY_MAP } from './categories';
import { NEW_CATEGORY_WORDS } from './wordsNewCategories';
import { EXPANDED_BONUS_WORDS } from './wordsExpandedBonus';
import { loadOnlineWords, loadUsedHistory } from '../utils/storage';

export { CATEGORIES, CATEGORY_MAP };

// Core curated Indonesian word bank
const CORE_WORDS: WordEntry[] = [
  // NEGARA
  { word: 'INDONESIA', category: 'NEGARA', level: 1, hint: 'Negara kepulauan terbesar di dunia', fact: 'Memiliki lebih dari 17.000 pulau dari Sabang sampai Merauke.' },
  { word: 'JEPANG', category: 'NEGARA', level: 1, hint: 'Dijuluki Negeri Matahari Terbit', fact: 'Ibu kotanya Tokyo dan terkenal dengan bunga sakura serta Shinkansen.' },
  { word: 'BRASIL', category: 'NEGARA', level: 1, hint: 'Negara terbesar di Amerika Selatan', fact: 'Memiliki sebagian besar Hutan Amazon dan rekor juara Piala Dunia terbanyak.' },
  { word: 'MESIR', category: 'NEGARA', level: 1, hint: 'Terkenal dengan Piramida dan Sungai Nil', fact: 'Salah satu peradaban tertua di dunia di benua Afrika.' },
  { word: 'ITALIA', category: 'NEGARA', level: 1, hint: 'Bentuk petanya menyerupai sepatu bot', fact: 'Asal makanan pizza, pasta, serta Menara Miring Pisa.' },
  { word: 'PERANCIS', category: 'NEGARA', level: 1, hint: 'Ikon utamanya adalah Menara Eiffel', fact: 'Ibu kotanya Paris dan dikenal sebagai pusat mode serta seni dunia.' },
  { word: 'AUSTRALIA', category: 'NEGARA', level: 1, hint: 'Benua sekaligus negara di selatan Indonesia', fact: 'Habitat asli kanguru dan koala dengan terumbu karang Great Barrier Reef.' },
  { word: 'THAILAND', category: 'NEGARA', level: 1, hint: 'Dijuluki Negeri Gajah Putih', fact: 'Satu-satunya negara Asia Tenggara yang tidak pernah dijajah bangsa Eropa.' },
  { word: 'KANADA', category: 'NEGARA', level: 1, hint: 'Benderanya bergambar daun maple merah', fact: 'Negara terluas kedua di dunia dengan jutaan danau indah.' },
  { word: 'SPANYOL', category: 'NEGARA', level: 1, hint: 'Terkenal dengan tarian Flamenco dan kota Madrid', fact: 'Memiliki bangunan ikonik Sagrada Familia di Barcelona.' },
  { word: 'KOREA SELATAN', category: 'NEGARA', level: 2, hint: 'Ibu kotanya Seoul dan terkenal dengan kimchi', fact: 'Sangat maju dalam teknologi, animasi, musik, dan perfilman.' },
  { word: 'ARAB SAUDI', category: 'NEGARA', level: 2, hint: 'Tempat kota suci Mekkah dan Madinah berada', fact: 'Terletak di Semenanjung Arab dengan bentang gurun luas.' },
  { word: 'AFRIKA SELATAN', category: 'NEGARA', level: 2, hint: 'Negara Nelson Mandela di ujung selatan Afrika', fact: 'Satu-satunya negara di dunia yang memiliki tiga ibu kota.' },
  { word: 'AMERIKA SERIKAT', category: 'NEGARA', level: 2, hint: 'Memiliki Patung Liberty di New York', fact: 'Terdiri dari 50 negara bagian antara Atlantik dan Pasifik.' },
  { word: 'SELANDIA BARU', category: 'NEGARA', level: 2, hint: 'Negara pulau dekat Australia dengan burung kiwi', fact: 'Terkenal dengan pegunungan hijau yang memukau.' },
  { word: 'TIMOR LESTE', category: 'NEGARA', level: 2, hint: 'Negara tetangga di timur Nusa Tenggara', fact: 'Meraih kemerdekaan penuh pada 2002 dengan ibu kota Dili.' },
  { word: 'UNI EMIRAT ARAB', category: 'NEGARA', level: 3, hint: 'Federasi tempat gedung Burj Khalifa berada', fact: 'Terdiri dari tujuh emirat termasuk Abu Dhabi dan Dubai.' },
  { word: 'BOSNIA DAN HERZEGOVINA', category: 'NEGARA', level: 3, hint: 'Negara Balkan beribu kota Sarajevo', fact: 'Dikenal dengan jembatan batu bersejarah di kota Mostar.' },
  { word: 'TRINIDAD DAN TOBAGO', category: 'NEGARA', level: 3, hint: 'Negara dua pulau di kawasan Laut Karibia', fact: 'Tempat lahirnya musik calypso dan alat musik steelpan.' },

  // BUNGA
  { word: 'MELATI', category: 'BUNGA', level: 1, hint: 'Bunga putih kecil harum lambang puspa bangsa', fact: 'Melati putih resmi menjadi Puspa Bangsa Indonesia sejak 1990.' },
  { word: 'MAWAR', category: 'BUNGA', level: 1, hint: 'Bunga berduri lambang kasih sayang', fact: 'Terdapat lebih dari 300 spesies mawar di seluruh dunia.' },
  { word: 'ANGGREK', category: 'BUNGA', level: 1, hint: 'Bunga eksotis yang sering menempel di batang pohon', fact: 'Anggrek bulan adalah salah satu bunga nasional Indonesia.' },
  { word: 'TULIP', category: 'BUNGA', level: 1, hint: 'Bunga berbentuk cangkir ikon negeri Belanda', fact: 'Awalnya berasal dari Asia Tengah sebelum populer di Eropa.' },
  { word: 'SAKURA', category: 'BUNGA', level: 1, hint: 'Bunga merah muda mekar musim semi di Jepang', fact: 'Tradisi menikmati mekarnya bunga ini disebut Hanami.' },
  { word: 'TERATAI', category: 'BUNGA', level: 1, hint: 'Bunga cantik mengapung di permukaan air', fact: 'Daunnya berlapis lilin alami sehingga selalu tampak kering.' },
  { word: 'KAMBOJA', category: 'BUNGA', level: 1, hint: 'Bunga putih kuning populer menghiasi Bali', fact: 'Dalam bahasa Inggris bunga ini disebut Frangipani.' },
  { word: 'LAVENDER', category: 'BUNGA', level: 1, hint: 'Bunga ungu aromatik untuk relaksasi', fact: 'Aroma alaminya juga membantu mengusir nyamuk.' },
  { word: 'KENANGA', category: 'BUNGA', level: 1, hint: 'Bunga kuning kehijauan bahan minyak wangi', fact: 'Menjadi flora identitas Provinsi Sumatra Utara.' },
  { word: 'BUNGA MATAHARI', category: 'BUNGA', level: 2, hint: 'Bunga kuning besar pengikut arah surya', fact: 'Bijinya dapat diolah menjadi kuaci maupun minyak goreng sehat.' },
  { word: 'BUNGA SEPATU', category: 'BUNGA', level: 2, hint: 'Bunga tropis berputik panjang menjulur', fact: 'Juga menjadi bunga kebangsaan negara Malaysia.' },
  { word: 'ANGGREK BULAN', category: 'BUNGA', level: 2, hint: 'Dijuluki Puspa Pesona Indonesia', fact: 'Mekarnya bisa bertahan sangat lama dibanding bunga potong lain.' },
  { word: 'SEDAP MALAM', category: 'BUNGA', level: 2, hint: 'Bunga putih yang harum saat malam tiba', fact: 'Sering menghiasi rangkaian bunga acara tradisional.' },
  { word: 'KEMBANG KERTAS', category: 'BUNGA', level: 2, hint: 'Nama lain bugenvil yang tipis berwarna cerah', fact: 'Bagian berwarna cerahnya sebenarnya adalah daun pelindung.' },
  { word: 'BUNGA BANGKAI RAKSASA', category: 'BUNGA', level: 3, hint: 'Bunga sangat tinggi endemik hutan Sumatra', fact: 'Dikenal secara ilmiah sebagai Amorphophallus titanum.' },
  { word: 'BUNGA TELANG UNGU', category: 'BUNGA', level: 3, hint: 'Bunga merambat untuk seduhan teh biru alami', fact: 'Warnanya berubah ungu bila ditetesi air jeruk nipis.' },
  { word: 'BUNGA EDELWEIS JAWA', category: 'BUNGA', level: 3, hint: 'Bunga abadi di puncak gunung tinggi', fact: 'Dilindungi undang-undang agar tidak dipetik sembarangan.' },

  // TUMBUHAN
  { word: 'BAMBU', category: 'TUMBUHAN', level: 1, hint: 'Rumput raksasa beruas favorit panda', fact: 'Beberapa jenis bambu tumbuh hampir satu meter per hari.' },
  { word: 'KELAPA', category: 'TUMBUHAN', level: 1, hint: 'Pohon seribu guna di pesisir pantai', fact: 'Hampir seluruh bagian pohon ini bermanfaat bagi manusia.' },
  { word: 'KAKTUS', category: 'TUMBUHAN', level: 1, hint: 'Tanaman berduri tahan hidup di gurun', fact: 'Menyimpan cadangan air di dalam batangnya yang tebal.' },
  { word: 'BERINGIN', category: 'TUMBUHAN', level: 1, hint: 'Pohon rindang berakar gantung lambang persatuan', fact: 'Dapat hidup ratusan tahun menjadi peneduh alami.' },
  { word: 'PANDAN', category: 'TUMBUHAN', level: 1, hint: 'Daun panjang hijau pewangi alami kue', fact: 'Sangat populer dalam kuliner Asia Tenggara.' },
  { word: 'JAHE', category: 'TUMBUHAN', level: 1, hint: 'Rimpang hangat bahan wedang tradisional', fact: 'Dipakai sejak ribuan tahun lalu sebagai rempah dan obat.' },
  { word: 'MANGROVE', category: 'TUMBUHAN', level: 1, hint: 'Tumbuhan pesisir penahan abrasi ombak', fact: 'Akar bakau menjadi tempat hidup ikan kecil dan kepiting.' },
  { word: 'KUNYIT', category: 'TUMBUHAN', level: 1, hint: 'Rimpang kuning jingga bahan jamu dan kari', fact: 'Mengandung kurkumin yang memberi warna cerah alami.' },
  { word: 'PINUS', category: 'TUMBUHAN', level: 1, hint: 'Pohon tinggi berdaun jarum di pegunungan', fact: 'Getahnya diolah menjadi gondorukem dan terpentin.' },
  { word: 'LIDAH BUAYA', category: 'TUMBUHAN', level: 2, hint: 'Tanaman berdaging tebal berisi gel sejuk', fact: 'Kandungan air dalam daunnya mencapai sekitar 95 persen.' },
  { word: 'KANTONG SEMAR', category: 'TUMBUHAN', level: 2, hint: 'Tanaman karnivora pemakan serangga', fact: 'Bentuk kantongnya berfungsi sebagai perangkap alami.' },
  { word: 'PUTRI MALU', category: 'TUMBUHAN', level: 2, hint: 'Daunnya langsung menguncup saat disentuh', fact: 'Gerakan ini disebut seismonasti untuk melindungi diri.' },
  { word: 'POHON JATI', category: 'TUMBUHAN', level: 2, hint: 'Penghasil kayu kuat dan tahan rayap', fact: 'Banyak tumbuh di hutan Pulau Jawa bernilai tinggi.' },
  { word: 'SERAI WANGI', category: 'TUMBUHAN', level: 2, hint: 'Tanaman dapur beraroma segar mirip lemon', fact: 'Sering dipakai dalam soto, rendang, dan minyak atsiri.' },
  { word: 'POHON KAYU MANIS', category: 'TUMBUHAN', level: 3, hint: 'Kulit batangnya jadi rempah manis aromatik', fact: 'Indonesia termasuk penghasil utama dunia.' },
  { word: 'POHON KELAPA SAWIT', category: 'TUMBUHAN', level: 3, hint: 'Tumbuhan perkebunan penghasil minyak nabati', fact: 'Satu tandannya bisa berisi ratusan butir buah.' },
  { word: 'TANAMAN DAUN DEWA', category: 'TUMBUHAN', level: 3, hint: 'Tumbuhan obat tradisional populer di pekarangan', fact: 'Mudah ditanam di pot dengan daun bertekstur lembut.' },

  // HEWAN
  { word: 'KOMODO', category: 'HEWAN', level: 1, hint: 'Kadal purba raksasa endemik NTT', fact: 'Merupakan kadal terbesar yang masih hidup di Bumi.' },
  { word: 'CENDRAWASIH', category: 'HEWAN', level: 1, hint: 'Burung berbulu indah dari tanah Papua', fact: 'Burung jantan memiliki tarian khusus memukau.' },
  { word: 'ORANGUTAN', category: 'HEWAN', level: 1, hint: 'Kera besar berbulu cokelat kemerahan di Kalimantan', fact: 'Namanya berasal dari bahasa Melayu berarti manusia hutan.' },
  { word: 'JERAPAH', category: 'HEWAN', level: 1, hint: 'Mamalia darat tertinggi berleher panjang', fact: 'Lidahnya bisa mencapai panjang 45 cm.' },
  { word: 'PINGUIN', category: 'HEWAN', level: 1, hint: 'Burung laut tidak terbang yang ahli berenang', fact: 'Sebagian besar spesiesnya hidup di belahan selatan Bumi.' },
  { word: 'KANGURU', category: 'HEWAN', level: 1, hint: 'Hewan berkantung pelompat cepat asal Australia', fact: 'Anak kanguru yang baru lahir sangat kecil sebesar kacang.' },
  { word: 'CHEETAH', category: 'HEWAN', level: 1, hint: 'Kucing besar tercepat di daratan Afrika', fact: 'Mampu berlari melampaui 100 km/jam dalam jarak pendek.' },
  { word: 'BEKANTAN', category: 'HEWAN', level: 1, hint: 'Monyet berhidung panjang maskot Kalimantan Selatan', fact: 'Pandai berenang berkat selaput tipis di kakinya.' },
  { word: 'PANDA', category: 'HEWAN', level: 1, hint: 'Beruang hitam putih pemakan bambu', fact: 'Menghabiskan hingga 12 jam sehari untuk makan.' },
  { word: 'HARIMAU SUMATRA', category: 'HEWAN', level: 2, hint: 'Kucing besar belang tersisa di Indonesia', fact: 'Pola belangnya unik layaknya sidik jari manusia.' },
  { word: 'ELANG JAWA', category: 'HEWAN', level: 2, hint: 'Burung berjambul inspirasi lambang Garuda', fact: 'Satwa langka hutan pegunungan Pulau Jawa.' },
  { word: 'KUDA NIL', category: 'HEWAN', level: 2, hint: 'Mamalia besar Afrika gemar berendam di sungai', fact: 'Tetap mampu berlari cepat meski bertubuh sangat besar.' },
  { word: 'BERUANG MADU', category: 'HEWAN', level: 2, hint: 'Beruang terkecil di dunia bertanda kuning di dada', fact: 'Menjadi maskot Kota Balikpapan Kalimantan Timur.' },
  { word: 'LUMBA LUMBA', category: 'HEWAN', level: 2, hint: 'Mamalia laut cerdas bernapas dengan paru-paru', fact: 'Berkomunikasi menggunakan suara klik ekolokasi.' },
  { word: 'BADAK JAWA LANGKA', category: 'HEWAN', level: 3, hint: 'Satwa bercula satu dilindungi di Ujung Kulon', fact: 'Kini populasinya hanya tinggal di Banten.' },
  { word: 'BURUNG JALAK BALI', category: 'HEWAN', level: 3, hint: 'Burung putih bermata biru khas Pulau Dewata', fact: 'Menjadi fauna identitas resmi Provinsi Bali.' },
  { word: 'PENYU HIJAU LAUT', category: 'HEWAN', level: 3, hint: 'Reptil laut penjelajah samudra bertelur di pantai', fact: 'Selalu kembali bertelur di pantai tempatnya menetas.' },

  // TOKOH
  { word: 'SOEKARNO', category: 'TOKOH', level: 1, hint: 'Presiden pertama dan proklamator Indonesia', fact: 'Dikenal luas di dunia sebagai orator ulung.' },
  { word: 'SUDIRMAN', category: 'TOKOH', level: 1, hint: 'Panglima besar TNI pertama bergerilya di tandu', fact: 'Simbol keteguhan perjuangan mempertahankan kemerdekaan.' },
  { word: 'HABIBIE', category: 'TOKOH', level: 1, hint: 'Presiden ketiga pakar pesawat terbang', fact: 'Dijuluki Bapak Teknologi Indonesia.' },
  { word: 'EINSTEIN', category: 'TOKOH', level: 1, hint: 'Fisikawan jenius penemu teori relativitas', fact: 'Persamaannya E = mc² mengubah fisika modern.' },
  { word: 'KARTINI', category: 'TOKOH', level: 1, hint: 'Pelopor pendidikan perempuan Nusantara', fact: 'Hari lahirnya diperingati tiap 21 April.' },
  { word: 'DIPONEGORO', category: 'TOKOH', level: 1, hint: 'Pangeran pemimpin Perang Jawa 1825', fact: 'Dikenal dengan jubah putih dan sorban khas.' },
  { word: 'PATTIMURA', category: 'TOKOH', level: 1, hint: 'Pahlawan nasional pemberani dari Maluku', fact: 'Nama aslinya adalah Thomas Matulessy.' },
  { word: 'NEWTON', category: 'TOKOH', level: 1, hint: 'Ilmuwan perumus hukum gravitasi dan gerak', fact: 'Konon terinspirasi dari peristiwa apel jatuh.' },
  { word: 'MOHAMMAD HATTA', category: 'TOKOH', level: 2, hint: 'Wakil Presiden pertama Bapak Koperasi', fact: 'Memproklamasikan kemerdekaan bersama Bung Karno.' },
  { word: 'DEWI SARTIKA', category: 'TOKOH', level: 2, hint: 'Pendiri Sakola Istri di Bandung Jawa Barat', fact: 'Diakui pahlawan nasional atas jasa pendidikannya.' },
  { word: 'LEONARDO DAVINCI', category: 'TOKOH', level: 2, hint: 'Pelukis Mona Lisa sekaligus penemu Renaisans', fact: 'Juga merancang sketsa awal helikopter.' },
  { word: 'CUT NYAK DIEN', category: 'TOKOH', level: 2, hint: 'Pahlawan perempuan tangguh dari Aceh', fact: 'Pantang menyerah memperjuangkan tanah kelahirannya.' },
  { word: 'MARIE CURIE', category: 'TOKOH', level: 2, hint: 'Ilmuwan perempuan peraih dua Hadiah Nobel', fact: 'Menemukan unsur polonium dan radium.' },
  { word: 'KI HAJAR DEWANTARA', category: 'TOKOH', level: 3, hint: 'Bapak Pendidikan Nasional Tut Wuri Handayani', fact: 'Tanggal lahirnya 2 Mei jadi Hari Pendidikan Nasional.' },
  { word: 'JENDERAL AHMAD YANI', category: 'TOKOH', level: 3, hint: 'Pahlawan revolusi militer Indonesia', fact: 'Namanya diabadikan jadi nama jalan dan bandara besar.' },
  { word: 'THOMAS ALVA EDISON', category: 'TOKOH', level: 3, hint: 'Penemu bola lampu pijar dari Amerika', fact: 'Mengantongi lebih dari seribu hak paten penemuan.' },

  // KOTA
  { word: 'JAKARTA', category: 'KOTA', level: 1, hint: 'Kota metropolitan dengan Monumen Nasional', fact: 'Kaya budaya Betawi dan kuliner kerak telor.' },
  { word: 'BANDUNG', category: 'KOTA', level: 1, hint: 'Dijuluki Kota Kembang berikon Gedung Sate', fact: 'Dikelilingi pegunungan sejuk Jawa Barat.' },
  { word: 'SURABAYA', category: 'KOTA', level: 1, hint: 'Dijuluki Kota Pahlawan di Jawa Timur', fact: 'Ikonnya patung ikan sura dan buaya.' },
  { word: 'YOGYAKARTA', category: 'KOTA', level: 1, hint: 'Kota pelajar dengan Jalan Malioboro', fact: 'Memiliki keraton bersejarah dan kuliner gudeg.' },
  { word: 'MAKASSAR', category: 'KOTA', level: 1, hint: 'Kota besar Sulawesi dengan Pantai Losari', fact: 'Terkenal kapal Pinisi dan coto hangat.' },
  { word: 'TOKYO', category: 'KOTA', level: 1, hint: 'Ibu kota negara Jepang yang super modern', fact: 'Salah satu metropolis teraman di dunia.' },
  { word: 'LONDON', category: 'KOTA', level: 1, hint: 'Ibu kota Inggris dengan menara jam Big Ben', fact: 'Dikenal dengan bus tingkat merah dan Sungai Thames.' },
  { word: 'PARIS', category: 'KOTA', level: 1, hint: 'Kota Cahaya tempat Museum Louvre berada', fact: 'Berdiri indah di tepian Sungai Seine.' },
  { word: 'BANDA ACEH', category: 'KOTA', level: 2, hint: 'Kota barat dengan Masjid Raya Baiturrahman', fact: 'Dijuluki Serambi Mekkah.' },
  { word: 'BUKIT TINGGI', category: 'KOTA', level: 2, hint: 'Kota sejuk Sumatra Barat ikon Jam Gadang', fact: 'Dikelilingi Ngarai Sianok yang memukau.' },
  { word: 'NEW YORK', category: 'KOTA', level: 2, hint: 'Dijuluki Big Apple dengan Central Park', fact: 'Menjadi markas besar Perserikatan Bangsa-Bangsa.' },
  { word: 'KUALA LUMPUR', category: 'KOTA', level: 2, hint: 'Ibu kota Malaysia dengan Menara Petronas', fact: 'Namanya berarti pertemuan sungai berlumpur.' },
  { word: 'LABUAN BAJO', category: 'KOTA', level: 2, hint: 'Gerbang wisata menuju Taman Nasional Komodo', fact: 'Terkenal dengan bukit matahari terbenamnya.' },
  { word: 'RIO DE JANEIRO', category: 'KOTA', level: 3, hint: 'Kota pesisir Brasil terkenal karnaval meriah', fact: 'Memiliki pantai indah Copacabana.' },
  { word: 'HO CHI MINH', category: 'KOTA', level: 3, hint: 'Kota terbesar di Vietnam bagian selatan', fact: 'Sebelumnya dikenal dengan nama historis Saigon.' },
  { word: 'KOTA BATU MALANG', category: 'KOTA', level: 3, hint: 'Kota wisata apel sejuk dataran tinggi Jawa Timur', fact: 'Dikelilingi pegunungan hijau dan taman edukasi.' },

  // ACARA TV
  { word: 'BOLANG', category: 'ACARA TV', level: 1, hint: 'Petualangan edukatif bocah dari berbagai daerah', fact: 'Singkatan dari Bocah Petualang.' },
  { word: 'SINETRON', category: 'ACARA TV', level: 1, hint: 'Drama berseri khas layar kaca Indonesia', fact: 'Singkatan dari sinema elektronik.' },
  { word: 'BERITA', category: 'ACARA TV', level: 1, hint: 'Tayangan informasi peristiwa terkini harian', fact: 'Menyajikan perkembangan nasional dan dunia.' },
  { word: 'KARTUN', category: 'ACARA TV', level: 1, hint: 'Acara animasi favorit anak akhir pekan', fact: 'Terdiri dari gambar gerak penuh warna.' },
  { word: 'DOKUMENTER', category: 'ACARA TV', level: 1, hint: 'Program faktual tentang alam, sejarah, atau sains', fact: 'Menggabungkan visual nyata dan narasi edukatif.' },
  { word: 'TALENTA', category: 'ACARA TV', level: 1, hint: 'Ajang pencarian bakat bernyanyi atau menari', fact: 'Melibatkan juri profesional dan suara penonton.' },
  { word: 'LAPOR PAK', category: 'ACARA TV', level: 2, hint: 'Program komedi berlatar ruang kantor polisi', fact: 'Terkenal dengan dialog spontan jenaka.' },
  { word: 'MASTER CHEF', category: 'ACARA TV', level: 2, hint: 'Kompetisi memasak paling bergengsi di televisi', fact: 'Peserta ditantang meracik hidangan dengan batas waktu.' },
  { word: 'KICK ANDY', category: 'ACARA TV', level: 2, hint: 'Bincang inspiratif dengan tokoh berdedikasi', fact: 'Mengangkat banyak kisah kemanusiaan menyentuh.' },
  { word: 'JEJAK PETUALANG', category: 'ACARA TV', level: 2, hint: 'Eksplorasi alam dan tradisi pelosok Indonesia', fact: 'Memperkenalkan keragaman suku Nusantara.' },
  { word: 'KELUARGA CEMARA', category: 'ACARA TV', level: 2, hint: 'Serial klasik hangat tentang kebersamaan keluarga', fact: 'Harta paling berharga adalah keluarga.' },
  { word: 'SI UNYIL', category: 'ACARA TV', level: 2, hint: 'Serial boneka legendaris Pak Raden dan kawan', fact: 'Pernah populer sebagai tayangan edukasi sains.' },
  { word: 'DUNIA DALAM BERITA', category: 'ACARA TV', level: 3, hint: 'Program berita malam ikonik di TVRI', fact: 'Tayangan wajib kabar dunia selama puluhan tahun.' },
  { word: 'SI BOLANG PETUALANG', category: 'ACARA TV', level: 3, hint: 'Petualangan anak desa mengenal alam sekitar', fact: 'Berpindah provinsi di setiap episodenya.' },
  { word: 'ON THE SPOT', category: 'ACARA TV', level: 3, hint: 'Kompilasi daftar fakta unik dari seluruh dunia', fact: 'Sering merangkum tujuh hal menarik per topik.' },
  { word: 'MY TRIP ADVENTURE', category: 'ACARA TV', level: 3, hint: 'Program wisata menjelajahi pantai dan gunung', fact: 'Turut mempopulerkan destinasi alam tersembunyi.' },

  // FILM
  { word: 'AVATAR', category: 'FILM', level: 1, hint: 'Film fiksi ilmiah di planet Pandora biru', fact: 'Salah satu film berpendapatan terbesar sepanjang masa.' },
  { word: 'TITANIC', category: 'FILM', level: 1, hint: 'Kisah kapal pesiar besar yang menabrak es', fact: 'Meraih 11 piala Oscar pada tahun 1998.' },
  { word: 'FROZEN', category: 'FILM', level: 1, hint: 'Animasi dua saudara Anna dan Elsa berkekuatan es', fact: 'Lagu utamanya mendunia di berbagai bahasa.' },
  { word: 'INTERSTELLAR', category: 'FILM', level: 1, hint: 'Petualangan luar angkasa menembus lubang cacing', fact: 'Melibatkan konsultasi fisikawan teoretis sungguhan.' },
  { word: 'DILAN', category: 'FILM', level: 1, hint: 'Kisah remaja berlatar Bandung era 1990-an', fact: 'Diadaptasi dari novel populer Pidi Baiq.' },
  { word: 'ALADDIN', category: 'FILM', level: 1, hint: 'Kisah lampu ajaib dan jin biru di Agrabah', fact: 'Ikonik dengan adegan karpet terbang.' },
  { word: 'GLADIATOR', category: 'FILM', level: 1, hint: 'Film epik arena Colosseum Romawi kuno', fact: 'Menceritakan keberanian menegakkan keadilan.' },
  { word: 'SHREK', category: 'FILM', level: 1, hint: 'Animasi ogre hijau ramah bersama keledai jenaka', fact: 'Meraih Oscar Film Animasi Terbaik pertama.' },
  { word: 'LASKAR PELANGI', category: 'FILM', level: 2, hint: 'Perjuangan sepuluh anak sekolah di Belitung', fact: 'Menginspirasi jutaan penonton agar berani bermimpi.' },
  { word: 'TOY STORY', category: 'FILM', level: 2, hint: 'Mainan Woody dan Buzz hidup saat manusia pergi', fact: 'Film animasi komputer penuh pertama di dunia.' },
  { word: 'FINDING NEMO', category: 'FILM', level: 2, hint: 'Ayah ikan badut mencari anaknya melintasi laut', fact: 'Menampilkan keindahan terumbu karang Australia.' },
  { word: 'JURASSIC PARK', category: 'FILM', level: 2, hint: 'Taman pulau penuh dinosaurus rekayasa sains', fact: 'Memukau dunia dengan efek visual realistis 1993.' },
  { word: 'SANG PEMIMPI', category: 'FILM', level: 2, hint: 'Sekuel kisah Ikal dan Arai mengejar beasiswa', fact: 'Mengangkat pesan kerja keras dan persahabatan.' },
  { word: 'NEGERI LIMA MENARA', category: 'FILM', level: 3, hint: 'Kisah santri dengan mantra man jadda wajada', fact: 'Diadaptasi dari novel laris Ahmad Fuadi.' },
  { word: 'THE LION KING', category: 'FILM', level: 3, hint: 'Kisah Simba pangeran singa di sabana', fact: 'Animasi musikal yang dicintai lintas generasi.' },
  { word: 'KUNGFU PANDA EMPAT', category: 'FILM', level: 3, hint: 'Petualangan Po sang pendekar naga', fact: 'Memadukan humor hangat dan kebijaksanaan.' },
  { word: 'HABIBIE DAN AINUN', category: 'FILM', level: 3, hint: 'Kisah cinta dan pengabdian Presiden ketiga RI', fact: 'Menyentuh hati jutaan penonton di bioskop.' },

  // OLAHRAGA
  { word: 'BADMINTON', category: 'OLAHRAGA', level: 1, hint: 'Olahraga raket dan kok kebanggaan Indonesia', fact: 'Indonesia berulang kali meraih emas Olimpiade.' },
  { word: 'RENANG', category: 'OLAHRAGA', level: 1, hint: 'Olahraga air gaya bebas, dada, punggung, kupu-kupu', fact: 'Melatih hampir seluruh otot tubuh.' },
  { word: 'BASKET', category: 'OLAHRAGA', level: 1, hint: 'Memasukkan bola oranye ke ring tinggi', fact: 'Diciptakan James Naismith pada 1891.' },
  { word: 'PANAHAN', category: 'OLAHRAGA', level: 1, hint: 'Membidik sasaran memakai busur dan panah', fact: 'Melatih fokus, ketenangan napas, dan postur.' },
  { word: 'CATUR', category: 'OLAHRAGA', level: 1, hint: 'Strategi di atas papan 64 kotak hitam putih', fact: 'Diakui sebagai olahraga otak internasional.' },
  { word: 'ATLETIK', category: 'OLAHRAGA', level: 1, hint: 'Induk olahraga lari, lompat, dan lempar', fact: 'Dipertandingkan sejak Olimpiade kuno.' },
  { word: 'VOLI', category: 'OLAHRAGA', level: 1, hint: 'Memukul bola melewati net enam pemain per tim', fact: 'Diciptakan tahun 1895 sebagai permainan minim benturan.' },
  { word: 'TENIS', category: 'OLAHRAGA', level: 1, hint: 'Memukul bola kuning melewati net lapangan', fact: 'Memiliki skor unik 15, 30, 40, dan deuce.' },
  { word: 'FUTSAL', category: 'OLAHRAGA', level: 1, hint: 'Sepak bola dalam ruangan lima pemain per tim', fact: 'Bola yang dipakai lebih kecil dan rendah pantulan.' },
  { word: 'SEPAK BOLA', category: 'OLAHRAGA', level: 2, hint: 'Olahraga paling populer 11 pemain per tim', fact: 'Dimainkan dua babak masing-masing 45 menit.' },
  { word: 'PENCAK SILAT', category: 'OLAHRAGA', level: 2, hint: 'Seni bela diri tradisional warisan Indonesia', fact: 'Diakui UNESCO sebagai Warisan Budaya Takbenda.' },
  { word: 'BULU TANGKIS', category: 'OLAHRAGA', level: 2, hint: 'Nama Indonesia untuk cabang badminton', fact: 'Pukulan smash bisa melesat melebihi 400 km/jam.' },
  { word: 'TENIS MEJA', category: 'OLAHRAGA', level: 2, hint: 'Dikenal pula sebagai pingpong berbet kecil', fact: 'Menuntut refleks tangan dan fokus mata cepat.' },
  { word: 'ANGKAT BESI', category: 'OLAHRAGA', level: 2, hint: 'Lomba kekuatan angkatan snatch dan clean jerk', fact: 'Atlet Indonesia sering meraih medali Olimpiade.' },
  { word: 'LARI JARAK JAUH', category: 'OLAHRAGA', level: 3, hint: 'Nomor lari menguji daya tahan tubuh tinggi', fact: 'Termasuk 5.000 meter, 10.000 meter, dan maraton.' },
  { word: 'SENAM LANTAI RITMIK', category: 'OLAHRAGA', level: 3, hint: 'Gerakan kelenturan matras selaras irama', fact: 'Melatih keseimbangan dan koordinasi tubuh.' },
  { word: 'BOLA VOLI PANTAI', category: 'OLAHRAGA', level: 3, hint: 'Voli seru dua lawan dua di atas pasir', fact: 'Resmi jadi cabang Olimpiade sejak 1996.' },

  // MAKANAN
  { word: 'RENDANG', category: 'MAKANAN', level: 1, hint: 'Olahan daging rempah santan Minangkabau', fact: 'Berulang kali diakui hidangan terlezat di dunia.' },
  { word: 'GUDEG', category: 'MAKANAN', level: 1, hint: 'Nangka muda manis gurih khas Yogyakarta', fact: 'Dimasak perlahan berjam-jam dengan gula aren.' },
  { word: 'PEMPEK', category: 'MAKANAN', level: 1, hint: 'Olahan ikan dan sagu Palembang bercuko', fact: 'Varian populernya kapal selam dan lenjer.' },
  { word: 'RAWON', category: 'MAKANAN', level: 1, hint: 'Sup daging berkuah hitam khas Jawa Timur', fact: 'Warna hitam alaminya berasal dari rempah kluwek.' },
  { word: 'MARTABAK', category: 'MAKANAN', level: 1, hint: 'Camilan malam populer versi manis dan telur', fact: 'Di banyak daerah disebut terang bulan.' },
  { word: 'PIZZA', category: 'MAKANAN', level: 1, hint: 'Roti pipih panggang keju tomat dari Italia', fact: 'Pizza Margherita memakai warna bendera Italia.' },
  { word: 'SUSHI', category: 'MAKANAN', level: 1, hint: 'Nasi cuka gulung nori khas Jepang', fact: 'Biasanya disantap bersama sedikit wasabi.' },
  { word: 'BAKWAN', category: 'MAKANAN', level: 1, hint: 'Gorengan sayur renyah teman minum teh', fact: 'Dikenal pula bala-bala atau ote-ote.' },
  { word: 'NASI GORENG', category: 'MAKANAN', level: 2, hint: 'Menu ikonik dengan kecap manis dan bawang', fact: 'Sangat digemari wisatawan mancanegara.' },
  { word: 'SATE PADANG', category: 'MAKANAN', level: 2, hint: 'Sate daging berkuah kuning kental pedas', fact: 'Disajikan hangat bersama ketupat dan bawang goreng.' },
  { word: 'GADO GADO', category: 'MAKANAN', level: 2, hint: 'Salad sayuran rebus bersiram bumbu kacang', fact: 'Kaya serat serta protein nabati sehat.' },
  { word: 'SOTO BETAWI', category: 'MAKANAN', level: 2, hint: 'Soto daging kuah santan susu dari Jakarta', fact: 'Ditambah emping melinjo dan acar segar.' },
  { word: 'KERAK TELOR', category: 'MAKANAN', level: 2, hint: 'Ketan dan telur bebek panggang khas Betawi', fact: 'Dimasak terbalik di atas bara api arang.' },
  { word: 'AYAM BETUTU BALI', category: 'MAKANAN', level: 3, hint: 'Ayam utuh berempah base genep Bali', fact: 'Dimasak lama hingga bumbu meresap sempurna.' },
  { word: 'BUBUR MANADO SEHAT', category: 'MAKANAN', level: 3, hint: 'Bubur labu kuning dan sayuran segar', fact: 'Juga dikenal dengan nama Tinutuan.' },
  { word: 'ES PISANG IJO', category: 'MAKANAN', level: 3, hint: 'Pisang balut adonan hijau khas Makassar', fact: 'Disajikan dengan bubur sumsum dan sirup merah.' },

  // PROFESI
  { word: 'ARSITEK', category: 'PROFESI', level: 1, hint: 'Perancang bentuk bangunan dan tata ruang', fact: 'Memadukan seni desain dan kekuatan teknik.' },
  { word: 'ASTRONOT', category: 'PROFESI', level: 1, hint: 'Penjelajah terlatih di luar angkasa', fact: 'Berlatih di bawah air untuk simulasi tanpa gravitasi.' },
  { word: 'DOKTER', category: 'PROFESI', level: 1, hint: 'Tenaga medis pemeriksa dan pengobat pasien', fact: 'Mengucapkan sumpah profesi mengutamakan kemanusiaan.' },
  { word: 'GURU', category: 'PROFESI', level: 1, hint: 'Pahlawan tanpa tanda jasa di ruang kelas', fact: 'Membimbing generasi muda menguasai ilmu dan akhlak.' },
  { word: 'PILOT', category: 'PROFESI', level: 1, hint: 'Pengemudi pesawat terbang di angkasa', fact: 'Selalu menjalankan daftar cek keselamatan sebelum terbang.' },
  { word: 'APOTEKER', category: 'PROFESI', level: 1, hint: 'Ahli peracikan dan dosis obat yang aman', fact: 'Memastikan pasien paham aturan pakai obat.' },
  { word: 'NAHKODA', category: 'PROFESI', level: 1, hint: 'Pemimpin tertinggi di atas kapal laut', fact: 'Bertanggung jawab atas navigasi dan seluruh awak.' },
  { word: 'PROGRAMMER', category: 'PROFESI', level: 1, hint: 'Pembuat aplikasi dengan kode komputer', fact: 'Membangun perangkat lunak mulai gim hingga perbankan.' },
  { word: 'PEMADAM KEBAKARAN', category: 'PROFESI', level: 2, hint: 'Penolong saat terjadi api atau darurat', fact: 'Juga membantu berbagai penyelamatan warga dan satwa.' },
  { word: 'DESAINER GRAFIS', category: 'PROFESI', level: 2, hint: 'Pencipta karya visual poster dan logo', fact: 'Mengolah warna, tipografi, dan tata letak.' },
  { word: 'DOKTER GIGI', category: 'PROFESI', level: 2, hint: 'Spesialis kesehatan gigi dan rongga mulut', fact: 'Menyarankan periksa rutin minimal dua kali setahun.' },
  { word: 'PENULIS BUKU', category: 'PROFESI', level: 2, hint: 'Pencipta kisah fiksi atau buku ilmu', fact: 'Memulai karya dari riset dan imajinasi teliti.' },
  { word: 'JURU MASAK', category: 'PROFESI', level: 2, hint: 'Koki profesional pengolah aneka hidangan', fact: 'Menjaga cita rasa sekaligus kebersihan dapur.' },
  { word: 'PENGATUR LALU LINTAS', category: 'PROFESI', level: 3, hint: 'Petugas penertib arus kendaraan di jalan', fact: 'Menggunakan peluit dan isyarat tangan tegas.' },
  { word: 'DOKTER HEWAN KLINIK', category: 'PROFESI', level: 3, hint: 'Tenaga medis penyayang perawat satwa sakit', fact: 'Menangani kucing hingga satwa liar langka.' },
  { word: 'TEKNISI ENERGI SURYA', category: 'PROFESI', level: 3, hint: 'Pemasang panel listrik tenaga matahari', fact: 'Profesi penting bagi energi bersih masa depan.' },
];

function cleanEntries(list: WordEntry[]): WordEntry[] {
  const seen = new Set<string>();
  const out: WordEntry[] = [];

  for (const entry of list) {
    if (!entry.fact || !entry.hint || entry.hint.startsWith('Typo') || entry.hint.startsWith('Replace') || entry.hint.startsWith('Skip')) {
      continue;
    }
    const normalized = entry.word
      .toUpperCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^A-Z\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!normalized) continue;
    const words = normalized.split(' ').filter(Boolean);
    if (words.length !== entry.level) continue;
    if (seen.has(normalized)) continue;

    seen.add(normalized);
    out.push({
      ...entry,
      word: normalized,
      source: entry.source ?? 'builtin',
    });
  }
  return out;
}

export const BUILTIN_WORD_BANK: WordEntry[] = cleanEntries([
  ...CORE_WORDS,
  ...EXPANDED_BONUS_WORDS,
  ...NEW_CATEGORY_WORDS,
]);

// Returns combined database: built-in + live internet words saved in localStorage
export function getCombinedWordBank(extraOnlineWords?: WordEntry[]): WordEntry[] {
  const online = extraOnlineWords ?? loadOnlineWords();
  return cleanEntries([...online, ...BUILTIN_WORD_BANK]);
}

export function getWordsForPool(
  category: CategoryId,
  level: DifficultyLevel,
  extraOnlineWords?: WordEntry[]
): WordEntry[] {
  const bank = getCombinedWordBank(extraOnlineWords);
  return bank.filter((w) => {
    const matchLevel = w.level === level;
    const matchCat = category === 'CAMPURAN' ? true : w.category === category;
    return matchLevel && matchCat;
  });
}

// Always-random anti-repeat picker combining session set + persistent history
export function pickRandomWord(
  category: CategoryId,
  level: DifficultyLevel,
  sessionUsedWords: Set<string>,
  extraOnlineWords?: WordEntry[]
): WordEntry {
  const pool = getWordsForPool(category, level, extraOnlineWords);
  const persistentUsed = new Set(loadUsedHistory());

  // 1. Prefer words never seen in this session AND not recently played
  const freshest = pool.filter(
    (w) => !sessionUsedWords.has(w.word) && !persistentUsed.has(w.word)
  );
  // 2. Next prefer words not yet used in this session
  const unusedSession = pool.filter((w) => !sessionUsedWords.has(w.word));

  const source = freshest.length > 0 ? freshest : unusedSession.length > 0 ? unusedSession : pool;

  if (source.length === 0) {
    const allInCat = getCombinedWordBank(extraOnlineWords).filter((w) =>
      category === 'CAMPURAN' ? true : w.category === category
    );
    return allInCat[Math.floor(Math.random() * allInCat.length)];
  }
  return source[Math.floor(Math.random() * source.length)];
}

export function getCategoryCounts(
  category: CategoryId,
  extraOnlineWords?: WordEntry[]
): {
  total: number;
  onlineCount: number;
  byLevel: Record<DifficultyLevel, number>;
  onlineByLevel: Record<DifficultyLevel, number>;
} {
  const bank = getCombinedWordBank(extraOnlineWords);
  const filtered = bank.filter((w) => (category === 'CAMPURAN' ? true : w.category === category));
  return {
    total: filtered.length,
    onlineCount: filtered.filter((w) => w.source === 'online').length,
    byLevel: {
      1: filtered.filter((w) => w.level === 1).length,
      2: filtered.filter((w) => w.level === 2).length,
      3: filtered.filter((w) => w.level === 3).length,
    },
    onlineByLevel: {
      1: filtered.filter((w) => w.level === 1 && w.source === 'online').length,
      2: filtered.filter((w) => w.level === 2 && w.source === 'online').length,
      3: filtered.filter((w) => w.level === 3 && w.source === 'online').length,
    },
  };
}

export function getAllBaseCategoryIds(): BaseCategoryId[] {
  return CATEGORIES.filter((c) => c.id !== 'CAMPURAN').map((c) => c.id as BaseCategoryId);
}

// Client call to our server-side internet word fetcher (/api/words/fetch)
export async function fetchFreshWordsFromInternet(params: {
  category: CategoryId;
  level: DifficultyLevel;
  count?: number;
  excludeWords?: string[];
}): Promise<{
  words: WordEntry[];
  provider: string;
  fetchedAt: string;
  sources: Array<{ url: string; title?: string }>;
}> {
  const response = await fetch('/api/words/fetch', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      category: params.category,
      level: params.level,
      count: params.count ?? 25,
      excludeWords: params.excludeWords ?? [],
    }),
  });

  if (!response.ok) {
    const errBody = (await response.json().catch(() => ({}))) as { error?: string };
    throw new Error(errBody.error || 'Gagal mengambil kata baru dari internet.');
  }

  const data = (await response.json()) as {
    words?: WordEntry[];
    provider?: string;
    fetchedAt?: string;
    sources?: Array<{ url: string; title?: string }>;
  };

  const addedAt = data.fetchedAt ?? new Date().toISOString();
  const normalizedWords = cleanEntries(
    (data.words ?? []).map((w) => ({
      ...w,
      source: 'online' as const,
      addedAt,
    }))
  );

  return {
    words: normalizedWords,
    provider: data.provider ?? 'internet-live',
    fetchedAt: addedAt,
    sources: data.sources ?? [],
  };
}
