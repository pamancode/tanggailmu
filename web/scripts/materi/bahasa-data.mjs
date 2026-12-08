// Data materi Belajar Bahasa. Format entri kosakata: "arti Indonesia=tulisan asli=cara baca" dipisah ";".
// Tata bahasa: [judul, penjelasan, contoh, [soal, jawaban benar, pengecoh...]]

export const TINGKAT = [
  { kode: 'a1', id: 'a1-pemula', nama: 'A1 · Pemula', ikon: '🌱', ket: 'Salam, angka, perkenalan diri' },
  { kode: 'a2', id: 'a2-dasar', nama: 'A2 · Dasar', ikon: '🌿', ket: 'Makanan, kegiatan sehari-hari, belanja' },
  { kode: 'b1', id: 'b1-menengah', nama: 'B1 · Menengah', ikon: '🌳', ket: 'Perjalanan, pekerjaan, bercerita' },
  { kode: 'b2', id: 'b2-menengah-atas', nama: 'B2 · Menengah Atas', ikon: '🏔️', ket: 'Berpendapat, berita, isu masyarakat' },
  { kode: 'c1', id: 'c1-mahir', nama: 'C1 · Mahir', ikon: '🚀', ket: 'Ungkapan, idiom, bahasa formal & akademik' },
  { kode: 'c2', id: 'c2-ahli', nama: 'C2 · Ahli (setara penutur asli)', ikon: '👑', ket: 'Peribahasa, nuansa, gaya bahasa' },
];

export const BAHASA = [
  // ============================================================ INGGRIS
  {
    id: 'inggris', nama: 'Inggris', ikon: '🇬🇧', lang: 'en-US', ket: 'Bahasa internasional · A1 sampai C2',
    tips: ['Dengarkan pengucapan lalu tirukan keras-keras.', 'Pakai kata baru dalam kalimatmu sendiri hari ini juga.'],
    level: {
      a1: {
        tema: [
          ['salam', 'Salam & Perkenalan', '👋', 'halo=hello; selamat pagi=good morning; selamat sore/malam (sapaan)=good evening; apa kabar?=how are you?; nama saya ...=my name is ...; senang bertemu denganmu=nice to meet you; terima kasih=thank you; sampai jumpa=goodbye; tolong=please; maaf=sorry'],
          ['angka', 'Angka & Warna', '🔢', 'satu=one; dua=two; tiga=three; empat=four; lima=five; enam=six; tujuh=seven; delapan=eight; sembilan=nine; sepuluh=ten; dua puluh=twenty; seratus=one hundred'],
          ['keluarga', 'Keluarga & Orang', '👨‍👩‍👧', 'ayah=father; ibu=mother; kakak/adik laki-laki=brother; kakak/adik perempuan=sister; kakek=grandfather; nenek=grandmother; teman=friend; guru=teacher; anak=child; bayi=baby'],
        ],
        tata: [
          ['To be: am, is, are', '"I" memakai am, "he/she/it" memakai is, "you/we/they" memakai are.', 'I am a student.\nShe is happy.\nThey are friends.', ['She ___ my sister.', 'is', 'am', 'are', 'be']],
          ['Kata ganti orang', 'I (saya), you (kamu), he (dia laki-laki), she (dia perempuan), it (benda/hewan), we (kami/kita), they (mereka).', 'He is a doctor.\nWe are ready.', ['Kata ganti untuk "mereka" adalah…', 'they', 'we', 'he', 'it']],
        ],
      },
      a2: {
        tema: [
          ['makanan', 'Makanan & Minuman', '🍜', 'nasi=rice; roti=bread; air=water; ayam=chicken; sayuran=vegetables; buah=fruit; lapar=hungry; haus=thirsty; enak=delicious; sarapan=breakfast'],
          ['kegiatan', 'Kegiatan Sehari-hari', '⏰', 'bangun tidur=wake up; mandi=take a shower; pergi ke sekolah=go to school; bekerja=work; memasak=cook; belajar=study; menonton TV=watch TV; tidur=sleep; setiap hari=every day; akhir pekan=weekend'],
          ['belanja', 'Belanja & Arah', '🛒', 'berapa harganya?=how much is it?; murah=cheap; mahal=expensive; belok kiri=turn left; belok kanan=turn right; lurus=go straight; dekat=near; jauh=far; di mana toilet?=where is the toilet?; saya mau beli ...=I want to buy ...'],
        ],
        tata: [
          ['Simple Present', 'Untuk kebiasaan. Subjek he/she/it: kata kerja + s/es.', 'I eat rice every day.\nShe goes to school.', ['He ___ coffee every morning.', 'drinks', 'drink', 'drinking', 'drank']],
          ['Simple Past', 'Untuk kejadian lampau. Kata kerja beraturan + ed, tak beraturan berubah bentuk (go → went).', 'I visited my grandmother yesterday.\nWe went to the beach.', ['Yesterday I ___ to the market.', 'went', 'go', 'goes', 'going']],
        ],
      },
      b1: {
        tema: [
          ['perjalanan', 'Perjalanan', '✈️', 'paspor=passport; tiket pesawat=plane ticket; bandara=airport; pemesanan=reservation; bagasi=luggage; tertunda=delayed; tempat wisata=tourist attraction; penginapan=accommodation; pulang-pergi=round trip; jadwal keberangkatan=departure schedule'],
          ['kerja', 'Dunia Kerja', '💼', 'wawancara kerja=job interview; pengalaman=experience; tenggat waktu=deadline; rapat=meeting; rekan kerja=colleague; gaji=salary; melamar pekerjaan=apply for a job; tanggung jawab=responsibility; naik jabatan=get promoted; kerja jarak jauh=remote work'],
        ],
        tata: [
          ['Present Perfect', 'have/has + verb 3. Untuk pengalaman atau hal yang masih berhubungan dengan sekarang.', 'I have visited Bali three times.\nShe has finished her homework.', ['I ___ never ___ snow.', 'have … seen', 'has … seen', 'have … saw', 'am … seeing']],
          ['Kalimat pengandaian tipe 1', 'If + present, will + verb. Untuk kemungkinan nyata di masa depan.', 'If it rains, I will stay at home.', ['If you study hard, you ___ pass the exam.', 'will', 'would', 'are', 'did']],
        ],
      },
      b2: {
        tema: [
          ['opini', 'Berpendapat & Berdiskusi', '🗣️', 'menurut saya=in my opinion; saya setuju=I agree; saya kurang setuju=I disagree; di satu sisi=on the one hand; di sisi lain=on the other hand; selain itu=furthermore; namun=however; oleh karena itu=therefore; sebagai contoh=for instance; kesimpulannya=in conclusion'],
          ['masyarakat', 'Berita & Isu Masyarakat', '📰', 'pemerintah=government; perubahan iklim=climate change; pengangguran=unemployment; pendidikan=education; kesehatan masyarakat=public health; pemilihan umum=election; kesenjangan=inequality; teknologi=technology; lingkungan=environment; kebijakan=policy'],
        ],
        tata: [
          ['Kalimat pasif', 'be + verb 3. Fokus pada hasil/objek, bukan pelaku.', 'The bridge was built in 1990.\nEnglish is spoken worldwide.', ['The letter ___ yesterday.', 'was sent', 'sent', 'is send', 'was sending']],
          ['Pengandaian tipe 2', 'If + past, would + verb. Untuk hal yang tidak nyata saat ini.', 'If I had more time, I would learn Japanese.', ['If I ___ rich, I would travel the world.', 'were', 'am', 'will be', 'have been']],
        ],
      },
      c1: {
        tema: [
          ['idiom', 'Idiom Sehari-hari', '💡', 'sangat mudah=a piece of cake; mengungkap rahasia=spill the beans; mencairkan suasana=break the ice; memulai lagi dari awal=back to square one; sedang tidak enak badan=under the weather; tepat sasaran=hit the nail on the head; menunda=put off; sekali dayung dua pulau terlampaui=kill two birds with one stone; sangat jarang=once in a blue moon; berhemat=tighten one\'s belt'],
          ['formal', 'Bahasa Formal & Akademik', '🎓', 'menganalisis=analyse; mengevaluasi=evaluate; secara signifikan=significantly; akibatnya=consequently; meskipun demikian=nevertheless; sehubungan dengan=with regard to; dengan hormat (pembuka surat)=dear Sir or Madam; hormat saya (penutup surat)=yours faithfully; hipotesis=hypothesis; bukti=evidence'],
        ],
        tata: [
          ['Inversi untuk penekanan', 'Kata keterangan negatif di awal kalimat membuat susunan seperti pertanyaan.', 'Never have I seen such a beautiful view.\nRarely does he complain.', ['Not only ___ late, but he also forgot the tickets.', 'was he', 'he was', 'he is', 'is he being']],
          ['Pengandaian campuran', 'Menggabungkan masa lalu dan sekarang: If + past perfect, would + verb.', 'If I had studied medicine, I would be a doctor now.', ['If she ___ the train, she would be here now.', 'had caught', 'caught', 'has caught', 'catches']],
        ],
      },
      c2: {
        tema: [
          ['peribahasa', 'Peribahasa & Ungkapan', '📜', 'buah jatuh tak jauh dari pohonnya=the apple doesn\'t fall far from the tree; tong kosong nyaring bunyinya=empty vessels make the most noise; nasi sudah menjadi bubur=no use crying over spilt milk; ada udang di balik batu=to have an ulterior motive; air tenang menghanyutkan=still waters run deep; bersatu kita teguh=united we stand; di mana ada kemauan di situ ada jalan=where there\'s a will there\'s a way; jangan menilai buku dari sampulnya=don\'t judge a book by its cover'],
          ['nuansa', 'Nuansa & Gaya Bahasa', '🎭', 'pernyataan yang dikecilkan=understatement; ironi=irony; kiasan=figure of speech; sindiran halus=innuendo; berbelit-belit=long-winded; ringkas dan padat=succinct; bermakna ganda=ambiguous; sangat teliti=meticulous; nada sinis=sardonic tone; fasih=eloquent'],
        ],
        tata: [
          ['Subjunctive', 'Setelah suggest, insist, recommend, demand: verb bentuk dasar tanpa -s.', 'I suggest that he take a break.\nIt is vital that she be informed.', ['The doctor insisted that he ___ more rest.', 'get', 'gets', 'got', 'getting']],
          ['Kalimat cleft', 'It is/was … that … atau What … is … untuk menonjolkan bagian kalimat.', 'It was Sarah who solved the problem.\nWhat I need is a holiday.', ['___ I really want is some peace and quiet.', 'What', 'That', 'Which', 'It']],
        ],
      },
    },
  },

  // ============================================================ MANDARIN
  {
    id: 'mandarin', nama: 'Mandarin', ikon: '🇨🇳', lang: 'zh-CN', ket: 'Hanzi & pinyin · A1 sampai C2 (setara HSK 1–6)',
    tips: ['Mandarin punya 4 nada. Nada mengubah arti: mā (ibu), mǎ (kuda).', 'Hafalkan pinyin dan nadanya bersama hanzi-nya.'],
    level: {
      a1: {
        tema: [
          ['salam', 'Salam & Perkenalan', '👋', 'halo=你好=nǐ hǎo; terima kasih=谢谢=xièxie; sama-sama=不客气=bú kèqi; maaf=对不起=duìbuqǐ; sampai jumpa=再见=zàijiàn; nama saya ...=我叫...=wǒ jiào ...; selamat pagi=早上好=zǎoshang hǎo; apa kabar?=你好吗?=nǐ hǎo ma?; saya=我=wǒ; kamu=你=nǐ'],
          ['angka', 'Angka', '🔢', 'satu=一=yī; dua=二=èr; tiga=三=sān; empat=四=sì; lima=五=wǔ; enam=六=liù; tujuh=七=qī; delapan=八=bā; sembilan=九=jiǔ; sepuluh=十=shí'],
          ['keluarga', 'Keluarga', '👨‍👩‍👧', 'ayah=爸爸=bàba; ibu=妈妈=māma; kakak laki-laki=哥哥=gēge; kakak perempuan=姐姐=jiějie; adik laki-laki=弟弟=dìdi; adik perempuan=妹妹=mèimei; teman=朋友=péngyou; guru=老师=lǎoshī; murid=学生=xuésheng; orang=人=rén'],
        ],
        tata: [
          ['Kalimat dengan 是 (shì)', '是 berarti "adalah". Pola: A 是 B.', '我是学生。(Wǒ shì xuésheng.) = Saya adalah murid.', ['"Dia adalah guru" = 她___老师。', '是', '的', '吗', '不']],
          ['Pertanyaan dengan 吗 (ma)', 'Tambahkan 吗 di akhir kalimat untuk membuat pertanyaan ya/tidak.', '你好吗?(Nǐ hǎo ma?) = Apa kabar?', ['Partikel tanya di akhir kalimat ya/tidak adalah…', '吗 (ma)', '的 (de)', '了 (le)', '是 (shì)']],
        ],
      },
      a2: {
        tema: [
          ['makanan', 'Makanan & Minuman', '🍜', 'nasi=米饭=mǐfàn; mi=面条=miàntiáo; air=水=shuǐ; teh=茶=chá; makan=吃=chī; minum=喝=hē; enak=好吃=hǎochī; lapar=饿=è; restoran=饭馆=fànguǎn; buah=水果=shuǐguǒ'],
          ['waktu', 'Waktu & Kegiatan', '⏰', 'hari ini=今天=jīntiān; besok=明天=míngtiān; kemarin=昨天=zuótiān; sekarang=现在=xiànzài; pukul (jam berapa)=点=diǎn; belajar=学习=xuéxí; bekerja=工作=gōngzuò; tidur=睡觉=shuìjiào; pergi=去=qù; pulang ke rumah=回家=huí jiā'],
          ['belanja', 'Belanja', '🛒', 'berapa harganya?=多少钱?=duōshao qián?; mahal=贵=guì; murah=便宜=piányi; membeli=买=mǎi; menjual=卖=mài; uang=钱=qián; toko=商店=shāngdiàn; besar=大=dà; kecil=小=xiǎo; mau=要=yào'],
        ],
        tata: [
          ['Partikel 了 (le)', '了 setelah kata kerja menunjukkan tindakan sudah selesai.', '我吃了。(Wǒ chī le.) = Saya sudah makan.', ['"Saya sudah membeli" = 我买___。', '了', '吗', '的', '很']],
          ['Penggolong 个 (ge)', 'Angka + penggolong + benda. 个 adalah penggolong umum.', '三个人 (sān ge rén) = tiga orang', ['"Dua buah apel" = 两___苹果', '个', '是', '了', '的']],
        ],
      },
      b1: {
        tema: [
          ['perjalanan', 'Perjalanan', '✈️', 'bandara=机场=jīchǎng; tiket=票=piào; hotel=酒店=jiǔdiàn; paspor=护照=hùzhào; kereta cepat=高铁=gāotiě; berwisata=旅游=lǚyóu; peta=地图=dìtú; memesan=预订=yùdìng; bagasi=行李=xíngli; terlambat=晚点=wǎndiǎn'],
          ['kerja', 'Pekerjaan', '💼', 'perusahaan=公司=gōngsī; rapat=开会=kāihuì; rekan kerja=同事=tóngshì; gaji=工资=gōngzī; wawancara=面试=miànshì; pengalaman=经验=jīngyàn; manajer=经理=jīnglǐ; lembur=加班=jiābān; kantor=办公室=bàngōngshì; pelanggan=客户=kèhù'],
        ],
        tata: [
          ['Pola 比 (bǐ) untuk membandingkan', 'A 比 B + sifat = A lebih ... daripada B.', '今天比昨天热。= Hari ini lebih panas daripada kemarin.', ['"Kakak lebih tinggi dari saya" = 哥哥___我高。', '比', '跟', '和', '在']],
          ['Pola 因为…所以…', 'Karena …, maka … (sebab-akibat).', '因为下雨,所以我不去。= Karena hujan, maka saya tidak pergi.', ['Pasangan yang tepat untuk 因为 adalah…', '所以', '但是', '如果', '虽然']],
        ],
      },
      b2: {
        tema: [
          ['opini', 'Berpendapat', '🗣️', 'menurut saya=我认为=wǒ rènwéi; setuju=同意=tóngyì; tidak setuju=不同意=bù tóngyì; pertama=首先=shǒuxiān; selain itu=此外=cǐwài; namun=然而=rán\'ér; oleh karena itu=因此=yīncǐ; contohnya=例如=lìrú; kesimpulannya=总之=zǒngzhī; pendapat=意见=yìjiàn'],
          ['masyarakat', 'Masyarakat & Berita', '📰', 'pemerintah=政府=zhèngfǔ; ekonomi=经济=jīngjì; lingkungan=环境=huánjìng; pendidikan=教育=jiàoyù; teknologi=科技=kējì; kesehatan=健康=jiànkāng; masalah=问题=wèntí; perkembangan=发展=fāzhǎn; budaya=文化=wénhuà; berita=新闻=xīnwén'],
        ],
        tata: [
          ['Kalimat 把 (bǎ)', 'Subjek + 把 + objek + kata kerja + pelengkap. Menekankan apa yang dilakukan pada objek.', '我把作业做完了。= Saya sudah menyelesaikan PR.', ['"Tolong tutup pintunya" = 请___门关上。', '把', '被', '比', '给']],
          ['Kalimat pasif 被 (bèi)', 'Objek + 被 + pelaku + kata kerja. Sering untuk kejadian kurang menyenangkan.', '我的手机被偷了。= Ponsel saya dicuri.', ['Penanda kalimat pasif adalah…', '被', '把', '的', '了']],
        ],
      },
      c1: {
        tema: [
          ['chengyu', 'Chengyu (Idiom 4 Karakter)', '🀄', 'sekali dayung dua pulau terlampaui=一举两得=yì jǔ liǎng dé; pantang menyerah=坚持不懈=jiānchí bú xiè; sekali lihat langsung paham=一目了然=yí mù liǎo rán; berhenti di tengah jalan=半途而废=bàn tú ér fèi; sudah punya rencana matang=胸有成竹=xiōng yǒu chéng zhú; terus menyempurnakan diri=精益求精=jīng yì qiú jīng; bimbang, tidak fokus=三心二意=sān xīn èr yì; seperti ikan mendapat air (merasa sangat cocok)=如鱼得水=rú yú dé shuǐ'],
          ['formal', 'Bahasa Formal', '🎓', 'menganalisis=分析=fēnxī; penelitian=研究=yánjiū; secara signifikan=显著=xiǎnzhù; berdasarkan=根据=gēnjù; dengan demikian=从而=cóng\'ér; hipotesis=假设=jiǎshè; kesimpulan=结论=jiélùn; data=数据=shùjù'],
        ],
        tata: [
          ['Pola 不但…而且…', 'Tidak hanya …, tetapi juga …', '他不但聪明,而且努力。= Ia tidak hanya pintar, tetapi juga rajin.', ['Pasangan untuk 不但 adalah…', '而且', '所以', '因为', '如果']],
          ['Pola 即使…也…', 'Meskipun/sekalipun …, tetap …', '即使下雨,我也要去。= Meskipun hujan, saya tetap pergi.', ['Pasangan untuk 即使 adalah…', '也', '就', '才', '还是']],
        ],
      },
      c2: {
        tema: [
          ['peribahasa', 'Peribahasa & Ungkapan', '📜', 'perjalanan seribu li dimulai dari satu langkah=千里之行,始于足下=qiān lǐ zhī xíng, shǐ yú zú xià; latihan membuat sempurna=熟能生巧=shú néng shēng qiǎo; jangan menilai dari luarnya=人不可貌相=rén bù kě mào xiàng; waktu adalah emas=一寸光阴一寸金=yí cùn guāngyīn yí cùn jīn; bersatu kita teguh=团结就是力量=tuánjié jiù shì lìliang; belajar tidak mengenal usia=活到老,学到老=huó dào lǎo, xué dào lǎo'],
          ['nuansa', 'Nuansa & Gaya', '🎭', 'bahasa kiasan=比喻=bǐyù; sindiran=讽刺=fěngcì; makna tersirat=言外之意=yán wài zhī yì; rendah hati=谦虚=qiānxū; sopan santun=礼貌=lǐmào; bahasa tulis (resmi)=书面语=shūmiànyǔ; bahasa lisan=口语=kǒuyǔ; fasih=流利=liúlì'],
        ],
        tata: [
          ['Bahasa tulis vs lisan', 'Bahasa tulis memakai kata lebih formal, mis. 之 (milik, formal) untuk 的.', '人之常情 = hal yang wajar bagi manusia', ['Padanan formal untuk 的 dalam bahasa tulis adalah…', '之', '了', '吗', '个']],
          ['Merendah (谦辞)', 'Dalam situasi formal orang Tiongkok merendahkan diri, mis. 过奖了 (Anda terlalu memuji).', 'A: 你的中文真好!B: 过奖了。', ['Jawaban sopan saat dipuji adalah…', '过奖了', '当然', '我知道', '没关系']],
        ],
      },
    },
  },

  // ============================================================ JEPANG
  {
    id: 'jepang', nama: 'Jepang', ikon: '🇯🇵', lang: 'ja-JP', ket: 'Hiragana, kanji, keigo · A1 sampai C2 (setara JLPT N5–N1)',
    tips: ['Kuasai hiragana dulu (46 huruf), lalu katakana, baru kanji.', 'Partikel (wa, ga, o, ni) adalah kunci tata bahasa Jepang.'],
    level: {
      a1: {
        tema: [
          ['salam', 'Salam & Perkenalan', '👋', 'halo/selamat siang=こんにちは=konnichiwa; selamat pagi=おはようございます=ohayō gozaimasu; selamat malam (sapaan)=こんばんは=konbanwa; terima kasih=ありがとう=arigatō; maaf/permisi=すみません=sumimasen; selamat tinggal=さようなら=sayōnara; senang berkenalan=はじめまして=hajimemashite; mohon bantuannya=よろしくおねがいします=yoroshiku onegaishimasu; ya=はい=hai; tidak=いいえ=iie'],
          ['angka', 'Angka', '🔢', 'satu=いち=ichi; dua=に=ni; tiga=さん=san; empat=よん=yon; lima=ご=go; enam=ろく=roku; tujuh=なな=nana; delapan=はち=hachi; sembilan=きゅう=kyū; sepuluh=じゅう=jū'],
          ['keluarga', 'Keluarga & Orang', '👨‍👩‍👧', 'ayah (sendiri)=ちち=chichi; ibu (sendiri)=はは=haha; kakak laki-laki=あに=ani; kakak perempuan=あね=ane; teman=ともだち=tomodachi; guru=せんせい=sensei; murid=がくせい=gakusei; saya=わたし=watashi; orang=ひと=hito; anak=こども=kodomo'],
        ],
        tata: [
          ['Pola A は B です', 'は (dibaca "wa") menandai topik, です berarti "adalah" (sopan).', 'わたしは がくせいです。(Watashi wa gakusei desu.) = Saya murid.', ['Partikel penanda topik adalah…', 'は (wa)', 'を (o)', 'に (ni)', 'で (de)']],
          ['Pertanyaan dengan か', 'Tambahkan か (ka) di akhir kalimat untuk bertanya.', 'がくせいですか。= Apakah (Anda) murid?', ['Penanda pertanyaan di akhir kalimat adalah…', 'か (ka)', 'よ (yo)', 'ね (ne)', 'の (no)']],
        ],
      },
      a2: {
        tema: [
          ['makanan', 'Makanan & Minuman', '🍱', 'nasi/makanan=ごはん=gohan; air=みず=mizu; teh=おちゃ=ocha; ikan=さかな=sakana; daging=にく=niku; makan=たべます=tabemasu; minum=のみます=nomimasu; enak=おいしい=oishii; selamat makan=いただきます=itadakimasu; terima kasih atas makanannya=ごちそうさまでした=gochisōsama deshita'],
          ['kegiatan', 'Kegiatan & Waktu', '⏰', 'hari ini=きょう=kyō; besok=あした=ashita; kemarin=きのう=kinō; pergi=いきます=ikimasu; datang=きます=kimasu; pulang=かえります=kaerimasu; belajar=べんきょうします=benkyō shimasu; bekerja=はたらきます=hatarakimasu; tidur=ねます=nemasu; bangun=おきます=okimasu'],
          ['belanja', 'Belanja & Tempat', '🛒', 'berapa?=いくらですか=ikura desu ka; ini=これ=kore; itu=それ=sore; mahal=たかい=takai; murah=やすい=yasui; toko=みせ=mise; stasiun=えき=eki; toilet=トイレ=toire; di mana?=どこですか=doko desu ka; minta ini=これをください=kore o kudasai'],
        ],
        tata: [
          ['Partikel を (o)', 'を menandai objek langsung kata kerja.', 'パンを たべます。= (Saya) makan roti.', ['"Minum teh" = おちゃ___ のみます。', 'を', 'は', 'に', 'が']],
          ['Bentuk lampau ～ました', 'Ganti ～ます menjadi ～ました untuk lampau sopan.', 'きのう えいがを みました。= Kemarin (saya) menonton film.', ['Bentuk lampau たべます adalah…', 'たべました', 'たべません', 'たべたい', 'たべて']],
        ],
      },
      b1: {
        tema: [
          ['perjalanan', 'Perjalanan', '✈️', 'bandara=くうこう=kūkō; tiket=きっぷ=kippu; hotel=ホテル=hoteru; paspor=パスポート=pasupōto; kereta cepat=しんかんせん=shinkansen; reservasi=よやく=yoyaku; bagasi=にもつ=nimotsu; perjalanan=りょこう=ryokō; peta=ちず=chizu; tempat wisata=かんこうち=kankōchi'],
          ['kerja', 'Pekerjaan', '💼', 'perusahaan=かいしゃ=kaisha; rapat=かいぎ=kaigi; rekan kerja=どうりょう=dōryō; atasan=じょうし=jōshi; gaji=きゅうりょう=kyūryō; wawancara=めんせつ=mensetsu; lembur=ざんぎょう=zangyō; kartu nama=めいし=meishi; terima kasih atas kerja kerasnya=おつかれさまです=otsukaresama desu; laporan=ほうこく=hōkoku'],
        ],
        tata: [
          ['Bentuk ～て (te)', 'Menyambung kegiatan dan meminta tolong: ～てください (tolong …).', 'ちょっと まってください。= Tolong tunggu sebentar.', ['"Tolong lihat" = ___ください。', 'みて', 'みます', 'みた', 'みない']],
          ['Ingin: ～たい', 'Kata kerja (bentuk ます tanpa ます) + たい = ingin.', 'にほんに いきたいです。= Saya ingin pergi ke Jepang.', ['"Ingin makan" = …', 'たべたい', 'たべます', 'たべて', 'たべました']],
        ],
      },
      b2: {
        tema: [
          ['opini', 'Berpendapat', '🗣️', 'menurut saya=わたしは…とおもいます=watashi wa … to omoimasu; setuju=さんせい=sansei; tidak setuju=はんたい=hantai; pertama=まず=mazu; selanjutnya=つぎに=tsugi ni; tetapi=しかし=shikashi; oleh karena itu=そのため=sono tame; misalnya=たとえば=tatoeba; singkatnya=つまり=tsumari; pendapat=いけん=iken'],
          ['masyarakat', 'Masyarakat & Berita', '📰', 'masyarakat=しゃかい=shakai; pemerintah=せいふ=seifu; ekonomi=けいざい=keizai; lingkungan=かんきょう=kankyō; pendidikan=きょういく=kyōiku; teknologi=ぎじゅつ=gijutsu; bencana alam=しぜんさいがい=shizen saigai; berita=ニュース=nyūsu; masalah=もんだい=mondai; populasi menua=こうれいか=kōreika'],
        ],
        tata: [
          ['Pasif ～られる', 'Golongan 2: ～られる; golongan 1: ubah ke bunyi -a + れる (よむ → よまれる).', 'この本は 多くの人に よまれています。= Buku ini dibaca banyak orang.', ['Bentuk pasif たべる adalah…', 'たべられる', 'たべさせる', 'たべない', 'たべよう']],
          ['Pengandaian ～ば', 'Jika …: いく → いけば, たかい → たかければ.', 'じかんが あれば、いきます。= Kalau ada waktu, (saya) pergi.', ['Bentuk ～ば dari ある adalah…', 'あれば', 'あったら', 'あると', 'あるなら']],
        ],
      },
      c1: {
        tema: [
          ['keigo', 'Keigo (Bahasa Hormat)', '🙇', 'datang/pergi/ada (hormat)=いらっしゃる=irassharu; berkata (hormat)=おっしゃる=ossharu; melihat (hormat)=ごらんになる=goran ni naru; makan (hormat)=めしあがる=meshiagaru; pergi/datang (merendah)=まいる=mairu; berkata (merendah)=もうす=mōsu; melihat (merendah)=はいけんする=haiken suru; mengerti (merendah)=かしこまりました=kashikomarimashita'],
          ['yojijukugo', 'Yojijukugo (Idiom 4 Kanji)', '🀄', 'sekali seumur hidup=一期一会=ichigo ichie; sekali dayung dua pulau terlampaui=一石二鳥=isseki nichō; jatuh tujuh kali bangkit delapan kali=七転八起=shichiten hakki; masing-masing punya pendapat=十人十色=jūnin toiro; berusaha sekuat tenaga=一生懸命=isshōkenmei; berubah-ubah tiap pagi dan sore=朝令暮改=chōrei bokai; tidak ada perubahan sejak dulu=旧態依然=kyūtai izen; sepenuh hati=誠心誠意=seishin seii'],
        ],
        tata: [
          ['Sonkeigo vs kenjōgo', 'Sonkeigo meninggikan lawan bicara; kenjōgo merendahkan diri sendiri.', '社長が いらっしゃいました。(meninggikan direktur)\n私が まいります。(merendahkan diri)', ['Bentuk merendah dari いく adalah…', 'まいる', 'いらっしゃる', 'おっしゃる', 'めしあがる']],
          ['～にもかかわらず', 'Meskipun/walaupun (formal).', '雨にもかかわらず、試合は行われた。= Meski hujan, pertandingan tetap diadakan.', ['Arti ～にもかかわらず adalah…', 'meskipun', 'karena', 'supaya', 'setelah']],
        ],
      },
      c2: {
        tema: [
          ['kotowaza', 'Peribahasa (Kotowaza)', '📜', 'sedikit demi sedikit lama-lama menjadi bukit=ちりもつもればやまとなる=chiri mo tsumoreba yama to naru; monyet pun bisa jatuh dari pohon=さるもきからおちる=saru mo ki kara ochiru; pasak yang menonjol akan dipalu=でるくいはうたれる=deru kui wa utareru; kue lebih dipentingkan daripada bunga (pilih yang nyata)=はなよりだんご=hana yori dango; di atas batu pun tiga tahun (kesabaran)=いしのうえにもさんねん=ishi no ue ni mo sannen; waktu adalah uang=ときはかねなり=toki wa kane nari'],
          ['nuansa', 'Nuansa & Budaya Bahasa', '🎭', 'membaca suasana=くうきをよむ=kūki o yomu; isi hati sebenarnya=ほんね=honne; sikap di depan umum=たてまえ=tatemae; penolakan halus=ちょっと…=chotto …; keindahan yang tidak sempurna=わびさび=wabi-sabi; perasaan haru akan hal yang fana=もののあはれ=mono no aware; maaf merepotkan=おそれいります=osoreirimasu; mohon dimaklumi=ごりょうしょうください=goryōshō kudasai'],
        ],
        tata: [
          ['Honne & tatemae', 'Orang Jepang sering menolak secara tidak langsung, mis. "ちょっと…" berarti "kurang bisa".', 'A: 明日、来られますか。B: 明日はちょっと…(= tidak bisa)', ['Jawaban "明日はちょっと…" biasanya berarti…', 'menolak dengan halus', 'setuju sekali', 'tidak mengerti', 'meminta waktu satu jam']],
          ['Bahasa tulis ～である', 'Gaya tulisan resmi/akademik memakai である sebagai ganti です.', 'これは重要な問題である。= Ini adalah masalah penting.', ['Gaya formal tulisan untuk です adalah…', 'である', 'だよ', 'でございます', 'じゃん']],
        ],
      },
    },
  },

  // ============================================================ KOREA
  {
    id: 'korea', nama: 'Korea', ikon: '🇰🇷', lang: 'ko-KR', ket: 'Hangeul & tingkat tutur · A1 sampai C2 (setara TOPIK 1–6)',
    tips: ['Hangeul bisa dikuasai dalam beberapa hari: 14 konsonan dan 10 vokal dasar.', 'Akhiran -요 membuat kalimat sopan.'],
    level: {
      a1: {
        tema: [
          ['salam', 'Salam & Perkenalan', '👋', 'halo=안녕하세요=annyeonghaseyo; terima kasih=감사합니다=gamsahamnida; maaf=죄송합니다=joesonghamnida; selamat jalan (diucapkan kepada orang yang pergi)=안녕히 가세요=annyeonghi gaseyo; senang bertemu=반갑습니다=bangapseumnida; nama saya ...=제 이름은 ...입니다=je ireumeun ...imnida; ya=네=ne; tidak=아니요=aniyo; selamat makan=잘 먹겠습니다=jal meokgesseumnida; permisi (memanggil orang)=저기요=jeogiyo'],
          ['angka', 'Angka (Sino-Korea)', '🔢', 'satu=일=il; dua=이=i; tiga=삼=sam; empat=사=sa; lima=오=o; enam=육=yuk; tujuh=칠=chil; delapan=팔=pal; sembilan=구=gu; sepuluh=십=sip'],
          ['keluarga', 'Keluarga & Orang', '👨‍👩‍👧', 'ayah=아버지=abeoji; ibu=어머니=eomeoni; kakak laki-laki (dari laki-laki)=형=hyeong; kakak laki-laki (dari perempuan)=오빠=oppa; kakak perempuan (dari perempuan)=언니=eonni; kakak perempuan (dari laki-laki)=누나=nuna; adik=동생=dongsaeng; teman=친구=chingu; guru=선생님=seonsaengnim; murid=학생=haksaeng'],
        ],
        tata: [
          ['Pola N입니다', 'N + 입니다 = adalah N (formal). Pertanyaan: N입니까?', '저는 학생입니다. = Saya adalah murid.', ['"Saya guru" = 저는 선생님___.', '입니다', '을', '에', '가']],
          ['Partikel topik 은/는', '는 setelah vokal, 은 setelah konsonan.', '저는 (jeo-neun), 선생님은 (seonsaengnim-eun)', ['Partikel topik setelah 저 (vokal) adalah…', '는', '은', '을', '이']],
        ],
      },
      a2: {
        tema: [
          ['makanan', 'Makanan & Minuman', '🍜', 'nasi=밥=bap; air=물=mul; kimchi=김치=gimchi; daging=고기=gogi; kopi=커피=keopi; makan=먹다=meokda; minum=마시다=masida; enak=맛있어요=masisseoyo; pedas=매워요=maewoyo; restoran=식당=sikdang'],
          ['kegiatan', 'Kegiatan & Waktu', '⏰', 'hari ini=오늘=oneul; besok=내일=naeil; kemarin=어제=eoje; pergi=가다=gada; datang=오다=oda; belajar=공부하다=gongbuhada; bekerja=일하다=ilhada; tidur=자다=jada; menonton=보다=boda; rumah=집=jip'],
          ['belanja', 'Belanja & Tempat', '🛒', 'berapa harganya?=얼마예요?=eolmayeyo?; mahal=비싸요=bissayo; murah=싸요=ssayo; tolong beri ini=이거 주세요=igeo juseyo; toko=가게=gage; stasiun=역=yeok; toilet=화장실=hwajangsil; di mana?=어디예요?=eodiyeyo?; kanan=오른쪽=oreunjjok; kiri=왼쪽=oenjjok'],
        ],
        tata: [
          ['Akhiran sopan -아요/-어요', 'Batang berakhir vokal ㅏ/ㅗ + 아요, lainnya + 어요; 하다 → 해요.', '가다 → 가요, 먹다 → 먹어요, 공부하다 → 공부해요', ['Bentuk sopan 먹다 adalah…', '먹어요', '먹아요', '먹해요', '먹요']],
          ['Partikel objek 을/를', '를 setelah vokal, 을 setelah konsonan.', '커피를 마셔요. 밥을 먹어요.', ['"Makan nasi" = 밥___ 먹어요.', '을', '를', '는', '에']],
        ],
      },
      b1: {
        tema: [
          ['perjalanan', 'Perjalanan', '✈️', 'bandara=공항=gonghang; tiket=표=pyo; hotel=호텔=hotel; paspor=여권=yeogwon; reservasi=예약=yeyak; bagasi=짐=jim; perjalanan=여행=yeohaeng; peta=지도=jido; kereta bawah tanah=지하철=jihacheol; tempat wisata=관광지=gwangwangji'],
          ['kerja', 'Pekerjaan', '💼', 'perusahaan=회사=hoesa; rapat=회의=hoeui; rekan kerja=동료=dongnyo; atasan=상사=sangsa; gaji=월급=wolgeup; wawancara=면접=myeonjeop; lembur=야근=yageun; laporan=보고서=bogoseo; terima kasih atas kerja kerasnya=수고하셨습니다=sugohasyeotseumnida; pelanggan=고객=gogaek'],
        ],
        tata: [
          ['Lampau -았/었어요', '가다 → 갔어요, 먹다 → 먹었어요, 하다 → 했어요.', '어제 영화를 봤어요. = Kemarin saya menonton film.', ['Bentuk lampau 하다 (sopan) adalah…', '했어요', '하었어요', '핬어요', '해요']],
          ['Ingin -고 싶어요', 'Batang kata kerja + 고 싶어요 = ingin …', '한국에 가고 싶어요. = Saya ingin pergi ke Korea.', ['"Ingin makan" = 먹___ 싶어요', '고', '어', '아', '지']],
        ],
      },
      b2: {
        tema: [
          ['opini', 'Berpendapat', '🗣️', 'menurut saya=제 생각에는=je saenggageneun; setuju=동의해요=donguihaeyo; tidak setuju=반대해요=bandaehaeyo; pertama=먼저=meonjeo; selain itu=게다가=gedaga; namun=하지만=hajiman; oleh karena itu=그래서=geuraeseo; misalnya=예를 들면=yereul deulmyeon; kesimpulannya=결론적으로=gyeollonjeogeuro; pendapat=의견=uigyeon'],
          ['masyarakat', 'Masyarakat & Berita', '📰', 'masyarakat=사회=sahoe; pemerintah=정부=jeongbu; ekonomi=경제=gyeongje; lingkungan=환경=hwangyeong; pendidikan=교육=gyoyuk; teknologi=기술=gisul; berita=뉴스=nyuseu; masalah=문제=munje; budaya=문화=munhwa; generasi muda=젊은 세대=jeolmeun sedae'],
        ],
        tata: [
          ['Sebab -아서/어서', 'Menyatakan sebab (tidak untuk perintah/ajakan).', '배가 아파서 병원에 갔어요. = Karena sakit perut, saya ke rumah sakit.', ['"Karena sibuk" = 바빠___', '서', '고', '면', '지만']],
          ['Pengandaian -(으)면', 'Jika/kalau: 가다 → 가면, 먹다 → 먹으면.', '시간이 있으면 만나요. = Kalau ada waktu, ayo bertemu.', ['Bentuk "jika makan" adalah…', '먹으면', '먹면', '먹어면', '먹고면']],
        ],
      },
      c1: {
        tema: [
          ['hormat', 'Bahasa Hormat (존댓말)', '🙇', 'makan (hormat)=드시다=deusida; tidur (hormat)=주무시다=jumusida; ada/berada (hormat)=계시다=gyesida; berkata (hormat)=말씀하시다=malsseumhasida; umur (hormat)=연세=yeonse; rumah (hormat)=댁=daek; memberi (merendah)=드리다=deurida; bertanya (merendah)=여쭙다=yeojjupda'],
          ['formal', 'Bahasa Formal & Akademik', '🎓', 'menganalisis=분석하다=bunseokhada; penelitian=연구=yeongu; hasil=결과=gyeolgwa; berdasarkan=바탕으로=batangeuro; secara signifikan=상당히=sangdanghi; hipotesis=가설=gaseol; data=자료=jaryo; kesimpulan=결론=gyeollon'],
        ],
        tata: [
          ['Sisipan hormat -(으)시-', 'Ditambahkan pada kata kerja untuk menghormati subjek.', '선생님이 오세요. (오다 + 시 + 어요)', ['Bentuk hormat 가다 (sopan) adalah…', '가세요', '가요', '갔어요', '가자']],
          ['-(으)ㄴ/는데도', 'Meskipun … (berlawanan dengan harapan).', '열심히 공부했는데도 시험에 떨어졌어요.', ['Arti -는데도 adalah…', 'meskipun', 'karena', 'supaya', 'setelah']],
        ],
      },
      c2: {
        tema: [
          ['sokdam', 'Peribahasa (속담)', '📜', 'sedikit demi sedikit menjadi bukit=티끌 모아 태산=tikkeul moa taesan; monyet pun bisa jatuh dari pohon=원숭이도 나무에서 떨어진다=wonsungido namueseo tteoreojinda; mirip sekali (seperti kue ikan cetakan)=붕어빵=bungeoppang; awal adalah setengah dari segalanya=시작이 반이다=sijagi banida; kata yang baik dibalas kata yang baik=가는 말이 고와야 오는 말이 곱다=ganeun mari gowaya oneun mari gopda; rumput tetangga lebih hijau=남의 떡이 커 보인다=namui tteogi keo boinda'],
          ['nuansa', 'Nuansa & Budaya Bahasa', '🎭', 'perasaan sedih mendalam (khas Korea)=한=han; rasa kebersamaan hangat=정=jeong; peka membaca suasana=눈치=nunchi; harga diri=체면=chemyeon; bahasa santai=반말=banmal; bahasa sopan=존댓말=jondaenmal; bercanda=농담=nongdam; ungkapan kiasan=비유=biyu'],
        ],
        tata: [
          ['반말 vs 존댓말', 'Banmal (santai) hanya untuk teman akrab/lebih muda; jondaenmal untuk orang lain.', '밥 먹었어? (santai) / 식사하셨어요? (hormat)', ['Kepada nenek, cara bertanya "sudah makan?" yang tepat adalah…', '식사하셨어요?', '밥 먹었어?', '먹었냐?', '밥 먹어']],
          ['Gaya tulis -다', 'Tulisan resmi/berita memakai akhiran -다 (한다체).', '정부는 새 정책을 발표했다.', ['Akhiran gaya tulis berita adalah…', '-다', '-요', '-니', '-자']],
        ],
      },
    },
  },
];

BAHASA.push(
  // ============================================================ JERMAN
  {
    id: 'jerman', nama: 'Jerman', ikon: '🇩🇪', lang: 'de-DE', ket: 'Bahasa sains & teknik Eropa · A1 sampai C2 (Goethe A1–C2)',
    tips: ['Setiap kata benda punya artikel: der (maskulin), die (feminin), das (netral). Hafalkan bersama katanya.', 'Kata benda dalam bahasa Jerman selalu diawali huruf kapital.'],
    level: {
      a1: {
        tema: [
          ['salam', 'Salam & Perkenalan', '👋', 'halo=Hallo; selamat pagi=Guten Morgen; halo / selamat siang (sopan)=Guten Tag; selamat sore/malam (sapaan)=Guten Abend; terima kasih=Danke; sama-sama=Bitte; maaf=Entschuldigung; sampai jumpa=Auf Wiedersehen; nama saya ...=Ich heiße ...; apa kabar?=Wie geht es Ihnen?'],
          ['angka', 'Angka', '🔢', 'satu=eins; dua=zwei; tiga=drei; empat=vier; lima=fünf; enam=sechs; tujuh=sieben; delapan=acht; sembilan=neun; sepuluh=zehn'],
          ['keluarga', 'Keluarga', '👨‍👩‍👧', 'ayah=der Vater; ibu=die Mutter; saudara laki-laki=der Bruder; saudara perempuan=die Schwester; kakek=der Großvater; nenek=die Großmutter; anak=das Kind; teman=der Freund; guru=der Lehrer; keluarga=die Familie'],
        ],
        tata: [
          ['Kata kerja sein (adalah)', 'ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.', 'Ich bin Student.\nSie ist Lehrerin.', ['Er ___ mein Bruder.', 'ist', 'bin', 'bist', 'sind']],
          ['Artikel der, die, das', 'Artikel menunjukkan jenis kata benda dan harus dihafal bersama katanya.', 'der Tisch (meja), die Lampe (lampu), das Buch (buku)', ['Artikel untuk "Kind" (anak) adalah…', 'das', 'der', 'die', 'den']],
        ],
      },
      a2: {
        tema: [
          ['makanan', 'Makanan & Minuman', '🥨', 'roti=das Brot; air=das Wasser; kopi=der Kaffee; daging=das Fleisch; sayuran=das Gemüse; makan=essen; minum=trinken; enak=lecker; sarapan=das Frühstück; tagihan, tolong=die Rechnung, bitte'],
          ['kegiatan', 'Kegiatan & Waktu', '⏰', 'hari ini=heute; besok=morgen; kemarin=gestern; bekerja=arbeiten; belajar=lernen; tidur=schlafen; pergi (berjalan kaki)=gehen; pergi (berkendara)=fahren; akhir pekan=das Wochenende; setiap hari=jeden Tag'],
          ['belanja', 'Belanja & Arah', '🛒', 'berapa harganya?=Wie viel kostet das?; mahal=teuer; murah=billig; saya mau beli ...=Ich möchte ... kaufen; toko=das Geschäft; stasiun=der Bahnhof; kiri=links; kanan=rechts; lurus=geradeaus; di mana ...?=Wo ist ...?'],
        ],
        tata: [
          ['Posisi kata kerja ke-2', 'Dalam kalimat berita, kata kerja selalu di posisi kedua.', 'Heute gehe ich ins Kino. (kata kerja "gehe" di posisi ke-2)', ['Susunan yang benar adalah…', 'Morgen fahre ich nach Berlin.', 'Morgen ich fahre nach Berlin.', 'Ich morgen fahre nach Berlin.', 'Fahre morgen ich nach Berlin.']],
          ['Perfekt (lampau lisan)', 'haben/sein + Partizip II di akhir kalimat.', 'Ich habe Pizza gegessen.\nWir sind nach Hause gegangen.', ['Ich ___ ein Buch gelesen.', 'habe', 'bin', 'ist', 'hat']],
        ],
      },
      b1: {
        tema: [
          ['perjalanan', 'Perjalanan', '✈️', 'bandara=der Flughafen; tiket (kereta/bus)=die Fahrkarte; hotel=das Hotel; paspor=der Reisepass; reservasi=die Reservierung; bagasi=das Gepäck; terlambat=verspätet; perjalanan=die Reise; peta=die Landkarte; liburan=der Urlaub'],
          ['kerja', 'Pekerjaan', '💼', 'perusahaan=die Firma; rapat=die Besprechung; rekan kerja=der Kollege; gaji=das Gehalt; wawancara kerja=das Vorstellungsgespräch; lamaran=die Bewerbung; pengalaman=die Erfahrung; pelatihan kerja=die Ausbildung; tenggat waktu=die Frist; kantor=das Büro'],
        ],
        tata: [
          ['Anak kalimat dengan weil', 'Setelah weil (karena), kata kerja pindah ke akhir kalimat.', 'Ich bleibe zu Hause, weil ich krank bin.', ['Ich lerne Deutsch, weil ich in Deutschland ___ möchte.', 'arbeiten', 'arbeite', 'arbeitet', 'gearbeitet']],
          ['Kasus Akkusativ', 'Artikel maskulin der berubah menjadi den untuk objek langsung.', 'Ich sehe den Hund.', ['Ich kaufe ___ Tisch. (der Tisch)', 'den', 'der', 'dem', 'des']],
        ],
      },
      b2: {
        tema: [
          ['opini', 'Berpendapat', '🗣️', 'menurut saya=meiner Meinung nach; saya setuju=ich stimme zu; saya tidak setuju=ich stimme nicht zu; pertama=erstens; selain itu=außerdem; namun=jedoch; oleh karena itu=deshalb; misalnya=zum Beispiel; kesimpulannya=zusammenfassend; di satu sisi … di sisi lain=einerseits … andererseits'],
          ['masyarakat', 'Masyarakat & Berita', '📰', 'pemerintah=die Regierung; ekonomi=die Wirtschaft; lingkungan=die Umwelt; pendidikan=die Bildung; perubahan iklim=der Klimawandel; energi terbarukan=erneuerbare Energien; pengangguran=die Arbeitslosigkeit; politik/kebijakan=die Politik; masyarakat=die Gesellschaft; teknologi=die Technologie'],
        ],
        tata: [
          ['Kalimat pasif werden', 'werden + Partizip II.', 'Das Haus wird gebaut. = Rumah itu sedang dibangun.', ['Das Auto ___ repariert. (sedang diperbaiki)', 'wird', 'ist', 'hat', 'werdet']],
          ['Konjunktiv II', 'würde + infinitif untuk pengandaian dan permintaan sopan.', 'Ich würde gern reisen.\nKönnten Sie mir helfen?', ['Bentuk sopan "Bisakah Anda membantu saya?" adalah…', 'Könnten Sie mir helfen?', 'Kannst du helfen!', 'Hilf mir!', 'Du hilfst mir.']],
        ],
      },
      c1: {
        tema: [
          ['redewendung', 'Ungkapan (Redewendungen)', '💡', 'sangat mudah=ein Kinderspiel; mendoakan semoga berhasil=Daumen drücken; tidak tahu apa-apa=keine Ahnung haben; omong kosong=Quatsch; menghemat=den Gürtel enger schnallen; sekali dayung dua pulau terlampaui=zwei Fliegen mit einer Klappe schlagen; semuanya punya akhir, hanya sosis punya dua=alles hat ein Ende, nur die Wurst hat zwei; sedang dalam kesulitan=in der Klemme sitzen'],
          ['formal', 'Bahasa Formal & Akademik', '🎓', 'menganalisis=analysieren; penelitian=die Forschung; secara signifikan=erheblich; akibatnya=folglich; meskipun demikian=dennoch; berkenaan dengan=bezüglich; dengan hormat (pembuka surat)=Sehr geehrte Damen und Herren; salam hormat (penutup)=Mit freundlichen Grüßen'],
        ],
        tata: [
          ['Genitiv', 'Kepemilikan formal: des (maskulin/netral), der (feminin). Juga setelah wegen, trotz.', 'das Auto des Vaters\ntrotz des Regens', ['Wegen ___ Wetters bleiben wir zu Hause. (das Wetter)', 'des', 'dem', 'den', 'der']],
          ['Nominalisasi', 'Bahasa resmi sering mengubah kata kerja menjadi kata benda.', 'entscheiden → die Entscheidung\nuntersuchen → die Untersuchung', ['Kata benda dari "entwickeln" (mengembangkan) adalah…', 'die Entwicklung', 'das Entwickeln', 'der Entwickler', 'entwickelt']],
        ],
      },
      c2: {
        tema: [
          ['sprichwort', 'Peribahasa (Sprichwörter)', '📜', 'latihan membuat sempurna=Übung macht den Meister; pagi hari punya emas di mulutnya (bangun pagi membawa rezeki)=Morgenstund hat Gold im Mund; tidak ada asap tanpa api=kein Rauch ohne Feuer; berbicara itu perak, diam itu emas=Reden ist Silber, Schweigen ist Gold; buah jatuh tak jauh dari pohonnya=der Apfel fällt nicht weit vom Stamm; di mana ada kemauan di situ ada jalan=wo ein Wille ist, ist auch ein Weg'],
          ['nuansa', 'Nuansa & Gaya', '🎭', 'kegembiraan atas kemalangan orang lain=die Schadenfreude; kerinduan berkelana=das Fernweh; suasana nyaman & hangat=die Gemütlichkeit; semangat zaman=der Zeitgeist; kesedihan akan keadaan dunia=der Weltschmerz; menyenangkan, nyaman=angenehm; ironi=die Ironie; bahasa kiasan=die Metapher'],
        ],
        tata: [
          ['Konjunktiv I (kalimat tidak langsung)', 'Dipakai dalam berita untuk mengutip ucapan orang lain.', 'Der Minister sagte, er sei zufrieden.', ['Bentuk Konjunktiv I dari "er ist" adalah…', 'er sei', 'er wäre', 'er ist', 'er war']],
          ['Partikel modal', 'doch, mal, ja, eben memberi nuansa (melunakkan, menegaskan).', 'Komm doch mal vorbei! = Mampirlah (ajakan ramah).', ['Partikel yang melunakkan ajakan "Komm ___ mal vorbei!" adalah…', 'doch', 'nicht', 'kein', 'sehr']],
        ],
      },
    },
  },

  // ============================================================ ARAB
  {
    id: 'arab', nama: 'Arab', ikon: '🇸🇦', lang: 'ar-SA', ket: 'Huruf hijaiyah, percakapan & fusha · A1 sampai C2',
    tips: ['Bahasa Arab ditulis dari kanan ke kiri.', 'Banyak kata Indonesia berasal dari bahasa Arab (kitab, ilmu, waktu) — manfaatkan itu!'],
    level: {
      a1: {
        tema: [
          ['salam', 'Salam & Perkenalan', '👋', 'semoga keselamatan atasmu=السلام عليكم=as-salāmu ʿalaykum; selamat pagi=صباح الخير=ṣabāḥ al-khayr; selamat sore/malam (sapaan)=مساء الخير=masāʾ al-khayr; terima kasih=شكرا=shukran; sama-sama=عفوا=ʿafwan; ya=نعم=naʿam; tidak=لا=lā; nama saya ...=اسمي ...=ismī ...; apa kabar?=كيف حالك؟=kayfa ḥāluk?; sampai jumpa=مع السلامة=maʿa as-salāmah'],
          ['angka', 'Angka', '🔢', 'satu=واحد=wāḥid; dua=اثنان=ithnān; tiga=ثلاثة=thalāthah; empat=أربعة=arbaʿah; lima=خمسة=khamsah; enam=ستة=sittah; tujuh=سبعة=sabʿah; delapan=ثمانية=thamāniyah; sembilan=تسعة=tisʿah; sepuluh=عشرة=ʿasharah'],
          ['keluarga', 'Keluarga', '👨‍👩‍👧', 'ayah=أب=ab; ibu=أم=umm; saudara laki-laki=أخ=akh; saudara perempuan=أخت=ukht; kakek=جد=jadd; nenek=جدة=jaddah; anak laki-laki=ابن=ibn; anak perempuan=بنت=bint; teman=صديق=ṣadīq; guru=معلم=muʿallim'],
        ],
        tata: [
          ['Kata ganti orang', 'أنا (ana) saya, أنتَ (anta) kamu (lk), أنتِ (anti) kamu (pr), هو (huwa) dia (lk), هي (hiya) dia (pr).', 'أنا طالب (ana ṭālib) = Saya murid (lk)', ['Kata ganti "dia (perempuan)" adalah…', 'هي (hiya)', 'هو (huwa)', 'أنا (ana)', 'نحن (naḥnu)']],
          ['Kalimat nominal (jumlah ismiyyah)', 'Kalimat tanpa kata kerja "adalah": subjek + keterangan.', 'البيت كبير (al-baytu kabīr) = Rumah itu besar.', ['"Kitab itu baru" = …', 'الكتاب جديد', 'كتاب الجديد', 'جديد كتاب ال', 'الكتاب الجديدة']],
        ],
      },
      a2: {
        tema: [
          ['makanan', 'Makanan & Minuman', '🍽️', 'roti=خبز=khubz; air=ماء=māʾ; teh=شاي=shāy; kopi=قهوة=qahwah; nasi=أرز=aruzz; daging=لحم=laḥm; makan=أكل=akala; minum=شرب=shariba; enak=لذيذ=ladhīdh; lapar=جائع=jāʾiʿ'],
          ['kegiatan', 'Kegiatan & Waktu', '⏰', 'hari ini=اليوم=al-yawm; besok=غدا=ghadan; kemarin=أمس=ams; pergi=ذهب=dhahaba; belajar=درس=darasa; menulis=كتب=kataba; membaca=قرأ=qaraʾa; tidur=نام=nāma; sekolah=مدرسة=madrasah; rumah=بيت=bayt'],
          ['belanja', 'Belanja & Tempat', '🛒', 'berapa harganya?=بكم هذا؟=bikam hādhā?; mahal=غال=ghālin; murah=رخيص=rakhīṣ; pasar=سوق=sūq; toko=دكان=dukkān; masjid=مسجد=masjid; kanan=يمين=yamīn; kiri=يسار=yasār; di mana ...?=أين ...؟=ayna ...?; uang=نقود=nuqūd'],
        ],
        tata: [
          ['Kata kerja lampau (fiʿl māḍī)', 'Bentuk dasar huruf 3: كتب (kataba) = ia (lk) telah menulis; كتبتُ (katabtu) = saya telah menulis.', 'ذهبتُ إلى المدرسة = Saya telah pergi ke sekolah.', ['"Saya telah membaca" = …', 'قرأتُ (qaraʾtu)', 'قرأ (qaraʾa)', 'يقرأ (yaqraʾu)', 'اقرأ (iqraʾ)']],
          ['Alif lam (ال)', 'ال menjadikan kata benda tertentu (seperti "itu"/"the").', 'كتاب (sebuah buku) → الكتاب (buku itu)', ['Awalan untuk kata benda tertentu adalah…', 'ال (al)', 'و (wa)', 'ب (bi)', 'في (fī)']],
        ],
      },
      b1: {
        tema: [
          ['perjalanan', 'Perjalanan', '✈️', 'bandara=مطار=maṭār; tiket=تذكرة=tadhkirah; hotel=فندق=funduq; paspor=جواز سفر=jawāz safar; perjalanan=سفر=safar; mobil=سيارة=sayyārah; pesawat=طائرة=ṭāʾirah; peta=خريطة=kharīṭah; kota=مدينة=madīnah; jalan=شارع=shāriʿ'],
          ['kerja', 'Pekerjaan', '💼', 'pekerjaan=عمل=ʿamal; perusahaan=شركة=sharikah; kantor=مكتب=maktab; gaji=راتب=rātib; rapat=اجتماع=ijtimāʿ; rekan kerja=زميل=zamīl; dokter=طبيب=ṭabīb; insinyur=مهندس=muhandis; pedagang=تاجر=tājir; pengalaman=خبرة=khibrah'],
        ],
        tata: [
          ['Kata kerja sekarang (fiʿl muḍāriʿ)', 'Awalan ي (ya-) untuk dia (lk), أ (a-) untuk saya, ت (ta-) untuk kamu/dia (pr).', 'يكتب (yaktubu) = ia menulis\nأكتب (aktubu) = saya menulis', ['"Saya belajar (sekarang)" = …', 'أدرس (adrusu)', 'يدرس (yadrusu)', 'درس (darasa)', 'ادرس (udrus)']],
          ['Sifat mengikuti benda', 'Kata sifat mengikuti jenis (lk/pr) dan ketentuan (ال) kata bendanya.', 'البنت الصغيرة (anak perempuan yang kecil)', ['"Mobil (sayyārah, pr) yang baru" = السيارة ___', 'الجديدة', 'الجديد', 'جديد', 'جديدة ال']],
        ],
      },
      b2: {
        tema: [
          ['opini', 'Berpendapat', '🗣️', 'menurut saya=في رأيي=fī raʾyī; saya setuju=أوافق=uwāfiq; saya tidak setuju=لا أوافق=lā uwāfiq; pertama=أولا=awwalan; selain itu=بالإضافة إلى ذلك=bil-iḍāfati ilā dhālik; namun=لكن=lākin; oleh karena itu=لذلك=lidhālik; misalnya=مثلا=mathalan; kesimpulannya=في الختام=fil-khitām; karena=لأن=liʾanna'],
          ['masyarakat', 'Masyarakat & Berita', '📰', 'pemerintah=حكومة=ḥukūmah; ekonomi=اقتصاد=iqtiṣād; pendidikan=تعليم=taʿlīm; kesehatan=صحة=ṣiḥḥah; lingkungan=بيئة=bīʾah; teknologi=تكنولوجيا=tiknūlūjiyā; berita=أخبار=akhbār; masyarakat=مجتمع=mujtamaʿ; perdamaian=سلام=salām; masalah=مشكلة=mushkilah'],
        ],
        tata: [
          ['Iḍāfah (gabungan kepemilikan)', 'Benda pertama tanpa ال, benda kedua sebagai pemilik.', 'كتاب الطالب (kitābu aṭ-ṭālib) = buku murid itu', ['"Pintu rumah itu" = …', 'باب البيت', 'الباب البيت', 'باب بيت ال', 'البيت باب']],
          ['Kalimat verbal (jumlah fiʿliyyah)', 'Dalam fusha, kalimat sering diawali kata kerja.', 'ذهب الطالب إلى المدرسة = Murid itu pergi ke sekolah.', ['Kalimat yang diawali kata kerja disebut…', 'jumlah fiʿliyyah', 'jumlah ismiyyah', 'iḍāfah', 'naʿt']],
        ],
      },
      c1: {
        tema: [
          ['ungkapan', 'Ungkapan Sehari-hari', '💡', 'jika Allah menghendaki=إن شاء الله=in shāʾ Allāh; segala puji bagi Allah=الحمد لله=al-ḥamdu lillāh; masya Allah (kagum)=ما شاء الله=mā shāʾ Allāh; semoga Allah memberkahimu=بارك الله فيك=bārakallāhu fīk; semoga lekas sembuh=شفاك الله=shafākallāh; selamat datang=أهلا وسهلا=ahlan wa sahlan; tidak masalah=لا بأس=lā baʾs; dengan senang hati=بكل سرور=bikulli surūr'],
          ['formal', 'Bahasa Formal (Fusha)', '🎓', 'penelitian=بحث=baḥth; analisis=تحليل=taḥlīl; hasil=نتيجة=natījah; tujuan=هدف=hadaf; universitas=جامعة=jāmiʿah; ilmu pengetahuan=علم=ʿilm; kebudayaan=ثقافة=thaqāfah; peradaban=حضارة=ḥaḍārah'],
        ],
        tata: [
          ['Bentuk kata dari akar (wazan)', 'Satu akar 3 huruf menghasilkan banyak kata: ك-ت-ب → كتاب (buku), كاتب (penulis), مكتبة (perpustakaan).', 'د-ر-س → درس (belajar), مدرسة (sekolah), مدرس (guru)', ['Dari akar ك-ت-ب, kata untuk "perpustakaan" adalah…', 'مكتبة (maktabah)', 'كاتب (kātib)', 'كتب (kutub)', 'مكتوب (maktūb)']],
          ['إنّ dan saudaranya', 'إنّ (sesungguhnya) membuat subjek berharakat fathah (manṣūb).', 'إنّ اللهَ غفورٌ رحيمٌ', ['Setelah إنّ, subjeknya berharakat…', 'fathah (manṣūb)', 'dhammah (marfūʿ)', 'kasrah (majrūr)', 'sukun']],
        ],
      },
      c2: {
        tema: [
          ['peribahasa', 'Peribahasa (Amthāl)', '📜', 'siapa yang bersungguh-sungguh akan berhasil=من جد وجد=man jadda wajada; siapa yang menanam akan menuai=من زرع حصد=man zaraʿa ḥaṣada; sabar adalah kunci kelapangan=الصبر مفتاح الفرج=aṣ-ṣabru miftāḥul faraj; ilmu di waktu kecil bagai mengukir di atas batu=العلم في الصغر كالنقش على الحجر=al-ʿilmu fiṣ-ṣighari kan-naqshi ʿalal-ḥajar; teman sejati saat sulit=الصديق وقت الضيق=aṣ-ṣadīqu waqtaḍ-ḍīq; waktu bagai pedang=الوقت كالسيف=al-waqtu kas-sayf'],
          ['balagah', 'Balāghah (Keindahan Bahasa)', '🎭', 'perumpamaan=تشبيه=tashbīh; kiasan=استعارة=istiʿārah; sindiran=كناية=kināyah; kefasihan=فصاحة=faṣāḥah; sastra=أدب=adab; syair=شعر=shiʿr; prosa=نثر=nathr; pidato=خطابة=khiṭābah'],
        ],
        tata: [
          ['Tasybih (perumpamaan)', 'Membandingkan dua hal dengan kata seperti ك (ka) atau مثل (mithl).', 'العلم كالنور = Ilmu itu seperti cahaya.', ['Gaya bahasa perumpamaan dengan "ka" disebut…', 'tashbīh', 'istiʿārah', 'kināyah', 'iḍāfah']],
          ['Bahasa resmi vs dialek', 'Fusha dipakai di berita, buku, dan pidato; dialek ʿāmmiyyah dipakai sehari-hari dan berbeda tiap negara.', 'Fusha: ماذا تريد؟ — Mesir: عايز إيه؟ (mau apa?)', ['Bahasa Arab baku untuk berita dan buku disebut…', 'fusha', 'ʿāmmiyyah', 'dialek Mesir', 'bahasa gaul']],
        ],
      },
    },
  },

  // ============================================================ PRANCIS
  {
    id: 'prancis', nama: 'Prancis', ikon: '🇫🇷', lang: 'fr-FR', ket: 'Bahasa diplomasi & budaya · A1 sampai C2 (DELF/DALF)',
    tips: ['Huruf terakhir kata Prancis sering tidak dibaca: "petit" dibaca "peti".', 'Kata benda punya jenis: le (maskulin), la (feminin).'],
    level: {
      a1: {
        tema: [
          ['salam', 'Salam & Perkenalan', '👋', 'halo / selamat pagi=bonjour; selamat sore/malam (sapaan)=bonsoir; hai (akrab)=salut; terima kasih=merci; sama-sama=de rien; tolong=s\'il vous plaît; maaf/permisi=pardon; sampai jumpa=au revoir; nama saya ...=je m\'appelle ...; apa kabar?=comment allez-vous ?'],
          ['angka', 'Angka', '🔢', 'satu=un; dua=deux; tiga=trois; empat=quatre; lima=cinq; enam=six; tujuh=sept; delapan=huit; sembilan=neuf; sepuluh=dix'],
          ['keluarga', 'Keluarga', '👨‍👩‍👧', 'ayah=le père; ibu=la mère; saudara laki-laki=le frère; saudara perempuan=la sœur; kakek=le grand-père; nenek=la grand-mère; anak laki-laki=le fils; anak perempuan=la fille; teman=l\'ami; guru=le professeur'],
        ],
        tata: [
          ['Kata kerja être (adalah)', 'je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont.', 'Je suis étudiant.\nElle est française.', ['Nous ___ amis.', 'sommes', 'êtes', 'sont', 'suis']],
          ['Artikel le, la, les', 'le (maskulin), la (feminin), les (jamak), l\' sebelum vokal.', 'le livre, la table, les enfants, l\'école', ['Artikel untuk "école" (sekolah) adalah…', 'l\'', 'le', 'les', 'un']],
        ],
      },
      a2: {
        tema: [
          ['makanan', 'Makanan & Minuman', '🥐', 'roti=le pain; air=l\'eau; kopi=le café; keju=le fromage; daging=la viande; makan=manger; minum=boire; enak=délicieux; sarapan=le petit-déjeuner; tagihan, tolong=l\'addition, s\'il vous plaît'],
          ['kegiatan', 'Kegiatan & Waktu', '⏰', 'hari ini=aujourd\'hui; besok=demain; kemarin=hier; bekerja=travailler; belajar=étudier; tidur=dormir; pergi=aller; akhir pekan=le week-end; setiap hari=tous les jours; sekarang=maintenant'],
          ['belanja', 'Belanja & Arah', '🛒', 'berapa harganya?=combien ça coûte ?; mahal=cher; murah=pas cher; saya mau ...=je voudrais ...; toko=le magasin; stasiun=la gare; kiri=à gauche; kanan=à droite; lurus=tout droit; di mana ...?=où est ... ?'],
        ],
        tata: [
          ['Passé composé', 'avoir/être + participe passé untuk kejadian lampau.', 'J\'ai mangé une pomme.\nElle est allée au marché.', ['Hier, j\'___ regardé un film.', 'ai', 'suis', 'es', 'as']],
          ['Kalimat negatif ne … pas', 'Kata kerja diapit ne … pas.', 'Je ne parle pas allemand.', ['"Saya tidak mengerti" = Je ___ comprends ___.', 'ne … pas', 'pas … ne', 'non … pas', 'ne … non']],
        ],
      },
      b1: {
        tema: [
          ['perjalanan', 'Perjalanan', '✈️', 'bandara=l\'aéroport; tiket=le billet; hotel=l\'hôtel; paspor=le passeport; reservasi=la réservation; bagasi=les bagages; terlambat=en retard; perjalanan=le voyage; liburan=les vacances; peta=la carte'],
          ['kerja', 'Pekerjaan', '💼', 'perusahaan=l\'entreprise; rapat=la réunion; rekan kerja=le collègue; gaji=le salaire; wawancara kerja=l\'entretien d\'embauche; lamaran=la candidature; pengalaman=l\'expérience; tenggat=la date limite; kantor=le bureau; pelanggan=le client'],
        ],
        tata: [
          ['Futur simple', 'Infinitif + -ai, -as, -a, -ons, -ez, -ont.', 'Demain, je partirai à Paris.', ['Bentuk futur "je (parler)" adalah…', 'je parlerai', 'je parlais', 'je parle', 'j\'ai parlé']],
          ['Imparfait', 'Untuk kebiasaan atau keadaan di masa lalu.', 'Quand j\'étais petit, je jouais au foot.', ['"Dulu saya tinggal di Lyon" = J\'___ à Lyon.', 'habitais', 'habiterai', 'ai habité', 'habite']],
        ],
      },
      b2: {
        tema: [
          ['opini', 'Berpendapat', '🗣️', 'menurut saya=à mon avis; saya setuju=je suis d\'accord; saya tidak setuju=je ne suis pas d\'accord; pertama=d\'abord; selain itu=de plus; namun=cependant; oleh karena itu=donc; misalnya=par exemple; kesimpulannya=en conclusion; di satu sisi … di sisi lain=d\'une part … d\'autre part'],
          ['masyarakat', 'Masyarakat & Berita', '📰', 'pemerintah=le gouvernement; ekonomi=l\'économie; lingkungan=l\'environnement; pendidikan=l\'éducation; perubahan iklim=le changement climatique; pengangguran=le chômage; pemilihan umum=les élections; masyarakat=la société; teknologi=la technologie; kesehatan=la santé'],
        ],
        tata: [
          ['Subjonctif', 'Setelah il faut que, je veux que, bien que.', 'Il faut que tu viennes.\nBien qu\'il soit tard, je travaille.', ['Il faut que nous ___ (partir).', 'partions', 'partons', 'partirons', 'partis']],
          ['Conditionnel', 'Untuk pengandaian dan permintaan sopan.', 'Si j\'avais le temps, je voyagerais.\nJe voudrais un café.', ['Si j\'étais riche, j\'___ une maison.', 'achèterais', 'achète', 'achèterai', 'ai acheté']],
        ],
      },
      c1: {
        tema: [
          ['ekspresi', 'Ekspresi Idiomatik', '💡', 'sangat mudah=c\'est du gâteau; menunggu lama sekali=poireauter; tidak peduli=s\'en ficher; berbicara blak-blakan=ne pas mâcher ses mots; sedang tidak enak badan=ne pas être dans son assiette; sekali dayung dua pulau terlampaui=faire d\'une pierre deux coups; omong kosong=n\'importe quoi; sial sekali=avoir la poisse'],
          ['formal', 'Bahasa Formal & Akademik', '🎓', 'menganalisis=analyser; penelitian=la recherche; secara signifikan=de manière significative; akibatnya=par conséquent; meskipun demikian=néanmoins; sehubungan dengan=en ce qui concerne; dengan hormat (pembuka surat)=Madame, Monsieur; salam hormat (penutup)=Veuillez agréer mes salutations distinguées'],
        ],
        tata: [
          ['Kata ganti relatif lequel', 'lequel/laquelle/lesquels setelah preposisi.', 'Le stylo avec lequel j\'écris.', ['La raison pour ___ je suis venu. (la raison, feminin)', 'laquelle', 'lequel', 'lesquels', 'que']],
          ['Gérondif', 'en + participe présent: sambil/dengan cara.', 'J\'apprends en écoutant de la musique.', ['"Sambil berjalan" = en ___', 'marchant', 'marcher', 'marché', 'marche']],
        ],
      },
      c2: {
        tema: [
          ['peribahasa', 'Peribahasa (Proverbes)', '📜', 'sedikit demi sedikit (burung membangun sarang)=petit à petit, l\'oiseau fait son nid; siapa cepat dia dapat=premier arrivé, premier servi; tak ada asap tanpa api=il n\'y a pas de fumée sans feu; pakaian tidak menjadikan biarawan (jangan nilai dari luarnya)=l\'habit ne fait pas le moine; lebih baik terlambat daripada tidak sama sekali=mieux vaut tard que jamais; seperti ayah seperti anak=tel père, tel fils'],
          ['nuansa', 'Nuansa & Gaya', '🎭', 'kenikmatan hidup=la joie de vivre; rasa pernah mengalami=le déjà-vu; pandai berperilaku dalam situasi sosial=le savoir-faire; ucapan cerdas=le bon mot; ironi=l\'ironie; bahasa kiasan=la métaphore; gaya bahasa halus=l\'euphémisme; kefasihan=l\'éloquence'],
        ],
        tata: [
          ['Passé simple', 'Bentuk lampau sastra (dipakai dalam novel & sejarah).', 'Il fut un grand roi.\nElle ouvrit la porte.', ['Passé simple dari "il est" (être) adalah…', 'il fut', 'il était', 'il a été', 'il sera']],
          ['Ne explétif', 'ne tanpa arti negatif dalam bahasa resmi, mis. setelah avant que, de peur que.', 'Partez avant qu\'il ne pleuve.', ['Pada "avant qu\'il ne pleuve", kata "ne" berfungsi…', 'gaya resmi, bukan negatif', 'membuat kalimat negatif', 'menunjukkan masa depan', 'menunjukkan jamak']],
        ],
      },
    },
  },

  // ============================================================ SPANYOL
  {
    id: 'spanyol', nama: 'Spanyol', ikon: '🇪🇸', lang: 'es-ES', ket: 'Bahasa 20 negara · A1 sampai C2 (DELE)',
    tips: ['Bahasa Spanyol dibaca hampir persis seperti tulisannya — mirip bahasa Indonesia!', 'Tanda tanya dan seru dibuka terbalik: ¿…? ¡…!'],
    level: {
      a1: {
        tema: [
          ['salam', 'Salam & Perkenalan', '👋', 'halo=hola; selamat pagi=buenos días; selamat sore=buenas tardes; selamat malam / selamat tidur=buenas noches; terima kasih=gracias; sama-sama=de nada; tolong=por favor; maaf=lo siento; sampai jumpa=adiós; nama saya ...=me llamo ...'],
          ['angka', 'Angka', '🔢', 'satu=uno; dua=dos; tiga=tres; empat=cuatro; lima=cinco; enam=seis; tujuh=siete; delapan=ocho; sembilan=nueve; sepuluh=diez'],
          ['keluarga', 'Keluarga', '👨‍👩‍👧', 'ayah=el padre; ibu=la madre; saudara laki-laki=el hermano; saudara perempuan=la hermana; kakek=el abuelo; nenek=la abuela; anak laki-laki=el hijo; anak perempuan=la hija; teman=el amigo; guru=el profesor'],
        ],
        tata: [
          ['Ser dan estar', 'Ser untuk sifat tetap (identitas), estar untuk keadaan sementara & lokasi.', 'Soy indonesio. (ser)\nEstoy cansado. (estar)', ['"Saya sedang di rumah" = ___ en casa.', 'Estoy', 'Soy', 'Es', 'Eres']],
          ['Artikel el, la', 'el (maskulin, biasanya -o), la (feminin, biasanya -a).', 'el libro, la casa, los niños, las mesas', ['Artikel untuk "casa" adalah…', 'la', 'el', 'los', 'un']],
        ],
      },
      a2: {
        tema: [
          ['makanan', 'Makanan & Minuman', '🥘', 'roti=el pan; air=el agua; kopi=el café; nasi=el arroz; daging=la carne; makan=comer; minum=beber; enak=rico; sarapan=el desayuno; tagihan, tolong=la cuenta, por favor'],
          ['kegiatan', 'Kegiatan & Waktu', '⏰', 'hari ini=hoy; besok=mañana; kemarin=ayer; bekerja=trabajar; belajar=estudiar; tidur=dormir; pergi=ir; akhir pekan=el fin de semana; setiap hari=todos los días; sekarang=ahora'],
          ['belanja', 'Belanja & Arah', '🛒', 'berapa harganya?=¿cuánto cuesta?; mahal=caro; murah=barato; saya mau ...=quiero ...; toko=la tienda; stasiun=la estación; kiri=a la izquierda; kanan=a la derecha; lurus=todo recto; di mana ...?=¿dónde está ...?'],
        ],
        tata: [
          ['Pretérito indefinido', 'Lampau selesai: hablar → hablé, comer → comí.', 'Ayer comí paella.', ['"Kemarin saya berbicara" = Ayer ___.', 'hablé', 'hablo', 'hablaré', 'hablaba']],
          ['Ir a + infinitif', 'Rencana dekat: voy a + kata kerja.', 'Voy a estudiar esta noche.', ['"Kami akan makan" = ___ a comer.', 'Vamos', 'Voy', 'Van', 'Vas']],
        ],
      },
      b1: {
        tema: [
          ['perjalanan', 'Perjalanan', '✈️', 'bandara=el aeropuerto; tiket=el billete; hotel=el hotel; paspor=el pasaporte; reservasi=la reserva; bagasi=el equipaje; terlambat=retrasado; perjalanan=el viaje; liburan=las vacaciones; peta=el mapa'],
          ['kerja', 'Pekerjaan', '💼', 'perusahaan=la empresa; rapat=la reunión; rekan kerja=el compañero de trabajo; gaji=el sueldo; wawancara kerja=la entrevista de trabajo; pengalaman=la experiencia; tenggat=el plazo; kantor=la oficina; pelanggan=el cliente; jabatan=el puesto'],
        ],
        tata: [
          ['Pretérito imperfecto', 'Untuk kebiasaan masa lalu: hablar → hablaba, comer → comía.', 'De niño, jugaba en el parque.', ['"Dulu saya tinggal di Madrid" = ___ en Madrid.', 'Vivía', 'Viví', 'Viviré', 'Vivo']],
          ['Futuro simple', 'Infinitif + -é, -ás, -á, -emos, -éis, -án.', 'Mañana viajaré a México.', ['Bentuk masa depan "yo (comer)" adalah…', 'comeré', 'comí', 'como', 'comía']],
        ],
      },
      b2: {
        tema: [
          ['opini', 'Berpendapat', '🗣️', 'menurut saya=en mi opinión; saya setuju=estoy de acuerdo; saya tidak setuju=no estoy de acuerdo; pertama=en primer lugar; selain itu=además; namun=sin embargo; oleh karena itu=por lo tanto; misalnya=por ejemplo; kesimpulannya=en conclusión; di satu sisi … di sisi lain=por un lado … por otro lado'],
          ['masyarakat', 'Masyarakat & Berita', '📰', 'pemerintah=el gobierno; ekonomi=la economía; lingkungan=el medio ambiente; pendidikan=la educación; perubahan iklim=el cambio climático; pengangguran=el desempleo; pemilihan umum=las elecciones; masyarakat=la sociedad; teknologi=la tecnología; kesehatan=la salud'],
        ],
        tata: [
          ['Subjuntivo presente', 'Setelah quiero que, espero que, es importante que.', 'Espero que tengas un buen día.', ['Quiero que tú ___ (venir).', 'vengas', 'vienes', 'vendrás', 'viniste']],
          ['Condicional', 'Pengandaian & permintaan sopan: hablaría, comería.', '¿Podría ayudarme?\nSi tuviera dinero, viajaría.', ['Si fuera rico, ___ una casa grande.', 'compraría', 'compro', 'compraré', 'compré']],
        ],
      },
      c1: {
        tema: [
          ['modismos', 'Ungkapan (Modismos)', '💡', 'sangat mudah=pan comido; mengungkap rahasia=irse de la lengua; tidak peduli=me da igual; sekali dayung dua pulau terlampaui=matar dos pájaros de un tiro; sangat jarang=de higos a brevas; sial sekali=tener mala pata; terus terang=sin pelos en la lengua; melamun=estar en las nubes'],
          ['formal', 'Bahasa Formal & Akademik', '🎓', 'menganalisis=analizar; penelitian=la investigación; secara signifikan=de manera significativa; akibatnya=por consiguiente; meskipun demikian=no obstante; sehubungan dengan=con respecto a; dengan hormat (pembuka)=Estimado/a señor/a; salam hormat (penutup)=Atentamente'],
        ],
        tata: [
          ['Subjuntivo imperfecto', 'Untuk pengandaian tidak nyata & setelah ojalá: hablara, comiera.', 'Ojalá tuviera más tiempo.', ['Si yo ___ (saber) la respuesta, te la diría.', 'supiera', 'sé', 'sabré', 'sabía']],
          ['Pasif dengan se', 'se + kata kerja untuk pasif umum.', 'Se habla español aquí.\nSe venden casas.', ['"Di sini dijual buku" = Aquí ___ libros.', 'se venden', 'venden se', 'se vende', 'es vendido']],
        ],
      },
      c2: {
        tema: [
          ['refranes', 'Peribahasa (Refranes)', '📜', 'siapa bangun pagi, Tuhan menolongnya=al que madruga, Dios lo ayuda; lebih baik terlambat daripada tidak sama sekali=más vale tarde que nunca; tidak semua yang berkilau itu emas=no todo lo que brilla es oro; seperti ayah seperti anak=de tal palo, tal astilla; burung di tangan lebih baik daripada seratus terbang=más vale pájaro en mano que ciento volando; diam itu emas (mulut tertutup tak dimasuki lalat)=en boca cerrada no entran moscas'],
          ['nuansa', 'Nuansa & Gaya', '🎭', 'kerinduan mendalam=la añoranza; tidur siang=la siesta; semangat (dalam seni/flamenco)=el duende; ironi=la ironía; kiasan=la metáfora; gaya bahasa halus=el eufemismo; kefasihan=la elocuencia; sindiran=la indirecta'],
        ],
        tata: [
          ['Voseo', 'Di Argentina & Uruguay, "vos" dipakai sebagai ganti "tú": vos tenés (tú tienes).', '¿Vos sabés dónde está? (Argentina)', ['"Vos tenés" setara dengan…', 'tú tienes', 'usted tiene', 'nosotros tenemos', 'ellos tienen']],
          ['Perbedaan regional', 'Spanyol memakai "vosotros"; Amerika Latin memakai "ustedes" untuk "kalian".', 'España: ¿Vosotros venís?\nLatinoamérica: ¿Ustedes vienen?', ['Di Amerika Latin, "kalian" diterjemahkan…', 'ustedes', 'vosotros', 'vos', 'nosotros']],
        ],
      },
    },
  },
);
