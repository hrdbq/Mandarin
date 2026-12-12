const PAT=[
 {lv:1,judul:'Kalimat dasar S + P + O',rumus:'Subjek + Kata kerja + Objek',info:'Urutan kata sama seperti bahasa Indonesia. Kata kerja tidak berubah bentuk, tidak ada tenses.',ex:[['我吃苹果。','Wǒ chī píng guǒ.','Saya makan apel.'],['他学习汉语。','Tā xué xí Hàn yǔ.','Dia belajar bahasa Mandarin.'],['她喝茶。','Tā hē chá.','Dia minum teh.']]},
 {lv:1,judul:'Pertanyaan dengan 吗',rumus:'Kalimat pernyataan + 吗？',info:'Tambahkan 吗 di akhir kalimat untuk mengubahnya menjadi pertanyaan ya/tidak.',ex:[['你好吗？','Nǐ hǎo ma?','Apa kabar?'],['你是学生吗？','Nǐ shì xué sheng ma?','Apakah kamu pelajar?'],['你喝茶吗？','Nǐ hē chá ma?','Apakah kamu minum teh?']]},
 {lv:1,judul:'Kata tanya: 什么, 谁, 哪儿, 几',rumus:'Kata tanya menempati posisi jawabannya',info:'Berbeda dengan 吗, kata tanya tidak pindah ke depan. Ia berdiri di tempat jawaban akan muncul.',ex:[['这是什么？','Zhè shì shén me?','Ini apa?'],['他是谁？','Tā shì shéi?','Dia siapa?'],['你去哪儿？','Nǐ qù nǎr?','Kamu pergi ke mana?'],['现在几点？','Xiàn zài jǐ diǎn?','Sekarang jam berapa?']]},
 {lv:1,judul:'Kepemilikan dengan 的',rumus:'Pemilik + 的 + Benda',info:'Urutannya terbalik dari bahasa Indonesia: pemilik lebih dulu. Untuk kerabat dekat, 的 sering dihilangkan (wǒ māma).',ex:[['我的书','Wǒ de shū','Buku saya'],['她的朋友','Tā de péng you','Temannya (perempuan)'],['老师的名字','Lǎo shī de míng zi','Nama guru']]},
 {lv:1,judul:'Kata kerja modal 会, 想, 要',rumus:'Subjek + 会 / 想 / 要 + Kata kerja',info:'会 untuk kemampuan yang dipelajari, 想 untuk keinginan, 要 untuk kemauan yang lebih tegas atau kebutuhan.',ex:[['我会说汉语。','Wǒ huì shuō Hàn yǔ.','Saya bisa berbahasa Mandarin.'],['我想喝水。','Wǒ xiǎng hē shuǐ.','Saya ingin minum air.'],['我要买苹果。','Wǒ yào mǎi píng guǒ.','Saya mau beli apel.']]},
 {lv:2,judul:'Perbandingan dengan 比',rumus:'A + 比 + B + Sifat',info:'Jangan memakai 很 di depan sifat dalam pola ini. Untuk selisih, tambahkan di belakang sifat (比我高一点, sedikit lebih tinggi).',ex:[['今天比昨天冷。','Jīn tiān bǐ zuó tiān lěng.','Hari ini lebih dingin daripada kemarin.'],['他比我忙。','Tā bǐ wǒ máng.','Dia lebih sibuk daripada saya.'],['这个比那个便宜。','Zhè ge bǐ nà ge pián yi.','Yang ini lebih murah daripada yang itu.']]},
 {lv:2,judul:'是…的 untuk detail kejadian',rumus:'Subjek + 是 + (waktu / tempat / cara) + Kata kerja + 的',info:'Dipakai saat kejadiannya sudah pasti terjadi dan kamu ingin menekankan kapan, di mana, atau bagaimana.',ex:[['你是什么时候来的？','Nǐ shì shén me shí hou lái de?','Kamu datang kapan?'],['我是昨天来的。','Wǒ shì zuó tiān lái de.','Saya datang kemarin.'],['他是坐飞机来的。','Tā shì zuò fēi jī lái de.','Dia datang naik pesawat.']]},
 {lv:2,judul:'能 dan 应该',rumus:'Subjek + 能 / 应该 + Kata kerja',info:'能 untuk kemampuan atau izin dalam keadaan tertentu, 应该 untuk anjuran atau kewajiban.',ex:[['你能来吗？','Nǐ néng lái ma?','Bisakah kamu datang?'],['你应该休息。','Nǐ yīng gāi xiū xi.','Kamu seharusnya istirahat.'],['这里不能玩手机。','Zhè lǐ bù néng wán shǒu jī.','Di sini tidak boleh main ponsel.']]},
 {lv:2,judul:'Frekuensi dan durasi',rumus:'Kata kerja + Durasi + (Objek)   |   Kata kerja + 过 + 次数',info:'Keterangan durasi diletakkan setelah kata kerja, bukan sebelumnya. 次 menghitung berapa kali.',ex:[['我每天学习两个小时。','Wǒ měi tiān xué xí liǎng ge xiǎo shí.','Setiap hari saya belajar dua jam.'],['我去过一次中国。','Wǒ qù guo yí cì Zhōng guó.','Saya pernah sekali ke Tiongkok.'],['他等了十分钟。','Tā děng le shí fēn zhōng.','Dia menunggu sepuluh menit.']]},
 {lv:3,judul:'因为…所以…',rumus:'因为 + Sebab，所以 + Akibat',info:'Dalam bahasa Mandarin kedua kata hubung ini boleh dipakai bersamaan, tidak seperti "karena…maka" yang terasa berlebihan di Indonesia.',ex:[['因为下雨，所以我不去。','Yīn wèi xià yǔ, suǒ yǐ wǒ bú qù.','Karena hujan, saya tidak pergi.'],['因为我很忙，所以没有时间。','Yīn wèi wǒ hěn máng, suǒ yǐ méi yǒu shí jiān.','Karena sibuk, saya tidak punya waktu.']]},
 {lv:3,judul:'虽然…但是…',rumus:'虽然 + Fakta pertama，但是 + Fakta berlawanan',info:'Sama seperti pola sebab-akibat, kedua kata hubung dipakai berpasangan.',ex:[['虽然很贵，但是很好吃。','Suī rán hěn guì, dàn shì hěn hǎo chī.','Meskipun mahal, tetapi enak sekali.'],['虽然他很累，但是他很高兴。','Suī rán tā hěn lèi, dàn shì tā hěn gāo xìng.','Meskipun lelah, dia senang.']]},
 {lv:3,judul:'Kalimat pasif dengan 被',rumus:'Penderita + 被 + Pelaku + Kata kerja + 了',info:'Kata kerja tidak berdiri sendiri. Ia perlu hasil atau 了 di belakangnya. Dalam percakapan, 叫 dan 让 bisa menggantikan 被.',ex:[['我的书被他拿走了。','Wǒ de shū bèi tā ná zǒu le.','Buku saya dibawa pergi olehnya.'],['苹果被我吃完了。','Píng guǒ bèi wǒ chī wán le.','Apelnya habis saya makan.']]},
 {lv:3,judul:'Komplemen arah dan hasil',rumus:'Kata kerja + 完 / 到 / 上来 …',info:'Komplemen hasil memberi tahu hasil sebuah aksi (selesai, sampai). Komplemen arah memberi tahu ke mana gerakannya.',ex:[['他走上来了。','Tā zǒu shàng lái le.','Dia berjalan naik ke sini.'],['作业我写完了。','Zuò yè wǒ xiě wán le.','PR-nya sudah saya selesaikan.'],['我们已经到了。','Wǒ men yǐ jīng dào le.','Kami sudah sampai.']]},
 {lv:3,judul:'Saran dan pendapat: 还是, 主意',rumus:'Subjek + 还是 + Kata kerja + 吧   |   有一个好主意',info:'还是 di depan kata kerja berarti "sebaiknya". Tambahkan 吧 supaya saran terdengar lembut.',ex:[['你还是去医院吧。','Nǐ hái shi qù yī yuàn ba.','Sebaiknya kamu ke rumah sakit.'],['我有一个好主意。','Wǒ yǒu yí ge hǎo zhǔ yi.','Saya punya ide bagus.']]}
];
const SB=[
 {lv:1,t:['我','吃','苹果'],py:'Wǒ chī píng guǒ',id:'Saya makan apel.'},
 {lv:1,t:['你','是','学生','吗'],py:'Nǐ shì xué sheng ma',id:'Apakah kamu pelajar?'},
 {lv:1,t:['我','想','喝','水'],py:'Wǒ xiǎng hē shuǐ',id:'Saya ingin minum air.'},
 {lv:1,t:['这','是','我','的','书'],py:'Zhè shì wǒ de shū',id:'Ini buku saya.'},
 {lv:2,t:['今天','比','昨天','冷'],py:'Jīn tiān bǐ zuó tiān lěng',id:'Hari ini lebih dingin daripada kemarin.'},
 {lv:2,t:['他','是','昨天','来','的'],py:'Tā shì zuó tiān lái de',id:'Dia datang kemarin.'},
 {lv:2,t:['你','应该','休息'],py:'Nǐ yīng gāi xiū xi',id:'Kamu seharusnya beristirahat.'},
 {lv:2,t:['我','每天','学习','两个','小时'],py:'Wǒ měi tiān xué xí liǎng ge xiǎo shí',id:'Setiap hari saya belajar dua jam.'},
 {lv:3,t:['因为','下雨','所以','我','不','去'],py:'Yīn wèi xià yǔ, suǒ yǐ wǒ bú qù',id:'Karena hujan, jadi saya tidak pergi.'},
 {lv:3,t:['虽然','很贵','但是','很好吃'],py:'Suī rán hěn guì, dàn shì hěn hǎo chī',id:'Meskipun mahal, tetapi enak sekali.'},
 {lv:3,t:['苹果','被','我','吃','完','了'],py:'Píng guǒ bèi wǒ chī wán le',id:'Apelnya sudah habis saya makan.'},
 {lv:3,t:['你','还是','去','医院','吧'],py:'Nǐ hái shi qù yī yuàn ba',id:'Sebaiknya kamu pergi ke rumah sakit.'}
];
const DLG=[
 {lv:1,judul:'Perkenalan diri',b:[
  ['A','你好！我叫李明。你叫什么名字？','Nǐ hǎo! Wǒ jiào Lǐ Míng. Nǐ jiào shén me míng zi?','Halo! Namaku Li Ming. Siapa namamu?'],
  ['B','我叫王芳。我是学生。你呢？','Wǒ jiào Wáng Fāng. Wǒ shì xué sheng. Nǐ ne?','Namaku Wang Fang. Aku pelajar. Kamu?'],
  ['A','我是老师。很高兴认识你。','Wǒ shì lǎo shī. Hěn gāo xìng rèn shi nǐ.','Aku guru. Senang berkenalan denganmu.'],
  ['B','我也很高兴认识你。','Wǒ yě hěn gāo xìng rèn shi nǐ.','Aku juga senang berkenalan denganmu.']]},
 {lv:1,judul:'Membeli apel',b:[
  ['A','这个苹果多少钱？','Zhè ge píng guǒ duō shao qián?','Apel ini berapa harganya?'],
  ['B','一斤五块钱。','Yì jīn wǔ kuài qián.','Lima yuan per jin (500 gram).'],
  ['A','我要两斤。','Wǒ yào liǎng jīn.','Saya mau dua jin.'],
  ['B','好的，一共十块。','Hǎo de, yí gòng shí kuài.','Baik, totalnya sepuluh yuan.']]},
 {lv:2,judul:'Memesan makanan',b:[
  ['A','你想吃什么？','Nǐ xiǎng chī shén me?','Kamu mau makan apa?'],
  ['B','我想吃面条，你呢？','Wǒ xiǎng chī miàn tiáo, nǐ ne?','Aku mau mi. Kamu?'],
  ['A','我要一个鸡蛋汤。','Wǒ yào yí ge jī dàn tāng.','Aku mau satu sup telur.'],
  ['B','服务员，我们点菜！','Fú wù yuán, wǒ men diǎn cài!','Pelayan, kami mau pesan!']]},
 {lv:2,judul:'Menanyakan arah',b:[
  ['A','请问，医院在哪儿？','Qǐng wèn, yī yuàn zài nǎr?','Permisi, rumah sakit di mana?'],
  ['B','一直走，然后往左边走。','Yì zhí zǒu, rán hòu wǎng zuǒ bian zǒu.','Jalan lurus, lalu belok kiri.'],
  ['A','远吗？','Yuǎn ma?','Jauh?'],
  ['B','不远，走十分钟就到了。','Bù yuǎn, zǒu shí fēn zhōng jiù dào le.','Tidak jauh, jalan sepuluh menit sudah sampai.']]},
 {lv:3,judul:'Masalah di hotel',b:[
  ['A','你好，我的房间空调坏了。','Nǐ hǎo, wǒ de fáng jiān kōng tiáo huài le.','Halo, AC kamar saya rusak.'],
  ['B','对不起，我马上叫人去修。','Duì bu qǐ, wǒ mǎ shàng jiào rén qù xiū.','Maaf, saya segera suruh orang memperbaikinya.'],
  ['A','虽然有点麻烦，但是谢谢你。','Suī rán yǒu diǎn má fan, dàn shì xiè xie nǐ.','Meski agak merepotkan, terima kasih.'],
  ['B','不客气，还需要别的吗？','Bú kè qi, hái xū yào bié de ma?','Sama-sama, perlu yang lain?']]},
 {lv:3,judul:'Terlambat karena macet',b:[
  ['A','你怎么迟到了？','Nǐ zěn me chí dào le?','Kenapa kamu terlambat?'],
  ['B','因为路上堵车，所以我来晚了。','Yīn wèi lù shang dǔ chē, suǒ yǐ wǒ lái wǎn le.','Karena macet di jalan, aku datang terlambat.'],
  ['A','下次你还是早点儿出发吧。','Xià cì nǐ hái shi zǎo diǎnr chū fā ba.','Lain kali sebaiknya berangkat lebih awal.'],
  ['B','好的，我知道了。','Hǎo de, wǒ zhī dào le.','Baik, aku mengerti.']]}
];
const TONES=[
 {n:1,nama:'Nada 1',desk:'Tinggi dan datar',ex:['mā','妈','ibu'],pts:'15,12 105,12'},
 {n:2,nama:'Nada 2',desk:'Naik, seperti bertanya "hah?"',ex:['má','麻','rami'],pts:'15,36 105,12'},
 {n:3,nama:'Nada 3',desk:'Turun lalu naik',ex:['mǎ','马','kuda'],pts:'15,40 45,60 105,26'},
 {n:4,nama:'Nada 4',desk:'Jatuh tajam, seperti memerintah',ex:['mà','骂','memarahi'],pts:'15,12 105,60'},
 {n:0,nama:'Nada netral',desk:'Pendek dan ringan, tanpa tanda',ex:['ma','吗','partikel tanya'],pts:''}
];
const TQ=[['妈',1],['麻',2],['马',3],['骂',4],['诗',1],['时',2],['史',3],['是',4],['汤',1],['糖',2],['躺',3],['烫',4]];
PAT.push(
 {lv:2,judul:'Sedang berlangsung: 在 / 正在',rumus:'Subjek + (正)在 + Kata kerja (+ 呢)',info:'Menyatakan tindakan yang sedang terjadi sekarang. 呢 di akhir kalimat boleh ditambahkan agar terasa lebih akrab.',ex:[['我正在看书。','Wǒ zhèng zài kàn shū.','Saya sedang membaca.'],['他在打电话呢。','Tā zài dǎ diàn huà ne.','Dia sedang menelepon.'],['妈妈在做饭。','Mā ma zài zuò fàn.','Ibu sedang memasak.']]},
 {lv:2,judul:'Tindakan selesai dengan 了',rumus:'Subjek + Kata kerja + 了 + Objek',info:'了 setelah kata kerja menandakan tindakan sudah selesai. Bukan penanda lampau murni, jadi tidak selalu dipakai untuk kejadian di masa lalu.',ex:[['我吃了早饭。','Wǒ chī le zǎo fàn.','Saya sudah sarapan.'],['他买了两本书。','Tā mǎi le liǎng běn shū.','Dia membeli dua buku.'],['昨天我去了商店。','Zuó tiān wǒ qù le shāng diàn.','Kemarin saya pergi ke toko.']]},
 {lv:2,judul:'Urutan: 先…再… / 然后',rumus:'先 + Tindakan 1，再 / 然后 + Tindakan 2',info:'Dipakai untuk menyusun dua tindakan secara berurutan.',ex:[['先吃饭，再看电影。','Xiān chī fàn, zài kàn diàn yǐng.','Makan dulu, baru nonton film.'],['我先洗手，然后吃饭。','Wǒ xiān xǐ shǒu, rán hòu chī fàn.','Saya cuci tangan dulu, lalu makan.'],['先去银行，再回家。','Xiān qù yín háng, zài huí jiā.','Ke bank dulu, baru pulang.']]},
 {lv:2,judul:'Begitu…langsung…: 一…就…',rumus:'一 + Tindakan 1 + 就 + Tindakan 2',info:'Tindakan kedua langsung menyusul setelah yang pertama. Bisa juga bermakna syarat: setiap kali.',ex:[['我一到家就给你打电话。','Wǒ yí dào jiā jiù gěi nǐ dǎ diàn huà.','Begitu sampai rumah saya langsung meneleponmu.'],['他一看就懂。','Tā yí kàn jiù dǒng.','Sekali lihat dia langsung paham.'],['一下雨他就不出门。','Yí xià yǔ tā jiù bù chū mén.','Setiap hujan dia tidak keluar rumah.']]},
 {lv:3,judul:'Kalimat 把',rumus:'Subjek + 把 + Objek + Kata kerja + Hasil / arah / 了',info:'Menekankan apa yang terjadi pada objek tertentu. Objek harus jelas atau sudah diketahui, dan kata kerja tidak berdiri sendiri: harus ada hasil, arah, atau 了.',ex:[['请把门关上。','Qǐng bǎ mén guān shàng.','Tolong tutup pintunya.'],['我把作业做完了。','Wǒ bǎ zuò yè zuò wán le.','Saya sudah menyelesaikan PR.'],['他把手机放在桌子上。','Tā bǎ shǒu jī fàng zài zhuō zi shang.','Dia meletakkan ponsel di atas meja.']]},
 {lv:3,judul:'Makin lama makin: 越来越 / 越…越…',rumus:'越来越 + Sifat  /  越 + A + 越 + B',info:'越来越 menyatakan perubahan yang terus bertambah. 越…越… menghubungkan dua hal yang naik bersama.',ex:[['天气越来越冷了。','Tiān qì yuè lái yuè lěng le.','Cuaca makin lama makin dingin.'],['他的汉语越说越好。','Tā de Hàn yǔ yuè shuō yuè hǎo.','Bahasa Mandarinnya makin dilatih makin bagus.'],['越早出发越好。','Yuè zǎo chū fā yuè hǎo.','Makin awal berangkat makin baik.']]},
 {lv:3,judul:'Dua hal bersamaan: 一边…一边…',rumus:'Subjek + 一边 + Tindakan 1 + 一边 + Tindakan 2',info:'Satu orang melakukan dua tindakan pada saat yang sama.',ex:[['她一边走路一边听音乐。','Tā yì biān zǒu lù yì biān tīng yīn yuè.','Dia berjalan sambil mendengarkan musik.'],['我们一边吃饭一边聊天。','Wǒ men yì biān chī fàn yì biān liáo tiān.','Kami makan sambil mengobrol.'],['别一边开车一边打电话。','Bié yì biān kāi chē yì biān dǎ diàn huà.','Jangan menyetir sambil menelepon.']]},
 {lv:4,judul:'Bahkan: 连…都 / 也…',rumus:'连 + Hal ekstrem + 都 / 也 + Predikat',info:'Menekankan bahwa bahkan hal yang paling tidak disangka pun ikut terkena. Biasanya dipakai dengan kalimat negatif atau sebuah contoh ekstrem.',ex:[['连小孩子都知道。','Lián xiǎo hái zi dōu zhī dào.','Bahkan anak kecil pun tahu.'],['我忙得连饭都没吃。','Wǒ máng de lián fàn dōu méi chī.','Saya begitu sibuk sampai makan pun belum.'],['他连自己的名字都不会写。','Tā lián zì jǐ de míng zi dōu bú huì xiě.','Bahkan namanya sendiri dia tidak bisa menulis.']]},
 {lv:4,judul:'Meskipun: 即使…也…',rumus:'即使 + Keadaan, 也 + Hasil',info:'Hasilnya tetap sama walaupun keadaan itu terjadi atau dibayangkan terjadi. Mirip: 虽然…但是… (HSK 3), tetapi 即使 bernada pengandaian.',ex:[['即使下雨，我们也要去。','Jí shǐ xià yǔ, wǒ men yě yào qù.','Meskipun hujan, kami tetap akan pergi.'],['即使很累，他也坚持学习。','Jí shǐ hěn lèi, tā yě jiān chí xué xí.','Walaupun lelah, dia tetap belajar.'],['即使你不同意，我也会做。','Jí shǐ nǐ bù tóng yì, wǒ yě huì zuò.','Meskipun kamu tidak setuju, saya tetap melakukannya.']]},
 {lv:4,judul:'Syarat: 只要…就… / 只有…才…',rumus:'只要 + Syarat cukup, 就 + Hasil  /  只有 + Syarat satu-satunya, 才 + Hasil',info:'只要 berarti asal sudah memenuhi ini, cukup. 只有 berarti hanya dengan ini, tidak ada cara lain.',ex:[['只要努力，就能成功。','Zhǐ yào nǔ lì, jiù néng chéng gōng.','Asalkan berusaha, pasti bisa berhasil.'],['只有多练习，才能说好汉语。','Zhǐ yǒu duō liàn xí, cái néng shuō hǎo Hàn yǔ.','Hanya dengan banyak berlatih baru bisa lancar berbahasa Mandarin.'],['只要你来，我就很高兴。','Zhǐ yào nǐ lái, wǒ jiù hěn gāo xìng.','Asal kamu datang, saya senang.']]},
 {lv:4,judul:'Tidak hanya…tetapi juga: 不但…而且…',rumus:'不但 + A，而且 + B',info:'Menambahkan hal kedua yang sejalan atau lebih kuat dari yang pertama. Subjek yang sama biasanya ditaruh sebelum 不但.',ex:[['他不但会说英语，而且会说日语。','Tā bú dàn huì shuō Yīng yǔ, ér qiě huì shuō Rì yǔ.','Dia tidak hanya bisa berbahasa Inggris, tetapi juga Jepang.'],['这家饭店不但便宜，而且很好吃。','Zhè jiā fàn diàn bú dàn pián yi, ér qiě hěn hǎo chī.','Restoran ini tidak hanya murah, tetapi juga enak.'],['她不但聪明，而且很努力。','Tā bú dàn cōng míng, ér qiě hěn nǔ lì.','Dia tidak hanya pintar, tetapi juga rajin.']]},
 {lv:4,judul:'Pengandaian: 如果…的话 / 要是…',rumus:'如果 / 要是 + Syarat (+ 的话), 就 + Hasil',info:'的话 di akhir klausa syarat boleh dihilangkan. 要是 lebih lisan daripada 如果.',ex:[['如果明天下雨的话，我们就不去了。','Rú guǒ míng tiān xià yǔ de huà, wǒ men jiù bú qù le.','Kalau besok hujan, kami tidak jadi pergi.'],['要是你有时间，就来看看我。','Yào shi nǐ yǒu shí jiān, jiù lái kàn kan wǒ.','Kalau kamu ada waktu, mampirlah menjengukku.'],['如果你不舒服的话，就早点休息。','Rú guǒ nǐ bù shū fu de huà, jiù zǎo diǎn xiū xi.','Kalau kamu tidak enak badan, istirahatlah lebih awal.']]},
 {lv:4,judul:'Menyebabkan: 让 / 使 + orang + perasaan',rumus:'Penyebab + 让 / 使 + Orang + Kata kerja / Sifat',info:'让 lebih lisan, 使 lebih tertulis. Penyebabnya adalah subjek kalimat, bukan orangnya.',ex:[['这件事让我很感动。','Zhè jiàn shì ràng wǒ hěn gǎn dòng.','Hal ini membuat saya sangat terharu.'],['音乐使人放松。','Yīn yuè shǐ rén fàng sōng.','Musik membuat orang rileks.'],['他的话让大家笑了。','Tā de huà ràng dà jiā xiào le.','Ucapannya membuat semua orang tertawa.']]},
 {lv:4,judul:'Bagi…: 对…来说 / 关于',rumus:'对 + Orang + 来说, Pendapat  /  关于 + Topik, …',info:'对…来说 menyatakan sudut pandang seseorang. 关于 memperkenalkan topik yang dibicarakan.',ex:[['对我来说，汉字比较难。','Duì wǒ lái shuō, Hàn zì bǐ jiào nán.','Bagi saya, hanzi cukup sulit.'],['对学生来说，时间很重要。','Duì xué sheng lái shuō, shí jiān hěn zhòng yào.','Bagi pelajar, waktu sangat penting.'],['关于这个问题，我没有意见。','Guān yú zhè ge wèn tí, wǒ méi yǒu yì jiàn.','Mengenai masalah ini, saya tidak punya pendapat.']]},
 {lv:4,judul:'Selain…: 除了…以外',rumus:'除了 + A + 以外, 还 / 也 + B  /  都 + (kecuali A)',info:'Dengan 还 atau 也 berarti selain A masih ada B. Dengan 都 berarti semua kecuali A.',ex:[['除了英语以外，我还会说汉语。','Chú le Yīng yǔ yǐ wài, wǒ hái huì shuō Hàn yǔ.','Selain bahasa Inggris, saya juga bisa bahasa Mandarin.'],['除了他以外，大家都来了。','Chú le tā yǐ wài, dà jiā dōu lái le.','Kecuali dia, semuanya datang.'],['除了周末，我每天都上班。','Chú le zhōu mò, wǒ měi tiān dōu shàng bān.','Kecuali akhir pekan, saya bekerja setiap hari.']]},
 {lv:4,judul:'Sanggahan lembut: 并不 / 并没有',rumus:'并 + 不 / 没(有) + Kata',info:'并 memperkuat penolakan, biasanya untuk meluruskan dugaan orang lain.',ex:[['其实我并不累。','Qí shí wǒ bìng bú lèi.','Sebenarnya saya tidak capek.'],['他并没有生气。','Tā bìng méi yǒu shēng qì.','Dia sebenarnya tidak marah.'],['这件事并不难。','Zhè jiàn shì bìng bù nán.','Hal ini sebenarnya tidak sulit.']]}
);
