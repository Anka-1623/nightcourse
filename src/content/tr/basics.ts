import type { LessonText } from '../translate';

export const basics: Record<number, LessonText> = {
  501: {
    title: 'Kripto nedir?',
    summary: 'Kimsenin tek başına sahip olmadığı bir listede duran para ve başka şeyler.',
    steps: [
      {
        heading: 'Para zaten bir liste',
        body: [
          'Banka hesabındaki para bir çekmecede durmuyor. Bankanın listesindeki bir sayı ve listeye ne yazılacağına banka karar veriyor.',
          'Kripto da bir liste. Ama onu dünyanın dört bir yanındaki binlerce bilgisayar birlikte tutuyor ve hiçbiri tek başına yetkili değil.',
        ],
        art: String.raw`
 BANKA
   tek liste, «tek sahip»

 KRİPTO
   [liste] [liste] [liste]
   [liste] [liste] [liste]
   aynı liste, «çok bekçi»`,
      },
      {
        prompt: 'Bir coinin var. Aslında elinde ne var?',
        options: [
          'Ortak listede yalnızca senin taşıyabileceğin bir kayıt',
          'Telefonunda bir dosya',
          'Kasada duran metal bir para',
          'Bankanın verdiği bir söz',
        ],
        explain: 'Coin listeden hiç çıkmaz. Sende olan, onu taşıma hakkıdır.',
      },
      {
        learn: [
          {
            heading: 'Oyun parasıyla dene',
            body: [
              'Elinde 100 var, bir de uydurma bir coin. 100’ünün günden güne ne ettiğine bak.',
            ],
            tasks: [
              {
                todo: 'Elindeki her şeyle coin al.',
                why: 'Paran artık coin oldu. Bundan sonra fiyata bağlısın.',
              },
              {
                todo: 'Ertesi güne geç.',
                why: 'Yükseldi! Çoğu kişi tam bu noktada daha fazla alır.',
              },
              {
                todo: 'Bir gün daha.',
                why: 'Artık başladığından az. Bu tek günde olabilir, o yüzden ihtiyacın olan parayı asla koyma.',
              },
            ],
          },
        ],
        prompt: 'Pazartesi coinlerin 100 ediyordu, perşembe 60. Ne oldu?',
        options: [
          'İnsanlar artık onlara daha az ödüyor',
          'Biri coinlerinin 40’ını aldı',
          'Ağ ücret kesti',
          'Cüzdanın bozuldu',
        ],
        explain:
          'Coinlerin yerinde duruyor. Fiyat, başkalarının o an ne ödediğidir ve kimse onu garanti etmez.',
      },
      {
        prompt: 'Doğru mu, değil mi?',
        labels: ['Doğru', 'Yanlış'],
        items: [
          'Bir coinin değerini kimse garanti etmez',
          'Coin almak için banka hesabı gerekir',
          'Bir coinin küçük bir parçasına sahip olabilirsin',
          'Anahtarını kaybedersen destek ekibi yenisini verir',
        ],
        explain: 'Coinlerini açabilecek bir destek ekibi yok. Patronsuz olmanın bedeli bu.',
      },
      {
        prompt: 'Biri yazıyor: “Bana 1 coin yolla, 2 coin geri al.” Bu nedir?',
        options: [
          'Dolandırıcılık, istisnasız',
          'Yeni kullanıcı indirimi',
          'Madencilik böyle çalışır',
          'Adı bilinen biriyse sorun yok',
        ],
        explain: 'Kimse paranı ikiye katlamaz. Bunun için hep tanınmış adlar ve yüzler kullanılır.',
      },
      {
        prompt: 'Ödeme dışında ne işe yarar?',
        options: [
          'Kimsenin gizlice değiştiremeyeceği programlar çalıştırmaya ve kayıtlar tutmaya',
          'İnternetini hızlandırmaya',
          'Silinen fotoğrafları geri getirmeye',
          'Hiçbir işe yaramaz',
        ],
        explain: 'Biletler, oylar, üyelikler: bu kursun konusu tam olarak bu.',
      },
    ],
  },
  502: {
    title: 'Blokzincir nedir?',
    summary: 'Çok kopyalı bir defter. Her sayfa bir öncekini mühürler.',
    steps: [
      {
        heading: 'Herkesin defteri',
        body: [
          'Bir köyün kimin kime ne verdiğini yazdığı bir defter düşün. Herkeste bir kopyası var ve yeni bir sayfa ancak kurallara uyarsa geçerli.',
          'Her sayfaya blok denir. Her blok bir öncekine bağlıdır, böylece bir zincir oluşur.',
        ],
        art: String.raw`
 [sayfa 1]-[sayfa 2]-[«sayfa 3»]
     ^         ^
     |         |
     +- bağlı -+

 Ana’nın kopyası   aynı
 Ben’in kopyası    aynı
 Cem’in kopyası    aynı`,
      },
      {
        learn: [
          {
            heading: 'Metnin parmak izi',
            body: ['Hash her metni 64 karaktere çevirir. Dene. Bu gerçek hesap, adı SHA-256.'],
            tasks: [
              {
                todo: 'Tek bir harfi değiştir.',
                why: 'Yalnızca bir yer değil, her şey değişti. Yani değişiklik gözden kaçmaz.',
              },
              {
                todo: 'Şimdi yeniden Hello yaz.',
                why: 'Baştaki hash’in aynısı. Aynı metnin parmak izi hep aynıdır.',
              },
            ],
          },
        ],
        prompt: 'Bir bloğu öncekine ne bağlar?',
        options: [
          'Önceki bloğun parmak izi',
          'Üzerindeki tarih',
          'Bir şirketin imzası',
          'Hiçbir şey, yalnızca sıralanırlar',
        ],
        explain:
          'Bu parmak izine hash denir. Blok değişirse hash’i de değişir ve sonraki blok artık uymaz.',
      },
      {
        learn: [
          {
            heading: 'Hile yapmayı dene',
            body: ['İşte üç bloklu kopyan. İlk blokta kendine daha çok yaz.'],
            tasks: [
              {
                todo: '1. bloktaki tutarı değiştir.',
                why: '1. bloğun hash’i yeni. 2. blok hâlâ eskisini söylüyor, zincir koptu.',
              },
              {
                todo: 'Zincir yeniden uyana kadar bağları onar.',
                why: 'Kopyan yine uyuyor, ama sonundaki hash herkesinkinden farklı. Artık hepsi görüyor.',
              },
            ],
          },
        ],
        prompt: 'Kendi kopyanda eski bir ödemeyi değiştirdin. Diğerleri ne yapar?',
        options: [
          'Kendilerininkini kullanır, çünkü seninki uymuyor',
          'Senin değişikliğini alırlar',
          'Bütün ağ durur',
          'Sana ödeme yapmaları gerekir',
        ],
        explain: 'Kendi defterine istediğini yazabilirsin. Kimse buna inanmak zorunda değil.',
      },
      {
        prompt: 'Blokzincirin patronu kim?',
        options: [
          'Tek başına kimse. Herkes aynı kuralları denetler',
          'Onu icat eden kişi',
          'En zengin kullanıcı',
          'En büyük ülkenin hükümeti',
        ],
        explain:
          'Farklar var: bazı zincirlerde blokları çok kişi üretir, bazılarında birkaç kişi. Sormaya değer.',
      },
      {
        prompt: 'Bir ödeme zincire nasıl girer?',
        lines: [
          'Ödemeyi imzalarsın',
          'Diğer bilgisayarlar denetler',
          'Bir bloğa girer',
          'Üstüne yeni bloklar gelir',
        ],
        explain: 'Üstünde ne kadar çok blok varsa değiştirmek o kadar zordur.',
      },
      {
        prompt: 'Blokzincir gerekir mi?',
        labels: ['Uygun', 'Gerek yok'],
        items: [
          'Birbirine güvenmeyen dükkânlar ortak bir liste tutuyor',
          'Özel günlüğün',
          'Kimsenin iki kez satamaması gereken biletler',
          'Bu akşamın alışveriş listesi',
        ],
        explain:
          'Birbirine güvenmeyen insanlara aynı gerçek gerektiğinde işe yarar. Yoksa basit bir liste daha iyidir.',
      },
    ],
  },
  503: {
    title: 'Cüzdan nedir?',
    summary: 'Cüzdanda coin değil, anahtar durur. Anahtar kimdeyse coini o taşır.',
    steps: [
      {
        heading: 'Para kesesi değil, anahtarlık',
        body: [
          'Adı yanıltıcı. Coinlerin zincirde durur, cüzdan uygulaması ise onları taşıyan anahtarı saklar.',
          'Bir de adresini gösterir. Sana bir şey göndersinler diye onu insanlara verirsin, IBAN gibi.',
        ],
        art: String.raw`
 CÜZDANIN

 adres          «başkalarına ver»
                IBAN gibi

 gizli anahtar  «asla gösterme»
                senin yerine imzalar

 coinler        burada değil!
                zincirde duruyor`,
      },
      {
        prompt: 'Göster mi, sakla mı?',
        labels: ['Gösterebilirsin', 'Sakla'],
        items: ['Adresin', 'Gizli anahtarın', 'Kurtarma kelimelerin', 'Bir işlemin numarası'],
        explain: 'Anahtarı ya da kelimeleri gören herkes her şeyi alabilir.',
      },
      {
        learn: [
          {
            heading: 'Bir şey imzala',
            body: ['Tarayıcın bu alıştırma için az önce gerçek bir anahtar üretti. Kullan onu.'],
            tasks: [
              {
                todo: 'Mesajı imzala.',
                why: 'Herkes uyduğunu denetleyebilir, anahtarını ise kimse görmedi.',
              },
              {
                todo: 'Şimdi hile yap: mesajdaki tutarı değiştir.',
                why: 'İmza artık uymuyor. Yalnızca eski metne aitti.',
              },
            ],
          },
        ],
        prompt: 'Cüzdanın bir ödemeyi imzaladı. İmza neyi kanıtlar?',
        options: [
          'Anahtarın sahibinin tam olarak buna onay verdiğini',
          '18 yaşından büyük olduğunu',
          'Adını ve adresini',
          'Alıcının dürüst olduğunu',
        ],
        explain:
          'Anahtarın kendisi hiç gönderilmez. İşin sırrı bu: göstermeden, sende olduğunu kanıtlarsın.',
      },
      {
        prompt: 'Cüzdan uygulamasını sildin. Coinlerin nerede?',
        options: [
          'Hâlâ zincirde. Kurtarma kelimelerinle yeniden ulaşırsın',
          'Uygulamayla birlikte silindi',
          'Sana verene geri döndü',
          'Uygulamayı yapan şirkette',
        ],
        explain: 'Uygulama yalnızca bir araç. Önemli olan kelimeler, sonraki ders de onlar.',
      },
      {
        prompt:
          'Coinlerin bir borsada duruyor ve sana hiç anahtar verilmedi. Onları kim taşıyabilir?',
        options: [
          'Borsa. Ona banka gibi güvenmen gerekir',
          'Yalnızca sen',
          'Hiç kimse',
          'Adresini bilen herkes',
        ],
        explain: 'Bu da olabilir ama başka bir şeydir. Borsa kapanırsa sırada beklersin.',
      },
      {
        prompt: 'Bir site cüzdanına bağlanmak istiyor. Evet dersen ne alır?',
        options: [
          'Adresini ve sana soru sorma iznini',
          'Gizli anahtarını',
          'Bütün coinlerini',
          'Kurtarma kelimelerini',
        ],
        explain: 'Her ödeme için yine sormak zorunda. Onaylamadan önce cüzdanın gösterdiğini oku.',
      },
    ],
  },
  504: {
    title: 'Her şeyi açan kelimeler',
    summary:
      'Kurtarma kelimelerin cüzdanın kendisidir. Onları çevrimdışı ve yalnızca kendinde sakla.',
    steps: [
      {
        heading: 'Yazılabilen bir anahtar',
        body: [
          'Gizli anahtar çok uzun bir sayıdır. Kimse onu elle hatasız yazamaz, bu yüzden cüzdanın onu 12 ya da 24 basit kelimeye çevirir.',
          'Bu kelimeler kimdeyse cüzdan onundur, hangi cihazda ve nerede olursa olsun.',
        ],
        art: String.raw`
 river candle forest
 window silver garden ...
         |
         v
   gizli anahtar
         |
         v
   «cüzdanının tamamı»`,
      },
      {
        learn: [
          {
            heading: 'Alıştırma olsun, telefonu kaybet',
            body: [
              'Burada altı kelimelik bir alıştırma cüzdanı oluşur. İçinde hiçbir şey tutulamaz. Gerçek kelimelerini hiçbir siteye yazma, buraya da.',
            ],
            tasks: [
              { todo: 'Cüzdan oluştur.', why: 'Altı kelime ve onlardan çıkan bir adres.' },
              {
                todo: 'Bir kelimeyi yanlış yaz.',
                why: 'Başka bir adres, boş bir cüzdan. Bu yüzden kelimeleri dikkatle ve sırasıyla yaz.',
              },
              {
                todo: 'Şimdi yeni telefonda doğru kelimeleri kullan.',
                why: 'Eski adresin geri geldi. Kimsenin yardımı gerekmedi.',
              },
            ],
          },
        ],
        prompt: 'Telefonun denize düştü. Kelimelerin kâğıtta yazılı. Şimdi ne olur?',
        options: [
          'Yeni telefona cüzdanı kurar, kelimeleri yazarsın',
          'Coinler kaybolur',
          'Ağdan yeni anahtar istersin',
          'Birinin telefonu bulmasını beklersin',
        ],
        explain: 'Aynı kelimeler, aynı anahtarlar, aynı cüzdan.',
      },
      {
        prompt: 'Kelimeler için iyi bir yer mi?',
        labels: ['İyi', 'Kötü'],
        items: [
          'Kâğıtta, güvenli bir yerde',
          'Ekran görüntüsü olarak',
          'Kendine attığın bir e-postada',
          'Başka bir yerde ikinci kopya',
          'Bir arkadaşla sohbette',
        ],
        explain:
          'İnternette duran her şeyi başkaları bulabilir. Kâğıt hacklenmez ama yanabilir, o yüzden iki kopya yap.',
      },
      {
        prompt:
          '“Destek ekibi” yazıyor: “Hesabını düzeltmek için 12 kelimen gerekiyor.” Ne yaparsın?',
        options: [
          'Hiçbir şey göndermez, engellersin',
          'Yalnızca ilk altı kelimeyi gönderirsin',
          'Önce adını sorarsın',
          'Gönderirsin, destek bilmek zorunda',
        ],
        explain: 'Gerçek destek onları asla istemez. Hiç kimsenin geçerli bir sebebi olamaz.',
      },
      {
        prompt: 'Kelimelerini sahte bir siteye yazdın. İlk ne yaparsın?',
        options: [
          'Hemen yeni bir cüzdan açar, her şeyi oraya taşırsın',
          'Uygulamanın parolasını değiştirirsin',
          'Tarayıcı geçmişini silersin',
          'Bekleyip görürsün',
        ],
        explain: 'Kelimeler değiştirilemez. Yeni cüzdanın kelimeleri yenidir ve hız önemlidir.',
      },
      {
        prompt: 'Uygulamanın parolasıyla kelimeler arasındaki fark ne?',
        options: [
          'Parola bu cihazdaki uygulamayı, kelimeler cüzdanı her yerde açar',
          'Fark yok',
          'Parola daha önemlidir',
          'Kelimeler yalnızca ilk gün içindir',
        ],
        explain: 'Kelimelerle yeni parola belirleyebilirsin. Tersi olmaz.',
      },
    ],
  },
  505: {
    title: 'Bir şey gönder',
    summary: 'İşlem, imzalı bir talimattır. Ücreti vardır ve geri alma düğmesi yoktur.',
    steps: [
      {
        heading: 'İşlem nedir?',
        body: [
          'İşlem, ağa neyi değiştireceğini söyler: benden Ben’e 30. Sen imzalarsın, ağ denetler ve yazar.',
          'Ağdaki bilgisayarlar senin için çalışır, bu yüzden küçük bir ücret vardır. Ücret, ağın çöple doldurulmasını da önler.',
        ],
        art: String.raw`
 +------------------------+
 |  kimden   sen          |
 |  kime     Ben          |
 |  tutar    30           |
 |  ücret    1            |
 |  imza     «9f3c21a7»     |
 +------------------------+
            |
            v
            ağ`,
      },
      {
        learn: [
          {
            heading: 'Birkaç coin gönder',
            body: ['Yine oyun parası. 100 ile başlıyorsun, her işlem 1 tutuyor.'],
            tasks: [
              { todo: 'Ben’e 30 gönder.', why: 'Hesabından 31 çıktı: 30’u Ben’e, 1’i ağa.' },
              {
                todo: 'Elindekinden fazlasını göndermeyi dene.',
                why: 'Ağ hesabı yapar ve reddeder. Kimse olmayan parayı harcayamaz.',
              },
            ],
          },
        ],
        prompt: '100’ün var ve 100 göndermek istiyorsun. Neden olmuyor?',
        options: [
          'Ücret için bir şey kalmıyor',
          'Yuvarlak sayılar yasak',
          'En az 101 göndermen gerekir',
          'Önce Ben’in onayı gerekir',
        ],
        explain:
          'Ücret için hep biraz ayır. Midnight’ta ücret DUST ile ödenir, onun ayrı bir dersi var.',
      },
      {
        learn: [
          {
            heading: 'Var olmayan düğme',
            body: ['Sohbette biri diyor ki: “Ben’in adresi değişti, bunu kullan.”'],
            tasks: [
              {
                todo: 'Sohbetten gelen adrese bir şey gönder.',
                why: 'Ağ, imzaladığın şeyi yaptı. Bunun Ben olmadığını bilemez.',
              },
              {
                todo: 'Geri al.',
                why: 'Mümkün değil. Bir adres değiştiyse önce o kişiye başka bir yoldan sor.',
              },
            ],
          },
        ],
        prompt: 'Yanlış adrese coin gönderdin. Kim geri getirebilir?',
        options: [
          'Yalnızca o adresin sahibi, o da isterse',
          'Ağın destek ekibi',
          'Cüzdan uygulaman',
          'Sen, 24 saat içinde',
        ],
        explain: 'Arayabileceğin bir yer yok. Bu yüzden imzalamadan önce iki kez bak.',
      },
      {
        prompt: 'Büyük bir tutar güvenle nasıl gönderilir?',
        lines: [
          'Adresi elle yazma, kopyala',
          'İlk ve son karakterleri karşılaştır',
          'Önce çok küçük bir tutar gönder',
          'Ulaştı mı diye sor',
          'Kalanını gönder',
        ],
        explain: 'Deneme, fazladan bir ücrete mal olur. Bu ucuzdur.',
      },
      {
        prompt: 'Cüzdanında “beklemede” yazıyor. Bu ne demek?',
        options: [
          'Gönderildi ama henüz bir bloğa girmedi',
          'Reddedildi',
          'Coinler kayboldu',
          'Yeniden imzalaman gerek',
        ],
        explain: 'Biraz bekle. Aceleyle yeniden gönderirsen iki kez ödeyebilirsin.',
      },
      {
        prompt: 'Kim karar verir?',
        labels: ['Sen', 'Ağ'],
        items: [
          'Coinlerin kime gideceğine',
          'Yeterli coinin olup olmadığına',
          'İmzalayıp imzalamamaya',
          'İmzanın uyup uymadığına',
        ],
        explain: 'Ağ kuralları denetler. İyi bir fikir olup olmadığı sana kalmış.',
      },
    ],
  },
  506: {
    title: 'Coin, token ve NFT',
    summary: 'Zincirin kendi coini vardır. Geri kalan her şeyi üstündeki programlar üretir.',
    steps: [
      {
        heading: 'Sürekli duyduğun üç kelime',
        body: [
          'Coin, zincirin kendisine aittir. Token’ı ise zincirde çalışan bir program üretir ve bunu herkes yapabilir.',
          'NFT, yalnızca bir tane olan bir token’dır. Cuma gününün 12 numaralı koltuğu gibi.',
        ],
        art: String.raw`
 «COIN»    zincirin kendi parası
         Bitcoin’de BTC
         Midnight’ta NIGHT

 «TOKEN»   bir programın ürettiği
         100 sinema puanı

 «NFT»     yalnızca bir tane var
         cuma, koltuk 12`,
      },
      {
        prompt: 'Hangisi?',
        labels: ['Coin', 'Token', 'NFT'],
        items: [
          'Bitcoin’deki BTC',
          'Bir kafenin blokzincirde dağıttığı puanlar',
          '12 numaralı koltuğun tek bileti',
          'Midnight’taki NIGHT',
        ],
        explain: 'Zincirin parçası mı, çoktan biri mi, tek mi? Sorman gereken bu kadar.',
      },
      {
        prompt: 'Biri bir token üretip adını NIGHT koyuyor. Bu mümkün mü?',
        options: [
          'Evet. Ad bir şey kanıtlamaz, nereden geldiğine bak',
          'Hayır, adlar korunur',
          'Yalnızca ağın izniyle',
          'Evet, değeri de aynı olur',
        ],
        explain:
          'Token’ın kimliğini projenin resmi sitesinden kontrol et. Sahteler adı ve logoyu ödünç alır.',
      },
      {
        prompt: 'Stablecoin ne yapmaya çalışır?',
        options: [
          'Başka bir şeyin, örneğin bir doların fiyatında kalmaya',
          'Her yıl ikiye katlanmaya',
          'Sahibini gizlemeye',
          'Her zincirde ücret ödemeye',
        ],
        explain:
          'Çalışır. Daha önce fiyatını tutamayanlar oldu, bu yüzden arkasında ne olduğunu sor.',
      },
      {
        learn: [
          {
            heading: 'Güvenmeden takas',
            body: ['Ana 10 MOON veriyor ve karşılığında 4 SUN istiyor. Sen Ben’sin.'],
            tasks: [
              {
                todo: 'Teklifleri olduğu gibi birleştir.',
                why: 'Hesap tutmuyor. Kimse bir şey kaybetmedi, takas yalnızca olmadı.',
              },
              {
                todo: 'Ben’in teklifini denk gelene kadar değiştir.',
                why: 'İki taraf tek adımda yer değiştirdi. Kimsenin ilk olması gerekmedi.',
              },
            ],
          },
        ],
        prompt:
          'MOON’unu Ben’in SUN’ıyla değiştirmek istiyorsun. İkiniz de ilk olmak istemiyorsunuz. Ne işe yarar?',
        options: [
          'İki tarafın birlikte taşındığı ya da hiç taşınmadığı tek bir işlem',
          'Her seferinde yarısını göndermek',
          'Takipçisi çok olana güvenmek',
          'Hafta sonunu beklemek',
        ],
        explain: 'Buna atomik takas denir. 23:00’teki dersin konusu.',
      },
      {
        prompt:
          'Cüzdanında hiç duymadığın bir token belirdi, yanında bir bağlantı var. Ne yaparsın?',
        options: [
          'Dokunmaz, bağlantıyı açmazsın',
          'Ödülünü almak için bağlantıyı açarsın',
          'Hemen geri gönderirsin',
          'Açmak için kelimelerini yazarsın',
        ],
        explain: 'Herkes sana her şeyi gönderebilir. Hediye yemdir, bağlantı ise olta.',
      },
    ],
  },
  507: {
    title: 'Akıllı sözleşme nedir?',
    summary: 'Zincirde duran ve kim isterse istesin kurallarına uyan bir program.',
    steps: [
      {
        heading: 'İçecek otomatı',
        body: [
          'Parayı at, düğmeye bas, içeceğini al. Satıcı yok, pazarlık yok: makine ne için yapıldıysa onu yapar.',
          'Akıllı sözleşme, blokzincirdeki böyle bir makinedir. Kuralları koddur, herkes okuyabilir ve uyulmasını ağ sağlar.',
        ],
        art: String.raw`
 +----------------------+
 |  BİLET OTOMATI       |
 |                      |
 |  kural 1  2 koltuk   |
 |  kural 2  iade yok   |
 |                      |
 |  «[ SATIN AL ]»        |
 +----------------------+
   ağdaki her bilgisayarda
   çalışır`,
      },
      {
        learn: [
          {
            heading: 'Gerçeğini kullan',
            body: [
              'Bu, tarayıcında çalışan gerçek bir Midnight sözleşmesi. İki koltuk satıyor. capacity sınır, sold ise sayaç.',
            ],
            tasks: [
              {
                todo: 'Ana olarak bir bilet al, sonra Ben olarak.',
                why: 'sold iki kez arttı. Bunu bir insan değil, sözleşme yaptı.',
              },
              {
                todo: 'Şimdi Cem olarak dene.',
                why: '“Sold out”, yani tükendi. İstediğin kadar bas, kural değişmez.',
              },
            ],
          },
        ],
        prompt:
          'İki koltuk da satıldı. Cem, üçüncüsü için organizatöre para teklif ediyor. Sözleşme ne yapar?',
        options: [
          'Reddeder. İstisna tanımaz',
          'Organizatöre sorar',
          'Bir koltuk ekler',
          'Eski biletlerden birini yeniden satar',
        ],
        explain: 'Asıl mesele bu: kimse organizatöre güvenmek zorunda değil, koda bakması yeter.',
      },
      {
        prompt: 'Akıllı sözleşme, avukatta imzaladığın bir şey mi?',
        options: [
          'Hayır. Bir program, adı yalnızca talihsiz',
          'Evet, yalnızca daha kısası',
          'Evet, ama İngilizcesi',
          'Yalnızca basılırsa',
        ],
        explain: 'Akıllı da değildir: hatalı bile olsa ne yazıyorsa onu yapar.',
      },
      {
        prompt: 'Sözleşme bunu kendisi bilebilir mi?',
        labels: ['Evet', 'Birinin söylemesi gerekir'],
        items: [
          'Kaç bilet satıldığı',
          'Etkinlik yerinde yağmur yağıp yağmadığı',
          'Kilidi kimin açabileceği',
          'Kargonun ulaşıp ulaşmadığı',
        ],
        explain: 'Yalnızca zincirde olanı görür. Başka her şey için birine inanması gerekir.',
      },
      {
        prompt: 'Bir sözleşmenin kodunda hata var. Ne olur?',
        options: [
          'Hata ne diyorsa tam olarak onu yapar',
          'Ağ onu düzeltir',
          'Kendiliğinden durur',
          'Hiçbir şey, hata imkânsızdır',
        ],
        explain:
          'Üstelik çoğu zaman sonradan değiştirilemez. Bu kadar test ve inceleme bu yüzden yapılır.',
      },
      {
        learn: [
          {
            heading: 'İçine bakalım',
            body: [
              'Bunu henüz yazabilmen gerekmiyor. Kafandaki kurala ne kadar yakın olduğuna bak yeter.',
            ],
            notes: [
              'Düğme.',
              'Kural: ancak satılan, koltuk sayısından azsa devam et.',
              'Değilse duyacağın mesaj.',
              'Değişiklik.',
            ],
          },
        ],
        prompt: 'Bu satır ne yapar?',
        options: [
          'Bilet sayısını bir artırır',
          'Bir bileti siler',
          'E-posta gönderir',
          'Sözleşmeyi kapatır',
        ],
        explain: 'Az önce Midnight’ın sözleşme dili Compact’ten ilk satırını okudun.',
      },
    ],
  },
  508: {
    title: 'Neden Midnight?',
    summary:
      'Çoğu zincir her şeyi gösterir. Midnight’ta bir şeyi kanıtlar, gerisini kendine saklarsın.',
    steps: [
      {
        heading: 'Herkesin okuduğu liste',
        body: [
          'Defterin kopyası herkeste, yani herkes okuyabilir. Adresini bilen, neyin olduğunu ve kime ödediğini görür.',
          'Midnight, başkasını ilgilendirmeyen şeyler için bir blokzincir. Verini görmeden kurala uyulduğunu denetler.',
        ],
        art: String.raw`
 ÇOĞU ZİNCİR
   Ana > eczane      45
   Ana > ev sahibi  900
   herkes okuyor

 MIDNIGHT
   ########  «kurala uyuldu»
   ########  «kurala uyuldu»`,
      },
      {
        learn: [
          {
            heading: 'Kapıda',
            body: [
              'Kapıdakinin ne göreceğine sen karar veriyorsun. Başta her şey açık, kimlik kartında olduğu gibi.',
            ],
            tasks: [
              {
                todo: 'Kapıya böyle git.',
                why: 'İçeridesin. Kapıdaki artık adını ve nerede oturduğunu da biliyor.',
              },
              {
                todo: 'İçeri gir ve olabildiğince az şey göster.',
                why: 'Yalnızca bir kanıt. Midnight’ın arkasındaki fikir bu.',
              },
            ],
          },
        ],
        prompt:
          'Kapıdakinin yalnızca 18’den büyük olduğunu bilmesi gerekiyor. En iyisi neyi göstermek?',
        options: [
          'Yalnızca “evet” diyen bir kanıt',
          'Kimliğinin önü ve arkası',
          'Doğum tarihin',
          'Bir selfie',
        ],
        explain: 'Buna sıfır bilgi kanıtı denir: ikna eder, başka hiçbir şeyi ele vermez.',
      },
      {
        learn: [
          {
            heading: 'Gerçek bir sözleşmeye sor',
            body: [
              'Ana’nın bakiyesi Ana’nın cihazında kalır. Sen yalnızca n’den büyük mü diye sorabilirsin.',
            ],
            tasks: [
              { todo: 'n = 20 ile sor.', why: '“evet” geldi, bakiye hâlâ ###### arkasında.' },
            ],
          },
        ],
        prompt: 'Bir uygulama soruyor: “Ana’nın bakiyesi 20’den fazla mı?” Midnight’ta ne öğrenir?',
        options: [
          'Yalnızca evet ya da hayır',
          'Tam bakiyeyi',
          'Ana’nın bütün ödemelerini',
          'Hiçbir şey',
        ],
        explain:
          'Uygulamanın sözleşmesi öyle yazıldıysa. Neyin dışarı çıkacağına geliştirici karar verir.',
      },
      {
        prompt: 'Herkes neyi görmeli?',
        labels: ['Herkes görebilir', 'Gizli kalsa iyi'],
        items: ['Bir sözleşmenin kuralları', 'Maaşın', 'Kaç oy verildiği', 'Kime oy verdiğin'],
        explain: 'Midnight her şeyi gizlemez. Satır satır seçmene izin verir.',
      },
      {
        prompt: 'Midnight’ta NIGHT ve DUST var. Fark ne?',
        options: [
          'NIGHT’ı elinde tutarsın, o da ücretleri ödeyen DUST’ı üretir',
          'DUST, eskimiş NIGHT’tır',
          'NIGHT yalnızca geceleri çalışır',
          'Aynı şeyin iki adıdır',
        ],
        explain: 'Kendi kendine dolan bir pil gibi. Devamı 22:00’de.',
      },
      {
        prompt: 'Artık temelleri biliyorsun. En iyi sonraki adım ne?',
        options: [
          'Öğrenmeye devam etmek ve test ağında bedava token’larla denemek',
          'Bütün birikimini yatırmak',
          'Kelimelerini bir öğretmene göndermek',
          'Sana yazan herkese güvenmek',
        ],
        explain: 'Test ağında hatalar bedavadır. Nasıl yapıldığı “Şafakta” bölümünde.',
      },
    ],
  },
};
