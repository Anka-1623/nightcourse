import type { Dict } from './en';
import { workshopTr } from './workshop';

export const tr: Dict = {
  site: {
    tagline: 'Resmi olmayan Nightforce topluluk projesi',
    unofficial: 'resmi değil',
    description:
      'Midnight blokzincirinin nasıl çalıştığını 23 kısa ve etkileşimli derste öğren. Resmi olmayan bir Nightforce topluluk projesi.',
  },
  nav: {
    course: 'Dersler',
    daily: 'Günlük',
    question: 'Soru',
    practice: 'Tekrar',
    lab: 'Laboratuvar',
    workshop: 'Workshop',
    league: 'Lig',
    signIn: 'Giriş yap',
    account: 'Hesap',
    back: 'Derslere dön',
    seeCourse: 'Derslere bak',
    finalExam: 'Final sınavına gir',
    pages: 'Sayfalar',
  },
  notFound: 'Aradığın sayfa bulunamadı. Bu saatte bir ders yok.',
  home: {
    card: 'Midnight ekosistemini öğren. Gece yarısına 23 ders.',
    title: 'Midnight ekosistemini öğren.',
    intro:
      'Midnight’ta bir uygulama, bir şeyin doğru olduğunu gizli bilgileri göstermeden kanıtlayabilir. Bunun nasıl çalıştığını kısa derslerle, adım adım öğren.',
    start: 'Öğrenmeye başla',
    continueAt: (hour) => `Devam et: ${hour}`,
    topics: [
      {
        title: 'Blokzincir nasıl çalışır?',
        text: 'Blokları, uzlaşıyı, cüzdanları ve akıllı sözleşmeleri sıfırdan öğren.',
      },
      {
        title: 'Sıfır bilgi kanıtları',
        text: 'Bir şeyin doğru olduğunu, sırrını göstermeden kanıtla.',
      },
      {
        title: 'NIGHT ve DUST',
        text: 'NIGHT sende kalır, ürettiği DUST ile işlem ücretlerini ödersin.',
      },
    ],
    closeTitle: (n) => `Gece yarısına ${n} ders.`,
    closeText: 'Bitirdiğin her ders saati bir saat ileri alır. Final sınavı 00:00’da.',
  },
  start: {
    title: 'Senin yolun',
    description: 'İki soruyu cevapla, hangi dersten başlayacağını söyleyelim.',
    clock: 'Başlangıç saatin',
    step: (at, n) => `Soru ${at} / ${n}`,
    back: 'Geri',
    goalQuestion: 'Burada ne öğrenmek istiyorsun?',
    goals: {
      midnight: {
        name: 'Midnight’ı anlamak',
        text: 'Blokzinciri, kanıtları, NIGHT ve DUST’ı adım adım öğren.',
      },
      ecosystem: {
        name: 'Midnight’ı kullanmak',
        text: 'Cüzdanı, test ağlarını, ücretleri ve güvende kalmayı öğren.',
      },
      compact: {
        name: 'Sözleşme yazmak',
        text: 'Midnight’ın sözleşme dili Compact’i öğren.',
      },
      app: {
        name: 'Uygulama yapmak',
        text: 'Önce Compact’i, sonra sözleşmeyi uygulamaya bağlayan TypeScript kodunu öğren.',
      },
      all: { name: 'Hepsi', text: 'Bütün dersler, sırayla.' },
    },
    levelQuestion: 'Blokzincirin nasıl çalıştığını biliyor musun?',
    levels: {
      new: {
        name: 'Pek değil',
        text: 'O zaman kripto, cüzdan ve sözleşmenin ne olduğundan, yani sıfırdan başlıyoruz.',
      },
      known: {
        name: 'Evet',
        text: 'O zaman temel dersleri atlıyoruz. İstediğinde yine açabilirsin.',
      },
    },
    ready: (n, done) => (done ? `${n} ders, ${done} tanesi zaten bitti.` : `${n} ders.`),
    first: (title) => `İlk ders: ${title}.`,
    changeNote: 'Yolunu istediğin zaman değiştirebilirsin. Bitirdiklerin kaybolmaz.',
    invite: 'Nereden başlayacağını bilmiyor musun?',
    questions: 'İki soru',
    change: 'Yolu değiştir',
    finished: 'Bu yolu bitirdin.',
    chooseNext: 'Yeni bir yol seç',
  },
  tryOne: {
    question: 'Sam’in adı zincirde gizliydi. Peki kim olduğunu ne ele verdi?',
    art: `
 zincirde
   üye     ########
   kanıt   doğrulandı
   saat    14:02:11

 herkese açık gönderi, 14:02
   "«teşekkürler @sam!»"`,
    artLabel:
      'Zincirde 14:02:11’de doğrulanmış, üye adı gizli bir kanıt. Yanında 14:02’de atılmış herkese açık bir gönderi: teşekkürler @sam!',
    options: ['Kanıt', 'Zincirdeki gizli isim', 'Aynı dakikada atılan teşekkür gönderisi'],
    wrong: [
      'Kanıtta bir sorun yok. Yalnızca “bu kişi bir üye” diyor.',
      'Zincirde yalnızca ######## görünüyor.',
    ],
    how: 'Bütün dersler buna benziyor: Önce kısa bir anlatım ve çizim, sonra bir soru.',
    solved:
      'Kanıt kusursuzdu ama aynı dakikada atılan gönderi Sam’i ele verdi. Burada bu tür ipuçlarını fark etmeyi de öğreneceksin.',
    link: 'O derse git',
  },
  modules: [
    'Dersler 1–3',
    'Temel Kavramlar',
    'Teknik Temeller',
    'Akıllı Sözleşmeler',
    'Sıfır Bilgi Kanıtları',
    'Midnight’ın Mimarisi',
    'İşlemler, NIGHT, DUST ve Takaslar',
  ],
  exams: {
    e1: 'Temeller Deneme Sınavı',
    e2: 'Midnight Deneme Sınavı',
    e3: 'Final Sınavı',
  },
  course: {
    title: 'Dersler',
    description:
      'Blokzincir, sıfır bilgi kanıtları, NIGHT ve DUST üzerine 23 kısa ders, iki deneme sınavı ve bir final. Üstüne sıfırdan başlayanlara 8 ders, 21 Compact dersi, uygulama yapmak üzerine 9, Midnight’ı kullanmak üzerine 8 ders, 4 proje ve bir laboratuvar.',
    intro: (n) => `Her saate bir ders, toplam ${n}. Çoğu birkaç dakika sürüyor.`,
    progress: (done, n) => `${n} dersin ${done} tanesi bitti.`,
    startAt: (hour) => `Başla: ${hour}`,
    today: 'Bugün',
    sections: 'Bölümler',
    jump: {
      today: 'Bugün',
      core: 'Ana dersler',
      basics: 'Sıfırdan',
      compact: 'Compact',
      app: 'Uygulama',
      ecosystem: 'Kullanmak',
      project: 'Projeler',
    },
    dailyRow: 'Her gün beş yeni soru',
    dailyDone: (right) => `Bugün 5’te ${right}`,
    keepStreak: (n) => `${n} günlük serini koru`,
    questionRow: 'Günün sorusu',
    answered: 'Cevaplandı',
    practiceRow: 'Tekrar köşesi',
    toPractise: (n) => (n ? `${n} soru bekliyor` : ''),
    ready: 'Hazır',
    leagueRow: 'Bu haftanın tablosu',
    workshopRow: 'Aynı salonda, birlikte öğren',
    labsText: 'Derslerdeki gerçek sözleşmeleri tarayıcında çalıştır ve bozmayı dene.',
    labDone: (done, n) => (done === n ? 'Bitti' : done ? `${done} / ${n}` : ''),
    best: (score) => `En iyi %${score}`,
    questions: (n) => `${n} soru`,
    again: (score) => `En iyi %${score}. Yeniden dene`,
    takeExam: 'Sınava gir',
    done: 'Bitti',
    startHere: 'Buradan başla',
    tracks: {
      basics: {
        title: 'Akşamdan: sıfırdan başla',
        text: (n) =>
          `Konuya tamamen yabancı olanlar için ${n} ders: kripto, cüzdan, para gönderme, token ve sözleşme. Önceden hiçbir şey bilmen gerekmez.`,
      },
      compact: {
        title: 'Gece yarısından sonra: Compact',
        text: (n) =>
          `Midnight’ın sözleşme dili üzerine ${n} ders. Bütün kodlar gerçek derleyiciyle denendi.`,
      },
      app: {
        title: 'Gecenin içinde: uygulama yapmak',
        text: (n) =>
          `Sayfandaki düğmeyi sözleşmene bağlayan TypeScript kodu üzerine ${n} ders: witness, test, cüzdan, ağa yükleme ve ücretler.`,
      },
      ecosystem: {
        title: 'Şafakta: Midnight’ı kullanmak',
        text: (n) =>
          `Cüzdan, ağlar, ücretler ve gizlilik üzerine ${n} ders. Midnight’ı denemek isteyen herkese.`,
      },
      project: {
        title: 'Sabah: projeler',
        text: (n) =>
          `Yolların sonunda ${n} büyük görev var. Bitirince paylaşabileceğin bir kart alırsın.`,
      },
    },
    hourDone: ', bitti',
  },
  player: {
    leave: 'Çık',
    of: (at, n) => `${at} / ${n}`,
    diagram: (heading) => `Çizim: ${heading}`,
    hint: 'İpucu, 1 DUST',
    refilling: 'DUST doluyor',
    continue: 'Devam',
    back: 'Geri',
    skip: 'Geç',
    fresh: 'Baştan başla',
    again: 'Yeniden anlat',
    answer: 'Cevapla',
    show: 'Cevabı göster',
    yourCode: 'Kodun',
    symbols: 'Semboller',
    check: 'Kontrol et',
    order: 'Sırayla dokun.',
    feedback: {
      right: ['Doğru.', ''],
      badSort: ['Az kaldı.', 'Üstü çizili olanlar yanlış yerde. Onları değiştir.'],
      badOrder: [
        'Tam olmadı.',
        'Baştan doğru sıraladıkların yerinde kaldı, gerisini yeniden dene.',
      ],
      wrong: ['Bu değil.', 'Başka bir cevap dene.'],
      hintSort: ['', 'Birini senin için doğru yere koyduk.'],
      hintOrder: ['', 'Sıradaki adımı senin için yerleştirdik.'],
      hintPick: ['', 'Yanlış cevaplardan birini eledik.'],
      badStart: ['Henüz değil.', 'Satırın daha başında bir hata var.'],
      badCode: ['Henüz değil.', 'Buraya kadar doğru:'],
      unfinished: ['Buraya kadar doğru.', 'Ama satırın sonunda hâlâ eksik bir şey var.'],
      hintCode: ['', 'Sıradaki parçayı senin yerine yazdık.'],
      shown: ['Doğru cevap böyle yazılabilir.', ''],
    },
  },
  report: {
    ask: 'Bu soruda bir yanlışlık mı var?',
    title: 'Sorun ne?',
    reasons: { wrong: 'Cevap yanlış', unclear: 'Anlaşılmıyor', typo: 'Yazım hatası' },
    more: 'GitHub’da anlat',
    thanks: 'Teşekkürler, bakacağız.',
    failed: 'Gönderilemedi. Yeniden dene.',
  },
  calculator: {
    hold: 'Elindeki NIGHT',
    perDay: 'Günlük DUST',
    cap: 'DUST sınırı',
    full: 'Dolma süresi (gün)',
  },
  lesson: {
    onTo: (time) => `Sıradaki: ${time}`,
    practiceExam: 'Deneme sınavına gir',
    done: 'Bitti',
    practice: 'Bu dersin XP’sini daha önce almıştın. Bu kez tekrar yapmış oldun.',
    docs: 'Devamı Midnight dokümanlarında (İngilizce)',
    full: 'Dersin tamamı midnightlife.net’te (İngilizce)',
    contract: 'Sözleşmen',
    contractNote: '0.37.0 sürümüyle derleniyor. Kopyala, üstüne ekleyerek devam et.',
    app: 'Uygulaman',
    appNote: (example) => (
      <>
        Dosyanın tamamı bu. Uygulamanın geri kalanı <a href={example}>GitHub’da</a>. Midnight.js
        6.0.0 ile tip kontrolünden geçti ama herkese açık bir ağda henüz çalıştırılmadı. Önce
        Preprod’da dene.
      </>
    ),
    copyCode: 'Kodu kopyala',
    card: 'Compact okuyabiliyorum',
    cardLine: (n) => `Midnight’ın sözleşme dili üzerine ${n} ders`,
    post: 'Nightcourse’taki Compact derslerini bitirdim: Midnight’ın sözleşme dili, küçük küçük sözleşmelerle.',
  },
  projects: [
    {
      card: 'Gizli bir oylama planladım',
      line: 'Oy sayısı herkese açık, kimin kime oy verdiği gizli',
      post: 'Nightcourse’taki yolumu Midnight’ta bir oylama planlayarak bitirdim: Sayımı herkes kontrol edebiliyor ama kimin kime oy verdiğini kimse öğrenemiyor.',
    },
    {
      card: 'Midnight’ta yolumu biliyorum',
      line: 'Boş cüzdandan ilk işleme',
      post: 'Nightcourse’taki yolumu bitirdim: Midnight’ta cüzdan, ağlar, DUST ve güvende kalmak. İlk işleminde yardım isteyen var mı?',
    },
    {
      card: 'Bir Compact sözleşmesi yazdım',
      line: 'Midnight’ta isimsiz bilet satışı',
      post: 'Nightcourse’ta bir Compact sözleşmesi yazdım: kişi başı bir bilet satıyor, koltuk sayısını aşmıyor, isimleri zincire yazmıyor.',
    },
    {
      card: 'Bir sözleşmeyi uygulamaya bağladım',
      line: 'Sayfadaki düğmeden Midnight’a',
      post: 'Nightcourse’ta bir Compact sözleşmesinden çevresindeki uygulamaya geçtim: sırlar, testler, cüzdan, ağa koyma ve ücretler, hepsi TypeScript ile.',
    },
  ],
  exam: {
    description: (count, from, to, pass) =>
      `${from} ile ${to} arasındaki derslerden ${count} soru. Geçme notu %${pass}.`,
    failed: (pass) => `Geçmek için %${pass} gerekiyor. Bunlara bir bak, sonra yeniden dene.`,
    final: 'Gece yarısı oldu. Finali geçtin.',
    passed: 'Geçtin.',
    cardLine: (score) => `%${score} ile geçtim`,
    post: (title, score) => `Nightcourse’ta geçtim: ${title}, %${score}.`,
    lesson: (n) => `Ders ${n}`,
  },
  daily: {
    title: 'Günün Beşlisi',
    description: 'Midnight üzerine her gün yeni beş soru. Bilemediklerin geri geliyor.',
    card: 'Günün Beşlisi. Her gece yarısı yeni sorular.',
    score: (right, n) => `${n}’te ${right}`,
    result: (xp, streak) => `+${xp} XP. Serin ${streak} gün.`,
    comeBack: 'Bilemediklerin yeniden karşına çıkacak.',
    freezes: (n) => `${n} seri dondurman var. Her biri kaçırdığın bir günü kurtarır.`,
    noFreeze:
      'Üst üste her yedinci günde bir seri dondurma kazanırsın. Kaçırdığın bir günü kurtarır.',
    cardTitle: (right, n) => `Günün Beşlisi: ${n}’te ${right}`,
    cardLine: (streak) => `Üst üste ${streak} gün`,
    post: (right, n, streak) =>
      `Nightcourse’ta Günün Beşlisi: ${n}’te ${right}. Serim: ${streak} gün.`,
    dayDone: ', yapıldı',
    dayMissed: ', yapılmadı',
    countdown: 'Yeni sorulara kalan',
    hours: (left) => `${left} saat`,
  },
  question: {
    title: 'Günün sorusu',
    heading: (n) => `Soru ${n}`,
    description: 'Midnight hakkında her gün tek soru, herkese aynısı. Bir hakkın var.',
    card: 'Her gün tek soru, herkese aynısı.',
    right: 'Bildin.',
    wrong: 'Bu sefer olmadı.',
    votes: (n) => (n === 1 ? 'İlk cevaplayan sensin.' : `Şu ana kadar ${n} cevap.`),
    noVotes: 'Diğer cevaplar yüklenemedi.',
    yours: 'senin cevabın',
    source: 'Sorunun dersi:',
    streak: 'Bugünkü cevabın serine sayıldı.',
    cardRight: (n) => `Soru ${n}: bildim`,
    cardWrong: (n) => `Soru ${n}: takıldım`,
    cardLine: (share) => (share === null ? 'Sen ne derdin?' : `Şu ana kadar bilenler: %${share}`),
    post: (n, right, share) =>
      `Nightcourse günün sorusu ${n}: ${right ? 'bildim' : 'takıldım'}.${share === null ? '' : ` Şu ana kadar bilenler %${share}.`} Sen bilir misin?`,
    countdown: 'Yeni soruya kalan',
    more: 'Günün Beşlisi’ni oyna',
  },
  practice: {
    title: 'Tekrar köşesi',
    description: 'Bilemediğin soruları tekrar et, Compact satırlarını yeniden yaz.',
    intro: 'Burada XP yok, yalnızca bir şans daha var. Tekrar yaptığın gün serine sayılır.',
    modes: {
      missed: { name: 'Bilemediklerin', text: 'Doğru cevapladığın soru listeden çıkar.' },
      code: { name: 'Kod yaz', text: 'Bitirdiğin Compact derslerindeki satırları yeniden yaz.' },
      mixed: { name: 'Karışık', text: 'Bitirdiğin derslerden on soru.' },
    },
    have: (n) => `${n} soru`,
    empty: {
      missed: 'Bekleyen soru yok',
      code: 'Önce bir Compact dersi bitir',
      mixed: 'Önce bir ders bitir',
    },
    score: (right, n) => `${n} üzerinden ${right}`,
    clean: 'Hepsini ilk denemede bildin.',
    again: 'Bilemediklerin listende kaldı.',
    back: 'Tekrar köşesine dön',
  },
  lab: {
    title: 'Laboratuvar',
    description:
      'Gerçek Compact sözleşmelerini tarayıcında çalıştır. Ana, Ben ya da Cem ol, ağın ne gördüğüne bak.',
    link: 'Bu sözleşmeyi laboratuvarda dene',
    loading: 'Sözleşme başlatılıyor.',
    failed: 'Sözleşme başlatılamadı. Sayfayı yenileyip tekrar dene.',
    ledger: 'Ledger, herkese açık',
    empty: 'boş',
    answers: 'Şimdiye kadar öğrendiklerin',
    tasks: 'Bunları dene',
    allDone: 'Buradaki her şeyi denedin. Sözleşmeyle oynamaya devam edebilirsin.',
    who: 'Kim olarak deniyorsun?',
    device: 'Cihaz',
    honest: 'Dürüst',
    lying: 'Yalan söylüyor',
    yes: 'evet',
    no: 'hayır',
    call: (circuit) => `Çağır: ${circuit}`,
    accepted: (who, circuit) => `${who}, ${circuit} devresini çağırdı ve kabul edildi.`,
    refused: (who) => `Çağrı, cihazda reddedildi (${who}). Ağa hiçbir şey gönderilmedi.`,
    late: (who) => `Ağ çağrıyı reddetti (${who}). Okuduğu sayı o arada değişti.`,
    gave: 'Uygulamaya dönen cevap:',
    together: (a, b, circuit) => `${a} ve ${b} aynı anda: ${circuit}`,
    sees: 'Herkes görür',
    keeps: (who) => `Cihazda kalır (${who})`,
    theCall: 'çağrı',
    nothing: 'hiçbir şey',
    reset: 'Baştan başla',
    source: 'Sözleşmeyi oku',
    note: 'Burada, sözleşmenin 0.37.0 derleyicisiyle derlenmiş hali çalışıyor. Onu Midnight’ın kendi runtime’ı çalıştırıyor. Burada gerçek bir ağ, kanıt ya da ücret yok.',
    toLesson: 'Derse git',
    number: '0 ile 1.000.000 arasında bir tam sayı yaz.',
  },
  numbers: {
    title: 'Sayılar',
    description: 'Burada kaç kişi öğreniyor. Yalnızca toplamlar.',
    intro: 'Bunlar toplam sayılar. Site kimin geldiğini bilmez, sayılmak istemeyenleri de saymaz.',
    visits: 'Ziyaret, tarayıcı başına günde bir',
    learners: 'Hesap',
    done: 'Bitirilen ders',
    answers: 'Günün sorusuna verilen cevap',
    workshops: 'Workshop',
    people: 'Workshop’lara katılanlar',
    perDay: 'Günlük ziyaret',
    from: 'Bağlantı nereden geldi',
    lessons: 'Dersler',
    startedDone: (started, done) => `${started} başladı, ${done} bitirdi`,
    reports: 'Bildirilen sorular',
    none: 'Henüz yok.',
    failed: 'Sayılar yüklenmedi. Sayfayı yenileyip yeniden dene.',
    loading: 'Sayılar yükleniyor.',
  },
  workshop: workshopTr,
  reminder: {
    title: 'Akşam hatırlat',
    note: 'Bu cihaza saat 19.00 civarında bildirim gelir, yalnızca o gün çalışmadıysan.',
    on: 'Açık. Çalışmadığın günlerde saat 19.00 civarında haber veririz. Bir hafta uğramazsan susar.',
    denied: 'Tarayıcın bu sitenin bildirimlerini engelliyor. Site ayarlarından izin verebilirsin.',
    failed: 'Olmadı. Yeniden dene.',
    unable: 'Bu tarayıcı bu siteden bildirim gösteremiyor.',
  },
  stats: {
    streak: (n) => `${n} gün`,
    dust: 'Her ipucu 1 DUST harcar. Her dakika 1 DUST geri gelir.',
    dustOf: (n, max) => `${max} üzerinden ${n}`,
  },
  share: {
    post: 'X’te paylaş',
    copy: 'Metni kopyala',
    copied: 'Kopyalandı',
    save: 'Görseli kaydet',
    failed: 'Kaydedilemedi',
  },
  cards: {
    exam: (title) => `Geçildi: ${title}`,
    compact: 'Compact dersleri bitti',
    text: 'Bunu biri Nightcourse’tan paylaştı. Dersler ücretsiz ve hesap istemiyor.',
    start: '01:00’den başla',
    there: 'Doğrudan oraya git',
  },
  league: {
    title: 'Lig',
    description: 'Bu haftanın tablosu ve beş ay.',
    card: 'Haftalık lig. Her pazartesi yeni tablo.',
    intro:
      'Dersler ve Günün Beşlisi XP kazandırır. Tablo her hafta sıfırlanır, senin ayın büyümeye devam eder.',
    toNext: (xp, name) => `Sıradaki: ${name}, ${xp} XP kaldı.`,
    top: 'Ayın tamamı aydınlık. Bunun üstü yok.',
    join: 'Katılmak için giriş yap',
    pickName: 'Katılmak için isim seç',
    play: 'Günün Beşlisi’ni oyna',
    week: 'Bu hafta',
    ends: (when) => `Bitiş: ${when}, senin saatinle.`,
    loading: 'Tablo yükleniyor.',
    failed: 'Tablo yüklenmedi. Sayfayı yenileyip tekrar dene.',
    empty: 'Bu hafta henüz kimse XP kazanmadı. İlk sen olabilirsin.',
    moons: 'Aylar',
    here: 'Buradasın',
    names: {
      new: 'Yeni Ay',
      crescent: 'Hilal',
      half: 'Yarım Ay',
      gibbous: 'Şişkin Ay',
      full: 'Dolunay',
    },
    yours: 'Senin haftan',
    yoursText: 'Sıralamanı gösteren, paylaşmaya hazır bir kart.',
    cardTitle: (place) => `Bu hafta ${place}. sıradayım`,
    cardLine: (xp, moon) => `${xp} XP, ${moon} ligi`,
    post: (place, xp) =>
      `Nightcourse’ta bu haftanın liginde ${xp} XP ile ${place}. sıradayım. Midnight nasıl çalışıyor, onu öğreniyorum.`,
  },
  profile: {
    title: 'Profil',
    line: (moon, xp) => `${moon}, ${xp} XP`,
    since: (month) => `${month} ayından beri burada`,
    moon: 'Senin ayın',
    moonText: 'Ligde isminin yanında durur. İstersen profil resmi olarak da kullan.',
    pattern: 'Desen',
    phase: 'Evre',
    tone: 'Renk',
    patterns: [
      'Kraterler',
      'Kuşaklar',
      'Halkalar',
      'Kareler',
      'Sarmal',
      'Bitler',
      'Yapraklar',
      'Gizli',
    ],
    phaseOf: (n, of) => `Evre ${n} / ${of}`,
    tones: ['Mavi üstüne beyaz', 'Siyah üstüne beyaz', 'Beyaz üstüne mavi'],
    unlock: (how) => `Rozetler yeni desenler açar. Sıradaki: ${how}`,
    shuffle: 'Şaşırt beni',
    download: 'Resim olarak kaydet',
    downloadNote: 'Resim kare, Discord ve X’e uyar.',
    notes: {
      saving: 'Kaydediliyor…',
      saved: 'Kaydedildi.',
      failed: 'Kaydedilemedi. Yeniden denemek için tekrar değiştir.',
    },
    badgesTitle: 'Rozetler',
    badgeCount: (n, of) => `${n} / ${of}`,
    pinHelp: (n) => `İsminin altında görünsün diye en fazla ${n} tanesine dokun.`,
    pin: 'İsmimin altında göster',
    pinnedNote: 'İsminin altında',
    badges: {
      first: { name: 'İlk saat', how: 'Bir ders bitir.' },
      noon: { name: 'Öğle vakti', how: 'Saatteki derslerden 12 tanesini bitir.' },
      midnight: { name: '23 saatin hepsi', how: 'Saatteki 23 dersi bitir.' },
      compact: { name: 'Sözleşme okuru', how: '10 Compact dersi bitir.' },
      writer: { name: 'Sözleşme yazarı', how: '16 Compact dersi bitir.' },
      starter: { name: 'İlk akşam', how: 'Sıfırdan başlama derslerini bitir.' },
      builder: { name: 'Uygulama ustası', how: 'Uygulama yapma derslerini bitir.' },
      local: { name: 'Buraların yerlisi', how: 'Midnight’ı kullanma derslerini bitir.' },
      maker: { name: 'Sabah vardiyası', how: 'Bir proje bitir.' },
      e1: { name: 'Temeller', how: 'İlk deneme sınavını geç.' },
      e2: { name: 'Midnight’ın içi', how: 'İkinci deneme sınavını geç.' },
      e3: { name: 'Final', how: 'Final sınavını geç.' },
      flawless: { name: 'Kusursuz', how: 'Bir sınavdan %100 al.' },
      week: { name: 'Yedi gece', how: '7 günlük seri yap.' },
      month: { name: 'Otuz gece', how: '30 günlük seri yap.' },
      regular: { name: 'Müdavim', how: '10 kez Günün Beşlisi’ni oyna.' },
      five: { name: 'Beşte beş', how: 'Günün Beşlisi’nde hepsini bil.' },
    },
    activity: 'Günlerin',
    activeDays: (n, weeks) => `Son ${weeks} haftada ${n} gün`,
    numbers: 'Sayılar',
    lessons: 'Dersler',
    basicsLessons: 'Sıfırdan dersleri',
    compactLessons: 'Compact dersleri',
    appLessons: 'Uygulama yapma dersleri',
    ecosystemLessons: 'Midnight’ı kullanma dersleri',
    projects: 'Projeler',
    dailies: 'Oynanan Günün Beşlisi',
    best: 'En uzun seri',
    notTaken: (time) => `${time}’da bekliyor`,
    settings: 'Ayarlar',
    open: 'Açık profil',
    openText:
      'İsmini, ayını, XP’ni, rozetlerini, sayılarını ve katıldığın ayı herkes görebilir. Günlerin sende kalır.',
    view: 'Profile bak',
    copy: 'Bağlantıyı kopyala',
    copied: 'Kopyalandı',
    notCopied: 'Bağlantı kopyalanmadı. Sayfayı açıp adresini kopyala.',
    closedTitle: 'Burada kimse yok.',
    closedText: 'Bu profil kapalı ya da isim farklı yazılıyor.',
    failedTitle: 'Yüklenmedi.',
    failedText: 'Yeniden denemek için sayfayı yenile.',
  },
  account: {
    title: 'Profilin',
    signIn: 'Giriş yap',
    intro:
      'İlerlemen her cihazda seninle olsun, haftalık lige katıl. Ders çalışmak için hesap gerekmiyor.',
    cancelled: 'Giriş iptal edildi ya da bağlantının süresi doldu. Yeniden dene.',
    continueWith: (provider) => `${provider} ile devam et`,
    closed: 'Giriş henüz açık değil. Yakında yine bak.',
    notLoaded: 'Giriş yüklenmedi. Sayfayı yenileyip tekrar dene.',
    privacy: (a) => <>Neyi saklıyoruz, nasıl silinir: {a('Gizlilik')}</>,
    pickName: 'Bir isim seç',
    nameNote: 'Lig bu ismi herkese gösterir. Gerçek adın olması gerekmiyor.',
    unsaved: 'Son değişikliğin henüz kaydedilmedi. Yeniden deneyeceğiz.',
    seeLeague: 'Lige bak',
    signOut: 'Çıkış yap',
    stillIn: 'İlerlemen kaydedilemedi, bu yüzden hâlâ giriş yapmış durumdasın. Yeniden dene.',
    remove: 'Hesabımı sil',
    removeSure: 'Hesabını ve ilerlemeni kalıcı olarak silmek için bir daha dokun',
    notRemoved: 'Hesap silinmedi. Yeniden dene.',
    leagueName: 'Lig ismi',
    save: 'Kaydet',
    savedNote: 'Kaydedildi.',
    nameRule: '3-20 karakter: İngilizce harfler, rakamlar veya alt çizgi.',
    email: 'E-posta',
    codeNote:
      'Sana giriş için bir kod göndereceğiz. Şifre gerekmiyor. Hesabın yoksa kendiliğinden açılır.',
    sendCode: 'Bana kod gönder',
    code: 'E-postadaki kod',
    codeSent: (address) =>
      `${address} adresine bir kod gönderdik. Gelmesi bir dakika sürebilir. Gelmezse spam klasörüne bak.`,
    codeAgain: 'Yeni kod yolda. Yalnızca en son gelen kod geçerli.',
    newCode: 'Yeni kod gönder',
    otherEmail: 'Başka adres kullan',
  },
  errors: {
    failed: 'Olmadı. Yeniden dene.',
    otp_expired: 'Bu kod yanlış ya da süresi dolmuş. Kontrol et ya da yeni kod iste.',
    email_address_invalid: 'Bu, kullanabileceğimiz bir e-posta adresine benzemiyor.',
    validation_failed: 'Bu, kullanabileceğimiz bir e-posta adresine benzemiyor.',
    over_email_send_rate_limit:
      'Şu an yeni e-posta gönderemiyoruz. Bir dakika bekleyip yeniden dene.',
    over_request_rate_limit: 'Çok fazla deneme oldu. Birkaç dakika bekle.',
    bad_name: '3-20 karakter kullan: İngilizce harfler, rakamlar veya alt çizgi.',
    reserved_name: 'Bu isim resmi bir hesapla karıştırılabilir. Başka bir tane seç.',
    name_taken: 'Bu ismi biri almış.',
  },
  reset: {
    button: 'İlerlememi sıfırla',
    sure: 'Dersleri, sınavları ve XP’yi silmek için bir daha dokun',
  },
  footer: {
    unofficial:
      'Resmi olmayan bir Nightforce topluluk projesi. Midnight Foundation, Shielded Technologies veya midnightlife.net ekibiyle bağlantısı ya da onların onayı yok. Midnight adı ve logosu sahiplerine aittir.',
    sources: (source, docs) => (
      <>
        Saatteki 23 ders, midnightlife.net’teki {source('Nightforce Learning Center')} içeriğinden
        uyarlandı. Diğer dersler ve bütün sorular bu site için yazıldı,{' '}
        {docs('Midnight dokümanlarına')} dayanıyor.
      </>
    ),
    data: (accounts, privacy, issues) => (
      <>
        {accounts ? 'Giriş yapmadıkça ilerlemen' : 'İlerlemen'} bu tarayıcıda kalır.{' '}
        {privacy('Gizlilik')}. Hata mı buldun? {issues('GitHub’da bize yaz')}.
      </>
    ),
  },
  privacy: {
    title: 'Gizlilik',
    description: 'Bu site neyi saklıyor, nasıl silinir.',
    without: 'Hesap açmadan',
    withoutText:
      'Dersler, laboratuvar görevleri, XP, seri, DUST ve seçtiğin yol yalnızca tarayıcında saklanır. Tek istisna, açarsan aşağıdaki hatırlatmadır. Reklam ve çerez yok, kimse ne yaptığını izlemiyor. Site Vercel’de çalışıyor. Vercel isteklerini işler ve her barındırıcı gibi IP adresini görür. Dersler sayfasındaki “İlerlememi sıfırla” kayıtlı olanları siler.',
    with: 'Hesap açınca',
    providers:
      'Google, Discord veya GitHub ile giriş yaparsın. Bize hesap kimliğini, adını, resmini ve e-posta adresini iletirler. Supabase’deki veritabanımız bunları giriş bilgisinin parçası olarak tutar. Kimseye göstermeyiz.',
    byEmail:
      'İstersen e-posta adresine gönderdiğimiz bir kodla da giriş yaparsın. O zaman bizde yalnızca adresin olur. E-postayı ileten servis de adresini görür. Sana kod dışında bir şey göndermeyiz.',
    neverSends: 'Sana hiç e-posta göndermeyiz.',
    progress:
      'İlerlemeni, yolunu ve seçtiğin lig ismini de saklarız. Bu isim, XP’n ve sıran herkese açıktır. İsim seçmezsen listede görünmezsin. Çizdiğin ay ligde isminin yanında durur. Profil sayfan, ayarlardan açana kadar kapalıdır. Açarsan rozetlerin, sınav notların, en uzun serin ve katıldığın ay da görünür.',
    deleting: 'Silmek',
    deletingText:
      'Hesap sayfasındaki “Hesabımı sil” düğmesi giriş bilgini, e-posta adresini, ilerlemeni, lig ismini ve ligdeki yerini hemen siler, bu tarayıcıyı da temizler. Başka bir cihaz, orada sıfırlayana kadar kendi kopyasını tutar.',
    reminder: 'Akşam hatırlatması',
    reminderText:
      'Sen açana kadar kapalıdır, hesap da gerekmez. Açarsan veritabanımız üç şey tutar: tarayıcını yapan şirketin (Google, Mozilla, Apple veya Microsoft) bu tarayıcıya bildirim için verdiği adres, saat dilimin ve en son çalıştığın gün. Son hatırlatmanın gününü de not ederiz. Bunların hiçbiri hesabına ya da ismine bağlı değildir. Bildirim o şirketin üzerinden içeriksiz geçer. Kapatınca, ilerlemeni sıfırlayınca ya da hesabını buradan silince bunlar silinir. 90 gün çalışmazsan da silinir.',
    workshop: 'Workshop’lar',
    workshopText:
      'Hesabınla ve lig için seçtiğin isimle katılırsın. Bu ismi salondaki herkes görür, büyük ekranda da çıkar. Workshop sürerken veritabanımız hesabının o odada olduğunu, odadaki numaranı, takımını, takımın neleri bitirdiğini, hangi ipuçlarını açtığını, oylamalarda ve takımının tasarımında ne seçtiğini, telefonda mı bilgisayarda mı olduğunu ve cihazının en son ne zaman orada olduğunu tutar. Salon yalnızca neyi kaç kişinin seçtiğini görür. Yazdıkların cihazında kalır. Tek istisna, oyunda bulduğun ya da tahmin ettiğin koddur. Oda, açıldıktan sonra yaklaşık bir gün içinde silinir. Tarayıcın odadaki yerini, bir hafta boyunca da bitirdiğin derslerin hangi takımın hedefine sayılacağını hatırlar. Bunun için yalnızca bir toplam tutulur. Odayı açan kişinin hesabı olmalıdır. Ona toplamlardan oluşan bir rapor kalır: tarih, kaç kişi ve takım olduğu, ne kadarının bitirildiği. Rapor hesapla birlikte, isterse daha önce silinir.',
    counting: 'Neyi sayıyoruz',
    countingText: (numbers) => (
      <>
        Ziyaretleri, başlanan ve bitirilen dersleri, günün sorusuna verilen cevapları, sorularla
        ilgili bildirimleri, workshop’ları ve katılanların sayısını sayıyoruz. Yalnızca toplamlar
        saklanır, kim ya da nerede olduğunu söyleyen bir şey yazılmaz. Kimse iki kez sayılmasın diye
        tarayıcın son ziyaret gününü hatırlar. Siteye{' '}
        <span className="whole-word">?from=discord</span> gibi biten bir bağlantıyla geldiysen o da
        sayılır. {numbers('Sayıları')} herkes görebilir.
      </>
    ),
    counted: 'Beni say',
    countedNote:
      'Kapatırsan bu tarayıcıdan hiçbir şey sayılmaz. Kendi gönderdiğin cevaplar ve bildirimler bunun dışında. Tarayıcının “Do Not Track” ya da Global Privacy Control ayarı da sayımı kapatır.',
    questions: 'Sorular',
    questionsText: (a) => (
      <>{a('GitHub’da')} bir kayıt aç. Kayıtlar herkese açık, kişisel bilgilerini yazma.</>
    ),
  },
};
