// =============================================
// QUIZ.JS — Pengajian Islam SPM
// =============================================

import './navbar.js';

// =============================================
// QUESTION BANKS
// =============================================

const banks = {

  // --------------------------------------------------
  syariah: {
    label: 'Syariah Islamiyyah',
    icon: '📖',
    questions: [
      {
        topic: 'Munakahat',
        question: 'Yang manakah antara berikut adalah rukun nikah yang LENGKAP dalam Islam?',
        options: [
          'Pengantin lelaki, pengantin perempuan, wali, dua orang saksi, ijab dan kabul',
          'Mahar, wali, dua orang saksi, ijab dan kabul',
          'Pengantin lelaki, pengantin perempuan, mas kahwin, wali',
          'Ijab dan kabul, mas kahwin, wali, dua orang saksi',
        ],
        answer: 0,
        explanation: 'Rukun nikah ada LIMA: (1) Pengantin lelaki, (2) Pengantin perempuan, (3) Wali, (4) Dua orang saksi yang adil, (5) Ijab dan kabul. Mas kahwin (mahar) adalah wajib tetapi bukan rukun nikah.',
      },
      {
        topic: 'Jenayat Islam',
        question: 'Yang manakah antara berikut adalah kesalahan-kesalahan HUDUD yang diiktiraf dalam undang-undang Islam?',
        options: [
          'Zina, qazaf, mencuri, merompak, minum arak, murtad, dan bughat',
          'Zina, qazaf, mencuri, merompak, dan bunuh',
          'Mencuri, merompak, minum arak, zina, dan qazaf sahaja',
          'Zina, bunuh, mencuri, minum arak, dan bughat',
        ],
        answer: 0,
        explanation: 'Kesalahan Hudud ada TUJUH: (1) Zina, (2) Qazaf, (3) Mencuri (sariqah), (4) Merompak (hirabah), (5) Minum arak, (6) Murtad (riddah), dan (7) Bughat. Bunuh adalah kesalahan Qisas, bukan Hudud.',
      },
      {
        topic: 'Muamalat',
        question: 'Apakah yang dimaksudkan dengan RIBA AL-FADL?',
        options: [
          'Pertukaran barangan ribawi sejenis tetapi tidak sama timbangan atau sukatan',
          'Pinjaman wang dengan syarat peminjam membayar lebihan apabila tempoh habis',
          'Jual beli dengan bayaran yang ditangguhkan melebihi tempoh yang ditetapkan',
          'Pertukaran matawang asing dengan kadar yang berbeza dari kadar semasa',
        ],
        answer: 0,
        explanation: 'Riba al-Fadl ialah pertukaran dua barangan ribawi yang SAMA JENIS tetapi BERBEZA kuantiti — contohnya menukar 1 kg emas dengan 1.5 kg emas. Riba al-Nasiah pula adalah lebihan akibat penangguhan bayaran hutang.',
      },
      {
        topic: 'Ibadah — Haji',
        question: 'Apakah syarat-syarat WAJIB HAJI yang perlu dipenuhi?',
        options: [
          'Islam, baligh, berakal, merdeka, dan istita\'ah (berkemampuan)',
          'Islam, baligh, berakal, kaya, dan sihat jasmani',
          'Islam, baligh, merdeka, mampu, dan mempunyai mahram',
          'Islam, berakal, mampu secara kewangan, dan mempunyai mahram',
        ],
        answer: 0,
        explanation: 'Syarat wajib haji ada LIMA: (1) Islam, (2) Baligh, (3) Berakal, (4) Merdeka, dan (5) Istita\'ah — berkemampuan dari segi kewangan, fizikal, dan keselamatan perjalanan.',
      },
      {
        topic: 'Faraidh',
        question: 'Berapakah bahagian harta yang diterima oleh SUAMI sekiranya isteri meninggal TANPA anak atau cucu?',
        options: [
          '1/2 (Seperdua)',
          '1/4 (Satu perempat)',
          '1/3 (Sepertiga)',
          '2/3 (Dua pertiga)',
        ],
        answer: 0,
        explanation: 'Suami mendapat 1/2 jika isteri tiada anak atau cucu. Jika ada anak atau cucu, bahagian suami berkurang kepada 1/4.',
      },
      {
        topic: 'Jenayat Islam',
        question: 'Apakah yang dimaksudkan dengan QISAS dalam undang-undang jenayat Islam?',
        options: [
          'Hukuman setimpal yang dilaksanakan ke atas pesalah sepertimana yang dilakukan ke atas mangsa',
          'Denda kewangan yang wajib dibayar sebagai pampasan kepada keluarga mangsa',
          'Hukuman penjara yang tempohnya ditetapkan oleh hakim mengikut budi bicara',
          'Pengampunan yang diberikan oleh hakim kepada pesalah atas dasar kemanusiaan',
        ],
        answer: 0,
        explanation: 'Qisas bermaksud BALASAN SETIMPAL — pesalah menerima hukuman yang sama seperti yang dilakukan ke atas mangsa. Diyat adalah alternatif kepada qisas jika dipersetujui waris mangsa.',
      },
      {
        topic: 'Munakahat',
        question: 'Apakah yang dimaksudkan dengan FASAKH NIKAH?',
        options: [
          'Pembubaran perkahwinan oleh mahkamah atas permohonan isteri atas sebab-sebab tertentu',
          'Suami menceraikan isteri dengan lafaz talak di hadapan dua orang saksi',
          'Isteri menebus dirinya daripada perkahwinan dengan membayar wang kepada suami',
          'Suami mengharamkan isterinya seperti punggung ibunya sebagai cara perceraian',
        ],
        answer: 0,
        explanation: 'Fasakh ialah pembubaran perkahwinan melalui MAHKAMAH atas permohonan isteri kerana sebab-sebab seperti suami ghaib, tidak mampu nafkah, atau cacat. Khul\' pula ialah isteri membayar wang kepada suami.',
      },
      {
        topic: 'Ibadah — Zakat',
        question: 'Yang manakah antara berikut adalah PENERIMA ZAKAT (asnaf) yang lengkap menurut al-Quran?',
        options: [
          'Fakir, miskin, amil, muallaf, hamba, gharim, fisabilillah, dan ibnu sabil',
          'Fakir, miskin, anak yatim, janda, ibu bapa tua, dan fisabilillah',
          'Fakir, miskin, amil, hamba, gharim, fisabilillah, dan masjid',
          'Fakir, miskin, muallaf, anak yatim, fisabilillah, dan ibnu sabil',
        ],
        answer: 0,
        explanation: 'Lapan asnaf: (1) Fakir, (2) Miskin, (3) Amil, (4) Muallaf, (5) Riqab (hamba), (6) Gharim (berhutang), (7) Fisabilillah, (8) Ibnu Sabil (musafir kehabisan bekal).',
      },
      {
        topic: 'Munakahat',
        question: 'Apakah yang dimaksudkan dengan MAHRAM dalam perkahwinan Islam?',
        options: [
          'Individu yang haram berkahwin antara satu sama lain secara kekal',
          'Individu yang berperanan sebagai wali dalam majlis akad nikah',
          'Bayaran wajib yang diberikan oleh pengantin lelaki kepada pengantin perempuan',
          'Syarat-syarat yang mesti dipenuhi sebelum pernikahan boleh dilangsungkan',
        ],
        answer: 0,
        explanation: 'Mahram ialah golongan yang HARAM BERKAHWIN buat selama-lamanya. Tiga sebab: (1) Nasab (darah), (2) Susuan (radha\'ah), (3) Musaharah (perkahwinan).',
      },
      {
        topic: 'Usul Fiqh',
        question: 'Dalam Usul Fiqh, apakah yang dimaksudkan dengan IJMA\'?',
        options: [
          'Kesepakatan para mujtahid Islam dalam satu-satu masa selepas kewafatan Nabi SAW terhadap sesuatu hukum syarak',
          'Pendapat peribadi seseorang ulama besar yang diikuti majoriti umat Islam',
          'Hukum yang ditetapkan berdasarkan analogi dengan hukum yang sedia ada',
          'Keputusan rasmi yang dikeluarkan oleh Majlis Fatwa Kebangsaan',
        ],
        answer: 0,
        explanation: 'Ijma\' ialah KESEPAKATAN semua mujtahid Islam dalam satu zaman ke atas sesuatu hukum syarak. Ia sumber hukum ketiga selepas al-Quran dan al-Sunnah. Qiyas adalah sumber keempat.',
      },
    ],
  },

  // --------------------------------------------------
  pqs: {
    label: 'Pendidikan Quran Sunnah',
    icon: '📿',
    questions: [
      {
        topic: 'Tajwid',
        question: 'Apakah yang dimaksudkan dengan IDGHAM BIGHUNNAH?',
        options: [
          'Memasukkan nun sakinah atau tanwin ke dalam huruf yang selepasnya dengan dengung',
          'Memasukkan nun sakinah atau tanwin ke dalam huruf yang selepasnya tanpa dengung',
          'Menyebut nun sakinah atau tanwin dengan jelas tanpa dengung',
          'Memanjangkan bacaan nun sakinah apabila bertemu huruf mad',
        ],
        answer: 0,
        explanation: 'Idgham Bighunnah bermaksud memasukkan (meleburkan) nun sakinah atau tanwin ke dalam huruf yang berikutnya DENGAN dengung. Hurufnya ialah ي، ن، م، و. Berbeza dengan Idgham Bilaghunnah yang tidak berdengung (huruf ل dan ر).',
      },
      {
        topic: 'Tajwid',
        question: 'Berapakah bilangan huruf IKHFA\' HAQIQI?',
        options: [
          '15 huruf',
          '6 huruf',
          '4 huruf',
          '2 huruf',
        ],
        answer: 0,
        explanation: 'Huruf Ikhfa\' Haqiqi berjumlah 15 huruf. Ikhfa\' bermaksud menyebut nun sakinah atau tanwin dengan samar-samar (antara Izhar dan Idgham) apabila bertemu salah satu daripada 15 huruf tersebut.',
      },
      {
        topic: 'Tajwid — Mad',
        question: 'Apakah yang dimaksudkan dengan MAD WAJIB MUTTASIL?',
        options: [
          'Memanjangkan bacaan apabila huruf Mad bertemu Hamzah dalam SATU kalimah — wajib dipanjangkan 4 atau 5 harakat',
          'Memanjangkan bacaan apabila huruf Mad bertemu Hamzah dalam dua kalimah yang berasingan',
          'Memanjangkan bacaan apabila huruf Mad bertemu huruf sukun dalam satu kalimah',
          'Memanjangkan bacaan apabila huruf Mad berada di akhir ayat dan diwaqafkan',
        ],
        answer: 0,
        explanation: 'Mad Wajib Muttasil berlaku apabila huruf Mad (ا، و، ي) bertemu Hamzah dalam SATU kalimah yang sama. Hukumnya WAJIB dipanjangkan 4 atau 5 harakat. Contoh: جاء، سوء.',
      },
      {
        topic: 'Ulumul Hadith',
        question: 'Dalam ilmu Hadith, apakah yang dimaksudkan dengan hadith SAHIH?',
        options: [
          'Hadith yang bersambung sanadnya, diriwayatkan perawi yang adil dan dhabit, tidak syaz dan tiada \'illah',
          'Hadith yang bersambung sanadnya tetapi perawinya kurang dhabit berbanding hadith sahih',
          'Hadith yang terputus sanadnya pada mana-mana peringkat',
          'Hadith yang diriwayatkan oleh seorang perawi sahaja pada setiap peringkat sanad',
        ],
        answer: 0,
        explanation: 'Syarat Hadith Sahih ada lima: (1) Bersambung sanad, (2) Perawi adil, (3) Perawi dhabit (kuat hafalan), (4) Tidak syaz (tidak bertentangan dengan riwayat yang lebih kuat), (5) Tidak ada \'illah (kecacatan tersembunyi).',
      },
      {
        topic: 'Ulumul Quran',
        question: 'Apakah yang dimaksudkan dengan ASBAB AL-NUZUL?',
        options: [
          'Sebab-sebab atau peristiwa yang melatarbelakangi penurunan ayat-ayat al-Quran',
          'Urutan surah-surah dalam al-Quran mengikut masa penurunan',
          'Ilmu yang membahaskan tentang cara-cara membaca al-Quran dengan betul',
          'Tafsiran makna ayat-ayat al-Quran oleh para ulama tafsir',
        ],
        answer: 0,
        explanation: 'Asbab al-Nuzul ialah sebab atau peristiwa yang berlaku yang mendorong turunnya sesuatu ayat al-Quran. Mengetahui Asbab al-Nuzul membantu memahami konteks dan maksud sebenar sesuatu ayat.',
      },
      {
        topic: 'Ulumul Quran',
        question: 'Al-Quran diturunkan secara beransur-ansur selama berapa tahun?',
        options: [
          '23 tahun',
          '25 tahun',
          '40 tahun',
          '10 tahun',
        ],
        answer: 0,
        explanation: 'Al-Quran diturunkan secara beransur-ansur selama 23 TAHUN — 13 tahun di Makkah (ayat Makkiyyah) dan 10 tahun di Madinah (ayat Madaniyyah). Wahyu pertama diturunkan di Gua Hira\' dan wahyu terakhir pada Hari Arafah tahun 10 Hijrah.',
      },
      {
        topic: 'Ulumul Quran',
        question: 'Apakah nama malam diturunkannya al-Quran buat pertama kali?',
        options: [
          'Lailatul Qadar',
          'Lailatul Mubarak',
          'Lailatul Isra\'',
          'Lailatul Miraj',
        ],
        answer: 0,
        explanation: 'Wahyu pertama diturunkan pada malam LAILATUL QADAR di bulan Ramadan. Allah SWT berfirman: "Sesungguhnya Kami telah menurunkannya (al-Quran) pada malam Lailatul Qadar" (Surah al-Qadr: 1). Malam ini lebih baik daripada seribu bulan.',
      },
      {
        topic: 'Ulumul Hadith',
        question: 'Apakah yang dimaksudkan dengan HADITH MUTAWATIR?',
        options: [
          'Hadith yang diriwayatkan oleh bilangan perawi yang ramai pada setiap peringkat sanad sehingga mustahil mereka bersepakat berdusta',
          'Hadith yang diriwayatkan oleh seorang perawi sahaja pada mana-mana peringkat sanad',
          'Hadith yang bersambung sanadnya dan diriwayatkan oleh perawi yang adil',
          'Hadith yang sanadnya terputus pada peringkat Tabiin',
        ],
        answer: 0,
        explanation: 'Hadith Mutawatir diriwayatkan oleh RAMAI perawi pada setiap peringkat sanad hingga mustahil bersepakat berdusta. Hadith ini memberi ilmu YAKIN. Berbeza dengan Hadith Ahad yang diriwayatkan oleh bilangan terhad.',
      },
      {
        topic: 'Ulumul Quran',
        question: 'Surah manakah yang digelar sebagai "Umm al-Quran" (Ibu al-Quran)?',
        options: [
          'Surah Al-Fatihah',
          'Surah Al-Baqarah',
          'Surah Al-Ikhlas',
          'Surah Yasin',
        ],
        answer: 0,
        explanation: 'Surah AL-FATIHAH digelar "Umm al-Quran" (Ibu al-Quran) kerana ia merangkumi intipati seluruh al-Quran. Ia juga digelar "Al-Sab\'u Al-Mathani" (tujuh ayat yang diulang) dan wajib dibaca dalam setiap rakaat solat.',
      },
      {
        topic: 'Tajwid — Waqaf',
        question: 'Dalam tajwid, apakah yang dimaksudkan dengan WAQAF LAZIM (tanda م)?',
        options: [
          'Tanda waqaf yang menunjukkan pembaca WAJIB berhenti kerana makna ayat akan rosak jika diteruskan',
          'Tanda waqaf yang menunjukkan pembaca LEBIH BAIK berhenti',
          'Tanda waqaf yang menunjukkan pembaca TIDAK BOLEH berhenti',
          'Tanda waqaf yang menunjukkan pembaca BOLEH berhenti atau terus membaca',
        ],
        answer: 0,
        explanation: 'Waqaf Lazim (م) bermaksud WAJIB berhenti kerana jika diteruskan tanpa waqaf, makna ayat akan berubah atau rosak. Ini berbeza dengan Waqaf Jaiz (ج) yang harus, Waqaf Awla (قلى) yang lebih utama berhenti, dan Waqaf Mamnu\' yang dilarang.',
      },
    ],
  },

  // --------------------------------------------------
  pai: {
    label: 'Pendidikan Agama Islam',
    icon: '🕌',
    questions: [
      {
        topic: 'Rukun Islam',
        question: 'Apakah RUKUN ISLAM yang lima secara tertib yang betul?',
        options: [
          'Syahadah, solat, puasa, zakat, dan haji',
          'Iman, Islam, ihsan, solat, dan zakat',
          'Tauhid, solat, puasa, zakat, dan jihad',
          'Syahadah, solat, puasa, haji, dan jihad',
        ],
        answer: 0,
        explanation: 'Rukun Islam yang lima mengikut tertib: (1) Mengucap dua kalimah Syahadah, (2) Mendirikan Solat, (3) Berpuasa di bulan Ramadan, (4) Menunaikan Zakat, (5) Menunaikan Haji bagi yang berkemampuan.',
      },
      {
        topic: 'Rukun Iman',
        question: 'Berapakah bilangan RUKUN IMAN dan apakah kandungannya?',
        options: [
          '6 — beriman kepada Allah, malaikat, kitab, rasul, hari akhirat, dan qada & qadar',
          '5 — beriman kepada Allah, malaikat, kitab, rasul, dan hari akhirat',
          '4 — beriman kepada Allah, malaikat, rasul, dan hari akhirat',
          '7 — beriman kepada Allah, malaikat, kitab, rasul, hari akhirat, qada & qadar, dan syurga',
        ],
        answer: 0,
        explanation: 'Rukun Iman ada ENAM: (1) Beriman kepada Allah, (2) Malaikat-malaikat Allah, (3) Kitab-kitab Allah, (4) Rasul-rasul Allah, (5) Hari Akhirat, (6) Qada dan Qadar (ketentuan Allah). Keenam-enam ini wajib diimani oleh setiap Muslim.',
      },
      {
        topic: 'Sirah Nabawiyyah',
        question: 'Nabi Muhammad SAW mula menerima wahyu pertama pada usia berapa tahun?',
        options: [
          '40 tahun',
          '25 tahun',
          '35 tahun',
          '45 tahun',
        ],
        answer: 0,
        explanation: 'Nabi Muhammad SAW menerima wahyu pertama (Surah Al-\'Alaq: 1-5) pada usia 40 TAHUN di Gua Hira\', pada malam 17 Ramadan. Malaikat Jibril AS muncul dan menyuruh Nabi membaca: "Iqra\' bismi rabbika allazi khalaq..."',
      },
      {
        topic: 'Sirah Nabawiyyah',
        question: 'Apakah peristiwa ISRA\' MI\'RAJ?',
        options: [
          'Perjalanan Nabi SAW dari Masjid al-Haram ke Masjid al-Aqsa (Isra\') kemudian naik ke langit (Mi\'raj) dalam satu malam',
          'Penghijrahan Nabi SAW dan para sahabat dari Makkah ke Madinah',
          'Pembukaan kota Makkah (Fath Makkah) oleh tentera Islam',
          'Pertemuan Nabi SAW dengan malaikat Jibril buat pertama kali di Gua Hira\'',
        ],
        answer: 0,
        explanation: 'Isra\' Mi\'raj berlaku pada malam 27 Rejab tahun ke-10 Kenabian. Isra\' = perjalanan dari Masjid al-Haram ke Masjid al-Aqsa. Mi\'raj = naik ke langit hingga Sidratul Muntaha. Peristiwa ini adalah mukjizat besar dan di sinilah solat lima waktu difardukan.',
      },
      {
        topic: 'Sirah Nabawiyyah',
        question: 'Di manakah Nabi Muhammad SAW dilahirkan?',
        options: [
          'Makkah al-Mukarramah',
          'Madinah al-Munawwarah',
          'Taif',
          'Palestin',
        ],
        answer: 0,
        explanation: 'Nabi Muhammad SAW dilahirkan di MAKKAH AL-MUKARRAMAH pada hari Isnin, 12 Rabi\'ul Awwal, Tahun Gajah (570 Masihi). Baginda dilahirkan dalam keadaan yatim — ayahnya, Abdullah bin Abdul Muttalib, telah meninggal dunia sebelum kelahiran Baginda.',
      },
      {
        topic: 'Akhlak Islam',
        question: 'Apakah yang dimaksudkan dengan AKHLAK MAHMUDAH?',
        options: [
          'Sifat-sifat terpuji yang dituntut oleh Islam seperti jujur, amanah, sabar, dan rendah diri',
          'Sifat-sifat tercela yang dilarang oleh Islam seperti hasad, sombong, dan menipu',
          'Ibadah-ibadah wajib yang mesti dilakukan oleh setiap Muslim',
          'Peraturan-peraturan yang mengawal tingkah laku umat Islam dalam masyarakat',
        ],
        answer: 0,
        explanation: 'Akhlak Mahmudah ialah sifat-sifat TERPUJI yang dianjurkan Islam, contohnya: jujur (siddiq), amanah, sabar, syukur, rendah diri (tawadhu\'), dan ikhlas. Lawannya ialah Akhlak Mazmumah (sifat tercela) yang wajib dijauhi.',
      },
      {
        topic: 'Sejarah Islam',
        question: 'Siapakah KHALIFAH pertama selepas kewafatan Nabi Muhammad SAW?',
        options: [
          'Saidina Abu Bakar al-Siddiq',
          'Saidina Umar al-Khattab',
          'Saidina Uthman bin Affan',
          'Saidina Ali bin Abi Talib',
        ],
        answer: 0,
        explanation: 'SAIDINA ABU BAKAR AL-SIDDIQ dipilih sebagai khalifah pertama (11-13H). Gelaran "al-Siddiq" diberikan kerana beliau terus membenarkan peristiwa Isra\' Mi\'raj tanpa ragu. Beliau berjaya memerangi golongan murtad dan menghimpunkan al-Quran.',
      },
      {
        topic: 'Ibadah — Solat',
        question: 'Apakah yang dimaksudkan dengan SOLAT JAMAK?',
        options: [
          'Menghimpunkan dua solat fardhu dan dilaksanakan dalam satu waktu solat',
          'Meringkaskan solat fardhu yang empat rakaat menjadi dua rakaat',
          'Solat yang dilakukan secara berjemaah di masjid',
          'Solat sunat yang dilakukan sebelum atau selepas solat fardhu',
        ],
        answer: 0,
        explanation: 'Solat Jamak bermaksud MENGHIMPUNKAN dua solat fardhu dalam satu waktu. Ada dua jenis: Jamak Taqdim (solat awal + zohor dilakukan pada waktu zohor) dan Jamak Ta\'khir (ditangguhkan ke waktu yang kemudian). Harus dilakukan semasa bermusafir atau darurat.',
      },
      {
        topic: 'Ibadah — Zakat',
        question: 'Berapakah kadar NISAB ZAKAT EMAS?',
        options: [
          '85 gram emas (bersamaan 20 mithqal)',
          '100 gram emas',
          '50 gram emas',
          '200 dirham perak',
        ],
        answer: 0,
        explanation: 'Nisab zakat emas ialah 85 GRAM (20 mithqal). Jika seseorang memiliki emas sebanyak atau melebihi 85g selama setahun (haul), wajib mengeluarkan zakat sebanyak 2.5% daripada jumlah emas tersebut.',
      },
      {
        topic: 'Sejarah Islam',
        question: 'Apakah HIJRAH dalam konteks sejarah Islam?',
        options: [
          'Penghijrahan Nabi SAW dan para sahabat dari Makkah ke Madinah pada tahun 622 Masihi',
          'Penghijrahan umat Islam dari Madinah ke Makkah selepas Fath Makkah',
          'Perjalanan Nabi SAW ke Habsyah untuk berdakwah kepada Raja Najashi',
          'Perpindahan umat Islam ke Syam semasa pemerintahan Saidina Umar',
        ],
        answer: 0,
        explanation: 'Hijrah ialah penghijrahan Nabi SAW dari Makkah ke Madinah pada tahun 622 Masihi (1 Hijrah). Peristiwa ini menjadi titik permulaan kalendar Islam (Hijri). Hijrah adalah strategi penting dalam penyebaran Islam dan pembinaan masyarakat Muslim pertama.',
      },
    ],
  },

  // --------------------------------------------------
  tasawwur: {
    label: 'Tasawwur Islam',
    icon: '🌙',
    questions: [
      {
        topic: 'Konsep Asas',
        question: 'Apakah yang dimaksudkan dengan TASAWWUR ISLAM?',
        options: [
          'Gambaran menyeluruh tentang alam, manusia, dan kehidupan berdasarkan akidah Islam yang membentuk pandangan hidup seorang Muslim',
          'Satu bidang ilmu yang membahaskan tentang hukum-hakam Islam dalam kehidupan harian',
          'Ilmu yang mengkaji sejarah perkembangan tamadun Islam dari zaman Nabi hingga kini',
          'Cabang falsafah Islam yang membahaskan kewujudan Allah dan sifat-sifat-Nya',
        ],
        answer: 0,
        explanation: 'Tasawwur Islam ialah WORLDVIEW atau gambaran menyeluruh tentang realiti alam, manusia, dan kehidupan berdasarkan akidah Islam. Ia membentuk cara berfikir, nilai, dan tindakan seorang Muslim dalam semua aspek kehidupan.',
      },
      {
        topic: 'Konsep Khalifah',
        question: 'Apakah konsep KHALIFAH dalam Islam?',
        options: [
          'Manusia sebagai wakil Allah di muka bumi yang bertanggungjawab memakmurkan alam dan melaksanakan syariat-Nya',
          'Pemimpin negara Islam yang dilantik melalui pilihan raya demokratik',
          'Gelaran khas untuk ulama yang mempunyai autoriti dalam mengeluarkan fatwa',
          'Sistem pemerintahan monarki dalam tamadun Islam',
        ],
        answer: 0,
        explanation: 'Khalifah bermaksud WAKIL atau PENGGANTI Allah di muka bumi. Manusia dilantik sebagai khalifah untuk memakmurkan bumi (istikhlaf), melaksanakan perintah Allah, dan menjaga alam dengan bertanggungjawab. (Surah al-Baqarah: 30)',
      },
      {
        topic: 'Tauhid',
        question: 'Apakah yang dimaksudkan dengan TAUHID RUBUBIYYAH?',
        options: [
          'Pengakuan bahawa Allah SWT adalah satu-satunya pencipta, pemelihara, dan pentadbir alam semesta',
          'Pengakuan bahawa hanya Allah SWT sahaja yang berhak disembah dan ditaati',
          'Pengakuan bahawa Allah SWT memiliki nama-nama dan sifat-sifat yang sempurna',
          'Pengakuan bahawa Allah SWT adalah Maha Esa dalam zat-Nya tanpa sekutu',
        ],
        answer: 0,
        explanation: 'Tauhid Rububiyyah ialah pengakuan bahawa Allah adalah satu-satunya RABB — Pencipta, Pemelihara, dan Pentadbir alam. Tauhid Uluhiyyah pula ialah pengakuan bahawa Allah satu-satunya yang layak disembah. Tauhid Asma\' wa Sifat pula berkaitan nama-nama dan sifat-Nya.',
      },
      {
        topic: 'Konsep Manusia',
        question: 'Dalam pandangan Islam, apakah TUJUAN PENCIPTAAN MANUSIA?',
        options: [
          'Untuk beribadah kepada Allah SWT dan menjalankan tugas sebagai khalifah di muka bumi',
          'Untuk mencari kebahagiaan dan kejayaan dalam kehidupan dunia semata-mata',
          'Untuk membangunkan tamadun manusia melalui sains dan teknologi',
          'Untuk mencapai kesempurnaan moral melalui falsafah dan pemikiran rasional',
        ],
        answer: 0,
        explanation: 'Allah SWT berfirman: "Dan Aku tidak menciptakan jin dan manusia melainkan supaya mereka menyembah-Ku" (Surah al-Zariyat: 56). Ibadah dalam Islam bersifat menyeluruh — mencakupi semua aspek kehidupan, bukan hanya ritual semata-mata.',
      },
      {
        topic: 'Sistem Sosial',
        question: 'Apakah yang dimaksudkan dengan AL-\'ADALAH (keadilan) dalam sistem sosial Islam?',
        options: [
          'Meletakkan sesuatu pada tempatnya yang betul berdasarkan hak masing-masing tanpa diskriminasi',
          'Persamaan mutlak antara semua manusia dalam segala aspek kehidupan',
          'Sistem undang-undang yang menghukum pesalah tanpa mengira status sosial',
          'Prinsip demokrasi yang menjamin hak asasi setiap warganegara',
        ],
        answer: 0,
        explanation: 'Al-\'Adalah (keadilan) dalam Islam bermaksud meletakkan sesuatu PADA TEMPATNYA yang betul — memberikan hak kepada yang berhak. Ia berbeza dengan kesamarataan (musawah) kerana Islam mengiktiraf perbezaan tanggungjawab dan peranan berdasarkan hikmah.',
      },
      {
        topic: 'Ilmu dalam Islam',
        question: 'Dalam pandangan Islam, apakah hubungan antara ILMU dan AMAL?',
        options: [
          'Ilmu dan amal adalah saling berkait — ilmu tanpa amal adalah sia-sia, dan amal tanpa ilmu adalah sesat',
          'Ilmu adalah lebih utama daripada amal kerana niat yang benar sudah memadai',
          'Amal adalah lebih penting daripada ilmu kerana yang dinilai adalah perbuatan zahir',
          'Ilmu dan amal adalah dua perkara yang terpisah dan boleh diamalkan secara bebas',
        ],
        answer: 0,
        explanation: 'Islam menekankan ilmu dan amal mestilah BERSEPADU. Sabda Nabi: "Sesiapa yang dikehendaki Allah kebaikan baginya, Allah akan fahamkan dia dalam agama" (Hadith Mutafaq \'Alaih). Ilmu tanpa amal adalah hujah yang memberat, amal tanpa ilmu boleh membawa kesesatan.',
      },
      {
        topic: 'Konsep Ummah',
        question: 'Apakah yang dimaksudkan dengan UMMAH dalam konteks Tasawwur Islam?',
        options: [
          'Komuniti Muslim yang bersatu padu atas dasar akidah Islam, melampaui sempadan geografi dan keturunan',
          'Penduduk sesebuah negara Islam yang tertakluk kepada undang-undang syariah',
          'Kumpulan ulama yang bertanggungjawab memimpin umat Islam dalam hal agama',
          'Masyarakat Arab yang merupakan umat pertama yang menerima Islam',
        ],
        answer: 0,
        explanation: 'Ummah dalam Islam ialah komuniti Muslim sejagat yang disatukan oleh AKIDAH, bukan oleh bangsa, bahasa, atau sempadan negara. Allah SWT berfirman: "Sesungguhnya umat kamu ini adalah umat yang satu" (Surah al-Anbiya\': 92).',
      },
      {
        topic: 'Sistem Politik',
        question: 'Apakah konsep SYURA dalam sistem politik Islam?',
        options: [
          'Musyawarah atau perundingan bersama dalam membuat keputusan penting, berdasarkan firman Allah dalam Surah Ali Imran: 159',
          'Sistem demokrasi liberal yang mengutamakan suara majoriti dalam semua urusan',
          'Pemerintahan autokratik oleh seorang khalifah yang berkuasa mutlak',
          'Sistem pilihan raya bebas untuk memilih pemimpin dalam negara Islam',
        ],
        answer: 0,
        explanation: 'Syura ialah prinsip MUSYAWARAH (bermesyuarat) dalam membuat keputusan. Allah berfirman: "...dan bermesyuaratlah dengan mereka dalam urusan (pemerintahan)" (Ali Imran: 159). Syura berbeza dengan demokrasi liberal kerana terikat dengan batas-batas syariah.',
      },
      {
        topic: 'Alam Semesta',
        question: 'Dalam Tasawwur Islam, apakah pandangan Islam terhadap ALAM SEMESTA?',
        options: [
          'Alam semesta adalah ciptaan Allah yang merupakan tanda (ayat) kebesaran-Nya dan diamanahkan kepada manusia untuk diurus dengan bertanggungjawab',
          'Alam semesta adalah entiti bebas yang tidak ada kaitan dengan pencipta selepas ia diciptakan',
          'Alam semesta adalah ilusi dan hanya alam akhirat yang nyata dan penting',
          'Alam semesta diciptakan untuk dinikmati dan dieksploitasi sepenuhnya oleh manusia',
        ],
        answer: 0,
        explanation: 'Alam semesta (al-kawn) adalah CIPTAAN Allah dan merupakan ayat (tanda) kebesaran-Nya. Manusia sebagai khalifah diamanahkan untuk mengurus alam dengan bertanggungjawab, bukan mengeksploitasi. Setiap kerosakan yang dibuat akan dipertanggungjawabkan di akhirat.',
      },
      {
        topic: 'Dunia dan Akhirat',
        question: 'Apakah perbezaan antara DUNIA dan AKHIRAT dalam perspektif Islam?',
        options: [
          'Dunia adalah tempat sementara untuk beramal, manakala akhirat adalah kehidupan kekal yang merupakan matlamat sebenar seorang Muslim',
          'Dunia dan akhirat sama penting dan harus diutamakan secara sama rata',
          'Dunia adalah alam nyata yang harus diutamakan, manakala akhirat adalah alam ghaib yang tidak pasti',
          'Dunia adalah tempat menderita dan akhirat adalah ganjaran bagi mereka yang meninggalkan dunia',
        ],
        answer: 0,
        explanation: 'Islam mengajar bahawa dunia adalah LADANG AKHIRAT (al-dunya mazra\'at al-akhirah) — tempat sementara untuk beramal. Akhirat adalah kehidupan KEKAL yang merupakan matlamat sebenar. Namun Islam tidak menolak dunia — sebaliknya menuntut keseimbangan (tawazun) antara keduanya.',
      },
    ],
  },
};

// =============================================
// STATE
// =============================================

let activeBank = null;
let current = 0;
let selected = [];
let submitted = false;

// =============================================
// DOM
// =============================================

const subjectPicker  = document.getElementById('subjectPicker');
const quizProgress   = document.getElementById('quizProgress');
const progressFill   = document.getElementById('progressFill');
const progressLabel  = document.getElementById('progressLabel');
const topicBadge     = document.getElementById('topicBadge');
const questionNumber = document.getElementById('questionNumber');
const questionText   = document.getElementById('questionText');
const optionsGrid    = document.getElementById('optionsGrid');
const explanationBox = document.getElementById('explanationBox');
const explanationText= document.getElementById('explanationText');
const btnPrev        = document.getElementById('btnPrev');
const btnNext        = document.getElementById('btnNext');
const btnSubmit      = document.getElementById('btnSubmit');
const quizCard       = document.getElementById('quizCard');
const resultsCard    = document.getElementById('resultsCard');
const scoreNumber    = document.getElementById('scoreNumber');
const scoreTotal     = document.getElementById('scoreTotal');
const scorePercent   = document.getElementById('scorePercent');
const scoreMsg       = document.getElementById('scoreMsg');
const reviewList     = document.getElementById('reviewList');
const btnRetry        = document.getElementById('btnRetry');
const resultsSubtitle = document.getElementById('resultsSubtitle');
const quizBackRow     = document.getElementById('quizBackRow');

// =============================================
// SUBJECT PICKER
// =============================================

document.querySelectorAll('.quiz-subject-card').forEach((card) => {
  card.addEventListener('click', () => {
    const key = card.dataset.subject;
    startQuiz(key);
  });
});

function startQuiz(key) {
  activeBank = banks[key];
  current = 0;
  selected = new Array(activeBank.questions.length).fill(null);
  submitted = false;

  subjectPicker.hidden = true;
  quizProgress.hidden  = false;
  quizCard.hidden      = false;
  quizBackRow.hidden   = false;
  resultsCard.hidden   = true;

  render();
}

// =============================================
// RENDER QUESTION
// =============================================

function render() {
  const q = activeBank.questions[current];
  const total = activeBank.questions.length;

  // Progress
  const pct = Math.round(((current + 1) / total) * 100);
  progressFill.style.width = pct + '%';
  progressLabel.textContent = `Soalan ${current + 1} daripada ${total}`;

  // Header
  topicBadge.textContent   = q.topic;
  questionNumber.textContent = `Soalan ${current + 1}`;
  questionText.textContent = q.question;

  // Options
  optionsGrid.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';

    const letter = document.createElement('span');
    letter.className = 'quiz-option__letter';
    letter.textContent = String.fromCharCode(65 + i);

    const text = document.createElement('span');
    text.className = 'quiz-option__text';
    text.textContent = opt;

    btn.appendChild(letter);
    btn.appendChild(text);

    if (submitted) {
      btn.disabled = true;
      if (i === q.answer)              btn.classList.add('is-correct');
      else if (selected[current] === i) btn.classList.add('is-wrong');
      else                              btn.classList.add('is-dimmed');
    } else if (selected[current] === i) {
      btn.classList.add('is-selected');
    }

    btn.addEventListener('click', () => selectOption(i));
    optionsGrid.appendChild(btn);
  });

  // Explanation
  if (submitted) {
    explanationText.textContent = q.explanation;
    explanationBox.hidden = false;
  } else {
    explanationBox.hidden = true;
  }

  // Nav buttons
  btnPrev.disabled = current === 0;
  btnNext.hidden   = current === total - 1;
  btnSubmit.hidden = current !== total - 1 || submitted;
  btnNext.disabled = !submitted && selected[current] === null;
}

// =============================================
// SELECT OPTION
// =============================================

function selectOption(index) {
  if (submitted) return;
  selected[current] = index;
  render();
}

// =============================================
// NAVIGATION
// =============================================

btnPrev.addEventListener('click', () => { if (current > 0) { current--; render(); } });
btnNext.addEventListener('click', () => {
  if (current < activeBank.questions.length - 1) { current++; render(); }
});

// =============================================
// SUBMIT
// =============================================

btnSubmit.addEventListener('click', () => {
  const unanswered = selected.indexOf(null);
  if (unanswered !== -1) {
    current = unanswered;
    render();
    showToast('Sila jawab semua soalan sebelum menghantar.');
    return;
  }
  submitted = true;
  showResults();
});

// =============================================
// RESULTS
// =============================================

function showResults() {
  const qs = activeBank.questions;
  const correct = selected.filter((s, i) => s === qs[i].answer).length;
  const pct = Math.round((correct / qs.length) * 100);

  if (resultsSubtitle) resultsSubtitle.textContent = `${activeBank.icon} ${activeBank.label} — Dar-alhikmah`;
  scoreNumber.textContent  = correct;
  scoreTotal.textContent   = `/ ${qs.length}`;
  scorePercent.textContent = pct + '%';

  let msg = '';
  if (pct === 100)    msg = 'Cemerlang! Gred A+ dalam genggaman anda!';
  else if (pct >= 80) msg = 'Bagus sekali! Teruskan usaha untuk mencapai A+!';
  else if (pct >= 60) msg = 'Baik! Ulang kaji bab yang kurang jelas dan cuba lagi.';
  else if (pct >= 40) msg = 'Perlu usaha lebih. Tumpukan pada topik yang salah.';
  else                msg = 'Jangan putus asa! Semak semula nota dan cuba lagi.';
  scoreMsg.textContent = msg;

  reviewList.innerHTML = '';
  qs.forEach((q, i) => {
    const isCorrect = selected[i] === q.answer;
    const item = document.createElement('div');
    item.className = `review-item ${isCorrect ? 'review-item--correct' : 'review-item--wrong'}`;
    item.innerHTML = `
      <div class="review-item__header">
        <span class="review-item__icon">${isCorrect ? '✓' : '✗'}</span>
        <span class="review-item__q">Soalan ${i + 1} — <em>${q.topic}</em></span>
      </div>
      <p class="review-item__question">${q.question}</p>
      <p class="review-item__answer"><strong>Jawapan anda:</strong> ${selected[i] !== null ? String.fromCharCode(65 + selected[i]) + '. ' + q.options[selected[i]] : '—'}</p>
      ${!isCorrect ? `<p class="review-item__correct"><strong>Jawapan betul:</strong> ${String.fromCharCode(65 + q.answer)}. ${q.options[q.answer]}</p>` : ''}
      <p class="review-item__explanation">${q.explanation}</p>
    `;
    reviewList.appendChild(item);
  });

  quizCard.hidden    = true;
  quizProgress.hidden = true;
  quizBackRow.hidden  = true;
  resultsCard.hidden = false;
  resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// =============================================
// RETRY / CHANGE SUBJECT
// =============================================

btnRetry.addEventListener('click', () => {
  startQuiz(Object.keys(banks).find(k => banks[k] === activeBank));
});

function goBackToSubjectPicker() {
  resultsCard.hidden   = true;
  quizProgress.hidden  = true;
  quizCard.hidden      = true;
  quizBackRow.hidden   = true;
  subjectPicker.hidden = false;
  subjectPicker.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.getElementById('btnBackToSubject')?.addEventListener('click', goBackToSubjectPicker);
document.getElementById('btnChangeSubject')?.addEventListener('click', goBackToSubjectPicker);

// =============================================
// TOAST
// =============================================

function showToast(msg) {
  let toast = document.getElementById('quizToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'quizToast';
    toast.className = 'quiz-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('is-visible');
  setTimeout(() => toast.classList.remove('is-visible'), 3000);
}
