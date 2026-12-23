export interface StoryChapter {
  id: string;
  phase: string;
  date: string;
  title: string;
  description: string;
  image?: string;
  sceneTheme: 'bazaar' | 'oasis' | 'crescent' | 'pavilion';
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  caption: string;
  image?: string;
  sceneType: 'first-meeting' | 'oasis-panorama' | 'couple-portrait' | 'mossy-sanctuary' | 'moonlit-arch' | 'lantern-pavilion';
  accentColor: string;
}

export interface EventSchedule {
  id: string;
  title: string;
  arabicSubtitle: string;
  dateDisplay: string;
  timeDisplay: string;
  venueName: string;
  address: string;
  mapsUrl: string;
}

export interface BankAccount {
  id: string;
  bankName: string;
  bankBadge: string;
  accountNumber: string;
  accountHolder: string;
  accentGradient: string;
}

export interface CrowdfundGift {
  id: string;
  title: string;
  description: string;
  targetAmount: number;
  collectedAmount: number;
  tag: string;
  image: string;
}

export interface GuestWish {
  id: string;
  name: string;
  location: string;
  message: string;
  attendance: 'hadir' | 'ragu' | 'tidak';
  createdAt: string;
}

export type StationId =
  | 'mailbox'
  | 'pets'
  | 'gallery'
  | 'event'
  | 'gift'
  | 'couple'
  | 'wishes';

export interface WorldStation {
  id: StationId;
  label: string;
  shortLabel: string;
  bubbleText: string;
  x: number; // px along WORLD_WIDTH
  interactiveModal: boolean;
}

export const WORLD_WIDTH = 3100;

export const WEDDING_DATA = {
  couple: {
    groomShort: 'Bara',
    brideShort: 'Setiani',
    groomFull: 'Bara Pratama Putra, S.Kom',
    brideFull: 'Setiani Azzahra, S.Pd',
    groomParents: 'Putra pertama dari Bpk. H. Ahmad Fauzi & Ibu Hj. Siti Rahmawati',
    brideParents: 'Putri kedua dari Bpk. H. Hasan Al-Banna & Ibu Hj. Aminah Zahra',
    groomInstagram: '@bara.pratama',
    brideInstagram: '@setiani.azzahra',
    hashtag: '#BaraSetianiForever',
  },

  /**
   * Tanggal target untuk Countdown Timer & Kalender (Format ISO 8601 +07:00)
   * Ubah tanggal ini sesuai hari-H asli nanti.
   */
  eventDateISO: '2027-05-22T08:00:00+07:00',
  eventEndISO: '2027-05-22T15:00:00+07:00',
  dateShort: '22 . 05 . 27',
  dateFull: 'Sabtu, 22 Mei 2027',
  hijriDate: '15 Dzulhijjah 1448 H',

  /**
   * Opsional: isi dengan file MP3 masing-masing tema jika ingin memakai musik sendiri
   * (misal './assets/audio/day-meadow.mp3' & './assets/audio/night-oasis.mp3').
   * Jika kosong (""), aplikasi otomatis memutar 2 melodi bawaan berbeda:
   * - Siang: "Morning Meadow" (ceria khas pedesaan Harvest Moon)
   * - Malam: "Oasis Lullaby" (syahdu bernuansa Arabian Hijaz)
   */
  customMusicDayUrl: '',
  customMusicNightUrl: '',

  quote: {
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    translation:
      '“Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”',
    source: 'QS. Ar-Rum : 21',
  },

  schedules: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      arabicSubtitle: 'عقد النكاح',
      dateDisplay: 'Sabtu, 22 Mei 2027',
      timeDisplay: '08:00 – 10:00 WIB',
      venueName: 'Masjid Al-Mubarok Oasis',
      address: 'Jl. Harmoni Raya No. 22, Kawasan Taman Hijau, Jakarta Selatan (Placeholder)',
      mapsUrl: 'https://maps.google.com/?q=Masjid+Istiqlal+Jakarta',
    },
    {
      id: 'resepsi',
      title: 'Walimatul Ursy (Resepsi)',
      arabicSubtitle: 'وليمة العرس',
      dateDisplay: 'Sabtu, 22 Mei 2027',
      timeDisplay: '11:00 – 15:00 WIB',
      venueName: 'Paviliun Arabesque Garden Hall',
      address: 'Jl. Harmoni Raya No. 24, Kawasan Taman Hijau, Jakarta Selatan (Placeholder)',
      mapsUrl: 'https://maps.google.com/?q=Taman+Mini+Indonesia+Indah+Jakarta',
    },
  ] as EventSchedule[],

  stories: [
    {
      id: 'phase-1',
      phase: 'Bab I — Pertemuan',
      date: 'April 2025',
      title: 'Pertemuan di Pasar Lentera',
      description:
        'Di bawah cahaya hangat lentera senja dan teduhnya pepohonan, takdir mempertemukan Bara dan Setiani untuk pertama kalinya. Percakapan sederhana itu menjadi awal kisah yang penuh keberkahan.',
      image: './assets/images/story-first-meeting.jpg',
      sceneTheme: 'bazaar',
    },
    {
      id: 'phase-2',
      phase: 'Bab II — Mengenal',
      date: 'Oktober 2025',
      title: 'Langkah di Taman Oasis',
      description:
        'Seiring musim berganti di desa kecil yang tenang, kami belajar saling memahami, bertumbuh dalam doa, dan menyatukan visi untuk membangun rumah tangga yang sakinah.',
      image: './assets/images/world-bg-oasis.jpg',
      sceneTheme: 'oasis',
    },
    {
      id: 'phase-3',
      phase: 'Bab III — Khitbah',
      date: 'Januari 2027',
      title: 'Janji di Bawah Sabit',
      description:
        'Dengan restu kedua orang tua dan keluarga besar, Bara datang melamar Setiani. Sebuah ikatan niat suci dipatri dengan penuh rasa syukur.',
      image: './assets/images/world-diorama-ref.jpg',
      sceneTheme: 'crescent',
    },
    {
      id: 'phase-4',
      phase: 'Bab IV — Hari Bahagia',
      date: '22 Mei 2027',
      title: 'Menuju Ikatan Suci',
      description:
        'InsyaAllah kami akan melangkah bersama menuju gerbang pernikahan. Kehadiran serta doa restu Bapak/Ibu/Saudara/i adalah kado terindah bagi perjalanan baru kami.',
      image: './assets/images/bara-setiani-portrait.jpg',
      sceneTheme: 'pavilion',
    },
  ] as StoryChapter[],

  gallery: [
    {
      id: 'gal-1',
      title: 'Bara & Setiani',
      subtitle: 'Chibi Arabesque Bridal Portrait',
      dateLabel: 'Edisi Spesial',
      caption: 'Potret ilustrasi pixel-art Bara & Setiani dengan sentuhan busana pengantin bernuansa Arabesque.',
      image: './assets/images/bara-setiani-portrait.jpg',
      sceneType: 'couple-portrait',
      accentColor: '#E8B858',
    },
    {
      id: 'gal-2',
      title: 'Pertemuan di Pasar Lentera',
      subtitle: 'Chapter I · Twilight Bazaar',
      dateLabel: 'April 2025',
      caption: 'Momen pertama saat Bara & Setiani bertemu di tengah hangatnya cahaya Fanoos desa Harvest Moon.',
      image: './assets/images/story-first-meeting.jpg',
      sceneType: 'first-meeting',
      accentColor: '#F5A623',
    },
    {
      id: 'gal-3',
      title: 'Lembah Oasis Bulan Sabit',
      subtitle: 'Chapter II · Arabian Oasis',
      dateLabel: 'Oktober 2025',
      caption: 'Pemandangan senja lembah berkabut tempat kubah oasis dan pepohonan birch berpadu harmonis.',
      image: './assets/images/world-bg-oasis.jpg',
      sceneType: 'oasis-panorama',
      accentColor: '#56B4C8',
    },
    {
      id: 'gal-4',
      title: 'Sanctuary Lumut & Lentera',
      subtitle: 'Chapter III · Cozy Hearth',
      dateLabel: 'Januari 2027',
      caption: 'Sudut hangat diorama perapian batu berlumut tempat kisah keluarga kami dirajut penuh kehangatan.',
      image: './assets/images/world-diorama-ref.jpg',
      sceneType: 'mossy-sanctuary',
      accentColor: '#7CB342',
    },
    {
      id: 'gal-5',
      title: 'Gerbang Sabit Kemilau',
      subtitle: '2.5D Arabesque Diorama',
      dateLabel: 'Mei 2027',
      caption: 'Ilustrasi berlapis 2.5D gerbang lengkung Arabesque yang menyambut setiap tamu undangan.',
      sceneType: 'moonlit-arch',
      accentColor: '#D4A045',
    },
    {
      id: 'gal-6',
      title: 'Paviliun Walimah',
      subtitle: '2.5D Celebration Stage',
      dateLabel: '22 Mei 2027',
      caption: 'Panggung perayaan Bara & Setiani dihiasi lentera Fanoos, sulur hijau, dan ribuan doa terbaik.',
      sceneType: 'lantern-pavilion',
      accentColor: '#E66767',
    },
  ] as GalleryItem[],

  gifts: {
    introText:
      'Doa restu Bapak/Ibu/Saudara/i merupakan karunia yang sangat berarti bagi kami. Namun apabila memberi adalah ungkapan tanda kasih, tersedia pilihan amplop digital maupun kirim kado berikut:',
    crowdfund: [
      {
        id: 'cf-1',
        title: 'Perjalanan Umrah & Bulan Madu',
        description: 'Bantu wujudkan impian perjalanan ibadah dan bulan madu pertama Bara & Setiani.',
        targetAmount: 35000000,
        collectedAmount: 14500000,
        tag: 'Patungan Impian',
        image: './assets/images/world-bg-oasis.jpg',
      },
      {
        id: 'cf-2',
        title: 'Mengisi Rumah Pertama',
        description: 'Dukungan perlengkapan ruang keluarga hangat untuk hunian baru Bara & Setiani.',
        targetAmount: 15000000,
        collectedAmount: 8250000,
        tag: 'Home Starter',
        image: './assets/images/story-first-meeting.jpg',
      },
    ] as CrowdfundGift[],
    banks: [
      {
        id: 'bank-bsi',
        bankName: 'Bank Syariah Indonesia (BSI)',
        bankBadge: 'BSI',
        accountNumber: '7123456789',
        accountHolder: 'Bara Pratama Putra',
        accentGradient: 'from-[#0F5257] via-[#136F63] to-[#1A8A7D]',
      },
      {
        id: 'bank-bca',
        bankName: 'Bank Central Asia (BCA)',
        bankBadge: 'BCA',
        accountNumber: '8820192837',
        accountHolder: 'Setiani Azzahra',
        accentGradient: 'from-[#16325B] via-[#1D4E89] to-[#2766A8]',
      },
      {
        id: 'bank-mandiri',
        bankName: 'Bank Mandiri',
        bankBadge: 'MANDIRI',
        accountNumber: '1320098765432',
        accountHolder: 'Bara Pratama Putra',
        accentGradient: 'from-[#1D2B44] via-[#2B4162] to-[#B08431]',
      },
    ] as BankAccount[],
    shippingAddress: {
      recipient: 'Bara & Setiani',
      phone: '0812-3456-7890 (Placeholder)',
      address: 'Jl. Harmoni Raya No. 22, Kel. Taman Hijau, Kec. Kebayoran, Jakarta Selatan 12190',
    },
  },

  initialWishes: [
    {
      id: 'w-1',
      name: 'Nadia & Farhan',
      location: 'Bandung',
      message:
        'Barakallahu lakuma wa baraka alaikuma! Semoga Bara & Setiani selalu dalam lindungan Allah, sakinah mawaddah warahmah.',
      attendance: 'hadir',
      createdAt: '2 jam lalu',
    },
    {
      id: 'w-2',
      name: 'Rizky Ramadhan',
      location: 'Jakarta',
      message:
        'Keren banget undangannya berasa main Harvest Moon versi Arabesque! InsyaAllah siap hadir meramaikan hari bahagia kalian.',
      attendance: 'hadir',
      createdAt: '5 jam lalu',
    },
    {
      id: 'w-3',
      name: 'Aisyah Putri',
      location: 'Yogyakarta',
      message:
        'Selamat menempuh hidup baru Setiani & Bara! Lucu banget karakter pixel-nya. Semoga langgeng sampai Jannah-Nya.',
      attendance: 'hadir',
      createdAt: '1 hari lalu',
    },
    {
      id: 'w-4',
      name: 'Dimas & Keluarga',
      location: 'Surabaya',
      message:
        'Mohon maaf kemungkinan masih dinas luar kota, tapi doa terbaik selalu menyertai pernikahan Bara & Setiani.',
      attendance: 'ragu',
      createdAt: '2 hari lalu',
    },
    {
      id: 'w-5',
      name: 'Ustadz Salman',
      location: 'Depok',
      message:
        'Semoga menjadi pasangan yang saling menguatkan dalam ketaatan dan dilimpahi keberkahan rezeki serta keturunan sholeh-sholehah.',
      attendance: 'hadir',
      createdAt: '3 hari lalu',
    },
  ] as GuestWish[],
};

export const WORLD_STATIONS: WorldStation[] = [
  {
    id: 'mailbox',
    label: 'Kotak Surat & Ayat',
    shortLabel: 'Surat',
    bubbleText: 'Buka Surat Undangan',
    x: 420,
    interactiveModal: true,
  },
  {
    id: 'pets',
    label: 'Sahabat Desa',
    shortLabel: 'Desa',
    bubbleText: 'Meow~ Klik untuk menyapa!',
    x: 780,
    interactiveModal: false,
  },
  {
    id: 'gallery',
    label: 'Kisah & Galeri 2.5D',
    shortLabel: 'Galeri 2.5D',
    bubbleText: 'Buka Kisah & Galeri 2.5D',
    x: 1180,
    interactiveModal: true,
  },
  {
    id: 'event',
    label: 'Jadwal Acara & RSVP',
    shortLabel: 'Acara & RSVP',
    bubbleText: 'Jadwal, Maps & RSVP',
    x: 1680,
    interactiveModal: true,
  },
  {
    id: 'gift',
    label: 'Kado & Amplop Digital',
    shortLabel: 'Kado',
    bubbleText: 'Buka Peti Hadiah',
    x: 2110,
    interactiveModal: true,
  },
  {
    id: 'couple',
    label: 'Mempelai Bara & Setiani',
    shortLabel: 'Mempelai',
    bubbleText: 'Sapa Bara & Setiani ♥',
    x: 2560,
    interactiveModal: true,
  },
  {
    id: 'wishes',
    label: 'Dinding Doa & Ucapan',
    shortLabel: 'Ucapan',
    bubbleText: 'Baca & Tulis Ucapan',
    x: 2910,
    interactiveModal: true,
  },
];
