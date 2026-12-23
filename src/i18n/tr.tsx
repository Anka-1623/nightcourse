import type { Dict } from './en';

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
    league: 'Lig',
    signIn: 'Giriş yap',
    account: 'Hesap',
    back: 'Derslere dön',
    seeCourse: 'Derslere bak',
    finalExam: 'Final sınavına gir',
  },
  notFound: 'Bu saatte ders yok.',
  home: {
    card: 'Midnight ekosistemini öğren. Gece yarısına 23 ders.',
    title: 'Midnight ekosistemini öğren.',
    intro:
      'Midnight’ta bir uygulama, arkasındaki veriyi göstermeden bir şeyin doğru olduğunu kanıtlayabilir. Nasıl çalıştığını kısa derslerle, adım adım öğren.',
    start: 'Öğrenmeye başla',
    continueAt: (hour) => `Devam et: ${hour}`,
    topics: [
      {
        title: 'Blokzincir nasıl çalışır',
        text: 'Bloklar, uzlaşı, cüzdanlar ve akıllı sözleşmeler, sıfırdan.',
      },
      { title: 'Sıfır bilgi kanıtları', text: 'Doğruyu kanıtla, nedeni sende kalsın.' },
      { title: 'NIGHT ve DUST', text: 'Elinde tuttuğun ve ücretleri ödeyen.' },
    ],
    closeTitle: (n) => `Gece yarısına ${n} ders.`,
    closeText: 'Her ders saati bir ileri alır. Final sınavı 00:00’da.',
  },
  tryOne: {
    question: 'Sam’in adı gizliydi. Onu ne ele verdi?',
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
    wrong: ['Kanıt sağlamdı. Yalnızca “bir üye” diyor.', 'Zincirde yalnızca ######## görünüyor.'],
    how: 'Bütün dersler böyle işliyor: çizime bak, sonra cevapla.',
    solved: 'Kanıt kusursuzdu, etrafındaki ipucu değildi. Bunu fark etmeyi de burada öğreneceksin.',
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
      'Blokzincir, sıfır bilgi kanıtları, NIGHT ve DUST üzerine 23 kısa ders, iki deneme sınavı ve bir final. Üstüne 10 Compact dersi.',
    intro: (n) => `Her saate bir ders, toplam ${n}. Çoğu birkaç dakika sürüyor.`,
    progress: (done, n) => `${n} dersin ${done} tanesi bitti.`,
    startAt: (hour) => `Başla: ${hour}`,
    today: 'Bugün',
    dailyRow: 'Her gün beş soru',
    dailyDone: (right) => `Bugün 5’te ${right}`,
    keepStreak: (n) => `${n} günlük serini koru`,
    ready: 'Hazır',
    leagueRow: 'Bu haftanın tablosu',
    best: (score) => `En iyi %${score}`,
    questions: (n) => `${n} soru`,
    again: (score) => `En iyi %${score}. Yeniden dene`,
    takeExam: 'Sınava gir',
    done: 'Bitti',
    startHere: 'Buradan başla',
    compactTitle: 'Gece yarısından sonra: Compact',
    compactText: (n) =>
      `Midnight’ın sözleşme dili üzerine ${n} ders. Bütün kodlar gerçek derleyiciyle denendi.`,
    hourDone: ', bitti',
  },
  player: {
    leave: 'Çık',
    of: (at, n) => `${at} / ${n}`,
    diagram: (heading) => `Çizim: ${heading}`,
    hint: 'İpucu, 1 DUST',
    refilling: 'DUST doluyor',
    continue: 'Devam',
    answer: 'Cevapla',
    check: 'Kontrol et',
    order: 'Sırayla dokun.',
    feedback: {
      right: ['Doğru.', ''],
      badSort: ['Az kaldı.', 'Üstü çizili olanların yerini değiştir.'],
      badOrder: ['Tam değil.', 'Doğru sıraladıkların yerinde duruyor.'],
      wrong: ['O değil.', 'Başka birini dene.'],
      hintSort: ['', 'Birini senin yerine yerleştirdik.'],
      hintOrder: ['', 'Sıradaki yerine kondu.'],
      hintPick: ['', 'Yanlışlardan biri elendi.'],
    },
  },
  calculator: {
    hold: 'Elindeki NIGHT',
    perDay: 'Günlük DUST',
    cap: 'DUST sınırı',
    full: 'Dolma (gün)',
  },
  lesson: {
    onTo: (time) => `Sıradaki: ${time}`,
    practiceExam: 'Deneme sınavına gir',
    done: 'Bitti',
    practice: 'Bu dersin XP’sini zaten almıştın. Bu tur tekrar oldu.',
    docs: 'Devamı Midnight dokümanlarında (İngilizce)',
    full: 'Dersin tamamı midnightlife.net’te (İngilizce)',
    card: 'Compact okuyabiliyorum',
    cardLine: (n) => `Midnight’ın sözleşme dili üzerine ${n} ders`,
    post: 'Nightcourse’taki Compact derslerini bitirdim: Midnight’ın sözleşme dili, küçük küçük sözleşmelerle.',
  },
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
  stats: {
    streak: (n) => `${n} gün`,
    dust: 'Bir ipucu 1 DUST. Her dakika bir tane geri gelir.',
    dustOf: (n, max) => `${max} üzerinden ${n}`,
  },
  share: { post: 'X’te paylaş', save: 'Görseli kaydet', failed: 'Kaydedilemedi' },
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
  account: {
    title: 'Hesabın',
    signIn: 'Giriş yap',
    intro:
      'İlerlemen her cihazda seninle olsun, haftalık lige katıl. Ders çalışmak için hesap gerekmiyor.',
    cancelled: 'Giriş iptal edildi ya da bağlantının süresi doldu. Yeniden dene.',
    continueWith: (provider) => `${provider} ile devam et`,
    closed: 'Giriş henüz açık değil. Yakında yine bak.',
    notLoaded: 'Giriş yüklenmedi. Sayfayı yenileyip tekrar dene.',
    privacy: (a) => <>Neyi saklıyoruz, nasıl silinir: {a('Gizlilik')}</>,
    pickName: 'Bir isim seç',
    saved: (moon, xp) => `${moon}, ${xp} XP kayıtlı.`,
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
    password: 'Şifre',
    newPassword: (n) => `Şifre, en az ${n} karakter`,
    noReset: 'Unutulan şifreyi sıfırlayamıyoruz, güvenli bir yerde sakla.',
    create: 'Hesap oluştur',
    createButton: 'Hesap oluştur',
    created:
      'E-postana bak ve bağlantıyı bu tarayıcıda aç. Zaten hesabın var mı? O zaman giriş yap.',
    forgot: 'Şifreni mi unuttun?',
    forgotButton: 'Sıfırlama bağlantısı gönder',
    forgotSent: 'Bu adresin hesabı varsa bağlantı yolda. Bu tarayıcıda aç.',
    resetTitle: 'Yeni şifre',
    resetLabel: (n) => `En az ${n} karakter`,
    resetButton: 'Şifreyi kaydet',
  },
  errors: {
    failed: 'Olmadı. Yeniden dene.',
    user_already_exists: 'Bu adresin zaten hesabı var. Giriş yap.',
    invalid_credentials: 'E-posta ile şifre eşleşmiyor.',
    email_not_confirmed: 'Önce e-postana gönderdiğimiz bağlantıyı aç, sonra giriş yap.',
    email_address_invalid: 'Bu, kullanabileceğimiz bir e-posta adresine benzemiyor.',
    weak_password: 'Bu şifre çok kolay tahmin edilir. Daha uzun bir tane dene.',
    same_password: 'Bu zaten şu anki şifren. Yeni bir tane seç.',
    over_email_send_rate_limit: 'Şu an çok fazla e-posta gönderildi. Bir saat sonra dene.',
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
        Dersler midnightlife.net’teki {source('Nightforce Learning Center')} içeriğinden uyarlandı.
        Sorular bu site için yazıldı. DUST değerleri {docs('Midnight dokümanlarına')} dayanıyor.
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
      'Dersler, XP, seri ve DUST yalnızca tarayıcında saklanır. Reklam ve analiz aracı yok. Site Vercel’de çalışıyor. Vercel isteklerini işler ve her barındırıcı gibi IP adresini görür. Dersler sayfasındaki “İlerlememi sıfırla” kayıtlı olanları siler.',
    with: 'Hesap açınca',
    providers:
      'Discord veya GitHub ile giriş yaparsın. Bize hesap kimliğini, adını, resmini ve e-posta adresini iletirler. Supabase’deki veritabanımız bunları giriş bilgisinin parçası olarak tutar. Kimseye göstermeyiz.',
    password:
      'E-posta adresi ve şifre de kullanabilirsin. Supabase şifreni yalnızca hash olarak saklar, biz okuyamayız.',
    sends: 'Sana yalnızca adresini doğrulamak veya şifreni sıfırlamak için e-posta göndeririz.',
    neverSends: 'Sana hiç e-posta göndermeyiz. Bu yüzden unutulan şifreyi de sıfırlayamayız.',
    progress:
      'İlerlemeni ve seçtiğin lig ismini de saklarız. Bu isim, XP’n ve sıran herkese açıktır. İsim seçmezsen listede görünmezsin.',
    deleting: 'Silmek',
    deletingText:
      'Hesap sayfasındaki “Hesabımı sil” düğmesi giriş bilgini, e-posta adresini, ilerlemeni, lig ismini ve ligdeki yerini hemen siler, bu tarayıcıyı da temizler. Başka bir cihaz, orada sıfırlayana kadar kendi kopyasını tutar.',
    questions: 'Sorular',
    questionsText: (a) => (
      <>{a('GitHub’da')} bir kayıt aç. Kayıtlar herkese açık, kişisel bilgilerini yazma.</>
    ),
  },
};
