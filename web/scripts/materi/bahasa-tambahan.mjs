// Kosakata tambahan Belajar Bahasa dalam bentuk TABEL.
// Satu baris = satu arti dalam 8 bahasa, dipisah "|", dengan urutan:
//   Indonesia | Inggris | Mandarin | Jepang | Korea | Jerman | Arab | Prancis | Spanyol
// Untuk huruf non-Latin, tulis "tulisan asli=cara baca" (contoh: 猫=māo).
// Baris yang artinya/tulisannya sudah ada di tingkat yang sama akan dilewati otomatis.
export const URUTAN_BAHASA = ['inggris', 'mandarin', 'jepang', 'korea', 'jerman', 'arab', 'prancis', 'spanyol'];

export const TEMA_TAMBAHAN = [
  // ==================================================== A1 · PEMULA
  { level: 'a1', id: 'warna', judul: 'Warna', ikon: '🎨', baris: `
merah | red | 红色=hóngsè | 赤=aka | 빨간색=ppalgansaek | rot | أحمر=aḥmar | rouge | rojo
biru | blue | 蓝色=lánsè | 青=ao | 파란색=paransaek | blau | أزرق=azraq | bleu | azul
kuning | yellow | 黄色=huángsè | 黄色=kiiro | 노란색=noransaek | gelb | أصفر=aṣfar | jaune | amarillo
hijau | green | 绿色=lǜsè | 緑=midori | 초록색=choroksaek | grün | أخضر=akhḍar | vert | verde
putih | white | 白色=báisè | 白=shiro | 흰색=huinsaek | weiß | أبيض=abyaḍ | blanc | blanco
hitam | black | 黑色=hēisè | 黒=kuro | 검은색=geomeunsaek | schwarz | أسود=aswad | noir | negro
oranye | orange | 橙色=chéngsè | オレンジ色=orenji-iro | 주황색=juhwangsaek | orange | برتقالي=burtuqālī | orange | naranja
ungu | purple | 紫色=zǐsè | 紫=murasaki | 보라색=borasaek | lila | بنفسجي=banafsajī | violet | morado
cokelat | brown | 棕色=zōngsè | 茶色=chairo | 갈색=galsaek | braun | بني=bunnī | marron | marrón
abu-abu | gray | 灰色=huīsè | 灰色=haiiro | 회색=hoesaek | grau | رمادي=ramādī | gris | gris` },
  { level: 'a1', id: 'hari', judul: 'Hari & Waktu', ikon: '📅', baris: `
Senin | Monday | 星期一=xīngqīyī | 月曜日=getsuyōbi | 월요일=woryoil | der Montag | الاثنين=al-ithnayn | lundi | el lunes
Selasa | Tuesday | 星期二=xīngqī'èr | 火曜日=kayōbi | 화요일=hwayoil | der Dienstag | الثلاثاء=ath-thulāthāʾ | mardi | el martes
Rabu | Wednesday | 星期三=xīngqīsān | 水曜日=suiyōbi | 수요일=suyoil | der Mittwoch | الأربعاء=al-arbiʿāʾ | mercredi | el miércoles
Kamis | Thursday | 星期四=xīngqīsì | 木曜日=mokuyōbi | 목요일=mogyoil | der Donnerstag | الخميس=al-khamīs | jeudi | el jueves
Jumat | Friday | 星期五=xīngqīwǔ | 金曜日=kin'yōbi | 금요일=geumyoil | der Freitag | الجمعة=al-jumuʿah | vendredi | el viernes
Sabtu | Saturday | 星期六=xīngqīliù | 土曜日=doyōbi | 토요일=toyoil | der Samstag | السبت=as-sabt | samedi | el sábado
hari Minggu | Sunday | 星期天=xīngqītiān | 日曜日=nichiyōbi | 일요일=iryoil | der Sonntag | الأحد=al-aḥad | dimanche | el domingo
pagi | morning | 早上=zǎoshang | 朝=asa | 아침=achim | der Morgen | صباح=ṣabāḥ | le matin | la mañana
malam | night | 晚上=wǎnshang | 夜=yoru | 밤=bam | die Nacht | ليل=layl | la nuit | la noche
minggu (7 hari) | week | 星期=xīngqī | 週=shū | 주=ju | die Woche | أسبوع=usbūʿ | la semaine | la semana
jam (60 menit) | hour | 小时=xiǎoshí | 時間=jikan | 시간=sigan | die Stunde | ساعة=sāʿah | l'heure | la hora` },
  { level: 'a1', id: 'tubuh', judul: 'Anggota Tubuh', ikon: '🧍', baris: `
kepala | head | 头=tóu | 頭=atama | 머리=meori | der Kopf | رأس=raʾs | la tête | la cabeza
mata | eye | 眼睛=yǎnjing | 目=me | 눈=nun | das Auge | عين=ʿayn | l'œil | el ojo
telinga | ear | 耳朵=ěrduo | 耳=mimi | 귀=gwi | das Ohr | أذن=udhun | l'oreille | la oreja
hidung | nose | 鼻子=bízi | 鼻=hana | 코=ko | die Nase | أنف=anf | le nez | la nariz
mulut | mouth | 嘴=zuǐ | 口=kuchi | 입=ip | der Mund | فم=fam | la bouche | la boca
tangan | hand | 手=shǒu | 手=te | 손=son | die Hand | يد=yad | la main | la mano
kaki | foot | 脚=jiǎo | 足=ashi | 발=bal | der Fuß | قدم=qadam | le pied | el pie
rambut | hair | 头发=tóufa | 髪=kami | 머리카락=meorikarak | das Haar | شعر=shaʿr | les cheveux | el pelo
gigi | tooth | 牙齿=yáchǐ | 歯=ha | 치아=chia | der Zahn | سن=sinn | la dent | el diente
perut | stomach | 肚子=dùzi | お腹=onaka | 배=bae | der Bauch | بطن=baṭn | le ventre | el estómago` },
  { level: 'a1', id: 'hewan', judul: 'Hewan', ikon: '🐾', baris: `
kucing | cat | 猫=māo | 猫=neko | 고양이=goyangi | die Katze | قطة=qiṭṭah | le chat | el gato
anjing | dog | 狗=gǒu | 犬=inu | 개=gae | der Hund | كلب=kalb | le chien | el perro
burung | bird | 鸟=niǎo | 鳥=tori | 새=sae | der Vogel | طائر=ṭāʾir | l'oiseau | el pájaro
ikan | fish | 鱼=yú | 魚=sakana | 물고기=mulgogi | der Fisch | سمك=samak | le poisson | el pez
sapi | cow | 牛=niú | 牛=ushi | 소=so | die Kuh | بقرة=baqarah | la vache | la vaca
kuda | horse | 马=mǎ | 馬=uma | 말=mal | das Pferd | حصان=ḥiṣān | le cheval | el caballo
ayam | chicken | 鸡=jī | 鶏=niwatori | 닭=dak | das Huhn | دجاجة=dajājah | la poule | la gallina
gajah | elephant | 大象=dàxiàng | 象=zō | 코끼리=kokkiri | der Elefant | فيل=fīl | l'éléphant | el elefante
monyet | monkey | 猴子=hóuzi | 猿=saru | 원숭이=wonsungi | der Affe | قرد=qird | le singe | el mono
harimau | tiger | 老虎=lǎohǔ | 虎=tora | 호랑이=horangi | der Tiger | نمر=namir | le tigre | el tigre` },
  { level: 'a1', id: 'rumah', judul: 'Rumah & Perabot', ikon: '🏠', baris: `
rumah | house | 房子=fángzi | 家=ie | 집=jip | das Haus | بيت=bayt | la maison | la casa
kamar | room | 房间=fángjiān | 部屋=heya | 방=bang | das Zimmer | غرفة=ghurfah | la chambre | la habitación
pintu | door | 门=mén | ドア=doa | 문=mun | die Tür | باب=bāb | la porte | la puerta
jendela | window | 窗户=chuānghu | 窓=mado | 창문=changmun | das Fenster | نافذة=nāfidhah | la fenêtre | la ventana
meja | table | 桌子=zhuōzi | 机=tsukue | 책상=chaeksang | der Tisch | طاولة=ṭāwilah | la table | la mesa
kursi | chair | 椅子=yǐzi | 椅子=isu | 의자=uija | der Stuhl | كرسي=kursī | la chaise | la silla
tempat tidur | bed | 床=chuáng | ベッド=beddo | 침대=chimdae | das Bett | سرير=sarīr | le lit | la cama
dapur | kitchen | 厨房=chúfáng | 台所=daidokoro | 부엌=bueok | die Küche | مطبخ=maṭbakh | la cuisine | la cocina
kamar mandi | bathroom | 浴室=yùshì | 風呂場=furoba | 욕실=yoksil | das Badezimmer | حمام=ḥammām | la salle de bain | el baño
lampu | lamp | 灯=dēng | 電気=denki | 전등=jeondeung | die Lampe | مصباح=miṣbāḥ | la lampe | la lámpara` },
  { level: 'a1', id: 'sekolah', judul: 'Sekolah & Alat Tulis', ikon: '🎒', baris: `
buku | book | 书=shū | 本=hon | 책=chaek | das Buch | كتاب=kitāb | le livre | el libro
pena | pen | 笔=bǐ | ペン=pen | 펜=pen | der Kugelschreiber | قلم=qalam | le stylo | el bolígrafo
pensil | pencil | 铅笔=qiānbǐ | 鉛筆=enpitsu | 연필=yeonpil | der Bleistift | قلم رصاص=qalam raṣāṣ | le crayon | el lápiz
tas | bag | 书包=shūbāo | かばん=kaban | 가방=gabang | die Tasche | حقيبة=ḥaqībah | le sac | la mochila
sekolah | school | 学校=xuéxiào | 学校=gakkō | 학교=hakgyo | die Schule | مدرسة=madrasah | l'école | la escuela
murid | student | 学生=xuésheng | 学生=gakusei | 학생=haksaeng | der Schüler | طالب=ṭālib | l'élève | el alumno
ruang kelas | classroom | 教室=jiàoshì | 教室=kyōshitsu | 교실=gyosil | das Klassenzimmer | فصل=faṣl | la salle de classe | el aula
penghapus | eraser | 橡皮=xiàngpí | 消しゴム=keshigomu | 지우개=jiugae | der Radiergummi | ممحاة=mimḥāh | la gomme | la goma
pelajaran | lesson | 课=kè | 授業=jugyō | 수업=sueop | der Unterricht | درس=dars | le cours | la clase
pekerjaan rumah (PR) | homework | 作业=zuòyè | 宿題=shukudai | 숙제=sukje | die Hausaufgaben | واجب منزلي=wājib manzilī | les devoirs | los deberes
kertas | paper | 纸=zhǐ | 紙=kami | 종이=jongi | das Papier | ورق=waraq | le papier | el papel` },
  { level: 'a1', id: 'kerja-dasar', judul: 'Kata Kerja Dasar', ikon: '🏃', baris: `
makan | to eat | 吃=chī | 食べる=taberu | 먹다=meokda | essen | أكل=akala | manger | comer
minum | to drink | 喝=hē | 飲む=nomu | 마시다=masida | trinken | شرب=shariba | boire | beber
tidur | to sleep | 睡觉=shuìjiào | 寝る=neru | 자다=jada | schlafen | نام=nāma | dormir | dormir
pergi | to go | 去=qù | 行く=iku | 가다=gada | gehen | ذهب=dhahaba | aller | ir
datang | to come | 来=lái | 来る=kuru | 오다=oda | kommen | جاء=jāʾa | venir | venir
melihat | to see | 看=kàn | 見る=miru | 보다=boda | sehen | رأى=raʾā | voir | ver
mendengar | to hear | 听=tīng | 聞く=kiku | 듣다=deutda | hören | سمع=samiʿa | entendre | oír
berbicara | to speak | 说=shuō | 話す=hanasu | 말하다=malhada | sprechen | تكلم=takallama | parler | hablar
membaca | to read | 读=dú | 読む=yomu | 읽다=ikda | lesen | قرأ=qaraʾa | lire | leer
menulis | to write | 写=xiě | 書く=kaku | 쓰다=sseuda | schreiben | كتب=kataba | écrire | escribir` },
  { level: 'a1', id: 'sifat', judul: 'Kata Sifat', ikon: '✨', baris: `
besar | big | 大=dà | 大きい=ōkii | 크다=keuda | groß | كبير=kabīr | grand | grande
kecil | small | 小=xiǎo | 小さい=chiisai | 작다=jakda | klein | صغير=ṣaghīr | petit | pequeño
panjang | long | 长=cháng | 長い=nagai | 길다=gilda | lang | طويل=ṭawīl | long | largo
pendek | short | 短=duǎn | 短い=mijikai | 짧다=jjalda | kurz | قصير=qaṣīr | court | corto
panas (cuaca) | hot | 热=rè | 暑い=atsui | 덥다=deopda | heiß | حار=ḥārr | chaud | caliente
dingin (cuaca) | cold | 冷=lěng | 寒い=samui | 춥다=chupda | kalt | بارد=bārid | froid | frío
baru | new | 新=xīn | 新しい=atarashii | 새로운=saeroun | neu | جديد=jadīd | nouveau | nuevo
lama, tua (barang) | old | 旧=jiù | 古い=furui | 오래된=oraedoen | alt | قديم=qadīm | vieux | viejo
cantik | beautiful | 漂亮=piàoliang | 美しい=utsukushii | 아름답다=areumdapda | schön | جميل=jamīl | beau | bonito
mudah | easy | 容易=róngyì | 簡単=kantan | 쉽다=swipda | einfach | سهل=sahl | facile | fácil
sulit | difficult | 难=nán | 難しい=muzukashii | 어렵다=eoryeopda | schwierig | صعب=ṣaʿb | difficile | difícil` },

  // ==================================================== A2 · DASAR
  { level: 'a2', id: 'pakaian', judul: 'Pakaian', ikon: '👕', baris: `
kemeja | shirt | 衬衫=chènshān | シャツ=shatsu | 셔츠=syeocheu | das Hemd | قميص=qamīṣ | la chemise | la camisa
celana | trousers | 裤子=kùzi | ズボン=zubon | 바지=baji | die Hose | بنطلون=banṭalūn | le pantalon | los pantalones
sepatu | shoes | 鞋=xié | 靴=kutsu | 신발=sinbal | die Schuhe | حذاء=ḥidhāʾ | les chaussures | los zapatos
topi | hat | 帽子=màozi | 帽子=bōshi | 모자=moja | der Hut | قبعة=qubbaʿah | le chapeau | el sombrero
rok | skirt | 裙子=qúnzi | スカート=sukāto | 치마=chima | der Rock | تنورة=tannūrah | la jupe | la falda
jaket | jacket | 夹克=jiákè | ジャケット=jaketto | 재킷=jaekit | die Jacke | سترة=sutrah | la veste | la chaqueta
kaus kaki | socks | 袜子=wàzi | 靴下=kutsushita | 양말=yangmal | die Socken | جوارب=jawārib | les chaussettes | los calcetines
gaun | dress | 连衣裙=liányīqún | ドレス=doresu | 드레스=deureseu | das Kleid | فستان=fustān | la robe | el vestido
memakai (pakaian) | to wear | 穿=chuān | 着る=kiru | 입다=ipda | tragen | لبس=labisa | porter | llevar
ukuran | size | 尺码=chǐmǎ | サイズ=saizu | 사이즈=saijeu | die Größe | مقاس=maqās | la taille | la talla` },
  { level: 'a2', id: 'cuaca', judul: 'Cuaca', ikon: '🌦️', baris: `
cuaca | weather | 天气=tiānqì | 天気=tenki | 날씨=nalssi | das Wetter | طقس=ṭaqs | le temps | el tiempo
hujan | rain | 雨=yǔ | 雨=ame | 비=bi | der Regen | مطر=maṭar | la pluie | la lluvia
matahari | sun | 太阳=tàiyáng | 太陽=taiyō | 해=hae | die Sonne | شمس=shams | le soleil | el sol
awan | cloud | 云=yún | 雲=kumo | 구름=gureum | die Wolke | سحابة=saḥābah | le nuage | la nube
angin | wind | 风=fēng | 風=kaze | 바람=baram | der Wind | ريح=rīḥ | le vent | el viento
salju | snow | 雪=xuě | 雪=yuki | 눈=nun | der Schnee | ثلج=thalj | la neige | la nieve
cerah | sunny | 晴天=qíngtiān | 晴れ=hare | 맑다=makda | sonnig | مشمس=mushmis | ensoleillé | soleado
berawan | cloudy | 多云=duōyún | 曇り=kumori | 흐리다=heurida | bewölkt | غائم=ghāʾim | nuageux | nublado
badai | storm | 暴风雨=bàofēngyǔ | 嵐=arashi | 폭풍=pokpung | der Sturm | عاصفة=ʿāṣifah | la tempête | la tormenta
suhu | temperature | 温度=wēndù | 気温=kion | 기온=gion | die Temperatur | درجة الحرارة=darajat al-ḥarārah | la température | la temperatura` },
  { level: 'a2', id: 'kota', judul: 'Kota & Transportasi', ikon: '🚌', baris: `
bus | bus | 公共汽车=gōnggòng qìchē | バス=basu | 버스=beoseu | der Bus | حافلة=ḥāfilah | le bus | el autobús
kereta | train | 火车=huǒchē | 電車=densha | 기차=gicha | der Zug | قطار=qiṭār | le train | el tren
mobil | car | 汽车=qìchē | 車=kuruma | 자동차=jadongcha | das Auto | سيارة=sayyārah | la voiture | el coche
sepeda | bicycle | 自行车=zìxíngchē | 自転車=jitensha | 자전거=jajeongeo | das Fahrrad | دراجة=darrājah | le vélo | la bicicleta
rumah sakit | hospital | 医院=yīyuàn | 病院=byōin | 병원=byeongwon | das Krankenhaus | مستشفى=mustashfā | l'hôpital | el hospital
bank | bank | 银行=yínháng | 銀行=ginkō | 은행=eunhaeng | die Bank | بنك=bank | la banque | el banco
restoran | restaurant | 餐厅=cāntīng | レストラン=resutoran | 식당=sikdang | das Restaurant | مطعم=maṭʿam | le restaurant | el restaurante
taman | park | 公园=gōngyuán | 公園=kōen | 공원=gongwon | der Park | حديقة=ḥadīqah | le parc | el parque
jalan raya | street | 街=jiē | 道=michi | 길=gil | die Straße | شارع=shāriʿ | la rue | la calle
jembatan | bridge | 桥=qiáo | 橋=hashi | 다리=dari | die Brücke | جسر=jisr | le pont | el puente` },
  { level: 'a2', id: 'kesehatan', judul: 'Kesehatan', ikon: '🩺', baris: `
sakit | sick | 生病=shēngbìng | 病気=byōki | 아프다=apeuda | krank | مريض=marīḍ | malade | enfermo
dokter | doctor | 医生=yīshēng | 医者=isha | 의사=uisa | der Arzt | طبيب=ṭabīb | le médecin | el médico
obat | medicine | 药=yào | 薬=kusuri | 약=yak | das Medikament | دواء=dawāʾ | le médicament | la medicina
demam | fever | 发烧=fāshāo | 熱=netsu | 열=yeol | das Fieber | حمى=ḥummā | la fièvre | la fiebre
sakit kepala | headache | 头疼=tóuténg | 頭痛=zutsū | 두통=dutong | die Kopfschmerzen | صداع=ṣudāʿ | le mal de tête | el dolor de cabeza
batuk | cough | 咳嗽=késou | 咳=seki | 기침=gichim | der Husten | سعال=suʿāl | la toux | la tos
beristirahat | to rest | 休息=xiūxi | 休む=yasumu | 쉬다=swida | sich ausruhen | استراح=istarāḥa | se reposer | descansar
sehat | healthy | 健康=jiànkāng | 元気=genki | 건강하다=geonganghada | gesund | صحي=ṣiḥḥī | en bonne santé | sano
apotek | pharmacy | 药店=yàodiàn | 薬局=yakkyoku | 약국=yakguk | die Apotheke | صيدلية=ṣaydaliyyah | la pharmacie | la farmacia
luka | wound | 伤口=shāngkǒu | 傷=kizu | 상처=sangcheo | die Wunde | جرح=jurḥ | la blessure | la herida` },
  { level: 'a2', id: 'hobi', judul: 'Hobi & Waktu Luang', ikon: '⚽', baris: `
musik | music | 音乐=yīnyuè | 音楽=ongaku | 음악=eumak | die Musik | موسيقى=mūsīqā | la musique | la música
olahraga | sport | 运动=yùndòng | スポーツ=supōtsu | 운동=undong | der Sport | رياضة=riyāḍah | le sport | el deporte
menyanyi | to sing | 唱歌=chànggē | 歌う=utau | 노래하다=noraehada | singen | غنى=ghannā | chanter | cantar
menari | to dance | 跳舞=tiàowǔ | 踊る=odoru | 춤추다=chumchuda | tanzen | رقص=raqaṣa | danser | bailar
berenang | to swim | 游泳=yóuyǒng | 泳ぐ=oyogu | 수영하다=suyeonghada | schwimmen | سبح=sabaḥa | nager | nadar
memasak | to cook | 做饭=zuòfàn | 料理する=ryōri suru | 요리하다=yorihada | kochen | طبخ=ṭabakha | cuisiner | cocinar
film | movie | 电影=diànyǐng | 映画=eiga | 영화=yeonghwa | der Film | فيلم=fīlm | le film | la película
menggambar | to draw | 画画=huàhuà | 描く=kaku | 그리다=geurida | zeichnen | رسم=rasama | dessiner | dibujar
sepak bola | football | 足球=zúqiú | サッカー=sakkā | 축구=chukgu | der Fußball | كرة القدم=kurat al-qadam | le football | el fútbol
bermain | to play | 玩=wán | 遊ぶ=asobu | 놀다=nolda | spielen | لعب=laʿiba | jouer | jugar` },
  { level: 'a2', id: 'perasaan', judul: 'Perasaan', ikon: '😊', baris: `
senang | happy | 高兴=gāoxìng | 嬉しい=ureshii | 기쁘다=gippeuda | glücklich | سعيد=saʿīd | heureux | feliz
sedih | sad | 难过=nánguò | 悲しい=kanashii | 슬프다=seulpeuda | traurig | حزين=ḥazīn | triste | triste
marah | angry | 生气=shēngqì | 怒っている=okotte iru | 화나다=hwanada | wütend | غاضب=ghāḍib | fâché | enfadado
takut | afraid | 害怕=hàipà | 怖い=kowai | 두렵다=duryeopda | ängstlich | خائف=khāʾif | effrayé | asustado
lelah | tired | 累=lèi | 疲れた=tsukareta | 피곤하다=pigonhada | müde | متعب=mutʿab | fatigué | cansado
terkejut | surprised | 惊讶=jīngyà | 驚いた=odoroita | 놀라다=nollada | überrascht | مندهش=mundahish | surpris | sorprendido
gugup | nervous | 紧张=jǐnzhāng | 緊張している=kinchō shite iru | 긴장하다=ginjanghada | nervös | متوتر=mutawattir | nerveux | nervioso
bangga | proud | 骄傲=jiāo'ào | 誇らしい=hokorashii | 자랑스럽다=jarangseureopda | stolz | فخور=fakhūr | fier | orgulloso
cinta | love | 爱=ài | 愛=ai | 사랑=sarang | die Liebe | حب=ḥubb | l'amour | el amor
khawatir | worried | 担心=dānxīn | 心配=shinpai | 걱정하다=geokjeonghada | besorgt | قلق=qaliq | inquiet | preocupado` },

  // ==================================================== B1 · MENENGAH
  { level: 'b1', id: 'teknologi', judul: 'Teknologi Sehari-hari', ikon: '💻', baris: `
komputer | computer | 电脑=diànnǎo | パソコン=pasokon | 컴퓨터=keompyuteo | der Computer | حاسوب=ḥāsūb | l'ordinateur | el ordenador
ponsel | mobile phone | 手机=shǒujī | 携帯電話=keitai denwa | 휴대폰=hyudaepon | das Handy | هاتف محمول=hātif maḥmūl | le portable | el móvil
kata sandi | password | 密码=mìmǎ | パスワード=pasuwādo | 비밀번호=bimilbeonho | das Passwort | كلمة المرور=kalimat al-murūr | le mot de passe | la contraseña
mengunduh | to download | 下载=xiàzài | ダウンロードする=daunrōdo suru | 다운로드하다=daunrodeuhada | herunterladen | حمّل=ḥammala | télécharger | descargar
layar | screen | 屏幕=píngmù | 画面=gamen | 화면=hwamyeon | der Bildschirm | شاشة=shāshah | l'écran | la pantalla
pesan | message | 信息=xìnxī | メッセージ=messēji | 메시지=mesiji | die Nachricht | رسالة=risālah | le message | el mensaje
aplikasi | app | 应用=yìngyòng | アプリ=apuri | 앱=aep | die App | تطبيق=taṭbīq | l'application | la aplicación
mengirim | to send | 发送=fāsòng | 送る=okuru | 보내다=bonaeda | senden | أرسل=arsala | envoyer | enviar
menyimpan | to save | 保存=bǎocún | 保存する=hozon suru | 저장하다=jeojanghada | speichern | حفظ=ḥafiẓa | enregistrer | guardar
internet | internet | 互联网=hùliánwǎng | インターネット=intānetto | 인터넷=inteonet | das Internet | الإنترنت=al-intarnit | Internet | internet` },
  { level: 'b1', id: 'alam', judul: 'Alam & Lingkungan', ikon: '🌿', baris: `
gunung | mountain | 山=shān | 山=yama | 산=san | der Berg | جبل=jabal | la montagne | la montaña
laut | sea | 海=hǎi | 海=umi | 바다=bada | das Meer | بحر=baḥr | la mer | el mar
sungai | river | 河=hé | 川=kawa | 강=gang | der Fluss | نهر=nahr | la rivière | el río
hutan | forest | 森林=sēnlín | 森=mori | 숲=sup | der Wald | غابة=ghābah | la forêt | el bosque
pantai | beach | 海滩=hǎitān | 浜辺=hamabe | 해변=haebyeon | der Strand | شاطئ=shāṭiʾ | la plage | la playa
pohon | tree | 树=shù | 木=ki | 나무=namu | der Baum | شجرة=shajarah | l'arbre | el árbol
bunga | flower | 花=huā | 花=hana | 꽃=kkot | die Blume | زهرة=zahrah | la fleur | la flor
sampah | trash | 垃圾=lājī | ゴミ=gomi | 쓰레기=sseuregi | der Müll | قمامة=qumāmah | les déchets | la basura
polusi | pollution | 污染=wūrǎn | 汚染=osen | 오염=oyeom | die Verschmutzung | تلوث=talawwuth | la pollution | la contaminación
mendaur ulang | to recycle | 回收=huíshōu | リサイクルする=risaikuru suru | 재활용하다=jaehwaryonghada | recyceln | أعاد التدوير=aʿāda at-tadwīr | recycler | reciclar` },
  { level: 'b1', id: 'hubungan', judul: 'Hubungan & Kepribadian', ikon: '🤝', baris: `
ramah | friendly | 友好=yǒuhǎo | 親切=shinsetsu | 친절하다=chinjeolhada | freundlich | ودود=wadūd | aimable | amable
jujur | honest | 诚实=chéngshí | 正直=shōjiki | 정직하다=jeongjikhada | ehrlich | صادق=ṣādiq | honnête | honesto
sabar | patient | 耐心=nàixīn | 辛抱強い=shinbōzuyoi | 참을성 있다=chameulseong itda | geduldig | صبور=ṣabūr | patient | paciente
malas | lazy | 懒=lǎn | 怠け者=namakemono | 게으르다=geeureuda | faul | كسول=kasūl | paresseux | perezoso
rajin | hard-working | 勤奋=qínfèn | 勤勉=kinben | 부지런하다=bujireonhada | fleißig | مجتهد=mujtahid | travailleur | trabajador
pemalu | shy | 害羞=hàixiū | 恥ずかしがり屋=hazukashigariya | 수줍다=sujupda | schüchtern | خجول=khajūl | timide | tímido
menikah | to get married | 结婚=jiéhūn | 結婚する=kekkon suru | 결혼하다=gyeolhonhada | heiraten | تزوج=tazawwaja | se marier | casarse
tetangga | neighbor | 邻居=línjū | 隣人=rinjin | 이웃=iut | der Nachbar | جار=jār | le voisin | el vecino
memercayai | to trust | 信任=xìnrèn | 信じる=shinjiru | 믿다=mitda | vertrauen | وثق=wathiqa | faire confiance | confiar
bertengkar | to argue | 吵架=chǎojià | 喧嘩する=kenka suru | 싸우다=ssauda | streiten | تشاجر=tashājara | se disputer | discutir` },

  // ==================================================== B2 · MENENGAH ATAS
  { level: 'b2', id: 'keuangan', judul: 'Keuangan', ikon: '💰', baris: `
uang | money | 钱=qián | お金=okane | 돈=don | das Geld | مال=māl | l'argent | el dinero
tabungan | savings | 存款=cúnkuǎn | 貯金=chokin | 저축=jeochuk | die Ersparnisse | مدخرات=muddakharāt | l'épargne | los ahorros
pinjaman | loan | 贷款=dàikuǎn | ローン=rōn | 대출=daechul | der Kredit | قرض=qarḍ | le prêt | el préstamo
bunga (bank) | interest | 利息=lìxī | 利息=risoku | 이자=ija | die Zinsen | فائدة=fāʾidah | les intérêts | los intereses
pajak | tax | 税=shuì | 税金=zeikin | 세금=segeum | die Steuer | ضريبة=ḍarībah | l'impôt | el impuesto
anggaran | budget | 预算=yùsuàn | 予算=yosan | 예산=yesan | das Budget | ميزانية=mīzāniyyah | le budget | el presupuesto
investasi | investment | 投资=tóuzī | 投資=tōshi | 투자=tuja | die Investition | استثمار=istithmār | l'investissement | la inversión
utang | debt | 债务=zhàiwù | 借金=shakkin | 빚=bit | die Schulden | دين=dayn | la dette | la deuda
asuransi | insurance | 保险=bǎoxiǎn | 保険=hoken | 보험=boheom | die Versicherung | تأمين=taʾmīn | l'assurance | el seguro
keuntungan | profit | 利润=lìrùn | 利益=rieki | 이익=iik | der Gewinn | ربح=ribḥ | le bénéfice | el beneficio` },
  { level: 'b2', id: 'sains', judul: 'Sains & Penelitian', ikon: '🔬', baris: `
percobaan | experiment | 实验=shíyàn | 実験=jikken | 실험=silheom | das Experiment | تجربة=tajribah | l'expérience | el experimento
teori | theory | 理论=lǐlùn | 理論=riron | 이론=iron | die Theorie | نظرية=naẓariyyah | la théorie | la teoría
bukti | evidence | 证据=zhèngjù | 証拠=shōko | 증거=jeunggeo | der Beweis | دليل=dalīl | la preuve | la prueba
ilmuwan | scientist | 科学家=kēxuéjiā | 科学者=kagakusha | 과학자=gwahakja | der Wissenschaftler | عالم=ʿālim | le scientifique | el científico
penemuan | discovery | 发现=fāxiàn | 発見=hakken | 발견=balgyeon | die Entdeckung | اكتشاف=iktishāf | la découverte | el descubrimiento
data | data | 数据=shùjù | データ=dēta | 데이터=deiteo | die Daten | بيانات=bayānāt | les données | los datos
laboratorium | laboratory | 实验室=shíyànshì | 研究室=kenkyūshitsu | 실험실=silheomsil | das Labor | مختبر=mukhtabar | le laboratoire | el laboratorio
mengukur | to measure | 测量=cèliáng | 測る=hakaru | 측정하다=cheukjeonghada | messen | قاس=qāsa | mesurer | medir
mengamati | to observe | 观察=guānchá | 観察する=kansatsu suru | 관찰하다=gwanchalhada | beobachten | لاحظ=lāḥaẓa | observer | observar
hipotesis | hypothesis | 假设=jiǎshè | 仮説=kasetsu | 가설=gaseol | die Hypothese | فرضية=farḍiyyah | l'hypothèse | la hipótesis` },

  // ==================================================== C1 · MAHIR
  { level: 'c1', id: 'kerja-lanjut', judul: 'Kata Kerja Tingkat Lanjut', ikon: '🧠', baris: `
mempertimbangkan | to consider | 考虑=kǎolǜ | 検討する=kentō suru | 고려하다=goryeohada | berücksichtigen | أخذ بعين الاعتبار=akhadha bi-ʿayn al-iʿtibār | considérer | considerar
menekankan | to emphasize | 强调=qiángdiào | 強調する=kyōchō suru | 강조하다=gangjohada | betonen | أكد=akkada | souligner | destacar
mengusulkan | to propose | 提议=tíyì | 提案する=teian suru | 제안하다=jeanhada | vorschlagen | اقترح=iqtaraḥa | proposer | proponer
mencapai | to achieve | 实现=shíxiàn | 達成する=tassei suru | 달성하다=dalseonghada | erreichen | حقق=ḥaqqaqa | atteindre | lograr
mengatasi | to overcome | 克服=kèfú | 克服する=kokufuku suru | 극복하다=geukbokhada | überwinden | تغلب على=taghallaba ʿalā | surmonter | superar
mendukung | to support | 支持=zhīchí | 支持する=shiji suru | 지지하다=jijihada | unterstützen | دعم=daʿama | soutenir | apoyar
menolak | to reject | 拒绝=jùjué | 拒否する=kyohi suru | 거절하다=geojeolhada | ablehnen | رفض=rafaḍa | refuser | rechazar
membandingkan | to compare | 比较=bǐjiào | 比較する=hikaku suru | 비교하다=bigyohada | vergleichen | قارن=qārana | comparer | comparar
mengembangkan | to develop | 发展=fāzhǎn | 開発する=kaihatsu suru | 개발하다=gaebalhada | entwickeln | طور=ṭawwara | développer | desarrollar
memengaruhi | to influence | 影响=yǐngxiǎng | 影響する=eikyō suru | 영향을 미치다=yeonghyangeul michida | beeinflussen | أثر في=aththara fī | influencer | influir` },
  { level: 'c1', id: 'abstrak', judul: 'Konsep Abstrak', ikon: '⚖️', baris: `
kebebasan | freedom | 自由=zìyóu | 自由=jiyū | 자유=jayu | die Freiheit | حرية=ḥurriyyah | la liberté | la libertad
keadilan | justice | 正义=zhèngyì | 正義=seigi | 정의=jeongui | die Gerechtigkeit | عدالة=ʿadālah | la justice | la justicia
tanggung jawab | responsibility | 责任=zérèn | 責任=sekinin | 책임=chaegim | die Verantwortung | مسؤولية=masʾūliyyah | la responsabilité | la responsabilidad
kesempatan | opportunity | 机会=jīhuì | 機会=kikai | 기회=gihoe | die Gelegenheit | فرصة=furṣah | l'occasion | la oportunidad
tantangan | challenge | 挑战=tiǎozhàn | 挑戦=chōsen | 도전=dojeon | die Herausforderung | تحدّ=taḥaddin | le défi | el desafío
kemajuan | progress | 进步=jìnbù | 進歩=shinpo | 발전=baljeon | der Fortschritt | تقدم=taqaddum | le progrès | el progreso
keberlanjutan | sustainability | 可持续性=kěchíxùxìng | 持続可能性=jizoku kanōsei | 지속 가능성=jisok ganeungseong | die Nachhaltigkeit | استدامة=istidāmah | la durabilité | la sostenibilidad
kesetaraan | equality | 平等=píngděng | 平等=byōdō | 평등=pyeongdeung | die Gleichheit | مساواة=musāwāh | l'égalité | la igualdad
kepercayaan | trust | 信任=xìnrèn | 信頼=shinrai | 신뢰=sinroe | das Vertrauen | ثقة=thiqah | la confiance | la confianza
kebijaksanaan | wisdom | 智慧=zhìhuì | 知恵=chie | 지혜=jihye | die Weisheit | حكمة=ḥikmah | la sagesse | la sabiduría` },

  // ==================================================== C2 · AHLI
  { level: 'c2', id: 'perasaan-halus', judul: 'Perasaan yang Halus', ikon: '🎐', baris: `
nostalgia | nostalgia | 怀旧=huáijiù | 懐かしさ=natsukashisa | 향수=hyangsu | die Nostalgie | حنين=ḥanīn | la nostalgie | la nostalgia
keraguan | doubt | 怀疑=huáiyí | 疑い=utagai | 의심=uisim | der Zweifel | شك=shakk | le doute | la duda
kekaguman | admiration | 钦佩=qīnpèi | 感嘆=kantan | 감탄=gamtan | die Bewunderung | إعجاب=iʿjāb | l'admiration | la admiración
penyesalan | regret | 后悔=hòuhuǐ | 後悔=kōkai | 후회=huhoe | die Reue | ندم=nadam | le regret | el arrepentimiento
rasa syukur | gratitude | 感激=gǎnjī | 感謝=kansha | 감사=gamsa | die Dankbarkeit | امتنان=imtinān | la gratitude | la gratitud
rasa malu | shame | 羞耻=xiūchǐ | 恥=haji | 수치심=suchisim | die Scham | خجل=khajal | la honte | la vergüenza
kecemburuan | jealousy | 嫉妒=jídù | 嫉妬=shitto | 질투=jiltu | die Eifersucht | غيرة=ghīrah | la jalousie | los celos
kelegaan | relief | 宽慰=kuānwèi | 安堵=ando | 안도=ando | die Erleichterung | ارتياح=irtiyāḥ | le soulagement | el alivio
keputusasaan | despair | 绝望=juéwàng | 絶望=zetsubō | 절망=jeolmang | die Verzweiflung | يأس=yaʾs | le désespoir | la desesperación
kerendahan hati | humility | 谦虚=qiānxū | 謙虚さ=kenkyosa | 겸손=gyeomson | die Demut | تواضع=tawāḍuʿ | l'humilité | la humildad` },
  { level: 'c2', id: 'hukum', judul: 'Hukum & Kenegaraan', ikon: '🏛️', baris: `
perjanjian (antarnegara) | treaty | 条约=tiáoyuē | 条約=jōyaku | 조약=joyak | der Vertrag | معاهدة=muʿāhadah | le traité | el tratado
undang-undang | law | 法律=fǎlǜ | 法律=hōritsu | 법률=beomnyul | das Gesetz | قانون=qānūn | la loi | la ley
hak asasi manusia | human rights | 人权=rénquán | 人権=jinken | 인권=ingwon | die Menschenrechte | حقوق الإنسان=ḥuqūq al-insān | les droits de l'homme | los derechos humanos
kedaulatan | sovereignty | 主权=zhǔquán | 主権=shuken | 주권=jugwon | die Souveränität | سيادة=siyādah | la souveraineté | la soberanía
warga negara | citizen | 公民=gōngmín | 市民=shimin | 시민=simin | der Bürger | مواطن=muwāṭin | le citoyen | el ciudadano
pengadilan | court | 法院=fǎyuàn | 裁判所=saibansho | 법원=beobwon | das Gericht | محكمة=maḥkamah | le tribunal | el tribunal
saksi | witness | 证人=zhèngrén | 証人=shōnin | 증인=jeungin | der Zeuge | شاهد=shāhid | le témoin | el testigo
konstitusi | constitution | 宪法=xiànfǎ | 憲法=kenpō | 헌법=heonbeop | die Verfassung | دستور=dustūr | la constitution | la constitución
pemungutan suara | vote | 投票=tóupiào | 投票=tōhyō | 투표=tupyo | die Abstimmung | تصويت=taṣwīt | le vote | la votación
hakim | judge | 法官=fǎguān | 裁判官=saibankan | 판사=pansa | der Richter | قاضي=qāḍī | le juge | el juez` },
];
