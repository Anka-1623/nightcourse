import type { LessonText } from '../translate';

export const basics: Record<number, LessonText> = {
  501: {
    title: 'Kripto nedir?',
    summary:
      'Kripto, kimsenin tek başına sahibi olmadığı ortak bir listedir. Para da başka şeyler de bu listede kayıtlıdır.',
    steps: [
      {
        learn: [
          {
            heading: 'Neden buradan başlıyoruz?',
            body: [
              'Kartla ödeme yaptığında, adının yanındaki sayıyı doğru tutsun diye bir bankaya güvenirsin. Bu çoğu zaman sorunsuz işler. Ama banka bir ödemeyi engelleyebilir, hata yapabilir ya da kapanabilir. Üstelik dünyada herkes banka hesabı açamıyor.',
              'Bu yüzden insanlar şunu sordu: Böyle bir listeyi, başında tek bir şirket olmadan hep birlikte tutabilir miyiz? Kripto, bu soruya verilen cevaplardan biri.',
              'Bu derste bir coin’in olduğunda aslında neye sahip olduğunu ve nelerin ters gidebileceğini göreceksin. Tek kuruş yatırmadan önce ikisini de bilmen gerekir.',
            ],
          },
        ],
        heading: 'Para zaten bir listeden ibaret',
        body: [
          'Bankadaki paran bir çekmecede durmuyor. O, bankanın tuttuğu listede adının yanında yazan bir sayı. Bu listeye ne yazılacağına da yalnızca banka karar veriyor.',
          'Kripto da böyle bir liste. Farkı şu: Listeyi tek bir kurum değil, dünyanın dört bir yanındaki binlerce bilgisayar birlikte tutuyor ve hiçbiri tek başına söz sahibi değil.',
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
        prompt: 'Bir coin’in olduğunu düşün. Aslında neye sahipsin?',
        options: [
          'Ortak listede, yalnızca senin başkasına aktarabileceğin bir kayda',
          'Telefonundaki bir dosyaya',
          'Kasada duran metal bir paraya',
          'Bankanın verdiği bir söze',
        ],
        explain:
          'Coin hiçbir zaman listeden çıkıp sana gelmez. Senin elindeki şey, o kaydı başkasına aktarma hakkıdır.',
      },
      {
        learn: [
          {
            heading: 'Oyun parasıyla dene',
            body: [
              '100 liralık oyun paran ve uydurma bir coin var. Coin aldıktan sonra paranın değeri her gün nasıl değişiyor, izle.',
            ],
            tasks: [
              {
                todo: 'Bütün paranla coin al.',
                why: 'Artık paran yok, coin’in var. Ne kadar zengin olduğunu bundan sonra coin’in fiyatı belirleyecek.',
              },
              {
                todo: 'Ertesi güne geç.',
                why: 'Fiyat yükseldi! Birçok kişi tam da bu anda heyecanlanıp daha fazla alır.',
              },
              {
                todo: 'Bir gün daha ilerle.',
                why: 'Şimdi başladığından daha az paran var. Bu düşüş tek bir günde olabilir. Bu yüzden ihtiyacın olan parayı asla kriptoya yatırma.',
              },
            ],
          },
        ],
        prompt:
          'Coin’lerin pazartesi günü 100 lira ediyordu, perşembe günü 60 lira ediyor. Ne oldu?',
        options: [
          'İnsanlar bu coin’e artık daha az para ödüyor',
          'Biri coin’lerinin 40 tanesini aldı',
          'Ağ senden ücret kesti',
          'Cüzdanın bozuldu',
        ],
        explain:
          'Coin’lerinin sayısı değişmedi. Fiyat, insanların o anda ödemeye razı olduğu tutardır ve bunu kimse garanti etmez.',
      },
      {
        prompt: 'Bu cümleler doğru mu, yanlış mı?',
        labels: ['Doğru', 'Yanlış'],
        items: [
          'Bir coin’in kaç para edeceğini kimse garanti etmez',
          'Coin alabilmek için banka hesabın olması şarttır',
          'Bir coin’in tamamına değil, küçük bir parçasına da sahip olabilirsin',
          'Anahtarını kaybedersen destek ekibi sana yenisini verir',
        ],
        explain:
          'Ortada bir şirket olmadığı için hesabını geri açacak bir destek ekibi de yok. Patronun olmamasının bedeli budur.',
      },
      {
        prompt: 'Biri sana “Bana 1 coin gönder, sana 2 coin geri göndereyim” diye yazdı. Bu nedir?',
        options: [
          'Her zaman dolandırıcılıktır',
          'Yeni kullanıcılara yapılan bir indirimdir',
          'Madencilik böyle çalışır',
          'Yazan kişi ünlüyse güvenilirdir',
        ],
        explain:
          'Kimse paranı ikiye katlamaz. Dolandırıcılar inandırıcı görünmek için sık sık ünlülerin adını ve fotoğrafını kullanır.',
      },
      {
        prompt: 'Kripto, para göndermek dışında ne işe yarar?',
        options: [
          'Kimsenin gizlice değiştiremeyeceği kayıtlar tutmaya ve programlar çalıştırmaya',
          'İnternetini hızlandırmaya',
          'Silinen fotoğrafları geri getirmeye',
          'Hiçbir işe yaramaz',
        ],
        explain: 'Biletler, oylamalar, üyelikler… Bu kursta en çok bunlarla uğraşacağız.',
      },
    ],
  },
  502: {
    title: 'Blokzincir nedir?',
    summary:
      'Blokzincir, herkeste kopyası olan bir defterdir. Her sayfa bir önceki sayfaya bağlı olduğu için eskiler gizlice değiştirilemez.',
    steps: [
      {
        learn: [
          {
            heading: 'Sorun şu: Kimin kopyası doğru?',
            body: [
              'Önceki derste aynı listeyi birçok bilgisayarın birlikte tuttuğunu gördün. Ama burada bir soru doğuyor: Liste herkeste varsa, birinin eski bir satırı kendi lehine değiştirmesini ne engelliyor?',
              'Patrona gidip “hangi kopya doğru?” diye soramazsın, çünkü patron yok. Demek ki listenin, üzerinde oynandığını kendisinin belli etmesi gerekiyor.',
              'Blokzincir tam olarak bunun için tasarlandı. Birazdan sen de hile yapmayı deneyecek ve nerede yakalandığını göreceksin.',
            ],
          },
        ],
        heading: 'Herkeste kopyası olan bir defter',
        body: [
          'Bir köy düşün: Kimin kime ne verdiği bir deftere yazılıyor. Defterin bir kopyası herkeste var ve yeni bir sayfa ancak kurallara uyuyorsa kabul ediliyor.',
          'Blokzincirde bu sayfalara blok denir. Her blok kendinden öncekine bağlanır, böylece bloklardan bir zincir oluşur.',
        ],
        art: String.raw`
 [sayfa 1]-[sayfa 2]-[«sayfa 3»]
     ^         ^
     |         |
     +- hash --+

 Ana’nın kopyası   aynı
 Ben’in kopyası    aynı
 Cem’in kopyası    aynı`,
      },
      {
        learn: [
          {
            heading: 'Bir metnin parmak izi',
            body: [
              'Hash (özet), ne yazarsan yaz onu 64 karakterlik bir koda çeviren hesaplamadır. Aşağıda kendin dene. Bu bir taklit değil, blokzincirlerde de kullanılan SHA-256 hesabının ta kendisi.',
            ],
            tasks: [
              {
                todo: 'Metnin tek bir harfini değiştir.',
                why: 'Tek harf değişti ama kodun tamamı bambaşka oldu. Bu sayede en küçük değişiklik bile hemen fark edilir.',
              },
              {
                todo: 'Şimdi yeniden Hello yaz.',
                why: 'Baştaki kodun aynısı geri geldi. Aynı metin her zaman aynı parmak izini verir.',
              },
            ],
          },
        ],
        prompt: 'Bir bloğu kendinden öncekine bağlayan nedir?',
        options: [
          'Önceki bloğun parmak izi',
          'Bloğun üzerindeki tarih',
          'Bir şirketin imzası',
          'Hiçbir şey, bloklar yalnızca sıraya dizilir',
        ],
        explain:
          'Bu parmak izine hash denir. Her blok, öncekinin hash’ini içinde taşır. Eski bir blok değişirse hash’i de değişir ve sonraki bloktaki kayıtla uyuşmaz.',
      },
      {
        learn: [
          {
            heading: 'Hile yapmayı dene',
            body: [
              'Zincirin sendeki kopyasında üç blok var. İlk blokta kendine daha çok para yazmayı dene.',
            ],
            tasks: [
              {
                todo: '1. bloktaki tutarı değiştir.',
                why: '1. bloğun hash’i değişti ama 2. blokta hâlâ eski hash yazıyor. İkisi uyuşmadığı için zincir koptu.',
              },
              {
                todo: 'Bütün bloklar yeniden uyuşana kadar bağlantıları onar.',
                why: 'Kopyan kendi içinde tutarlı oldu ama son hash’i artık herkesinkinden farklı. Yani hile yaptığın hemen görülüyor.',
              },
            ],
          },
        ],
        prompt:
          'Kendi kopyandaki eski bir ödemeyi değiştirdin. Ağdaki diğer bilgisayarlar ne yapar?',
        options: [
          'Seninki onlarınkiyle uyuşmadığı için kendi kopyalarını kullanmaya devam ederler',
          'Senin değişikliğini kendi kopyalarına geçirirler',
          'Bütün ağ durur',
          'Sana ödeme yapmaları gerekir',
        ],
        explain: 'Kendi defterine istediğini yazabilirsin ama kimse ona inanmak zorunda değil.',
      },
      {
        prompt: 'Blokzincirin patronu kim?',
        options: [
          'Tek bir patronu yok, kurallara uyulup uyulmadığını herkes kontrol eder',
          'Onu icat eden kişi',
          'En zengin kullanıcı',
          'En büyük ülkenin hükümeti',
        ],
        explain:
          'Yine de her zincir aynı değildir: Bazılarında blokları çok sayıda kişi üretir, bazılarında yalnızca birkaç kişi. Bir zincirle tanışırken bunu sormakta fayda var.',
      },
      {
        prompt: 'Bir ödeme zincire hangi sırayla girer?',
        lines: [
          'Ödemeyi imzalarsın',
          'Ağdaki bilgisayarlar onu kontrol eder',
          'Ödeme bir bloğa yazılır',
          'O bloğun ardından yeni bloklar eklenir',
        ],
        explain:
          'Bir bloğun ardından ne kadar çok blok eklenirse onu değiştirmek o kadar zorlaşır.',
      },
      {
        prompt: 'Bu iş için blokzincir gerekir mi?',
        labels: ['Evet, uygun', 'Hayır, gerekmez'],
        items: [
          'Birbirine güvenmeyen dükkânların ortak bir liste tutması',
          'Kimseye göstermediğin günlüğün',
          'İki kez satılmaması gereken biletler',
          'Bu akşamın alışveriş listesi',
        ],
        explain:
          'Blokzincir, birbirine güvenmeyen insanların aynı bilgide anlaşması gerektiğinde işe yarar. Bunun dışında basit bir liste daha iyidir.',
      },
    ],
  },
  503: {
    title: 'Cüzdan nedir?',
    summary:
      'Cüzdanın içinde coin değil, anahtar vardır. Anahtar kimdeyse coin’leri o gönderebilir.',
    steps: [
      {
        learn: [
          {
            heading: 'Ağ, sen olduğunu nereden biliyor?',
            body: [
              'Bankada kimliğini gösterir ya da parolanla giriş yaparsın, takılırsan bir çalışan yardım eder. Blokzincirde ise ne gişe var ne de çalışan. Ağ senin adını bile bilmez.',
              'Yine de coin’lerini yalnızca sen harcayabilmelisin. Bu yüzden ağ, sahibini başka bir yoldan tanır: Doğru anahtarla imza atabilen kişi, o coin’lerin sahibidir.',
              'Coin’lerini kaybedenlerin çoğu, neyi gizli tutması gerektiğini bilmediği için kaybeder. Bu yüzden bir şey göndermeden önce bu dersi görüyoruz.',
            ],
          },
        ],
        heading: 'Cüzdandan çok bir anahtarlık',
        body: [
          '“Cüzdan” adı biraz yanıltıcı, çünkü coin’lerin onun içinde değil, zincirde kayıtlı. Cüzdan uygulaması yalnızca o coin’leri göndermeni sağlayan anahtarı saklar.',
          'Cüzdan sana bir de adres verir. Birinin sana coin göndermesini istediğinde ona bu adresi verirsin. Yani adres, IBAN’a benzer.',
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
        prompt: 'Hangisini başkalarına gösterebilirsin, hangisini saklamalısın?',
        labels: ['Gösterebilirsin', 'Saklamalısın'],
        items: ['Adresin', 'Gizli anahtarın', 'Kurtarma kelimelerin', 'Bir işlemin numarası'],
        explain:
          'Gizli anahtarını ya da kurtarma kelimelerini gören biri, coin’lerinin hepsini alabilir.',
      },
      {
        learn: [
          {
            heading: 'Bir mesaj imzala',
            body: [
              'Tarayıcın bu alıştırma için az önce gerçek bir anahtar üretti. Onunla aşağıdaki mesajı imzala.',
            ],
            tasks: [
              {
                todo: 'Mesajı imzala.',
                why: 'İmzanın bu mesaja ait olduğunu herkes kontrol edebilir. Anahtarını ise kimse görmedi.',
              },
              {
                todo: 'Şimdi hile yapmayı dene: Mesajdaki tutarı değiştir.',
                why: 'İmza artık uymuyor, çünkü yalnızca ilk metin için atılmıştı. Yani imzaladığın bir ödemeyi başkası sonradan değiştiremez.',
              },
            ],
          },
        ],
        prompt: 'Cüzdanın bir ödemeyi imzaladı. Bu imza neyi kanıtlar?',
        options: [
          'Anahtarın sahibinin tam olarak bu ödemeyi onayladığını',
          '18 yaşından büyük olduğunu',
          'Adını ve ev adresini',
          'Parayı alacak kişinin dürüst olduğunu',
        ],
        explain:
          'Anahtarın hiçbir zaman bir yere gönderilmez. İmza, anahtarın sende olduğunu onu göstermeden kanıtlar.',
      },
      {
        prompt: 'Cüzdan uygulamasını telefonundan sildin. Coin’lerin nerede?',
        options: [
          'Hâlâ zincirde. Kurtarma kelimelerinle onlara yeniden ulaşabilirsin',
          'Uygulamayla birlikte silindi',
          'Onları sana gönderen kişiye geri döndü',
          'Uygulamayı yapan şirkette',
        ],
        explain:
          'Uygulama yalnızca bir araçtır, silip yeniden kurabilirsin. Asıl önemli olan kurtarma kelimeleri. Sonraki ders onlar hakkında.',
      },
      {
        prompt:
          'Coin’lerin bir borsada duruyor ve sana hiç anahtar verilmedi. Bu coin’leri kim gönderebilir?',
        options: [
          'Borsa. Ona, bankana güvendiğin gibi güvenmen gerekir',
          'Yalnızca sen',
          'Hiç kimse',
          'Adresini bilen herkes',
        ],
        explain:
          'Bu da bir tercih olabilir ama coin’ler gerçekten senin elinde sayılmaz. Borsa kapanırsa paranı geri almak için beklemek zorunda kalırsın.',
      },
      {
        prompt: 'Bir site cüzdanına bağlanmak istiyor. Kabul edersen ne elde eder?',
        options: [
          'Adresini görür ve sana onay istekleri gönderebilir',
          'Gizli anahtarını alır',
          'Bütün coin’lerini alır',
          'Kurtarma kelimelerini alır',
        ],
        explain:
          'Site, her ödeme için ayrıca onayını almak zorundadır. Onaylamadan önce cüzdanın gösterdiği bilgileri mutlaka oku.',
      },
    ],
  },
  504: {
    title: 'Her şeyi açan kelimeler',
    summary:
      'Kurtarma kelimeleri kimdeyse cüzdan onundur. Onları internete koyma, kimseyle paylaşma ve güvenli bir yerde sakla.',
    steps: [
      {
        learn: [
          {
            heading: 'Telefonunu kaybedersen ne olur?',
            body: [
              'Banka parolanı unutursan yenisini alırsın. Kendi cüzdanında ise bunu senin için kimse yapamaz, çünkü anahtarın senden başka kimsede yok. Bu hem iyi bir koruma hem de bir risk.',
              'Demek ki bir yedeğe ihtiyacın var: Hiçbir şirkete, hatta hiçbir cihaza bağlı olmadan kendi başına saklayabileceğin bir yedek. Kurtarma kelimeleri işte bu yedektir.',
              'Dolandırıcıların en çok peşinde olduğu şey de aynı sebeple bu kelimelerdir. Bu derste onları nasıl kullanacağını ve nasıl koruyacağını öğreneceksin.',
            ],
          },
        ],
        heading: 'Kâğıda yazabileceğin bir anahtar',
        body: [
          'Gizli anahtar çok uzun bir sayıdır, elle hatasız yazmak neredeyse imkânsızdır. Bu yüzden cüzdanın onu 12 ya da 24 basit kelimeye çevirir.',
          'Bu kelimeleri bilen herkes, dünyanın neresinde ve hangi cihazda olursa olsun cüzdanını açabilir.',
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
            heading: 'Telefonunu kaybetmişsin gibi dene',
            body: [
              'Burada altı kelimelik bir deneme cüzdanı oluşturacaksın. Bu cüzdana gerçek para konamaz. Gerçek kurtarma kelimelerini ise hiçbir siteye yazma, buraya da yazma.',
            ],
            tasks: [
              {
                todo: 'Bir cüzdan oluştur.',
                why: 'Altı kelimen ve bu kelimelerden hesaplanan bir adresin oldu.',
              },
              {
                todo: 'Kelimelerden birini bilerek yanlış yaz.',
                why: 'Karşına başka bir adres, yani boş bir cüzdan çıktı. Bu yüzden kelimeleri doğru ve sırasıyla not etmen çok önemli.',
              },
              {
                todo: 'Şimdi yeni telefona doğru kelimeleri gir.',
                why: 'Eski adresin geri geldi. Bunun için kimseden yardım istemen gerekmedi.',
              },
            ],
          },
        ],
        prompt: 'Telefonun denize düştü ama kelimelerin kâğıtta yazılı. Ne yaparsın?',
        options: [
          'Yeni telefona cüzdanı kurup kelimeleri girerim',
          'Yapacak bir şey yok, coin’ler kayboldu',
          'Ağdan yeni bir anahtar isterim',
          'Birinin telefonu bulmasını beklerim',
        ],
        explain: 'Aynı kelimeler aynı anahtarı, aynı anahtar da aynı cüzdanı verir.',
      },
      {
        prompt: 'Kelimeleri burada saklamak iyi bir fikir mi?',
        labels: ['İyi fikir', 'Kötü fikir'],
        items: [
          'Güvenli bir yerdeki kâğıtta',
          'Telefondaki bir ekran görüntüsünde',
          'Kendine attığın bir e-postada',
          'Başka bir yerde duran ikinci bir kâğıtta',
          'Bir arkadaşınla yazışmanda',
        ],
        explain:
          'İnternete giren her şey başkasının eline geçebilir. Kâğıt hacklenemez ama yanabilir ya da kaybolabilir, bu yüzden iki kopya hazırla.',
      },
      {
        prompt:
          '“Destek ekibi” sana yazdı: “Hesabını düzeltmek için 12 kelimen gerekiyor.” Ne yaparsın?',
        options: [
          'Hiçbir şey göndermem, yazan kişiyi engellerim',
          'Yalnızca ilk altı kelimeyi gönderirim',
          'Önce adını sorarım',
          'Gönderirim, destek ekibinin bilmesi gerekir',
        ],
        explain:
          'Gerçek destek ekipleri kurtarma kelimelerini asla istemez. Bu kelimeleri istemek için kimsenin geçerli bir sebebi olamaz.',
      },
      {
        prompt: 'Kelimelerini yanlışlıkla sahte bir siteye yazdın. İlk iş ne yaparsın?',
        options: [
          'Hemen yeni bir cüzdan açıp her şeyi oraya aktarırım',
          'Uygulamanın parolasını değiştiririm',
          'Tarayıcı geçmişini silerim',
          'Bekler, ne olacağına bakarım',
        ],
        explain:
          'Bir cüzdanın kelimeleri değiştirilemez, ama yeni cüzdanın kelimeleri de yeni olur. Hızlı davran, çünkü kelimelerini alan kişi de acele ediyordur.',
      },
      {
        prompt: 'Uygulamanın parolasıyla kurtarma kelimeleri arasında ne fark var?',
        options: [
          'Parola yalnızca bu cihazdaki uygulamayı açar, kelimeler ise cüzdanı her cihazda açar',
          'Hiçbir fark yok',
          'Parola daha önemlidir',
          'Kelimeler yalnızca ilk gün gerekir',
        ],
        explain:
          'Kelimelerin varsa yeni bir parola belirleyebilirsin. Ama yalnızca parolan varsa kelimeleri geri getiremezsin.',
      },
    ],
  },
  505: {
    title: 'Coin gönder',
    summary: 'İşlem, imzaladığın bir talimattır. Küçük bir ücreti vardır ve geri alınamaz.',
    steps: [
      {
        learn: [
          {
            heading: 'Neden önce oyun parasıyla deniyoruz?',
            body: [
              'Yanlış hesaba para gönderirsen bankayı arayabilirsin. Blokzincirde ise bir ödemeyi geri alabilecek kimse yok. Bu bilerek böyle yapıldı: Senin ödemeni geri alabilen biri olsaydı, herkesinkini geri alabilirdi.',
              'Bu yüzden dikkatli olman gereken an, imzaladıktan sonrası değil öncesidir. Burada sık yapılan hataları oyun parasıyla yapacaksın ki gerçek parayla yapmayasın.',
            ],
          },
        ],
        heading: 'İşlem nedir?',
        body: [
          'İşlem, ağa verdiğin bir talimattır: “Benim hesabımdan Ben’e 30 gönder.” Sen imzalarsın, ağ da imzayı ve bakiyeni kontrol edip değişikliği listeye yazar.',
          'Bu işi ağdaki bilgisayarlar yapar, bu yüzden küçük bir ücret ödersin. Ücretin bir faydası daha var: Kimse ağı bedavaya milyonlarca gereksiz işlemle dolduramaz.',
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
            body: ['Yine oyun parası kullanıyoruz. Hesabında 100 var ve her işlemin ücreti 1.'],
            tasks: [
              {
                todo: 'Ben’e 30 gönder.',
                why: 'Hesabından 31 eksildi: 30’u Ben’e gitti, 1’i ağın ücretiydi.',
              },
              {
                todo: 'Elindekinden fazlasını göndermeyi dene.',
                why: 'Ağ bakiyeni kontrol etti ve işlemi reddetti. Kimse sahip olmadığı parayı harcayamaz.',
              },
            ],
          },
        ],
        prompt: 'Hesabında 100 var ve 100’ün tamamını göndermek istiyorsun. Neden olmuyor?',
        options: [
          'Çünkü ücreti ödeyecek bir şey kalmıyor',
          'Çünkü yuvarlak sayılar göndermek yasak',
          'Çünkü en az 101 göndermen gerekiyor',
          'Çünkü önce Ben’in onaylaması gerekiyor',
        ],
        explain:
          'Hesabında her zaman ücretler için biraz pay bırak. Midnight’ta ücretler DUST ile ödenir, bunun için ayrı bir ders var.',
      },
      {
        learn: [
          {
            heading: 'Olmayan bir düğme: geri al',
            body: ['Bir sohbette biri şöyle yazıyor: “Ben’in adresi değişti, artık bunu kullan.”'],
            tasks: [
              {
                todo: 'Sohbette verilen adrese coin gönder.',
                why: 'Ağ, imzaladığın talimatı aynen uyguladı. Adresin gerçekten Ben’e ait olup olmadığını bilemez.',
              },
              {
                todo: 'Gönderdiğini geri almayı dene.',
                why: 'Bu mümkün değil. Biri adresinin değiştiğini söylerse, göndermeden önce o kişiyi arayıp ya da yüz yüze sorarak doğrula.',
              },
            ],
          },
        ],
        prompt: 'Yanlış bir adrese coin gönderdin. Onu sana kim geri verebilir?',
        options: [
          'Yalnızca o adresin sahibi, o da isterse',
          'Ağın destek ekibi',
          'Cüzdan uygulaman',
          'Ben, 24 saat içinde geri alabilirim',
        ],
        explain:
          'Arayıp iptal ettirebileceğin bir yer yok. Bu yüzden imzalamadan önce adresi iki kez kontrol et.',
      },
      {
        prompt: 'Büyük bir tutarı güvenle göndermek için hangi sırayı izlersin?',
        lines: [
          'Adresi elle yazmak yerine kopyala',
          'Yapıştırdığın adresin ilk ve son karakterlerini karşılaştır',
          'Önce çok küçük bir tutar gönder',
          'Karşı tarafa ulaşıp ulaşmadığını sor',
          'Tutarın kalanını gönder',
        ],
        explain:
          'Bu deneme sana yalnızca bir işlem ücretine mal olur. Hepsini yanlış adrese göndermekten çok daha ucuzdur.',
      },
      {
        prompt: 'Cüzdanında işlemin “beklemede” görünüyor. Bu ne anlama gelir?',
        options: [
          'İşlem gönderildi ama henüz bir bloğa yazılmadı',
          'İşlem reddedildi',
          'Coin’ler kayboldu',
          'Yeniden imzalaman gerekiyor',
        ],
        explain:
          'Biraz bekle. Acele edip aynı ödemeyi yeniden gönderirsen iki kez ödeme yapmış olabilirsin.',
      },
      {
        prompt: 'Buna kim karar verir?',
        labels: ['Sen', 'Ağ'],
        items: [
          'Coin’lerin kime gideceğine',
          'Bakiyenin yetip yetmediğine',
          'İşlemin imzalanıp imzalanmayacağına',
          'İmzanın geçerli olup olmadığına',
        ],
        explain:
          'Ağ yalnızca kurallara uyulup uyulmadığına bakar. Bu ödemeyi yapmanın iyi bir fikir olup olmadığına sen karar verirsin.',
      },
    ],
  },
  506: {
    title: 'Coin, token ve NFT',
    summary:
      'Her zincirin kendine ait bir coin’i vardır. Token’ları ve NFT’leri ise zincirin üzerinde çalışan programlar üretir.',
    steps: [
      {
        learn: [
          {
            heading: 'Bu adları bilmek neden önemli?',
            body: [
              'Haberlerde hepsine birden “coin” deniyor. Oysa bu kelimenin arkasında çok farklı şeyler var: bir ağın kendi parası, bir kafenin dağıttığı puanlar, tek bir koltuğun bileti…',
              'İsteyen herkes birkaç dakikada yeni bir token üretip ona dilediği adı verebilir. Bunları birbirinden ayıramazsan, taklidini gerçeği sanıp satın alabilirsin.',
              'Bu dersin sonunda, biri sana bir “coin” önerdiğinde hangi soruyu sorman gerektiğini bileceksin.',
            ],
          },
        ],
        heading: 'Sürekli duyduğun üç kelime',
        body: [
          'Coin, zincirin kendi parasıdır. Token ise zincirin üzerinde çalışan bir programın ürettiği birimdir ve isteyen herkes token üretebilir.',
          'NFT, dünyada yalnızca bir tane bulunan token’dır. Tıpkı cuma gününün 12 numaralı koltuğu gibi: O koltuktan bir tane daha yoktur.',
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
        prompt: 'Bunlar coin mi, token mı, NFT mi?',
        labels: ['Coin', 'Token', 'NFT'],
        items: [
          'Bitcoin ağındaki BTC',
          'Bir kafenin blokzincirde dağıttığı puanlar',
          '12 numaralı koltuğun tek bileti',
          'Midnight ağındaki NIGHT',
        ],
        explain:
          'Kendine üç soru sor: Zincirin kendi parası mı? Aynısından çok sayıda mı var? Yoksa tek mi? İlki coin, ikincisi token, üçüncüsü NFT’dir.',
      },
      {
        prompt: 'Biri bir token üretip adını NIGHT koydu. Bu mümkün mü?',
        options: [
          'Evet, ad hiçbir şeyi kanıtlamaz. Token’ın nereden geldiğine bakmak gerekir',
          'Hayır, adlar korunur',
          'Yalnızca ağ izin verirse',
          'Evet, üstelik gerçeğiyle aynı değerde olur',
        ],
        explain:
          'Bir token’ın gerçek olup olmadığını, projenin resmi sitesinde yazan token kimliğiyle (ID) karşılaştırarak anlarsın. Sahteler adı ve logoyu kolayca taklit eder.',
      },
      {
        prompt: 'Stablecoin’in amacı nedir?',
        options: [
          'Değerini başka bir şeye, örneğin 1 dolara sabit tutmak',
          'Her yıl değerini ikiye katlamak',
          'Sahibinin kim olduğunu gizlemek',
          'Her zincirde ücret ödeyebilmek',
        ],
        explain:
          'Amacı budur ama her zaman başaramaz. Geçmişte değerini koruyamayanlar oldu, bu yüzden karşılığında ne tutulduğunu mutlaka sor.',
      },
      {
        learn: [
          {
            heading: 'Karşındakine güvenmeden takas yap',
            body: [
              'Ana 10 MOON veriyor, karşılığında 4 SUN istiyor. Sen Ben’sin ve ona bir teklif yapacaksın.',
            ],
            tasks: [
              {
                todo: 'İki teklifi olduğu gibi birleştir.',
                why: 'Teklifler birbirini tutmadığı için takas gerçekleşmedi. Ama kimse de bir şey kaybetmedi.',
              },
              {
                todo: 'Ben’in teklifini, Ana’nınkiyle uyuşana kadar değiştir.',
                why: 'İki taraf da verdiğini aynı anda verdi, aldığını aynı anda aldı. Kimsenin önce davranıp risk alması gerekmedi.',
              },
            ],
          },
        ],
        prompt:
          'MOON’larını Ben’in SUN’larıyla takas etmek istiyorsun ama ikiniz de önce gönderen taraf olmak istemiyorsunuz. Çözüm nedir?',
        options: [
          'İki tarafın da aynı anda verdiği, biri vermezse hiçbir şeyin olmadığı tek bir işlem',
          'Her seferinde yarısını göndermek',
          'Takipçisi daha çok olana güvenmek',
          'Hafta sonunu beklemek',
        ],
        explain:
          'Buna atomik takas denir: Ya tamamı gerçekleşir ya da hiçbiri. 23:00’teki derste ayrıntısını göreceksin.',
      },
      {
        prompt: 'Cüzdanında hiç duymadığın bir token ve yanında bir bağlantı belirdi. Ne yaparsın?',
        options: [
          'Token’a dokunmam, bağlantıyı da açmam',
          'Ödülümü almak için bağlantıyı açarım',
          'Token’ı hemen geri gönderirim',
          'Açılması için kurtarma kelimelerimi yazarım',
        ],
        explain:
          'Adresini bilen herkes sana token gönderebilir. Bu “hediye” bir yemdir, seni tuzağa çeken de yanındaki bağlantıdır.',
      },
    ],
  },
  507: {
    title: 'Akıllı sözleşme nedir?',
    summary:
      'Akıllı sözleşme, zincirde çalışan bir programdır. Kim isterse istesin, yalnızca kurallarında yazanı yapar.',
    steps: [
      {
        learn: [
          {
            heading: 'Kurallara uyulmasını kim sağlıyor?',
            body: [
              '100 koltuklu bir konser düşün. Organizatörün 120 bilet satmayacağına güvenmek zorundasın. Satarsa bunu ancak kapıda, koltuğunda başkası otururken fark edersin.',
              'Blokzincir yalnızca kimin kaç coin’i olduğunu değil, “en fazla 100 koltuk satılabilir” gibi bir kuralı da saklayabilir ve kurala uymayan her isteği geri çevirebilir. Böylece organizatör istese bile kuralı çiğneyemez.',
              'Zincire yazılan böyle bir kurala akıllı sözleşme denir. Kursun ilerideki dersleri bunun üzerine kurulu.',
            ],
          },
        ],
        heading: 'Bir içecek otomatı gibi',
        body: [
          'İçecek otomatına parayı atar, düğmeye basar, içeceğini alırsın. Arada satıcı yoktur, pazarlık da olmaz. Makine nasıl programlandıysa öyle davranır.',
          'Akıllı sözleşme, blokzincirde çalışan böyle bir makinedir. Kuralları kod olarak yazılıdır, herkes okuyabilir ve bu kurallara uyulmasını ağ sağlar.',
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
   ağdaki bütün bilgisayarlarda
   aynı şekilde çalışır`,
      },
      {
        learn: [
          {
            heading: 'Gerçek bir sözleşme kullan',
            body: [
              'Bu, tarayıcında çalışan gerçek bir Midnight sözleşmesi. Toplam iki koltuk satıyor. capacity toplam koltuk sayısını, sold ise satılan bilet sayısını gösteriyor.',
            ],
            tasks: [
              {
                todo: 'Önce Ana, sonra Ben olarak birer bilet al.',
                why: 'sold iki kez arttı. Bileti satan ve sayan bir insan değil, sözleşmeydi.',
              },
              {
                todo: 'Şimdi Cem olarak bilet almayı dene.',
                why: '“Sold out” mesajı geldi, yani biletler tükendi. Düğmeye kaç kez basarsan bas, kural değişmez.',
              },
            ],
          },
        ],
        prompt:
          'İki koltuk da satıldı. Cem, üçüncü bir bilet için organizatöre para teklif ediyor. Sözleşme ne yapar?',
        options: [
          'Reddeder, çünkü kuralında istisna yok',
          'Organizatöre sorar',
          'Bir koltuk ekler',
          'Satılmış biletlerden birini yeniden satar',
        ],
        explain:
          'Akıllı sözleşmenin faydası tam da bu: Organizatörün sözüne güvenmek zorunda değilsin, koda bakman yeterli.',
      },
      {
        prompt: 'Akıllı sözleşme, avukatın yanında imzaladığın bir belge mi?',
        options: [
          'Hayır, bir programdır. Yalnızca adı yanıltıcıdır',
          'Evet, normal sözleşmenin kısa halidir',
          'Evet, ama İngilizce yazılır',
          'Yalnızca kâğıda basılırsa',
        ],
        explain:
          'Aslında “akıllı” da değildir. Düşünmez, içinde ne yazıyorsa onu yapar. Yazılan şey hatalı olsa bile.',
      },
      {
        prompt: 'Sözleşme bunu kendi başına bilebilir mi?',
        labels: ['Evet, bilebilir', 'Hayır, birinin bildirmesi gerekir'],
        items: [
          'Kaç bilet satıldığı',
          'Etkinlik alanında yağmur yağıp yağmadığı',
          'Kilidi kimin açabileceği',
          'Kargonun ulaşıp ulaşmadığı',
        ],
        explain:
          'Sözleşme yalnızca zincirdeki bilgileri görür. Dış dünyada olan biteni ona birinin bildirmesi, sözleşmenin de o kişiye güvenmesi gerekir.',
      },
      {
        prompt: 'Bir sözleşmenin kodunda hata var. Ne olur?',
        options: [
          'Kodda ne yazıyorsa onu yapar, hatalı olsa bile',
          'Ağ hatayı düzeltir',
          'Sözleşme kendiliğinden durur',
          'Hiçbir şey olmaz, sözleşmelerde hata olamaz',
        ],
        explain:
          'Üstelik çoğu zaman sözleşme sonradan değiştirilemez. Yayınlamadan önce bu kadar çok test ve inceleme yapılmasının sebebi budur.',
      },
      {
        learn: [
          {
            heading: 'Sözleşmenin içine bakalım',
            body: [
              'Bunu henüz yazabilmen beklenmiyor. Yalnızca “koltuk kaldıysa bilet sat” kuralının kodda ne kadar benzer göründüğüne bak.',
            ],
            notes: [
              'Kullanıcının bastığı “satın al” düğmesi.',
              'Kural: Satılan bilet sayısı koltuk sayısından azsa devam et.',
              'Koltuk kalmadıysa kullanıcının göreceği mesaj.',
              'Yapılan değişiklik: Satılan bilet sayısı bir artar.',
            ],
          },
        ],
        prompt: 'Bu satır ne yapıyor?',
        options: [
          'Satılan bilet sayısını bir artırıyor',
          'Bir bileti siliyor',
          'E-posta gönderiyor',
          'Sözleşmeyi kapatıyor',
        ],
        explain:
          'Az önce Compact’ten ilk satırını okudun. Compact, Midnight’ta sözleşme yazmak için kullanılan dildir.',
      },
    ],
  },
  508: {
    title: 'Neden Midnight?',
    summary:
      'Çoğu zincirde her şey herkese görünür. Midnight’ta ise bir şeyin doğru olduğunu, arkasındaki bilgiyi göstermeden kanıtlayabilirsin.',
    steps: [
      {
        learn: [
          {
            heading: 'Herkese açık olmanın öbür yüzü',
            body: [
              'Listeyi herkesin kontrol edebilmesi buraya kadar iyi bir şeydi. Peki komşularının maaşını, kiranı ve eczaneden ne aldığını görmesini ister miydin? Çoğu blokzincirde durum buna oldukça yakın.',
              'Şirketlerin de aynı derdi var: Kime ne kadar ödediklerini rakipleri okuyabilir. Bu yüzden pek çok faydalı fikir blokzincirde hiç hayata geçmiyor.',
              'Midnight tam olarak bu sorunu çözmeye çalışıyor: Bir şeyin doğru olduğunu herkes kontrol edebiliyor ama senin verini görmüyor. Bunun nasıl mümkün olduğunu kursun geri kalanında öğreneceksin.',
            ],
          },
        ],
        heading: 'Herkesin okuyabildiği bir defter',
        body: [
          'Blokzincirde defterin kopyası herkestedir, bu yüzden içindekileri de herkes okuyabilir. Adresini bilen biri ne kadar paran olduğunu ve kime ödeme yaptığını görür.',
          'Midnight, bu bilgilerin gizli kalabildiği bir blokzincirdir. Kurallara uyduğunu, verilerini görmeden kontrol edebilir.',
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
            heading: 'Kapıdaki görevliye ne gösterirsin?',
            body: [
              'Bir mekâna gireceksin ve görevliye hangi bilgilerini göstereceğine sen karar veriyorsun. Kimlik kartında olduğu gibi, başta bütün bilgilerin görünüyor.',
            ],
            tasks: [
              {
                todo: 'Hiçbir şeyi değiştirmeden kapıya git.',
                why: 'İçeri girdin. Ama görevli artık adını ve nerede oturduğunu da biliyor.',
              },
              {
                todo: 'Bu kez olabildiğince az bilgi göstererek içeri gir.',
                why: 'Yalnızca bir kanıt göstermen yetti. Midnight’ın temelindeki fikir de budur.',
              },
            ],
          },
        ],
        prompt:
          'Görevlinin bilmesi gereken tek şey 18 yaşından büyük olup olmadığın. En doğrusu ona ne göstermek?',
        options: [
          'Yalnızca “evet, büyük” diyen bir kanıt',
          'Kimliğimin önünü ve arkasını',
          'Doğum tarihimi',
          'Bir selfie',
        ],
        explain:
          'Buna sıfır bilgi kanıtı denir: Karşındakini ikna eder ama ona başka hiçbir bilgi vermez.',
      },
      {
        learn: [
          {
            heading: 'Aynısını gerçek bir sözleşmede dene',
            body: [
              'Ana’nın bakiyesi yalnızca kendi cihazında duruyor. Sen ona sadece şunu sorabilirsin: “Bakiyen n sayısından büyük mü?”',
            ],
            tasks: [
              {
                todo: 'n için 20 yazıp sor.',
                why: 'Cevap “evet” geldi ama bakiye hâlâ görünmüyor. Yerinde ###### yazıyor.',
              },
            ],
          },
        ],
        prompt:
          'Bir uygulama “Ana’nın bakiyesi 20’den fazla mı?” diye soruyor. Midnight’ta bu soruyla ne öğrenir?',
        options: [
          'Yalnızca cevabın evet mi hayır mı olduğunu',
          'Bakiyenin tam olarak kaç olduğunu',
          'Ana’nın yaptığı bütün ödemeleri',
          'Hiçbir şey',
        ],
        explain:
          'Tabii sözleşme bu şekilde yazıldıysa. Hangi bilginin dışarı çıkacağına sözleşmeyi yazan geliştirici karar verir.',
      },
      {
        prompt: 'Hangisini herkes görebilmeli, hangisi gizli kalmalı?',
        labels: ['Herkes görebilir', 'Gizli kalmalı'],
        items: ['Bir sözleşmenin kuralları', 'Maaşın', 'Kaç oy verildiği', 'Kime oy verdiğin'],
        explain:
          'Midnight her şeyi gizlemez. Neyin gizli, neyin herkese açık olacağını tek tek seçebilirsin.',
      },
      {
        prompt: 'Midnight’ta NIGHT ve DUST diye iki şey var. Aralarındaki fark nedir?',
        options: [
          'NIGHT’ı elinde tutarsın, o da işlem ücretlerini ödediğin DUST’ı üretir',
          'DUST, eskimiş NIGHT’tır',
          'NIGHT yalnızca geceleri çalışır',
          'İkisi aynı şeyin farklı adlarıdır',
        ],
        explain:
          'NIGHT’ı, kendi kendine dolan bir pil gibi düşünebilirsin. Ayrıntısı 22:00’deki derste.',
      },
      {
        prompt: 'Artık temel kavramları biliyorsun. Şimdi en doğru adım ne olur?',
        options: [
          'Öğrenmeye devam etmek ve test ağında ücretsiz token’larla denemeler yapmak',
          'Bütün birikimini yatırmak',
          'Kurtarma kelimelerini bir öğretmene göndermek',
          'Sana yazan herkese güvenmek',
        ],
        explain:
          'Test ağında hata yapmanın bir bedeli yok. Nasıl başlayacağını “Şafakta” bölümünde öğreneceksin.',
      },
    ],
  },
};
