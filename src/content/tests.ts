import type { QuizQuestion } from "./types";
import { arrange, fill, listen, match, mcq, tf, translate } from "./helpers";

export const placementTest: QuizQuestion[] = [
  mcq("pl1", "こんにちは artinya?", ["Selamat pagi", "Halo / selamat siang", "Terima kasih", "Permisi"], "Halo / selamat siang", "Sapaan umum siang."),
  listen("pl2", "ありがとうございます", ["Maaf", "Terima kasih (sopan)", "Selamat malam", "Saya tidak paham"], "Terima kasih (sopan)"),
  translate("pl3", "Air, tolong", ["水をください", "駅はどこですか", "名前は何ですか", "高いです"], "水をください"),
  mcq("pl4", "Pola はどこですか dipakai untuk?", ["Tanya harga", "Tanya lokasi", "Tanya hobi", "Tanya jam saja"], "Tanya lokasi"),
  fill("pl5", "Saya An.", "私はアン___", ["です", "ます", "たい", "ください"], "です"),
  listen("pl6", "えきはどこですか", ["Tiket berapa?", "Stasiun di mana?", "Ini kopi?", "Jam berapa?"], "Stasiun di mana?"),
  arrange("pl7", "Susun: Tolong yang ini.", ["ください", "を", "これ"], ["これ", "を", "ください"]),
  mcq("pl8", "いくらですか artinya?", ["Siapa?", "Berapa harganya?", "Kapan?", "Kenapa?"], "Berapa harganya?"),
  tf("pl9", "はじめまして dipakai setiap hari kepada teman lama.", "Salah", "Hanya saat perkenalan pertama."),
  match("pl10", "Pasangkan dasar.", [
    { left: "はい", right: "Ya" },
    { left: "いいえ", right: "Tidak" },
    { left: "すみません", right: "Permisi" },
    { left: "おはよう", right: "Pagi" },
  ]),
];

export const stageTests: Record<string, QuizQuestion[]> = {
  "say-something": [
    mcq("st1-1", "おはようございます dipakai?", ["Malam", "Pagi", "Hanya di restoran", "Hanya di kereta"], "Pagi"),
    listen("st1-2", "はじめまして", ["Dadah", "Senang bertemu", "Mahal", "Lurus"], "Senang bertemu"),
    translate("st1-3", "Saya dari Indonesia", ["インドネシアから来ました", "ホテルに行きます", "カードで払います", "右です"], "インドネシアから来ました"),
    fill("st1-4", "Mohon bantuannya.", "よろしく___", ["お願いします", "ください", "です", "ます"], "お願いします"),
    arrange("st1-5", "Susun: Saya Ria.", ["です", "リア", "は", "私"], ["私", "は", "リア", "です"]),
    mcq("st1-6", "三 adalah?", ["2", "3", "4", "5"], "3"),
    listen("st1-7", "いま、なんじですか", ["Di mana?", "Jam berapa sekarang?", "Berapa harga?", "Siapa nama?"], "Jam berapa sekarang?"),
    tf("st1-8", "半 pada jam berarti 30 menit.", "Benar"),
    match("st1-9", "Pasangkan.", [
      { left: "ありがとう", right: "Terima kasih" },
      { left: "ごめんなさい", right: "Maaf" },
      { left: "今日", right: "Hari ini" },
      { left: "十", right: "10" },
    ]),
    mcq("st1-10", "Paket perkenalan terbaik?", ["じゃあね + 高いです", "はじめまして + nama + よろしくお願いします", "助けて + カード", "まっすぐ + ホット"], "はじめまして + nama + よろしくお願いします"),
  ],
  survive: [
    mcq("st2-1", "切符 artinya?", ["Kunci", "Tiket", "Air", "Hobi"], "Tiket"),
    listen("st2-2", "これをください", ["Itu mahal", "Tolong yang ini", "Saya tersesat", "Jam tiga"], "Tolong yang ini"),
    translate("st2-3", "Saya ada reservasi", ["予約があります", "趣味は音楽です", "元気ですか", "一、二、三"], "予約があります"),
    fill("st2-4", "Tanya lokasi toilet.", "トイレは___ですか", ["どこ", "いつ", "だれ", "なぜ"], "どこ"),
    arrange("st2-5", "Susun: Tolong kopi.", ["ください", "を", "コーヒー"], ["コーヒー", "を", "ください"]),
    mcq("st2-6", "片道 artinya?", ["PP", "Sekali jalan", "Gratis", "Reserved seat"], "Sekali jalan"),
    listen("st2-7", "おかいけいお願いします", ["Mohon bill", "Mohon Wi-Fi", "Mohon taksi", "Mohon ramen"], "Mohon bill"),
    tf("st2-8", "カードで払います = bayar dengan kartu.", "Benar"),
    match("st2-9", "Pasangkan travel.", [
      { left: "空港", right: "Bandara" },
      { left: "駅", right: "Stasiun" },
      { left: "ホテル", right: "Hotel" },
      { left: "病院", right: "RS" },
    ]),
    mcq("st2-10", "Jika tersesat, kalimat terbaik?", ["道に迷いました。手伝ってください", "趣味は映画です", "ホットでお願いします", "三時です"], "道に迷いました。手伝ってください"),
  ],
  connect: [
    mcq("st3-1", "趣味は何ですか artinya?", ["Pekerjaan apa?", "Hobinya apa?", "Negara mana?", "Jam berapa?"], "Hobinya apa?"),
    listen("st3-2", "いっしょにいきませんか", ["Pergi sendiri", "Mau pergi bersama?", "Saya tidak bisa", "Sudah sampai"], "Mau pergi bersama?"),
    translate("st3-3", "Saya suka Jepang", ["日本が好きです", "高いです", "右です", "一枚です"], "日本が好きです"),
    fill("st3-4", "Apa kabar?", "___ですか", ["元気", "切符", "現金", "出口"], "元気"),
    arrange("st3-5", "Susun: Hobi saya musik.", ["です", "音楽", "は", "趣味"], ["趣味", "は", "音楽", "です"]),
    mcq("st3-6", "ませんか dalam ajakan berfungsi sebagai?", ["Perintah kasar", "Undangan sopan", "Past tense", "Harga"], "Undangan sopan"),
    listen("st3-7", "しごとなにですか", ["Hobinya apa?", "Pekerjaannya apa?", "Namanya siapa?", "Tiket berapa?"], "Pekerjaannya apa?"),
    tf("st3-8", "が好きです menandai hal yang disukai.", "Benar"),
    match("st3-9", "Pasangkan connect.", [
      { left: "友達", right: "Teman" },
      { left: "仕事", right: "Pekerjaan" },
      { left: "趣味", right: "Hobi" },
      { left: "一緒に", right: "Bersama" },
    ]),
    mcq("st3-10", "Reaksi setuju yang natural?", ["だめですよ！", "いいですね", "助けてください", "片道です"], "いいですね"),
  ],
};

export const weeklyChallengeMissions = [
  "airport-greeting",
  "find-train",
  "check-into-hotel",
  "order-ramen",
  "shopping",
  "tokyo-conversation",
  "tokyo-survivor",
];
