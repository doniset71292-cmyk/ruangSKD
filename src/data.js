const twkRows = [
  ["Rumusan Pancasila yang sah dan resmi tercantum dalam ...", ["Pidato 1 Juni 1945", "Piagam Jakarta", "Pembukaan UUD 1945 alinea keempat", "Dekret Presiden 5 Juli 1959", "Batang tubuh UUD 1945"], 2],
  ["Sila ketiga Pancasila terutama menegaskan pentingnya ...", ["Keseragaman budaya", "Persatuan di tengah keberagaman", "Kekuasaan pemerintah pusat", "Kebebasan tanpa batas", "Kepentingan golongan"], 1],
  ["Makna semboyan Bhinneka Tunggal Ika adalah ...", ["Berbeda-beda tetapi tetap satu", "Bersatu kita teguh dalam satu budaya", "Keberagaman harus diseragamkan", "Kepentingan daerah di atas negara", "Satu bangsa dengan satu keyakinan"], 0],
  ["Bentuk negara Indonesia menurut Pasal 1 ayat (1) UUD 1945 adalah ...", ["Federasi", "Monarki konstitusional", "Kesatuan berbentuk republik", "Konfederasi", "Negara serikat berbentuk republik"], 2],
  ["Lembaga yang berwenang mengubah dan menetapkan UUD adalah ...", ["DPR", "Presiden", "Mahkamah Konstitusi", "MPR", "DPD"], 3],
  ["Kedaulatan berada di tangan rakyat dan dilaksanakan menurut ...", ["Keputusan presiden", "Undang-undang biasa", "Peraturan pemerintah", "Ketetapan DPR", "Undang-Undang Dasar"], 4],
  ["Pernyataan bahwa Indonesia adalah negara hukum terdapat dalam ...", ["Pasal 1 ayat (3) UUD 1945", "Pasal 2 ayat (1) UUD 1945", "Pembukaan alinea pertama", "Pasal 27 ayat (2) UUD 1945", "Pasal 30 ayat (1) UUD 1945"], 0],
  ["Hak dan kewajiban warga negara dalam upaya pembelaan negara ditegaskan dalam ...", ["Pasal 26 ayat (1)", "Pasal 27 ayat (3)", "Pasal 28A", "Pasal 29 ayat (2)", "Pasal 31 ayat (1)"], 1],
  ["Sikap yang paling mencerminkan sila pertama dalam lingkungan kerja yang majemuk adalah ...", ["Meminta rekan mengikuti keyakinan kita", "Menghindari semua rekan yang berbeda", "Menghormati rekan menjalankan ibadahnya", "Membatasi pelayanan berdasarkan agama", "Mendahulukan kelompok sendiri"], 2],
  ["Contoh penerapan sila kedua Pancasila adalah ...", ["Mengutamakan musyawarah", "Menjaga persatuan wilayah", "Bersikap adil dan menghargai martabat sesama", "Membagi hasil secara sama tanpa pertimbangan", "Mendahulukan kepentingan pribadi"], 2],
  ["Musyawarah untuk mencapai mufakat merupakan pengamalan sila ...", ["Pertama", "Kedua", "Ketiga", "Keempat", "Kelima"], 3],
  ["Sikap yang sesuai dengan sila kelima Pancasila yaitu ...", ["Memberi kesempatan hanya kepada kerabat", "Menghargai hak orang lain dan bersikap adil", "Memaksakan hasil rapat", "Mengutamakan kepentingan pribadi", "Menolak perubahan sosial"], 1],
  ["UUD 1945 telah mengalami perubahan sebanyak ...", ["Dua kali", "Tiga kali", "Empat kali", "Lima kali", "Enam kali"], 2],
  ["Perubahan UUD 1945 dilakukan pada rentang tahun ...", ["1997–1999", "1998–2000", "1999–2002", "2000–2004", "2001–2003"], 2],
  ["Lembaga yang memegang kekuasaan membentuk undang-undang adalah ...", ["DPR", "DPD", "MPR", "BPK", "MA"], 0],
  ["Salah satu kewenangan Mahkamah Konstitusi adalah ...", ["Menguji undang-undang terhadap UUD", "Menyusun APBN", "Mengangkat menteri", "Mengaudit keuangan negara", "Membentuk undang-undang bersama presiden"], 0],
  ["Tugas utama Badan Pemeriksa Keuangan adalah ...", ["Mengadili sengketa hasil pemilu", "Memeriksa pengelolaan dan tanggung jawab keuangan negara", "Mengangkat duta besar", "Menetapkan kebijakan moneter", "Menguji peraturan daerah"], 1],
  ["Lambang negara Garuda Pancasila diatur dalam UUD 1945 Pasal ...", ["35", "36", "36A", "36B", "37"], 2],
  ["Bahasa negara Indonesia adalah ...", ["Bahasa Melayu", "Bahasa Indonesia", "Bahasa daerah terbanyak", "Bahasa persatuan nusantara", "Bahasa resmi pemerintahan"], 1],
  ["Lagu kebangsaan Indonesia adalah ...", ["Bagimu Negeri", "Garuda Pancasila", "Indonesia Pusaka", "Indonesia Raya", "Hari Merdeka"], 3],
  ["Bendera negara Indonesia adalah Sang Merah Putih berdasarkan ...", ["Pasal 33 UUD 1945", "Pasal 34 UUD 1945", "Pasal 35 UUD 1945", "Pasal 36 UUD 1945", "Pasal 36A UUD 1945"], 2],
  ["Tujuan nasional Indonesia tercantum dalam Pembukaan UUD 1945 alinea ...", ["Pertama", "Kedua", "Ketiga", "Keempat", "Kelima"], 3],
  ["Sikap bela negara yang dapat dilakukan ASN dalam tugas sehari-hari adalah ...", ["Mengutamakan kepentingan pribadi", "Bekerja profesional dan menjaga integritas pelayanan", "Menolak semua kritik", "Menyebarkan informasi yang belum terverifikasi", "Menghindari tanggung jawab"], 1],
  ["Nasionalisme yang sehat ditunjukkan dengan ...", ["Merendahkan bangsa lain", "Menolak budaya daerah", "Mencintai bangsa dan menghormati bangsa lain", "Mengutamakan kelompok sendiri", "Membatasi kerja sama antarbangsa"], 2],
  ["Wawasan Nusantara memandang wilayah Indonesia sebagai ...", ["Kumpulan daerah yang berdiri sendiri", "Satu kesatuan politik, ekonomi, sosial budaya, serta pertahanan keamanan", "Wilayah yang hanya berpusat pada pulau besar", "Kawasan ekonomi tanpa batas negara", "Wilayah budaya yang terpisah dari laut"], 1],
  ["Otonomi daerah dalam NKRI dilaksanakan dengan tetap memperhatikan ...", ["Kedaulatan negara kesatuan", "Kebebasan daerah membentuk negara", "Penghapusan pemerintah pusat", "Kepentingan partai politik", "Pemisahan wilayah perbatasan"], 0],
  ["Sikap yang tepat saat menerima informasi provokatif tentang kelompok lain adalah ...", ["Langsung membagikannya", "Memeriksa kebenaran sumber dan tidak menyebarkan hoaks", "Menambahkan komentar yang memancing emosi", "Menganggapnya benar karena viral", "Mengirimkannya hanya ke grup keluarga"], 1],
  ["Contoh ancaman nonmiliter terhadap persatuan bangsa adalah ...", ["Bencana alam", "Disinformasi yang memecah belah masyarakat", "Perubahan musim", "Pertukaran pelajar", "Kerja sama kebudayaan"], 1],
  ["Dalam pelayanan publik, sikap yang mencerminkan integritas adalah ...", ["Menerima hadiah agar urusan cepat selesai", "Mendahulukan pemohon yang dikenal", "Menolak gratifikasi dan melayani sesuai prosedur", "Membocorkan data pemohon", "Mengabaikan antrean resmi"], 2],
  ["Komitmen para pendiri bangsa dalam merumuskan dasar negara mengajarkan pentingnya ...", ["Mengutamakan kepentingan kelompok", "Mencari titik temu demi kepentingan bangsa", "Menunda keputusan bersama", "Menyeragamkan semua pandangan", "Menghindari dialog"], 1],
];

const tiuRows = [
  ["Sinonim kata 'akurat' adalah ...", ["Tepat", "Cepat", "Luas", "Rumit", "Lambat"], 0],
  ["Antonim kata 'konvergen' adalah ...", ["Terpusat", "Menyatu", "Memusat", "Divergen", "Sejalan"], 3],
  ["Sinonim kata 'apatis' adalah ...", ["Peduli", "Acuh tak acuh", "Bersemangat", "Bijaksana", "Cermat"], 1],
  ["Antonim kata 'sporadis' adalah ...", ["Jarang", "Sesekali", "Teratur", "Terpencar", "Tidak menentu"], 2],
  ["Sinonim kata 'kredibel' adalah ...", ["Dapat dipercaya", "Diragukan", "Sementara", "Tertutup", "Berlebihan"], 0],
  ["Buku : dibaca = makanan : ...", ["Dibeli", "Dimasak", "Disimpan", "Dimakan", "Dijual"], 3],
  ["Dokter : pasien = guru : ...", ["Sekolah", "Pelajaran", "Murid", "Kelas", "Buku"], 2],
  ["Kompas : arah = termometer : ...", ["Suhu", "Cuaca", "Waktu", "Jarak", "Tekanan"], 0],
  ["Padi : beras = gandum : ...", ["Roti", "Tepung", "Sawah", "Bubur", "Biji"], 1],
  ["Semua arsip digital tersimpan di server. Sebagian dokumen adalah arsip digital. Simpulan yang tepat adalah ...", ["Semua dokumen tersimpan di server", "Sebagian dokumen tersimpan di server", "Tidak ada dokumen di server", "Semua server menyimpan dokumen", "Sebagian arsip bukan dokumen"], 1],
  ["Semua peserta yang lulus administrasi mengikuti tes. Rina tidak mengikuti tes. Simpulan logisnya ...", ["Rina lulus administrasi", "Rina tidak lulus administrasi", "Rina tidak terdaftar", "Rina mengikuti tes lain", "Tidak dapat disimpulkan"], 1],
  ["Jika berkas lengkap, permohonan diproses. Permohonan tidak diproses. Simpulan berdasarkan implikasi tersebut ...", ["Berkas lengkap", "Berkas tidak lengkap", "Permohonan disetujui", "Sistem sedang sibuk", "Tidak ada simpulan yang mungkin"], 1],
  ["Semua pegawai teladan disiplin. Sebagian pegawai disiplin mengikuti pelatihan. Simpulan yang pasti benar adalah ...", ["Semua pegawai mengikuti pelatihan", "Sebagian peserta pelatihan pegawai teladan", "Semua pegawai teladan mengikuti pelatihan", "Semua pegawai teladan disiplin", "Tidak ada pegawai disiplin"], 3],
  ["Urutan angka berikut: 3, 7, 11, 15, ...", ["17", "18", "19", "20", "21"], 2],
  ["Urutan angka berikut: 2, 6, 18, 54, ...", ["108", "126", "144", "162", "216"], 3],
  ["Urutan angka berikut: 1, 4, 9, 16, 25, ...", ["30", "32", "35", "36", "49"], 3],
  ["Urutan angka berikut: 64, 32, 16, 8, ...", ["2", "3", "4", "5", "6"], 2],
  ["Urutan huruf berikut: A, C, F, J, O, ...", ["S", "T", "U", "V", "W"], 2],
  ["Urutan angka berikut: 5, 8, 14, 23, 35, ...", ["47", "48", "50", "52", "54"], 2],
  ["Jika 4x + 7 = 31, nilai x adalah ...", ["4", "5", "6", "7", "8"], 2],
  ["Harga 3 buku Rp45.000. Dengan harga satuan yang sama, harga 7 buku adalah ...", ["Rp90.000", "Rp95.000", "Rp100.000", "Rp105.000", "Rp110.000"], 3],
  ["Sebuah pekerjaan selesai dalam 12 hari oleh 6 orang. Dengan kemampuan sama, 8 orang menyelesaikannya dalam ...", ["8 hari", "9 hari", "10 hari", "12 hari", "16 hari"], 1],
  ["Nilai 20% dari 350 adalah ...", ["60", "65", "70", "75", "80"], 2],
  ["Rata-rata dari 68, 72, 76, dan 84 adalah ...", ["72", "74", "75", "76", "78"], 2],
  ["Perbandingan jumlah buku Ani dan Budi adalah 3 : 5. Jika jumlahnya 64, jumlah buku Budi adalah ...", ["24", "32", "36", "40", "48"], 3],
  ["Sebuah kendaraan menempuh 180 km dalam 3 jam. Kecepatan rata-ratanya adalah ...", ["50 km/jam", "55 km/jam", "60 km/jam", "65 km/jam", "70 km/jam"], 2],
  ["Harga barang Rp240.000 mendapat diskon 15%. Harga setelah diskon adalah ...", ["Rp196.000", "Rp200.000", "Rp204.000", "Rp208.000", "Rp216.000"], 2],
  ["Jika 2/3 dari suatu bilangan adalah 48, bilangan tersebut adalah ...", ["64", "68", "72", "76", "80"], 2],
  ["Sebuah persegi panjang memiliki panjang 12 cm dan lebar 7 cm. Luasnya adalah ...", ["38 cm²", "72 cm²", "84 cm²", "96 cm²", "168 cm²"], 2],
  ["Usia ayah tiga kali usia anak. Jika jumlah usia mereka 48 tahun, usia anak adalah ...", ["10 tahun", "12 tahun", "14 tahun", "16 tahun", "18 tahun"], 1],
  ["Lima mesin menghasilkan 200 unit dalam 4 jam. Dengan laju yang sama, 2 mesin dalam 5 jam menghasilkan ...", ["80 unit", "90 unit", "100 unit", "110 unit", "120 unit"], 2],
  ["Dari 40 peserta, 25 menyukai matematika dan 18 menyukai bahasa. Jika 10 menyukai keduanya, yang menyukai setidaknya satu adalah ...", ["30 orang", "31 orang", "32 orang", "33 orang", "35 orang"], 3],
  ["Urutan angka berikut: 81, 27, 9, 3, ...", ["0", "1", "2", "6", "9"], 1],
  ["Sebuah rapat dimulai pukul 09.35 dan berlangsung selama 1 jam 45 menit. Rapat berakhir pukul ...", ["11.10", "11.15", "11.20", "11.25", "11.30"], 2],
  ["Jika hari ini Rabu, 100 hari lagi adalah hari ...", ["Kamis", "Jumat", "Sabtu", "Minggu", "Senin"], 1],
];

const tkpSets = {
  pelayanan: [
    "Saya mendengarkan kebutuhan warga dengan saksama, menjelaskan solusi sesuai aturan, lalu memastikan ia memahami langkah berikutnya.",
    "Saya berkoordinasi dengan rekan yang berwenang dan tetap memberi warga informasi yang jelas tentang prosesnya.",
    "Saya membantu sebatas tugas saya dan menyarankan warga bertanya kembali bila masih ada kendala.",
    "Saya meminta warga menunggu sampai ada arahan berikutnya tanpa memberi penjelasan lebih lanjut.",
    "Saya mengalihkan warga kepada orang lain agar pekerjaan saya tidak bertambah.",
  ],
  integritas: [
    "Saya menolak dengan sopan, menjelaskan aturan yang berlaku, dan melaporkan tawaran tersebut melalui saluran resmi.",
    "Saya menolak tawaran itu dan mengingatkan pihak terkait agar proses berjalan sesuai ketentuan.",
    "Saya menolak, tetapi memilih tidak membahasnya lagi agar suasana tetap nyaman.",
    "Saya mempertimbangkan tawaran tersebut selama tidak diketahui orang lain.",
    "Saya menerima karena menganggapnya sebagai kebiasaan yang wajar.",
  ],
  teamwork: [
    "Saya mengajak tim menyamakan tujuan, membagi peran secara adil, dan menindaklanjuti kesepakatan bersama.",
    "Saya menyampaikan usulan secara terbuka dan mencari cara agar pekerjaan tim tetap berjalan.",
    "Saya menyelesaikan bagian tugas sendiri dan menyesuaikan diri dengan keputusan tim.",
    "Saya menunggu rekan lain menentukan langkah sebelum ikut terlibat.",
    "Saya menghindari kerja sama dan hanya berfokus pada kepentingan pribadi.",
  ],
  adaptasi: [
    "Saya mempelajari perubahan, mencoba menerapkannya, dan berbagi pemahaman agar tim dapat beradaptasi.",
    "Saya meminta penjelasan atau pelatihan, lalu mulai menggunakan cara kerja yang baru.",
    "Saya mengikuti perubahan setelah mendapat arahan yang jelas.",
    "Saya tetap memakai cara lama sampai diwajibkan beralih.",
    "Saya menolak perubahan karena merasa cara lama sudah cukup.",
  ],
  prioritas: [
    "Saya menilai urgensi dan dampaknya, menyusun prioritas, lalu mengomunikasikan rencana penyelesaian.",
    "Saya segera mengerjakan hal yang paling mendesak sambil meminta dukungan bila diperlukan.",
    "Saya mengerjakan tugas berdasarkan urutan masuk dan berusaha memenuhi semuanya.",
    "Saya menunda keputusan sampai ada orang lain yang menentukan prioritas.",
    "Saya mengabaikan tugas yang sulit dan berharap masalah selesai sendiri.",
  ],
  konflik: [
    "Saya mendengarkan semua pihak secara netral, mengklarifikasi fakta, lalu memfasilitasi kesepakatan yang adil.",
    "Saya mengajak pihak terkait berdiskusi dengan tenang untuk mencari jalan keluar.",
    "Saya menjaga sikap profesional dan menyampaikan pendapat jika diminta.",
    "Saya menghindari pembicaraan agar tidak terlibat dalam konflik.",
    "Saya langsung menyalahkan salah satu pihak tanpa memeriksa informasi.",
  ],
  kualitas: [
    "Saya memeriksa penyebab masalah, memperbaiki dampaknya, lalu mengusulkan pencegahan agar tidak berulang.",
    "Saya segera membetulkan kesalahan dan memberi tahu pihak yang terdampak.",
    "Saya memperbaiki bagian yang menjadi tanggung jawab saya setelah menyelesaikan pekerjaan lain.",
    "Saya menunggu orang lain menemukan dan menangani kesalahan itu.",
    "Saya membiarkan kesalahan karena menganggap dampaknya kecil.",
  ],
  pelayanan_data: [
    "Saya menjaga kerahasiaan, memeriksa kewenangan peminta, dan memakai saluran resmi sesuai aturan perlindungan data.",
    "Saya memastikan tujuan dan izin akses terlebih dahulu, lalu hanya memberikan data yang diperlukan.",
    "Saya meminta arahan atasan sebelum mengambil tindakan terkait data tersebut.",
    "Saya mengirim data melalui pesan pribadi agar proses lebih cepat.",
    "Saya membagikan seluruh data karena peminta mengaku membutuhkannya.",
  ],
  pengembangan: [
    "Saya meminta umpan balik secara terbuka, menyusun langkah perbaikan, dan mengevaluasi kemajuan secara berkala.",
    "Saya mencatat masukan dan segera mencoba menerapkan saran yang relevan.",
    "Saya menerima masukan dan memperbaiki hal yang paling mudah terlebih dahulu.",
    "Saya mengabaikan masukan yang tidak sejalan dengan pendapat saya.",
    "Saya menyalahkan orang lain atas hasil kerja yang kurang baik.",
  ],
};

const tkpRows = [
  ["Seorang warga lanjut usia kesulitan memahami alur layanan digital di kantor Anda. Antrean sedang ramai. Apa yang Anda lakukan?", "pelayanan"],
  ["Anda menemukan rekan memungut biaya tambahan yang tidak tercantum dalam ketentuan layanan. Sikap Anda?", "integritas"],
  ["Tim Anda berbeda pendapat tentang pembagian tugas untuk menyelesaikan pekerjaan mendesak. Anda akan ...", "teamwork"],
  ["Instansi menerapkan aplikasi baru, sedangkan Anda sudah nyaman menggunakan sistem lama. Respons Anda?", "adaptasi"],
  ["Atasan memberi dua tugas penting dengan tenggat waktu hampir bersamaan. Langkah Anda?", "prioritas"],
  ["Dua rekan berselisih dan suasana kerja mulai mengganggu pelayanan. Apa yang Anda lakukan?", "konflik"],
  ["Anda menyadari laporan yang sudah dikirim mengandung angka yang keliru. Sikap Anda?", "kualitas"],
  ["Seseorang meminta data pribadi warga melalui akun pesan pribadi tanpa surat tugas. Anda akan ...", "pelayanan_data"],
  ["Hasil evaluasi menunjukkan cara komunikasi Anda perlu diperbaiki. Respons Anda?", "pengembangan"],
  ["Warga menyampaikan keluhan dengan nada tinggi karena permohonannya belum selesai. Anda akan ...", "pelayanan"],
  ["Anda ditawari hadiah oleh penyedia barang yang sedang mengikuti proses pengadaan di unit Anda. Sikap Anda?", "integritas"],
  ["Rekan satu tim tertinggal menyelesaikan bagiannya sehingga target bersama terancam. Apa yang Anda lakukan?", "teamwork"],
  ["Perubahan kebijakan membuat prosedur kerja yang biasa Anda gunakan tidak lagi berlaku. Anda akan ...", "adaptasi"],
  ["Beberapa permohonan masuk bersamaan; satu terkait kebutuhan mendesak dan lainnya menunggu lebih lama. Anda akan ...", "prioritas"],
  ["Dalam rapat, dua unit saling menyalahkan atas keterlambatan pekerjaan lintas bagian. Sikap Anda?", "konflik"],
  ["Warga memberi tahu bahwa petunjuk pada formulir layanan membingungkan dan menyebabkan banyak kesalahan. Anda akan ...", "kualitas"],
  ["Anda hendak meninggalkan meja dan melihat layar komputer berisi informasi warga masih terbuka. Anda akan ...", "pelayanan_data"],
  ["Seorang rekan memberikan kritik atas presentasi Anda di depan tim. Bagaimana Anda menanggapinya?", "pengembangan"],
  ["Pemohon belum membawa satu dokumen wajib dan meminta Anda meloloskan berkas karena ia datang dari jauh. Anda akan ...", "pelayanan"],
  ["Anda mengetahui ada tekanan untuk mengubah tanggal dokumen agar terlihat memenuhi syarat. Sikap Anda?", "integritas"],
  ["Anggota tim memiliki latar belakang dan cara kerja berbeda. Bagaimana Anda membangun kolaborasi?", "teamwork"],
  ["Sebagian rekan kesulitan memakai sistem kerja daring yang baru. Apa yang Anda lakukan?", "adaptasi"],
  ["Pekerjaan rutin Anda menumpuk saat atasan meminta bantuan untuk tugas mendadak. Anda akan ...", "prioritas"],
  ["Anda tidak sepakat dengan keputusan rapat, tetapi keputusan bersama sudah ditetapkan. Sikap Anda?", "konflik"],
  ["Anda melihat prosedur pelayanan berulang kali menyebabkan pemohon harus datang kembali. Anda akan ...", "kualitas"],
  ["Anda menerima dokumen berisi informasi sensitif yang tidak sengaja terkirim ke grup umum. Tindakan Anda?", "pelayanan_data"],
  ["Program yang Anda usulkan tidak mencapai hasil yang diharapkan. Apa langkah berikutnya?", "pengembangan"],
  ["Seorang penyandang disabilitas memerlukan penyesuaian saat mengakses loket layanan. Anda akan ...", "pelayanan"],
  ["Seorang kenalan meminta agar berkasnya didahulukan dari antrean warga lain. Respons Anda?", "integritas"],
  ["Tim mendapat anggota baru yang belum memahami alur kerja. Sikap Anda?", "teamwork"],
  ["Sistem layanan mengalami pembaruan ketika pekerjaan sedang padat. Apa yang Anda lakukan?", "adaptasi"],
  ["Anda diminta menyelesaikan laporan, menghadiri rapat, dan menjawab permintaan warga pada waktu berdekatan. Anda akan ...", "prioritas"],
  ["Percakapan di grup kerja mulai berisi komentar pribadi yang memperkeruh perbedaan pendapat. Anda akan ...", "konflik"],
  ["Anda menyadari ada langkah dalam alur kerja yang berpotensi menimbulkan kesalahan berulang. Sikap Anda?", "kualitas"],
  ["Rekan meminta kata sandi akun kerja Anda untuk mengambil data saat Anda sedang tidak di tempat. Anda akan ...", "pelayanan_data"],
  ["Anda mendapat kesempatan mengikuti pelatihan yang relevan, tetapi pekerjaan harian sedang banyak. Anda akan ...", "pengembangan"],
  ["Warga belum memahami alasan permohonannya belum dapat diproses karena syaratnya tidak lengkap. Anda akan ...", "pelayanan"],
  ["Anda mengetahui penggunaan fasilitas kantor untuk kepentingan pribadi yang tidak sesuai aturan. Sikap Anda?", "integritas"],
  ["Rekan meminta bantuan menjelang tenggat, sementara bagian tugas Anda sendiri belum selesai. Anda akan ...", "teamwork"],
  ["Aplikasi baru terasa lebih lambat bagi Anda pada awal penggunaan. Respons Anda?", "adaptasi"],
  ["Target mingguan terancam tidak tercapai karena ada pekerjaan yang jauh lebih mendesak. Anda akan ...", "prioritas"],
  ["Seorang rekan menafsirkan pesan singkat Anda sebagai sikap tidak menghargai. Apa yang Anda lakukan?", "konflik"],
  ["Anda menemukan kekeliruan kecil pada dokumen yang akan segera diserahkan ke pimpinan. Sikap Anda?", "kualitas"],
  ["Anda menemukan berkas fisik berisi data pribadi tertinggal di ruang tunggu. Anda akan ...", "pelayanan_data"],
  ["Rekan kerja memberi saran yang berbeda dari cara yang selama ini Anda gunakan. Anda akan ...", "pengembangan"],
];

// HOTS-oriented bank: case-based application, evaluation, and prioritization.
const hotsTwkRows = [
  ["Dalam rapat desa, kepala desa menolak usulan disabilitas karena dianggap dapat menunda proyek. Langkah yang paling tepat mencerminkan bela negara dan konstitusionalisme adalah ...", ["Mengikuti keputusan demi stabilitas rapat", "Menyiapkan kajian dampak dan mengusulkan penyusunan ulang yang inklusif", "Memindahkan usulan ke luar rapat", "Meminta kelompok disabilitas mencari pendanaan sendiri", "Mengabaikan usulan karena bukan urusan pemerintah"], 1],
  ["Petugas menerima instruksi mengutamakan orang dari satu daerah dalam antrean. Tindakan paling sesuai UUD 1945 adalah ...", ["Melaksanakannya demi instruksi atasan", "Memprioritaskannya bila atasan membenarkan", "Menyampaikan penolakan tertulis dan menerapkan prinsip pelayanan setara", "Menutup antrean untuk warga dari daerah lain", "Mengalihkan tanggung jawab kepada rekan"], 2],
  ["Pembukaan UUD 1945 alinea keempat dikaitkan dengan tujuan melindungi segenap bangsa dan memajukan kesejahteraan. Implementasi paling tepat bagi ASN adalah ...", ["Memusatkan kebijakan pada kepentingan pejabat", "Merancang pelayanan yang menjangkau kelompok rentan dan mempertimbangkan dampak publik", "Mengutamakan proyek yang cepat diselesaikan", "Membatasi pelayanan pada pemohon paling produktif", "Mengutamakan opini mayoritas tanpa kajian"], 1],
  ["Saat rumor provokatif menyebar menjelang pemilu, sikap yang paling menjaga persatuan adalah ...", ["Membagikan jika sesuai pilihan pribadi", "Meminta warga membalas akun pembuat rumor", "Memverifikasi sumber, menjauhi provokasi, dan mengarahkan klarifikasi resmi", "Menghapus semua berita politik", "Menunggu viral sebelum mengecek"], 2],
  ["Nilai Pancasila sila ketiga akan paling teruji ketika kebijakan daerah berpotensi memecah alokasi antarwilayah. Langkah tepat adalah ...", ["Mengutamakan wilayah pendukung", "Menyeimbangkan kepentingan nasional dan kebutuhan daerah dengan data", "Mengabaikan wilayah minoritas", "Membiarkan keputusan pasar", "Menyerahkan tanpa standar"], 1],
  ["ASN menemukan rekan menggunakan jabatan untuk menguntungkan kerabat dalam tender. Langkah yang paling sesuai integritas adalah ...", ["Diam agar hubungan kerja tetap baik", "Meminta bagian sebagai kompensasi", "Melaporkan melalui mekanisme dan menjaga bukti secara sah", "Mengancam rekan agar mundur", "Memasang akun media sosial pribadi"], 2],
  ["Program vaksin ditolak sekelompok masyarakat. Pendekatan berdasarkan Pancasila dan kesehatan publik yang paling tepat adalah ...", ["Mengabaikan kekhawatiran", "Memberi sanksi sebelum edukasi", "Melakukan dialog berbasis data, menghormati martabat, dan menjelaskan kebijakan", "Memaksakan semua orang tanpa informasi", "Menyerahkan sepenuhnya kepada media sosial"], 2],
  ["Pemerintah daerah membahas APBD saat publik belum memahami dampaknya. Prinsip keterbukaan dan akuntabilitas paling tepat adalah ...", ["Mengumumkan hanya setelah selesai", "Menyederhanakan dokumen dalam bahasa publik dan menyediakan kanal masukan", "Menutup pertanyaan kritis", "Meminta persetujuan tanpa sosialisasi", "Menggunakan jargon teknis"], 1],
  ["UUD 1945 memberi kewenangan pengujian undang-undang kepada Mahkamah Konstitusi. Kasus peraturan berpotensi bertentangan UUD sebaiknya ditangani melalui ...", ["Demo penolakan tanpa proses hukum", "Pengujian yang sah oleh pihak berwenang dan penggunaan seluruh saluran hukum", "Instruksi kepala daerah", "Mediasi sosial media", "Pembatalan sepihak pejabat"], 1],
  ["BPK menemukan indikasi kerugian negara pada instansi. Peran lembaga itu paling tepat adalah ...", ["Mengadili pelaku", "Memeriksa pengelolaan dan tanggung jawab keuangan, lalu melaporkan temuannya", "Menetapkan hukuman pidana", "Menjadi penasihat hukum tersangka", "Menyusun undang-undang APBN"], 1],
  ["Otonomi daerah harus tetap menjaga NKRI. Kebijakan paling tepat saat program daerah bertentangan dengan standar nasional adalah ...", ["Dibiarkan demi legitimasi lokal", "Dikoreksi melalui koordinasi, regulasi, dan mekanisme yang berlaku", "Membubarkan pemerintah daerah", "Mengabaikan aspirasi nasional", "Diputuskan melalui voting warga tanpa kajian"], 1],
  ["Konflik antarbudaya muncul karena sebuah acara dianggap mengabaikan tradisi lokal. Respons nasionalisme yang sehat adalah ...", ["Memaksa kelompok mengikuti mayoritas", "Membatalkan acara karena minoritas", "Memfasilitasi dialog dan mencari bentuk acara yang menghormati keragaman", "Melarang budaya lokal", "Menyerahkan penyelesaian kepada provokator"], 2],
  ["Data menunjukkan kesenjangan layanan antarwilayah pulau terpencil. Kebijakan berbasis keadilan sosial yang paling tepat adalah ...", ["Anggaran dibagi rata meski kebutuhan tidak sebanding", "Anggaran dialokasikan berdasarkan kebutuhan dan efektivitas dengan pengawasan", "Hanya melayani wilayah padat penduduk", "Menunda karena lokasinya jauh", "Diserahkan sepenuhnya swasta"], 1],
  ["Dalam musyawarah, keputusan mayoritas mengabaikan hak minoritas. Nilai sila keempat yang tepat adalah ...", ["Mayoritas mutlak sah", "Mengambil suara ulang hingga mayoritas menang", "Memastikan proses setara, menghargai aspirasi, dan mencari mufakat yang tidak merugikan hak", "Menghapus kelompok minoritas", "Mengembalikan semua keputusan kepada pimpinan"], 2],
  ["Layanan publik mengharuskan warga datang berulang kali karena arsip sering hilang. Perbaikan paling berintegritas adalah ...", ["Menambah biaya", "Memperketat syarat", "Melakukan audit proses, digitalisasi aman, dan kepastian status berkas", "Menyalahkan warga", "Menutup kanal keluhan"], 2],
  ["ASN menerima gratifikasi dari mitra yang sedang diaudit. Tindakan paling tepat adalah ...", ["Menganggap hadiah sebagai ucapan terima kasih", "Menolak atau melaporkan sesuai mekanisme jika penerimaan berkaitan jabatan", "Menyimpan tanpa dicatat", "Mengalihkan kepada keluarga", "Meminta mitra memberi hadiah yang lebih besar"], 1],
  ["Hoaks tentang keamanan fasilitas pemerintah tersebar. Respon yang paling tepat adalah ...", ["Menambah informasi tanpa verifikasi", "Meminta warga diam", "Melakukan klarifikasi faktual dan segera melalui kanal resmi", "Menghapus semua komentar", "Membagikannya agar warga waspada"], 2],
  ["Seorang ASN menemukan kebijakan yang diskriminatif terhadap kelompok tertentu. Langkah konstitusional paling tepat adalah ...", ["Melaksanakannya tanpa kritik", "Mengumpulkan bukti, mengemukakan keberatan berjenjang, dan menempuh mekanisme resmi", "Menyebarkan dokumen rahasia", "Mengancam atasan", "Mengabaikan tugas secara diam-diam"], 1],
  ["Wawasan Nusantara menekankan satu kesatuan wilayah. Kebijakan lintas pulau paling tepat adalah ...", ["Mengutamakan pulau asal pejabat", "Membangun konektivitas dan layanan berdasarkan kepentingan nasional dengan dialog daerah", "Memisahkan anggaran tiap pulau", "Mengabaikan pulau terpencil", "Menyeragamkan budaya"], 1],
  ["Penggunaan media digital oleh aparatur negara berisiko menyebarkan informasi yang belum jelas. Bentuk tanggung jawab bela negara adalah ...", ["Membagikan semua pesan instan", "Memverifikasi dan membatasi publikasi data sesuai kewenangan", "Menutup semua kanal komunikasi", "Mengutip anonim sebagai fakta", "Menahan informasi publik yang seharusnya terbuka"], 1],
  ["Program pemerintah dinilai belum mewakili kebutuhan kaum muda dan lansia. Prinsip demokrasi terbaik adalah ...", ["Mengambil keputusan berdasarkan satu kelompok", "Melibatkan kedua kelompok dalam perumusan dan mengevaluasi hasil", "Menghapus konsultasi", "Meminta kelompok paling keras menentukan", "Menunda tanpa batas"], 1],
  ["Dalam sengketa kewenangan, lembaga eksekutif dan legislatif saling menuding. Mekanisme paling sesuai negara hukum adalah ...", ["Mengadakan musyawarah informal tanpa dasar", "Mengacu aturan perundang-undangan dan lembaga yang berwenang menyelesaikan sengketa", "Memutuskan lewat media", "Meminta presiden mengesampingkan DPR", "Menolak semua keputusan"], 1],
  ["Seorang pegawai menyadari peraturan lama bertentangan dengan kebutuhan aktual. Tindakan paling konstruktif adalah ...", ["Mengabaikan peraturan", "Mengajukan evaluasi berbasis bukti melalui mekanisme pembentukan kebijakan", "Melakukan penyimpangan diam-diam", "Menulis opini pribadi sebagai norma", "Memaksa warga mengikuti kebiasaan lama"], 1],
  ["Kebijakan layanan disusun tanpa mempertimbangkan akses penyandang disabilitas. Evaluasi paling tepat adalah ...", ["Aksesibilitas bukan kewajiban layanan", "Melakukan uji kebutuhan, memperbaiki fasilitas dan proses, serta memantau dampaknya", "Memindahkan layanan ke luar gedung", "Meminta disabilitas meminta pelayanan melalui keluarga", "Menunggu keluhan"], 1],
  ["NKRI menghadapi ancaman disinformasi lintas platform. Bentuk respons terpadu yang tepat adalah ...", ["Pembatasan semua media", "Literasi digital, klarifikasi resmi, kerja lintas pihak, dan perlindungan kebebasan informasi", "Mengandalkan orang terkenal", "Memblokir kritik", "Membiarkan pasar informasi"], 1],
  ["Pengelolaan sumber daya alam memicu konflik antara kepentingan ekonomi dan kelestarian. Solusi Pancasila yang paling tepat adalah ...", ["Hanya mempertimbangkan keuntungan", "Kajian dampak, partisipasi masyarakat, dan kebijakan berkelanjutan", "Larangan seluruh aktivitas", "Mengabaikan masyarakat adat", "Menyerahkan sepenuhnya tanpa pengawasan"], 1],
  ["Anggota tim menyebarkan kritik personal terhadap kelompok etnis. Respons pemimpin yang paling sesuai Bhinneka Tunggal Ika adalah ...", ["Diam agar tidak memperburuk suasana", "Menyetujui bila mayoritas setuju", "Menghentikan perilaku, menegakkan aturan, dan memulihkan komunikasi secara profesional", "Mengeluarkan anggota tanpa proses", "Memindahkan kelompok korban"], 2],
  ["Pemimpin unit memutuskan proyek prioritas tanpa konsultasi pihak terdampak. Prinsip good governance yang paling tepat untuk koreksi adalah ...", ["Menganggap jabatan cukup untuk legitimasi", "Membuka konsultasi, mendokumentasikan pertimbangan, dan menyusun keputusan berbasis dampak", "Memutuskan lagi secara tertutup", "Menunda semua konsultasi", "Menyalahkan bawahan"], 1],
  ["Masyarakat menilai layanan pemerintah sulit diakses karena informasi tersebar di banyak kanal. Solusi paling tepat adalah ...", ["Menambah kanal tanpa koordinasi", "Menyusun satu pintu informasi yang akurat, terverifikasi, dan mudah diakses", "Meminta masyarakat menghubungi semua unit", "Menutup kanal keluhan", "Menyimpan informasi hanya pada pegawai"], 1],
  ["Sebuah daerah ingin menegakkan adat lokal yang membatasi hak tertentu berdasarkan UU. Sikap terbaik negara adalah ...", ["Mendukung adat tanpa batas", "Menghormati tradisi sejauh tidak bertentangan hak konstitusi dan melakukan dialog", "Membatalkan semua adat", "Membiarkan pelanggaran", "Menyerahkan tanpa standar"], 1],
];

const hotsTiuRows = [
  ["Makna yang paling dekat untuk “konvergensi” dalam kalimat “Konvergensi kebijakan diperlukan...” adalah ...", ["Perpecahan", "Pembauran menuju titik sama", "Penyimpangan", "Perlambatan", "Pengulangan"], 1],
  ["Antonim yang paling tepat untuk “inklusif” adalah ...", ["Terbuka", "Eksklusif", "Universal", "Komprehensif", "Holistik"], 1],
  ["Dosen : mengajar = ahli hukum : ...", ["Menggugat", "Mengadili", "Memberi nasihat hukum", "Menulis undang-undang", "Menjadi hakim"], 2],
  ["Semua auditor dapat membaca laporan keuangan. Sebagian auditor bekerja di unit investigasi. Simpulan paling tepat adalah ...", ["Semua pekerja investigasi adalah auditor", "Sebagian pekerja unit investigasi dapat membaca laporan keuangan", "Tidak ada auditor di unit lain", "Semua auditor bekerja di investigasi", "Sebagian laporan dibaca auditor investigasi"], 1],
  ["Jika survei transparan, warga percaya. Jika warga percaya, partisipasi meningkat. Survei transparan. Simpulan logis adalah ...", ["Partisipasi belum tentu meningkat", "Warga percaya dan partisipasi meningkat", "Survei tidak dilakukan", "Partisipasi menurun", "Warga tidak percaya"], 1],
  ["Semua berkas rahasia diberi akses terbatas. Sebagian berkas proyek adalah rahasia. Simpulan pasti adalah ...", ["Semua berkas diberi akses terbatas", "Sebagian berkas proyek diberi akses terbatas", "Tidak ada berkas proyek yang terbatas", "Semua berkas terbatas adalah proyek", "Berkas rahasia bukan proyek"], 1],
  ["Dalam urutan 2, 6, 12, 20, 30, ... suku berikutnya adalah ...", ["40", "42", "44", "46", "48"], 1],
  ["Dalam urutan 1, 2, 6, 24, 120, ... suku berikutnya adalah ...", ["600", "720", "840", "900", "1440"], 1],
  ["Dalam urutan 3, 5, 9, 17, 33, ... suku berikutnya adalah ...", ["49", "65", "66", "67", "70"], 1],
  ["Dalam urutan Z, X, U, Q, L, ... huruf berikutnya adalah ...", ["F", "G", "H", "I", "J"], 0],
  ["Suatu proyek memiliki empat tahap. Tahap B setelah C, D sebelum A, dan C setelah D. Urutan yang mungkin adalah ...", ["A-D-C-B", "D-C-B-A", "C-D-A-B", "D-A-C-B", "B-C-D-A"], 1],
  ["A lebih tinggi dari C. B tidak lebih tinggi dari C. Urutan dari tertinggi yang pasti adalah ...", ["A-C-B", "A-B-C", "C-A-B", "B-C-A", "C-B-A"], 0],
  ["Jika 3(2x - 1) = 27, nilai x adalah ...", ["4", "5", "6", "7", "8"], 1],
  ["Jika 2/a = 4/10, nilai a adalah ...", ["3", "4", "5", "6", "8"], 2],
  ["Nilai 0,375 bila dinyatakan sebagai pecahan sederhana adalah ...", ["3/8", "5/8", "3/6", "1/4", "7/20"], 0],
  ["Harga setelah diskon 20% adalah Rp320.000. Harga sebelum diskon adalah ...", ["Rp384.000", "Rp400.000", "Rp420.000", "Rp450.000", "Rp480.000"], 1],
  ["Tiga mesin dapat menyelesaikan pekerjaan dalam 12 jam. Waktu yang dibutuhkan enam mesin dengan kemampuan sama adalah ...", ["3 jam", "4 jam", "6 jam", "8 jam", "18 jam"], 2],
  ["Dua orang dapat mengecat ruangan dalam 9 jam. Jika ada tambahan dua orang berkemampuan sama, waktu selesai adalah ...", ["3 jam", "4 jam 30 menit", "5 jam", "6 jam", "9 jam"], 1],
  ["Rata-rata empat bilangan adalah 27. Jika tiga bilangan adalah 21, 28, dan 31, bilangan keempat adalah ...", ["28", "29", "30", "31", "32"], 0],
  ["Perbandingan A:B:C = 2:3:5. Jika jumlah seluruhnya 150, nilai C adalah ...", ["30", "45", "60", "75", "90"], 2],
  ["Sebatang tali dipotong dengan perbandingan 2:3. Jika potongan lebih panjang 12 cm, panjang tali mula-mula adalah ...", ["36 cm", "48 cm", "60 cm", "72 cm", "90 cm"], 2],
  ["Tabung dengan jari-jari 7 cm dan tinggi 10 cm memiliki volume mendekati ...", ["154 cm³", "770 cm³", "1540 cm³", "1540π cm³", "490π cm³"], 2],
  ["Persegi panjang memiliki keliling 54 cm dan panjang 16 cm. Lebarnya adalah ...", ["9 cm", "11 cm", "13 cm", "14 cm", "18 cm"], 1],
  ["Dua tahun lalu usia Ayu dua kali usia Bima. Jika sekarang jumlah usia mereka 34, usia Ayu sekarang adalah ...", ["18", "20", "22", "24", "26"], 2],
  ["Dari 60 pegawai, 38 mengikuti pelatihan A, 32 pelatihan B, dan 18 mengikuti keduanya. Banyak yang tidak mengikuti keduanya adalah ...", ["8", "10", "12", "14", "16"], 0],
  ["Dalam suatu kelas, 70% menyukai matematika dan 55% menyukai fisika. Jika 40% menyukai keduanya, persentase yang menyukai setidaknya satu adalah ...", ["85%", "90%", "95%", "100%", "125%"], 0],
  ["Suatu kendaraan menempuh 180 km dengan kecepatan 60 km/jam lalu 120 km dengan 40 km/jam. Kecepatan rata-rata seluruh perjalanan adalah ...", ["48 km/jam", "50 km/jam", "52 km/jam", "55 km/jam", "60 km/jam"], 1],
  ["Nilai sebuah barang naik 25% menjadi Rp500.000. Harga awalnya adalah ...", ["Rp375.000", "Rp400.000", "Rp425.000", "Rp450.000", "Rp475.000"], 1],
  ["Jika hari ini Jumat, 93 hari kemudian adalah hari ...", ["Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"], 1],
  ["Rapat dimulai pukul 08.40 dan berakhir 11.15. Lama rapat adalah ...", ["2 jam 25 menit", "2 jam 35 menit", "2 jam 45 menit", "3 jam 35 menit", "3 jam 45 menit"], 1],
  ["Suatu proses 25% lebih cepat. Jika sebelumnya 40 menit, waktu baru mendekati ...", ["30 menit", "32 menit", "33 menit", "35 menit", "38 menit"], 1],
  ["Sebuah keran mengisi 1/3 bak per jam dan keran lain mengosongkan 1/6 bak per jam. Satu bak terisi penuh dalam ...", ["2 jam", "3 jam", "4 jam", "6 jam", "12 jam"], 3],
  ["Budi membaca 18 halaman dalam 24 menit. Pada kecepatan sama, untuk 45 halaman ia membutuhkan ...", ["50 menit", "60 menit", "65 menit", "75 menit", "90 menit"], 1],
  ["Pola 5, 11, 23, 47, ... suku berikutnya adalah ...", ["94", "95", "96", "97", "99"], 1],
  ["Empat angka 2, 3, 5, 7 disusun menjadi bilangan tiga angka berbeda. Banyak susunan yang mungkin adalah ...", ["12", "24", "36", "48", "64"], 1],
];

function buildObjectiveQuestions(section, rows) {
  return rows.map(([question, options, correct], index) => ({
    id: `${section}-${index + 1}`,
    section,
    question,
    options,
    correct,
  }));
}

const tkpQuestions = tkpRows.map(([question, set], index) => {
  const choices = tkpSets[set];
  const shift = index % choices.length;
  return {
    id: `tkp-${index + 1}`,
    section: "tkp",
    question,
    options: choices.map((_, choiceIndex) => choices[(choiceIndex + shift) % choices.length]),
    scores: choices.map((_, choiceIndex) => 5 - ((choiceIndex + shift) % choices.length)),
  };
});

export const sections = [
  { id: "twk", name: "TWK", short: "TWK", subtitle: "Tes Wawasan Kebangsaan", minutes: 25 },
  { id: "tiu", name: "TIU", short: "TIU", subtitle: "Tes Intelegensia Umum", minutes: 30 },
  { id: "tkp", name: "TKP", short: "TKP", subtitle: "Tes Karakteristik Pribadi", minutes: 45 },
];

export const questions = [
  ...buildObjectiveQuestions("twk", hotsTwkRows),
  ...buildObjectiveQuestions("tiu", hotsTiuRows),
  ...tkpQuestions,
];

const optionOrders = [
  [0, 1, 2, 3, 4],
  [2, 4, 1, 3, 0],
  [4, 2, 0, 3, 1],
  [1, 3, 4, 0, 2],
  [3, 0, 4, 2, 1],
];

export const questionModels = Array.from({ length: 5 }, (_, modelIndex) => {
  const order = optionOrders[modelIndex];

  return sections
    .flatMap((section) => {
      const sectionQuestions = questions.filter((item) => item.section === section.id);
      const offset = (modelIndex * 7) % sectionQuestions.length;
      return sectionQuestions.map((_, index) => sectionQuestions[(index + offset) % sectionQuestions.length]);
    })
    .map((item) => {
      const modelId = `m${modelIndex + 1}-${item.id}`;
      if (item.section === "tkp") {
        return {
          ...item,
          id: modelId,
          options: order.map((optionIndex) => item.options[optionIndex]),
          scores: order.map((optionIndex) => item.scores[optionIndex]),
        };
      }

      return {
        ...item,
        id: modelId,
        options: order.map((optionIndex) => item.options[optionIndex]),
        correct: order.indexOf(item.correct),
      };
    });
});
