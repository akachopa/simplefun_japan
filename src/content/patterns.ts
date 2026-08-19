import type { GrammarPattern } from "./types";

export const patterns: GrammarPattern[] = [
  {
    id: "p01",
    title: "Ini adalah ___",
    pattern: "___ です",
    meaning: "Menyatakan identitas atau keadaan.",
    when: "Memperkenalkan diri, benda, atau fakta sederhana.",
    examples: [
      { jp: "私はアンです。", romaji: "Watashi wa An desu.", id: "Saya An." },
      { jp: "これはコーヒーです。", romaji: "Kore wa koohii desu.", id: "Ini kopi." },
    ],
  },
  {
    id: "p02",
    title: "Apakah ini ___?",
    pattern: "___ ですか",
    meaning: "Pertanyaan ya/tidak.",
    when: "Memastikan identitas atau fakta.",
    examples: [
      { jp: "日本人ですか。", romaji: "Nihonjin desu ka.", id: "Apakah orang Jepang?" },
      { jp: "これは水ですか。", romaji: "Kore wa mizu desu ka.", id: "Ini air?" },
    ],
  },
  {
    id: "p03",
    title: "Tolong berikan ___",
    pattern: "___ をください",
    meaning: "Meminta barang dengan sopan.",
    when: "Memesan makanan, belanja, atau minta sesuatu.",
    examples: [
      { jp: "水をください。", romaji: "Mizu o kudasai.", id: "Tolong air." },
      { jp: "これをください。", romaji: "Kore o kudasai.", id: "Tolong yang ini." },
    ],
  },
  {
    id: "p04",
    title: "Di mana ___?",
    pattern: "___ はどこですか",
    meaning: "Menanyakan lokasi.",
    when: "Mencari tempat, toilet, stasiun, hotel.",
    examples: [
      { jp: "駅はどこですか。", romaji: "Eki wa doko desu ka.", id: "Stasiun di mana?" },
      { jp: "トイレはどこですか。", romaji: "Toire wa doko desu ka.", id: "Toilet di mana?" },
    ],
  },
  {
    id: "p05",
    title: "Saya ingin ___ (benda)",
    pattern: "___ がほしいです",
    meaning: "Mengungkapkan keinginan terhadap benda.",
    when: "Belanja atau menyatakan kebutuhan.",
    examples: [
      { jp: "水がほしいです。", romaji: "Mizu ga hoshii desu.", id: "Saya ingin air." },
      { jp: "地図がほしいです。", romaji: "Chizu ga hoshii desu.", id: "Saya ingin peta." },
    ],
  },
  {
    id: "p06",
    title: "Saya ingin melakukan ___",
    pattern: "___ たいです",
    meaning: "Keinginan melakukan aksi.",
    when: "Rencana, keinginan, atau pesan niat.",
    examples: [
      { jp: "ラーメンを食べたいです。", romaji: "Raamen o tabetai desu.", id: "Saya ingin makan ramen." },
      { jp: "日本に行きたいです。", romaji: "Nihon ni ikitai desu.", id: "Saya ingin ke Jepang." },
    ],
  },
  {
    id: "p07",
    title: "Berapa harganya?",
    pattern: "___ はいくらですか",
    meaning: "Menanyakan harga.",
    when: "Belanja, restoran, tiket.",
    examples: [
      { jp: "これはいくらですか。", romaji: "Kore wa ikura desu ka.", id: "Ini berapa?" },
      { jp: "切符はいくらですか。", romaji: "Kippu wa ikura desu ka.", id: "Tiket berapa?" },
    ],
  },
  {
    id: "p08",
    title: "Tolong lakukan ___",
    pattern: "___ てください",
    meaning: "Permintaan sopan untuk melakukan aksi.",
    when: "Minta bantuan, instruksi, atau layanan.",
    examples: [
      { jp: "ゆっくり話してください。", romaji: "Yukkuri hanashite kudasai.", id: "Tolong bicara pelan." },
      { jp: "もう一度言ってください。", romaji: "Mou ichido itte kudasai.", id: "Tolong ulangi." },
    ],
  },
  {
    id: "p09",
    title: "Saya bisa ___",
    pattern: "___ ができます",
    meaning: "Kemampuan.",
    when: "Menyatakan skill atau hal yang bisa dilakukan.",
    examples: [
      { jp: "日本語が少しできます。", romaji: "Nihongo ga sukoshi dekimasu.", id: "Saya bisa sedikit bahasa Jepang." },
      { jp: "カードができますか。", romaji: "Kaado ga dekimasu ka.", id: "Bisa pakai kartu?" },
    ],
  },
  {
    id: "p10",
    title: "Saya suka ___",
    pattern: "___ が好きです",
    meaning: "Menyatakan kesukaan.",
    when: "Hobi, makanan, orang, aktivitas.",
    examples: [
      { jp: "ラーメンが好きです。", romaji: "Raamen ga suki desu.", id: "Saya suka ramen." },
      { jp: "アニメが好きです。", romaji: "Anime ga suki desu.", id: "Saya suka anime." },
    ],
  },
  {
    id: "p11",
    title: "Dari ___",
    pattern: "___ から来ました",
    meaning: "Menyatakan asal.",
    when: "Perkenalan, imigrasi, percakapan baru.",
    examples: [
      { jp: "インドネシアから来ました。", romaji: "Indoneshia kara kimashita.", id: "Saya dari Indonesia." },
      { jp: "東京から来ました。", romaji: "Toukyou kara kimashita.", id: "Saya dari Tokyo." },
    ],
  },
  {
    id: "p12",
    title: "Ada ___",
    pattern: "___ があります / います",
    meaning: "Keberadaan benda (arimasu) atau makhluk hidup (imasu).",
    when: "Menjelaskan lokasi atau ketersediaan.",
    examples: [
      { jp: "駅があります。", romaji: "Eki ga arimasu.", id: "Ada stasiun." },
      { jp: "友達がいます。", romaji: "Tomodachi ga imasu.", id: "Ada teman." },
    ],
  },
  {
    id: "p13",
    title: "Pergi ke ___",
    pattern: "___ に行きます",
    meaning: "Gerak menuju tempat.",
    when: "Transportasi, rencana, undangan.",
    examples: [
      { jp: "ホテルに行きます。", romaji: "Hoteru ni ikimasu.", id: "Saya ke hotel." },
      { jp: "京都に行きたいです。", romaji: "Kyouto ni ikitai desu.", id: "Saya ingin ke Kyoto." },
    ],
  },
  {
    id: "p14",
    title: "Naik ___",
    pattern: "___ に乗ります",
    meaning: "Naik kendaraan.",
    when: "Kereta, bus, taksi.",
    examples: [
      { jp: "電車に乗ります。", romaji: "Densha ni norimasu.", id: "Saya naik kereta." },
      { jp: "タクシーに乗りたいです。", romaji: "Takushii ni noritai desu.", id: "Saya ingin naik taksi." },
    ],
  },
  {
    id: "p15",
    title: "Mari kita ___",
    pattern: "___ ましょう",
    meaning: "Ajakan.",
    when: "Mengajak teman atau menawarkan rencana.",
    examples: [
      { jp: "一緒に行きましょう。", romaji: "Issho ni ikimashou.", id: "Ayo pergi bersama." },
      { jp: "食べましょう。", romaji: "Tabemashou.", id: "Ayo makan." },
    ],
  },
  {
    id: "p16",
    title: "Tidak ___",
    pattern: "___ ません",
    meaning: "Bentuk negatif sopan.",
    when: "Menolak, menyatakan tidak melakukan.",
    examples: [
      { jp: "わかりません。", romaji: "Wakarimasen.", id: "Saya tidak mengerti." },
      { jp: "食べません。", romaji: "Tabemasen.", id: "Saya tidak makan." },
    ],
  },
  {
    id: "p17",
    title: "Sudah ___",
    pattern: "___ ました",
    meaning: "Bentuk lampau sopan.",
    when: "Menceritakan pengalaman atau aksi selesai.",
    examples: [
      { jp: "予約しました。", romaji: "Yoyaku shimashita.", id: "Saya sudah reservasi." },
      { jp: "食べました。", romaji: "Tabemashita.", id: "Saya sudah makan." },
    ],
  },
  {
    id: "p18",
    title: "Bolehkah ___?",
    pattern: "___ てもいいですか",
    meaning: "Meminta izin.",
    when: "Foto, duduk, masuk, memakai sesuatu.",
    examples: [
      { jp: "写真を撮ってもいいですか。", romaji: "Shashin o totte mo ii desu ka.", id: "Boleh foto?" },
      { jp: "座ってもいいですか。", romaji: "Suwatte mo ii desu ka.", id: "Boleh duduk?" },
    ],
  },
  {
    id: "p19",
    title: "Karena ___",
    pattern: "___ から",
    meaning: "Alasan.",
    when: "Menjelaskan sebab secara singkat.",
    examples: [
      { jp: "暑いですから、水をください。", romaji: "Atsui desu kara, mizu o kudasai.", id: "Karena panas, tolong air." },
      { jp: "忙しいですから。", romaji: "Isogashii desu kara.", id: "Karena sibuk." },
    ],
  },
  {
    id: "p20",
    title: "Lebih ___ daripada",
    pattern: "___ より ___ のほうが",
    meaning: "Perbandingan.",
    when: "Memilih makanan, tempat, atau preferensi.",
    examples: [
      { jp: "お茶よりコーヒーのほうが好きです。", romaji: "Ocha yori koohii no hou ga suki desu.", id: "Saya lebih suka kopi daripada teh." },
    ],
  },
  {
    id: "p21",
    title: "Bagaimana cara ke ___?",
    pattern: "___ へはどう行きますか",
    meaning: "Menanyakan rute.",
    when: "Minta arah di stasiun atau jalan.",
    examples: [
      { jp: "渋谷へはどう行きますか。", romaji: "Shibuya e wa dou ikimasu ka.", id: "Ke Shibuya bagaimana?" },
    ],
  },
  {
    id: "p22",
    title: "Saya punya reservasi",
    pattern: "予約があります",
    meaning: "Menyatakan sudah booking.",
    when: "Hotel, restoran, tiket.",
    examples: [
      { jp: "予約があります。名前はアンです。", romaji: "Yoyaku ga arimasu. Namae wa An desu.", id: "Saya ada reservasi. Nama saya An." },
    ],
  },
  {
    id: "p23",
    title: "Mohon yang ini",
    pattern: "これ / それ / あれ をください",
    meaning: "Menunjuk benda lalu memintanya.",
    when: "Konbini, toko, restoran.",
    examples: [
      { jp: "それをください。", romaji: "Sore o kudasai.", id: "Tolong yang itu." },
    ],
  },
  {
    id: "p24",
    title: "Satu orang / dua orang",
    pattern: "一人 / 二人",
    meaning: "Penghitung orang.",
    when: "Restoran, tiket, hotel.",
    examples: [
      { jp: "一人です。", romaji: "Hitori desu.", id: "Satu orang." },
      { jp: "二人です。", romaji: "Futari desu.", id: "Dua orang." },
    ],
  },
  {
    id: "p25",
    title: "Jam berapa?",
    pattern: "今、何時ですか",
    meaning: "Menanyakan waktu.",
    when: "Jadwal kereta, janji, check-in.",
    examples: [
      { jp: "今、何時ですか。", romaji: "Ima, nanji desu ka.", id: "Sekarang jam berapa?" },
      { jp: "三時です。", romaji: "Sanji desu.", id: "Jam tiga." },
    ],
  },
  {
    id: "p26",
    title: "Pukul ___",
    pattern: "___ 時です",
    meaning: "Menyatakan jam.",
    when: "Jadwal dan janji.",
    examples: [
      { jp: "七時です。", romaji: "Shichiji desu.", id: "Jam tujuh." },
      { jp: "八時半です。", romaji: "Hachiji han desu.", id: "Jam setengah sembilan / 8:30." },
    ],
  },
  {
    id: "p27",
    title: "Tolong bicara pelan",
    pattern: "ゆっくり話してください",
    meaning: "Meminta tempo lebih lambat.",
    when: "Tidak menangkap percakapan native.",
    examples: [
      { jp: "すみません、ゆっくり話してください。", romaji: "Sumimasen, yukkuri hanashite kudasai.", id: "Permisi, tolong bicara pelan." },
    ],
  },
  {
    id: "p28",
    title: "Saya tidak begitu bisa Jepang",
    pattern: "日本語がまだ下手です",
    meaning: "Mengakui kemampuan terbatas dengan ramah.",
    when: "Awal percakapan, minta pengertian.",
    examples: [
      { jp: "日本語がまだ少しだけです。", romaji: "Nihongo ga mada sukoshi dake desu.", id: "Bahasa Jepang saya masih sedikit." },
    ],
  },
  {
    id: "p29",
    title: "Rekomendasi apa?",
    pattern: "おすすめは何ですか",
    meaning: "Meminta saran.",
    when: "Restoran, toko, wisata.",
    examples: [
      { jp: "おすすめは何ですか。", romaji: "Osusume wa nan desu ka.", id: "Rekomendasinya apa?" },
    ],
  },
  {
    id: "p30",
    title: "Saya alergi ___",
    pattern: "___ のアレルギーがあります",
    meaning: "Menyatakan alergi.",
    when: "Memesan makanan.",
    examples: [
      { jp: "卵のアレルギーがあります。", romaji: "Tamago no arerugii ga arimasu.", id: "Saya alergi telur." },
    ],
  },
  {
    id: "p31",
    title: "Bayar dengan ___",
    pattern: "___ で払います",
    meaning: "Menyatakan cara bayar.",
    when: "Kasir restoran atau toko.",
    examples: [
      { jp: "カードで払います。", romaji: "Kaado de haraimasu.", id: "Saya bayar dengan kartu." },
      { jp: "現金でお願いします。", romaji: "Genkin de onegaishimasu.", id: "Mohon tunai." },
    ],
  },
  {
    id: "p32",
    title: "Tolong bantu",
    pattern: "手伝ってください / 助けてください",
    meaning: "Meminta bantuan.",
    when: "Bingung, darurat, atau butuh bantuan staf.",
    examples: [
      { jp: "すみません、手伝ってください。", romaji: "Sumimasen, tetsudatte kudasai.", id: "Permisi, tolong bantu." },
    ],
  },
  {
    id: "p33",
    title: "Nama saya ___",
    pattern: "名前は ___ です",
    meaning: "Memperkenalkan nama.",
    when: "Perkenalan, hotel, imigrasi.",
    examples: [
      { jp: "名前はリアです。", romaji: "Namae wa Ria desu.", id: "Nama saya Ria." },
    ],
  },
  {
    id: "p34",
    title: "Pekerjaan saya ___",
    pattern: "仕事は ___ です",
    meaning: "Menyatakan pekerjaan.",
    when: "Small talk dan networking.",
    examples: [
      { jp: "仕事はエンジニアです。", romaji: "Shigoto wa enjinia desu.", id: "Pekerjaan saya engineer." },
    ],
  },
  {
    id: "p35",
    title: "Hobi saya ___",
    pattern: "趣味は ___ です",
    meaning: "Menyatakan hobi.",
    when: "Membangun percakapan ramah.",
    examples: [
      { jp: "趣味は音楽です。", romaji: "Shumi wa ongaku desu.", id: "Hobi saya musik." },
    ],
  },
  {
    id: "p36",
    title: "Maukah pergi bersama?",
    pattern: "一緒に ___ ませんか",
    meaning: "Undangan sopan.",
    when: "Mengajak teman baru.",
    examples: [
      { jp: "一緒にコーヒーを飲みませんか。", romaji: "Issho ni koohii o nomimasen ka.", id: "Mau minum kopi bersama?" },
    ],
  },
  {
    id: "p37",
    title: "Menurut saya ___",
    pattern: "___ と思います",
    meaning: "Menyatakan opini.",
    when: "Stage I Can Express.",
    examples: [
      { jp: "東京は楽しいと思います。", romaji: "Toukyou wa tanoshii to omoimasu.", id: "Menurut saya Tokyo menyenangkan." },
    ],
  },
  {
    id: "p38",
    title: "Karena itu saya ___",
    pattern: "___ ので",
    meaning: "Alasan yang lebih lembut.",
    when: "Penjelasan ramah di percakapan.",
    examples: [
      { jp: "初めてなので、ゆっくりお願いします。", romaji: "Hajimete na no de, yukkuri onegaishimasu.", id: "Karena pertama kali, tolong pelan." },
    ],
  },
  {
    id: "p39",
    title: "Saya pernah ___",
    pattern: "___ たことがあります",
    meaning: "Pengalaman.",
    when: "Menceritakan hal yang pernah dilakukan.",
    examples: [
      { jp: "日本に行ったことがあります。", romaji: "Nihon ni itta koto ga arimasu.", id: "Saya pernah ke Jepang." },
    ],
  },
  {
    id: "p40",
    title: "Rencana saya ___",
    pattern: "___ つもりです",
    meaning: "Niat / rencana.",
    when: "Menjelaskan itinerary atau tujuan.",
    examples: [
      { jp: "明日、京都に行くつもりです。", romaji: "Ashita, Kyouto ni iku tsumori desu.", id: "Besok saya berencana ke Kyoto." },
    ],
  },
  {
    id: "p41",
    title: "Sedang ___",
    pattern: "___ ています",
    meaning: "Sedang berlangsung atau keadaan.",
    when: "Menjelaskan aktivitas saat ini.",
    examples: [
      { jp: "日本語を勉強しています。", romaji: "Nihongo o benkyou shiteimasu.", id: "Saya sedang belajar bahasa Jepang." },
    ],
  },
  {
    id: "p42",
    title: "Setuju",
    pattern: "そうですね / いいですね",
    meaning: "Reaksi setuju yang natural.",
    when: "Small talk dan persetujuan.",
    examples: [
      { jp: "いいですね。", romaji: "Ii desu ne.", id: "Bagus ya." },
      { jp: "そうですね。", romaji: "Sou desu ne.", id: "Iya, memang begitu." },
    ],
  },
  {
    id: "p43",
    title: "Saya kurang setuju",
    pattern: "ちょっと… / そうですか",
    meaning: "Menolak dengan lembut.",
    when: "Tidak ingin terdengar kasar.",
    examples: [
      { jp: "ちょっと難しいです。", romaji: "Chotto muzukashii desu.", id: "Agak sulit." },
    ],
  },
  {
    id: "p44",
    title: "Tolong ke ___",
    pattern: "___ までお願いします",
    meaning: "Meminta tujuan ke sopir atau staf.",
    when: "Taksi dan arah.",
    examples: [
      { jp: "このホテルまでお願いします。", romaji: "Kono hoteru made onegaishimasu.", id: "Tolong ke hotel ini." },
    ],
  },
  {
    id: "p45",
    title: "Saya tersesat",
    pattern: "道に迷いました",
    meaning: "Menyatakan tersesat.",
    when: "Minta arah atau bantuan.",
    examples: [
      { jp: "すみません、道に迷いました。", romaji: "Sumimasen, michi ni mayoimashita.", id: "Permisi, saya tersesat." },
    ],
  },
  {
    id: "p46",
    title: "Darurat",
    pattern: "助けてください",
    meaning: "Meminta pertolongan segera.",
    when: "Keadaan darurat.",
    examples: [
      { jp: "助けてください。病院はどこですか。", romaji: "Tasukete kudasai. Byouin wa doko desu ka.", id: "Tolong. Rumah sakit di mana?" },
    ],
  },
  {
    id: "p47",
    title: "Check-in",
    pattern: "チェックインをお願いします",
    meaning: "Memulai proses check-in.",
    when: "Hotel atau bandara.",
    examples: [
      { jp: "チェックインをお願いします。", romaji: "Chekku in o onegaishimasu.", id: "Mohon check-in." },
    ],
  },
  {
    id: "p48",
    title: "Ada Wi-Fi?",
    pattern: "Wi-Fiはありますか",
    meaning: "Menanyakan ketersediaan Wi-Fi.",
    when: "Hotel, kafe, restoran.",
    examples: [
      { jp: "Wi-Fiのパスワードをお願いします。", romaji: "Waifai no pasuwaado o onegaishimasu.", id: "Mohon password Wi-Fi." },
    ],
  },
  {
    id: "p49",
    title: "Satu tiket ke ___",
    pattern: "___ まで一枚お願いします",
    meaning: "Membeli tiket.",
    when: "Loket kereta atau bus.",
    examples: [
      { jp: "新宿まで一枚お願いします。", romaji: "Shinjuku made ichimai onegaishimasu.", id: "Satu tiket ke Shinjuku, mohon." },
    ],
  },
  {
    id: "p50",
    title: "Perkenalan lengkap",
    pattern: "はじめまして。___ です。よろしくお願いします。",
    meaning: "Paket perkenalan standar.",
    when: "Bertemu orang baru.",
    examples: [
      { jp: "はじめまして。リアです。インドネシアから来ました。よろしくお願いします。", romaji: "Hajimemashite. Ria desu. Indoneshia kara kimashita. Yoroshiku onegaishimasu.", id: "Senang bertemu. Saya Ria. Dari Indonesia. Mohon bantuannya." },
    ],
  },
];

export const patternById = Object.fromEntries(patterns.map((p) => [p.id, p]));
