import type { PageId, PageMeta, RealWorldObject, ShapeDefinition } from '../types/mpi';

export const PAGES: Record<PageId, PageMeta> = {
  H01: {
    id: 'H01',
    number: 1,
    title: 'Jelajah Bangun Datar',
    section: 'Pembuka',
    narrationText:
      'Jelajah Bangun Datar. Ayo mengenali dan membandingkan segitiga serta segi empat! Tekan tombol Mulai untuk membuka menu pembelajaran.',
    next: 'H02',
  },
  H02: {
    id: 'H02',
    number: 2,
    title: 'Menu Pembelajaran',
    section: 'Pembuka',
    narrationText:
      'Menu Utama Jelajah Bangun Datar. Pilih bagian yang ingin kamu pelajari: Petunjuk, Tujuan, Mengenal Segitiga, Mengenal Segi Empat, Bandingkan Bangun, Kuis, atau Refleksi.',
    prev: 'H01',
    next: 'H03',
  },
  H03: {
    id: 'H03',
    number: 3,
    title: 'Panduan Belajar',
    section: 'Pembuka',
    narrationText:
      'Amati gambar. Perhatikan jumlah sisi, titik sudut, panjang sisi, besar sudut, dan sisi sejajar. Pilih jawaban atau seret kartu sesuai instruksi.',
    prev: 'H02',
    next: 'H04',
  },
  H04: {
    id: 'H04',
    number: 4,
    title: 'Tujuan Pembelajaran',
    section: 'Pembuka',
    narrationText:
      'Setelah belajar, kamu dapat mengenali jenis segitiga dan segi empat serta menjelaskan persamaan dan perbedaannya.',
    prev: 'H03',
    next: 'H05',
  },
  H05: {
    id: 'H05',
    number: 5,
    title: 'Pemantik: Bangun di Sekitar Kita',
    section: 'Materi',
    narrationText:
      'Di sekitar kita, benda apa yang memiliki bentuk segitiga atau segi empat? Amati rambu, ubin, buku, jendela, layang-layang, dan potongan atap. Benda nyata dapat memiliki bentuk yang mendekati bangun datar.',
    prev: 'H04',
    next: 'H06',
  },
  H06: {
    id: 'H06',
    number: 6,
    title: 'Mengenal Segitiga',
    section: 'Materi',
    narrationText:
      'Segitiga adalah bangun datar yang memiliki 3 sisi dan 3 titik sudut. Segitiga dapat dikelompokkan menurut panjang sisinya menjadi sama sisi, sama kaki, dan sembarang, serta menurut sudutnya menjadi lancip, siku-siku, dan tumpul.',
    prev: 'H05',
    next: 'H07',
  },
  H07: {
    id: 'H07',
    number: 7,
    title: 'Membandingkan Segitiga',
    section: 'Materi',
    narrationText:
      'Mari membandingkan ciri segitiga berdasarkan sisi dan sudutnya. Klasifikasi berdasarkan sisi dan sudut merupakan dua cara berbeda sehingga satu segitiga dapat masuk satu kategori dari masing-masing cara.',
    prev: 'H06',
    next: 'H08',
  },
  H08: {
    id: 'H08',
    number: 8,
    title: 'Mengenal Segi Empat',
    section: 'Materi',
    narrationText:
      'Segi empat adalah bangun datar yang memiliki 4 sisi dan 4 titik sudut. Buka setiap kartu untuk mengenal persegi, persegi panjang, jajargenjang, trapesium, belah ketupat, dan layang-layang.',
    prev: 'H07',
    next: 'H09',
  },
  H09: {
    id: 'H09',
    number: 9,
    title: 'Ciri dan Perbandingan Segi Empat',
    section: 'Materi',
    narrationText:
      'Periksa ciri sisi sama panjang, sisi sejajar, dan sudut siku-siku pada keenam segi empat. Jangan tertukar oleh tampilan atau arah putaran bangun, periksa tanda pada gambar.',
    prev: 'H08',
    next: 'H10',
  },
  H10: {
    id: 'H10',
    number: 10,
    title: 'Rangkuman Materi',
    section: 'Rangkuman',
    narrationText:
      'Segitiga memiliki 3 sisi dan 3 titik sudut. Segi empat memiliki 4 sisi dan 4 titik sudut. Bangun datar dibedakan melalui sifat sisi, sudut, dan kesejajaran.',
    prev: 'H09',
    next: 'H11',
  },
  H11: {
    id: 'H11',
    number: 11,
    title: 'Kuis 1: Pilihan Ganda',
    section: 'Kuis',
    narrationText:
      'Soal pertama. Bangun datar yang memiliki 3 sisi dan 3 titik sudut adalah: A Persegi, B Segitiga, C Trapesium, atau D Layang-layang.',
    prev: 'H10',
    next: 'H12',
  },
  H12: {
    id: 'H12',
    number: 12,
    title: 'Kuis 2: Benar atau Salah',
    section: 'Kuis',
    narrationText:
      'Soal kedua. Perhatikan pernyataan berikut: Persegi dan persegi panjang sama-sama memiliki empat sudut siku-siku. Apakah pernyataan ini benar atau salah?',
    prev: 'H11',
    next: 'H13',
  },
  H13: {
    id: 'H13',
    number: 13,
    title: 'Kuis 3: Isian Singkat',
    section: 'Kuis',
    narrationText:
      'Soal ketiga. Bangun segi empat yang memiliki empat sisi sama panjang dan empat sudut siku-siku adalah bangun apa? Tuliskan jawabanmu.',
    prev: 'H12',
    next: 'H14',
  },
  H14: {
    id: 'H14',
    number: 14,
    title: 'Refleksi Pembelajaran',
    section: 'Penutup',
    narrationText:
      'Bangun apa yang paling mudah kamu kenali? Bangun apa yang masih membingungkan? Jelaskan satu persamaan dan satu perbedaan antara persegi dan persegi panjang.',
    prev: 'H13',
    next: 'H15',
  },
  H15: {
    id: 'H15',
    number: 15,
    title: 'Referensi dan Sumber',
    section: 'Penutup',
    narrationText:
      'Halaman referensi memuat rujukan buku Matematika kelas 5, capaian pembelajaran fase B, dan sumber aset ilustrasi yang digunakan pada media ini.',
    prev: 'H14',
    next: 'H16',
  },
  H16: {
    id: 'H16',
    number: 16,
    title: 'Selesai Belajar',
    section: 'Penutup',
    narrationText:
      'Hebat! Kamu telah belajar mengenali dan membandingkan segitiga serta segi empat. Terus amati bentuk-bentuk di sekitarmu.',
    prev: 'H15',
  },
};

export const PAGE_ORDER: PageId[] = [
  'H01',
  'H02',
  'H03',
  'H04',
  'H05',
  'H06',
  'H07',
  'H08',
  'H09',
  'H10',
  'H11',
  'H12',
  'H13',
  'H14',
  'H15',
  'H16',
];

export const REAL_WORLD_OBJECTS: RealWorldObject[] = [
  {
    id: 'rambu',
    name: 'Rambu Peringatan',
    shapeType: 'segitiga',
    specificShape: 'Segitiga Sama Sisi',
    description: 'Memiliki 3 sisi yang panjangnya sama dan 3 titik sudut lancip.',
    hint: 'Hitung tepi lurus di sekeliling papan rambu ini: ada 3 sisi dan 3 pojok.',
  },
  {
    id: 'ubin',
    name: 'Ubin Lantai',
    shapeType: 'segi-empat',
    specificShape: 'Persegi',
    description: 'Memiliki 4 sisi sama panjang dan 4 sudut siku-siku.',
    hint: 'Keempat sisi ubin sama panjang dan keempat sudutnya tegak lurus (90°).',
  },
  {
    id: 'buku',
    name: 'Buku Tulis',
    shapeType: 'segi-empat',
    specificShape: 'Persegi Panjang',
    description: 'Memiliki 4 sisi dengan sisi berhadapan sama panjang serta 4 sudut siku-siku.',
    hint: 'Dua sisi panjang dan dua sisi pendek saling berhadapan, sudutnya siku-siku.',
  },
  {
    id: 'jendela',
    name: 'Jendela Kelas',
    shapeType: 'segi-empat',
    specificShape: 'Persegi Panjang / Persegi',
    description: 'Bingkai jendela memiliki 4 sisi lurus, 4 titik sudut, dan sisi berhadapan sejajar.',
    hint: 'Amati bingkai luarnya: ada 4 sisi dan 4 sudut siku-siku.',
  },
  {
    id: 'layangan',
    name: 'Layang-layang',
    shapeType: 'segi-empat',
    specificShape: 'Layang-layang',
    description: 'Memiliki 4 sisi dengan dua pasang sisi berdekatan yang sama panjang.',
    hint: 'Dua sisi atas sama panjang dan dua sisi bawah juga sama panjang.',
  },
  {
    id: 'atap',
    name: 'Potongan Atap Rumah',
    shapeType: 'segitiga',
    specificShape: 'Segitiga Sama Kaki',
    description: 'Bagian depan atap berbentuk segitiga dengan dua sisi miring sama panjang.',
    hint: 'Perhatikan bagian depan atap yang membentuk 3 sisi dan 3 titik sudut.',
  },
];

export const TRIANGLE_SHAPES: ShapeDefinition[] = [
  {
    id: 'segitiga-sama-sisi',
    name: 'Segitiga Sama Sisi',
    category: 'segitiga-sisi',
    sideCount: 3,
    vertexCount: 3,
    shortRule: 'Ketiga sisinya sama panjang.',
    keyProperties: [
      'Memiliki 3 sisi dengan panjang yang tepat sama (ditandai garis strip satu).',
      'Memiliki 3 titik sudut yang besarnya sama (masing-masing 60°).',
      'Tetap menjadi segitiga sama sisi meskipun diputar ke segala arah.',
    ],
    vertices: [
      { x: 120, y: 48, label: 'A' },
      { x: 50, y: 170, label: 'B' },
      { x: 190, y: 170, label: 'C' },
    ],
    edges: [
      { from: 0, to: 1, tickCount: 1 },
      { from: 1, to: 2, tickCount: 1 },
      { from: 2, to: 0, tickCount: 1 },
    ],
    angles: [
      { vertexIndex: 0, arcCount: 1, degreeLabel: '60°' },
      { vertexIndex: 1, arcCount: 1, degreeLabel: '60°' },
      { vertexIndex: 2, arcCount: 1, degreeLabel: '60°' },
    ],
    comparisonProfile: {
      sisiSama: 'Tidak wajib sama',
      sisiSejajar: 'Tidak ada',
      sudutSiku: 'Tidak wajib siku-siku',
    },
  },
  {
    id: 'segitiga-sama-kaki',
    name: 'Segitiga Sama Kaki',
    category: 'segitiga-sisi',
    sideCount: 3,
    vertexCount: 3,
    shortRule: 'Memiliki 2 sisi yang sama panjang.',
    keyProperties: [
      'Memiliki 2 sisi (kaki) yang sama panjang, ditandai satu strip pada kedua kaki.',
      'Satu sisi alas memiliki panjang berbeda.',
      'Dua sudut di bagian alas besarnya sama.',
    ],
    vertices: [
      { x: 120, y: 42, label: 'P' },
      { x: 72, y: 184, label: 'Q' },
      { x: 168, y: 184, label: 'R' },
    ],
    edges: [
      { from: 0, to: 1, tickCount: 1 },
      { from: 1, to: 2, tickCount: 0 },
      { from: 2, to: 0, tickCount: 1 },
    ],
    angles: [
      { vertexIndex: 0, arcCount: 2 },
      { vertexIndex: 1, arcCount: 1 },
      { vertexIndex: 2, arcCount: 1 },
    ],
    comparisonProfile: {
      sisiSama: 'Tidak wajib sama',
      sisiSejajar: 'Tidak ada',
      sudutSiku: 'Tidak wajib siku-siku',
    },
  },
  {
    id: 'segitiga-sembarang',
    name: 'Segitiga Sembarang',
    category: 'segitiga-sisi',
    sideCount: 3,
    vertexCount: 3,
    shortRule: 'Tidak memiliki sisi yang sama panjang.',
    keyProperties: [
      'Ketiga sisinya memiliki panjang yang berbeda-beda.',
      'Ketiga sudutnya juga memiliki besar yang berbeda-beda.',
      'Tetap memiliki 3 sisi dan 3 titik sudut.',
    ],
    vertices: [
      { x: 56, y: 66, label: 'K' },
      { x: 194, y: 102, label: 'L' },
      { x: 92, y: 184, label: 'M' },
    ],
    edges: [
      { from: 0, to: 1, tickCount: 1 },
      { from: 1, to: 2, tickCount: 2 },
      { from: 2, to: 0, tickCount: 3 },
    ],
    angles: [
      { vertexIndex: 0, arcCount: 1 },
      { vertexIndex: 1, arcCount: 2 },
      { vertexIndex: 2, arcCount: 3 },
    ],
    comparisonProfile: {
      sisiSama: 'Tidak wajib sama',
      sisiSejajar: 'Tidak ada',
      sudutSiku: 'Tidak wajib siku-siku',
    },
  },
  {
    id: 'segitiga-lancip',
    name: 'Segitiga Lancip',
    category: 'segitiga-sudut',
    sideCount: 3,
    vertexCount: 3,
    shortRule: 'Ketiga sudutnya kurang dari 90°.',
    keyProperties: [
      'Semua (ketiga) sudutnya berupa sudut lancip (< 90°).',
      'Tidak memiliki sudut siku-siku maupun sudut tumpul.',
      'Dapat sekaligus berupa segitiga sama sisi, sama kaki, atau sembarang.',
    ],
    vertices: [
      { x: 112, y: 46, label: 'A' },
      { x: 52, y: 176, label: 'B' },
      { x: 188, y: 168, label: 'C' },
    ],
    edges: [
      { from: 0, to: 1, tickCount: 0 },
      { from: 1, to: 2, tickCount: 0 },
      { from: 2, to: 0, tickCount: 0 },
    ],
    angles: [
      { vertexIndex: 0, arcCount: 1, degreeLabel: '<90°' },
      { vertexIndex: 1, arcCount: 1, degreeLabel: '<90°' },
      { vertexIndex: 2, arcCount: 1, degreeLabel: '<90°' },
    ],
    comparisonProfile: {
      sisiSama: 'Tidak wajib sama',
      sisiSejajar: 'Tidak ada',
      sudutSiku: 'Tidak wajib siku-siku',
    },
  },
  {
    id: 'segitiga-siku-siku',
    name: 'Segitiga Siku-siku',
    category: 'segitiga-sudut',
    sideCount: 3,
    vertexCount: 3,
    shortRule: 'Memiliki satu sudut tepat 90°.',
    keyProperties: [
      'Memiliki tepat satu sudut siku-siku (90°), ditandai kotak sudut.',
      'Dua sudut lainnya pasti berupa sudut lancip (< 90°).',
      'Sisi terpanjangnya berada tepat di depan sudut siku-siku.',
    ],
    vertices: [
      { x: 64, y: 52, label: 'A' },
      { x: 64, y: 176, label: 'B' },
      { x: 188, y: 176, label: 'C' },
    ],
    edges: [
      { from: 0, to: 1, tickCount: 0 },
      { from: 1, to: 2, tickCount: 0 },
      { from: 2, to: 0, tickCount: 0 },
    ],
    angles: [
      { vertexIndex: 0, arcCount: 1 },
      { vertexIndex: 1, isRightAngle: true, degreeLabel: '90°' },
      { vertexIndex: 2, arcCount: 1 },
    ],
    comparisonProfile: {
      sisiSama: 'Tidak wajib sama',
      sisiSejajar: 'Tidak ada',
      sudutSiku: 'Tidak wajib siku-siku',
    },
  },
  {
    id: 'segitiga-tumpul',
    name: 'Segitiga Tumpul',
    category: 'segitiga-sudut',
    sideCount: 3,
    vertexCount: 3,
    shortRule: 'Memiliki satu sudut lebih dari 90°.',
    keyProperties: [
      'Memiliki tepat satu sudut tumpul (> 90°).',
      'Dua sudut lainnya berupa sudut lancip (< 90°).',
      'Sudut tumpul tampak terbuka lebar.',
    ],
    vertices: [
      { x: 42, y: 84, label: 'D' },
      { x: 94, y: 168, label: 'E' },
      { x: 198, y: 168, label: 'F' },
    ],
    edges: [
      { from: 0, to: 1, tickCount: 0 },
      { from: 1, to: 2, tickCount: 0 },
      { from: 2, to: 0, tickCount: 0 },
    ],
    angles: [
      { vertexIndex: 0, arcCount: 1 },
      { vertexIndex: 1, arcCount: 2, degreeLabel: '>90°' },
      { vertexIndex: 2, arcCount: 1 },
    ],
    comparisonProfile: {
      sisiSama: 'Tidak wajib sama',
      sisiSejajar: 'Tidak ada',
      sudutSiku: 'Tidak wajib siku-siku',
    },
  },
];

export const QUADRILATERAL_SHAPES: ShapeDefinition[] = [
  {
    id: 'persegi',
    name: 'Persegi',
    category: 'segi-empat',
    sideCount: 4,
    vertexCount: 4,
    shortRule: '4 sisi sama panjang dan 4 sudut siku-siku.',
    keyProperties: [
      'Memiliki 4 sisi yang sama panjang (ditandai satu strip pada semua sisi).',
      'Memiliki 4 sudut siku-siku (90°).',
      'Dua pasang sisi yang berhadapan saling sejajar.',
    ],
    commonMistakeNote:
      'Jika persegi diputar 45° seperti bentuk wajik, bangun ini tetap persegi selama keempat sudutnya siku-siku (90°)!',
    vertices: [
      { x: 60, y: 60, label: 'A' },
      { x: 180, y: 60, label: 'B' },
      { x: 180, y: 180, label: 'C' },
      { x: 60, y: 180, label: 'D' },
    ],
    edges: [
      { from: 0, to: 1, tickCount: 1, parallelCount: 1 },
      { from: 1, to: 2, tickCount: 1, parallelCount: 2 },
      { from: 2, to: 3, tickCount: 1, parallelCount: 1 },
      { from: 3, to: 0, tickCount: 1, parallelCount: 2 },
    ],
    angles: [
      { vertexIndex: 0, isRightAngle: true, degreeLabel: '90°' },
      { vertexIndex: 1, isRightAngle: true, degreeLabel: '90°' },
      { vertexIndex: 2, isRightAngle: true, degreeLabel: '90°' },
      { vertexIndex: 3, isRightAngle: true, degreeLabel: '90°' },
    ],
    comparisonProfile: {
      sisiSama: '4 sisi sama',
      sisiSejajar: '2 pasang sejajar',
      sudutSiku: '4 sudut siku-siku',
    },
  },
  {
    id: 'persegi-panjang',
    name: 'Persegi Panjang',
    category: 'segi-empat',
    sideCount: 4,
    vertexCount: 4,
    shortRule: 'Sisi berhadapan sama panjang dan 4 sudut siku-siku.',
    keyProperties: [
      'Memiliki 2 pasang sisi berhadapan yang sama panjang dan sejajar.',
      'Keempat sudutnya merupakan sudut siku-siku (90°).',
      'Berbeda dengan persegi, keempat sisinya tidak harus sama panjang.',
    ],
    commonMistakeNote:
      'Baik berdiri tegak maupun tidur mendatar, persegi panjang tetap memiliki 4 sudut siku-siku dan sisi berhadapan sama panjang.',
    vertices: [
      { x: 42, y: 74, label: 'P' },
      { x: 198, y: 74, label: 'Q' },
      { x: 198, y: 166, label: 'R' },
      { x: 42, y: 166, label: 'S' },
    ],
    edges: [
      { from: 0, to: 1, tickCount: 1, parallelCount: 1 },
      { from: 1, to: 2, tickCount: 2, parallelCount: 2 },
      { from: 2, to: 3, tickCount: 1, parallelCount: 1 },
      { from: 3, to: 0, tickCount: 2, parallelCount: 2 },
    ],
    angles: [
      { vertexIndex: 0, isRightAngle: true, degreeLabel: '90°' },
      { vertexIndex: 1, isRightAngle: true, degreeLabel: '90°' },
      { vertexIndex: 2, isRightAngle: true, degreeLabel: '90°' },
      { vertexIndex: 3, isRightAngle: true, degreeLabel: '90°' },
    ],
    comparisonProfile: {
      sisiSama: '2 pasang berhadapan sama',
      sisiSejajar: '2 pasang sejajar',
      sudutSiku: '4 sudut siku-siku',
    },
  },
  {
    id: 'jajargenjang',
    name: 'Jajargenjang',
    category: 'segi-empat',
    sideCount: 4,
    vertexCount: 4,
    shortRule: 'Dua pasang sisi berhadapan sejajar dan sama panjang.',
    keyProperties: [
      'Memiliki 2 pasang sisi berhadapan yang sejajar dan sama panjang.',
      'Sudut yang berhadapan sama besar, tetapi tidak harus siku-siku.',
      'Memiliki 2 sudut lancip dan 2 sudut tumpul pada bentuk miring.',
    ],
    commonMistakeNote:
      'Jangan tertukar dengan belah ketupat! Pada jajargenjang umum, pasangan sisi bersebelahan tidak sama panjang (satu pasang lebih panjang, satu pasang lebih pendek).',
    vertices: [
      { x: 74, y: 70, label: 'K' },
      { x: 196, y: 70, label: 'L' },
      { x: 166, y: 170, label: 'M' },
      { x: 44, y: 170, label: 'N' },
    ],
    edges: [
      { from: 0, to: 1, tickCount: 1, parallelCount: 1 },
      { from: 1, to: 2, tickCount: 2, parallelCount: 2 },
      { from: 2, to: 3, tickCount: 1, parallelCount: 1 },
      { from: 3, to: 0, tickCount: 2, parallelCount: 2 },
    ],
    angles: [
      { vertexIndex: 0, arcCount: 2 },
      { vertexIndex: 1, arcCount: 1 },
      { vertexIndex: 2, arcCount: 2 },
      { vertexIndex: 3, arcCount: 1 },
    ],
    comparisonProfile: {
      sisiSama: '2 pasang berhadapan sama',
      sisiSejajar: '2 pasang sejajar',
      sudutSiku: 'Tidak wajib siku-siku',
    },
  },
  {
    id: 'trapesium',
    name: 'Trapesium',
    category: 'segi-empat',
    sideCount: 4,
    vertexCount: 4,
    shortRule: 'Memiliki satu pasang sisi sejajar.',
    keyProperties: [
      'Dalam media ini, trapesium didefinisikan memiliki tepat 1 pasang sisi yang sejajar.',
      'Sepasang sisi lainnya tidak sejajar (jika diteruskan akan berpotongan).',
      'Memiliki 4 sisi dan 4 titik sudut.',
    ],
    commonMistakeNote:
      'Periksa tanda panah sejajar! Hanya sisi atas dan sisi bawah yang sejajar, sedangkan sisi kiri dan kanan miring mendekat.',
    vertices: [
      { x: 76, y: 68, label: 'E' },
      { x: 164, y: 68, label: 'F' },
      { x: 198, y: 172, label: 'G' },
      { x: 42, y: 172, label: 'H' },
    ],
    edges: [
      { from: 0, to: 1, tickCount: 0, parallelCount: 1 },
      { from: 1, to: 2, tickCount: 0, parallelCount: 0 },
      { from: 2, to: 3, tickCount: 0, parallelCount: 1 },
      { from: 3, to: 0, tickCount: 0, parallelCount: 0 },
    ],
    angles: [
      { vertexIndex: 0, arcCount: 2 },
      { vertexIndex: 1, arcCount: 2 },
      { vertexIndex: 2, arcCount: 1 },
      { vertexIndex: 3, arcCount: 1 },
    ],
    comparisonProfile: {
      sisiSama: 'Tidak wajib sama',
      sisiSejajar: '1 pasang sejajar',
      sudutSiku: 'Tidak wajib siku-siku',
    },
  },
  {
    id: 'belah-ketupat',
    name: 'Belah Ketupat',
    category: 'segi-empat',
    sideCount: 4,
    vertexCount: 4,
    shortRule: '4 sisi sama panjang, sisi berhadapan sejajar.',
    keyProperties: [
      'Keempat sisinya sama panjang (ditandai satu strip pada semua sisi).',
      'Dua pasang sisi yang berhadapan sejajar.',
      'Sudut yang berhadapan sama besar, tetapi tidak harus siku-siku.',
    ],
    commonMistakeNote:
      'Perhatikan bedanya dengan persegi: persegi memiliki 4 sudut siku-siku, sedangkan belah ketupat memiliki sudut berhadapan sama besar yang bisa lancip dan tumpul.',
    vertices: [
      { x: 120, y: 44, label: 'A' },
      { x: 180, y: 120, label: 'B' },
      { x: 120, y: 196, label: 'C' },
      { x: 60, y: 120, label: 'D' },
    ],
    edges: [
      { from: 0, to: 1, tickCount: 1, parallelCount: 1 },
      { from: 1, to: 2, tickCount: 1, parallelCount: 2 },
      { from: 2, to: 3, tickCount: 1, parallelCount: 1 },
      { from: 3, to: 0, tickCount: 1, parallelCount: 2 },
    ],
    angles: [
      { vertexIndex: 0, arcCount: 1 },
      { vertexIndex: 1, arcCount: 2 },
      { vertexIndex: 2, arcCount: 1 },
      { vertexIndex: 3, arcCount: 2 },
    ],
    comparisonProfile: {
      sisiSama: '4 sisi sama',
      sisiSejajar: '2 pasang sejajar',
      sudutSiku: 'Tidak wajib siku-siku',
    },
  },
  {
    id: 'layang-layang',
    name: 'Layang-layang',
    category: 'segi-empat',
    sideCount: 4,
    vertexCount: 4,
    shortRule: 'Dua pasang sisi berdekatan sama panjang.',
    keyProperties: [
      'Memiliki 2 pasang sisi berdekatan (berdampingan) yang sama panjang.',
      'Tidak memiliki pasangan sisi yang sejajar.',
      'Memiliki sepasang sudut berhadapan yang sama besar (sudut samping kiri dan kanan).',
    ],
    commonMistakeNote:
      'Bedakan dengan belah ketupat! Belah ketupat keempat sisinya sama panjang, sedangkan layang-layang hanya dua pasang sisi berdekatan yang sama panjang.',
    vertices: [
      { x: 120, y: 40, label: 'P' },
      { x: 176, y: 96, label: 'Q' },
      { x: 120, y: 200, label: 'R' },
      { x: 64, y: 96, label: 'S' },
    ],
    edges: [
      { from: 0, to: 1, tickCount: 1, parallelCount: 0 },
      { from: 1, to: 2, tickCount: 2, parallelCount: 0 },
      { from: 2, to: 3, tickCount: 2, parallelCount: 0 },
      { from: 3, to: 0, tickCount: 1, parallelCount: 0 },
    ],
    angles: [
      { vertexIndex: 0, arcCount: 0 },
      { vertexIndex: 1, arcCount: 1 },
      { vertexIndex: 2, arcCount: 0 },
      { vertexIndex: 3, arcCount: 1 },
    ],
    comparisonProfile: {
      sisiSama: '2 pasang berdekatan sama',
      sisiSejajar: 'Tidak ada',
      sudutSiku: 'Tidak wajib siku-siku',
    },
  },
];

export const ASSESSMENT_CRITERIA = [
  {
    aspect: 'Identifikasi',
    indicator: 'Siswa menyebutkan nama bangun berdasarkan ciri-cirinya.',
  },
  {
    aspect: 'Ketepatan Konsep',
    indicator: 'Siswa menyebutkan jumlah sisi dan titik sudut dengan benar.',
  },
  {
    aspect: 'Perbandingan',
    indicator: 'Siswa menjelaskan minimal satu persamaan dan satu perbedaan dua bangun.',
  },
  {
    aspect: 'Penalaran',
    indicator: 'Siswa menggunakan sifat sisi, sudut, atau kesejajaran sebagai alasan.',
  },
];
