import type { LessonText } from '../translate';

export const compact: Record<number, LessonText> = {
  101: {
    title: 'İlk sözleşmeni oku',
    summary: 'ledger herkesin gördüğü yer. circuit’ler onu değiştirme kuralları.',
    steps: [
      {
        heading: 'Bu, eksiksiz bir sözleşme',
        body: [
          'Compact, Midnight’ın sözleşme dili. Bu sözleşme herkese açık tek bir sayı tutuyor ve isteyen herkes ona bir ekleyebiliyor.',
        ],
        art: String.raw`
 ledger     «zincirde»
            herkes görür

 circuit    «değişikliği kanıtlar»
            girdilerinle çalışır

 witness    «senin cihazında»
            gizli veriyi getirir`,
      },
      {
        learn: [
          {
            heading: 'Durum: ledger',
            body: ['Sözleşmenin neyi hatırladığını tek satır söyler.'],
            notes: [
              'Uygulaman onu adıyla okuyabilir.',
              'Zincirde durur, yani herkes görebilir.',
              'Adı. Onu sen seçersin.',
              'Türü: artıp azalan bir sayaç.',
            ],
          },
          {
            heading: 'Kural: circuit',
            body: [
              'Ledger’a kimse öylece yazamaz. Bir devre (circuit) çağırmak gerekir ve her çağrı, kurala uyulduğunun kanıtıyla gelir.',
            ],
            notes: [
              'Adı. Girdiler parantezin içine yazılır, bunda girdi yok.',
              'Geriye ne döndüğü: hiçbir şey.',
              'round’a bir ekler.',
            ],
          },
          {
            heading: 'Şimdi çalıştır',
            body: ['Bu, tarayıcında çalışan gerçek sözleşme. Yanında ledger’ı görüyorsun.'],
            tasks: [
              {
                todo: 'Ana olarak bir ekle.',
                why: 'round arttı. Ağın bilmesi gereken tek şey bu.',
              },
              {
                todo: 'Şimdi Ben olarak bir ekle.',
                why: 'Bu da oldu. Sözleşmenin hiçbir satırı kimin çağırdığını sormuyor.',
              },
            ],
          },
          {
            heading: 'Üçüncü parça: witness',
            body: [
              'Bazı sözleşmelere gizli bir şey gerekir, örneğin bir anahtar. witness onu kullanıcının cihazından getirir.',
              'Bu sayaçta gerek yok. İlk witness’ınla 00:30’da tanışacaksın.',
            ],
          },
        ],
        prompt: 'Nereye ait?',
        items: [
          'Herkesin okuyabildiği bir sayı',
          'O sayıyı değiştirme kuralı',
          'Cihazından gizli anahtarı getirmek',
        ],
        explain: 'Durum, kural, gizli girdi. Her Compact sözleşmesi bunlardan kurulur.',
      },
      {
        prompt: 'circuit increment’in önündeki export ne yapar?',
        options: [
          'Devreyi kullanıcıların çağırabileceği bir giriş noktası yapar',
          'Çağıranın adını yayınlar',
          'Sözleşmeyi başka bir zincire kopyalar',
          'Devreyi ücretsiz yapar',
        ],
        explain: 'export olmayan devreler, yalnızca sözleşmenin kendi kullandığı yardımcılardır.',
      },
      {
        prompt: 'Parantezden sonraki [] ne demek?',
        options: [
          'Devre hiçbir şey döndürmez',
          'Devre bir liste döndürür',
          'Devre boş',
          'Sonuç şifreli',
        ],
        explain: '[] boş demettir: bu devre durumu değiştirir, geriye bir şey vermez.',
      },
      {
        prompt: 'Sözleşmeyi yeniden kur',
        explain: 'Dil sürümü, kütüphane, durum, sonra durumu değiştiren kural.',
      },
      {
        learn: [
          {
            heading: 'İlk satırı kendin yaz',
            body: [
              'Devre hazır ama sayacı eksik. Ledger’da round adında bir Counter tanımla, uygulaman da onu okuyabilsin.',
            ],
            explain: 'export, ledger, ad, tür. Neredeyse her sözleşme böyle başlar.',
          },
        ],
        prompt: 'Sıra sende. Bu devre round’a bir eklesin',
        explain: 'Counter += yazımını da kabul eder, ikisi aynı işi yapar.',
      },
    ],
  },
  102: {
    title: 'Sen aksini demedikçe gizli',
    summary: 'disclose() yazana kadar derleyici gizli verinin ledger’a ulaşmasını engeller.',
    steps: [
      {
        heading: 'Bu sözleşme derlenmez',
        body: [
          'Devreye verilen değerler gizli sayılır. Birini ledger’a yazmak onu yayınlamak olur, bu yüzden derleyici durup bunu bilerek mi yaptığını sorar.',
        ],
        art: String.raw`
 newMessage          message
 «gizli»      --X-->  herkese açık

 potential witness-value
 disclosure must be declared
 but is not`,
      },
      {
        learn: [
          {
            heading: 'Derleyici ne gördü?',
            body: [
              'Başka yerde sızıntıyı iş işten geçince fark edersin. Compact daha sözleşme çalışmadan bakar: gizli bir şey ledger’a çıkabilir mi?',
            ],
            notes: [
              'Çağırandan gelir, bu yüzden gizli sayılır.',
              'Bir metin. Sözleşme onu saklayabilir ama içine bakamaz.',
              'Ledger, yani herkesin okuduğu yer.',
            ],
          },
          {
            heading: 'Bilerek yaptığını söyle',
            body: [
              'disclose() derleyiciye şunu der: bu herkese açık olabilir. Bu bir izindir, kendisi bir şey göndermez. Yayınlayan, önündeki = işaretidir.',
            ],
          },
          {
            heading: 'Zincire yaz',
            body: ['Bir mesaj yaz ve herkesin ne gördüğüne bak.'],
            tasks: [
              {
                todo: 'Ana olarak bir mesaj kaydet.',
                why: 'Metnin “Herkes görür” altında, kelimesi kelimesine. İzin verdiğin şey buydu.',
              },
              {
                todo: 'Ben olarak üstüne yaz.',
                why: 'Ledger’da artık yeni metin var. Eskisi zincirin geçmişinde hâlâ bulunabilir.',
              },
            ],
          },
        ],
        prompt: 'Derlenir hale getir',
        explain: 'disclose(), derleyiciye bu değerin herkese açık olmasını istediğini söyler.',
      },
      {
        prompt: 'disclose() tek başına ne yapar?',
        options: [
          'Hiçbir şey yayınlamaz. Yalnızca değerin açılmasına izin verir',
          'Değeri hemen zincire gönderir',
          'Değeri şifreler',
          'Kullanıcıdan izin ister',
        ],
        explain: 'Değerin devreden çıkmasına izin verir. Herkesin gördüğü, ledger’a yazılandır.',
      },
      {
        prompt: 'disclose() için en iyi yer neresi?',
        options: [
          'Değerin açıldığı noktaya olabildiğince yakın',
          'En başta, bütün girdilerin etrafında',
          'Yalnızca arayüzde',
          'Bir yorum satırında',
        ],
        explain: 'Çok erken açılan bir değer, aklına gelmeyen bir yoldan sızabilir.',
      },
      {
        learn: [
          {
            heading: 'Gizlilik bulaşır',
            body: [
              'Gizli bir değerden hesapladığın şey de gizlidir. Yoksa bir sır parça parça dışarı sızabilirdi.',
            ],
            notes: [
              'Cihazdan gelir: gizli.',
              'Ondan üretildi: hâlâ gizli.',
              'Cevap ancak şimdi dışarı çıkabilir.',
            ],
          },
        ],
        prompt: 'Derleyici bunu gizli sayar mı?',
        labels: ['Gizli', 'Açık'],
        items: [
          'export edilmiş bir devreye verilen değer',
          'Bir witness’ın döndürdüğü değer',
          'Bir ledger alanı',
          'Bir sırdan hesaplanan sayı',
        ],
        explain: 'Gizli veriden türetilen her şey de gizli kalır.',
      },
      {
        prompt: 'Derleyici bu satırda durdu. Düzelt',
        explain: 'Bu kelimeyi neredeyse her sözleşmede yazacaksın.',
      },
    ],
  },
  103: {
    title: 'Cihaza sor, sonra denetle',
    summary: 'witness, devreye gizli veri getirir. Denetlemeden asla güvenme.',
    steps: [
      {
        heading: 'witness’ın gövdesi yoktur',
        body: [
          'Sözleşme onu yalnızca bildirir. Cevabı veren kod TypeScript’tir ve kullanıcının kendi cihazındaki uygulamada çalışır.',
          'Her kullanıcı o kodun başka bir halini çalıştırabilir.',
        ],
        art: String.raw`
 SENİN CİHAZIN       DEVRE
 +-----------+    +-----------+
 | secretKey | -> |  «assert»   |
 | ######### |    |  kural    |
 +-----------+    +-----------+
                       |
                       v
                     kanıt`,
      },
      {
        learn: [
          {
            heading: 'Birinin cevap vermesi gerek',
            body: [
              'Sözleşme, witness’ın adını ve nasıl bir cevap geleceğini bilir. Cevabı nasıl bulacağı uygulamaya kalmış.',
            ],
            notes: [
              'Arkasında { } yok: kodu burada değil.',
              'Soru.',
              'Cevabın türü: 0 ya da daha büyük bir tam sayı.',
            ],
            art: String.raw`
 devre     "getBalance?"
               |
 uygulama  bakar        «64»
               |
 devre     64 > 20 ?    «evet»`,
          },
          {
            heading: 'Ana’nın cihazına sor',
            body: [
              'Sen bir uygulamasın. Ana’nın bakiyesini göremezsin, yalnızca seçtiğin sayıdan büyük mü öğrenirsin.',
            ],
            tasks: [
              {
                todo: 'n = 20 ile sor.',
                why: 'Bakiyeyi cihaz getirdi, devre karşılaştırdı, sana tek kelime geldi. Sayının kendisi ###### arkasında.',
              },
              {
                todo: 'Şimdi cevabın hayır olduğu bir sayı bul.',
                why: 'Bakiye hâlâ ortada yok. Ama öncekinden biraz daha fazlasını biliyorsun.',
              },
            ],
          },
        ],
        prompt: 'Sözleşme, witness’ın döndürdüğüne neden güvenemez?',
        options: [
          'Kullanıcılar arkasında istedikleri kodu çalıştırabilir',
          'witness’lar her zaman yanlıştır',
          'Ağ cevabı değiştirir',
          'witness cevapları herkese açıktır',
        ],
        explain: 'Kanıt devreyi kapsar. witness’ın arkasındaki kod onun dışındadır.',
      },
      {
        learn: [
          {
            heading: 'Bu yüzden devre denetler',
            body: [
              'Cihazdan her şey gelebilir. Sözleşme güvende kalır, çünkü cevabı kullanmadan önce sınar.',
            ],
            notes: [
              'Cihazın cevabı. Yalan da olabilir.',
              'Cevaptan bir parmak izi çıkarır.',
              'Saklananla karşılaştırır. Uymuyorsa çağrı burada biter.',
            ],
          },
          {
            heading: 'Cihaza yalan söylet',
            body: [
              'Bu sözleşme bir tutarı kişilere paylaştırıyor. Bölmeyi cihaz yapar, sonucu devre denetler.',
            ],
            tasks: [
              {
                todo: '17’yi 5 kişiye dürüstçe böl.',
                why: 'each ve rest cihazdan geldi, denetimden de geçti.',
              },
              {
                todo: 'Cihazı “Yalancı” yap ve yeniden böl.',
                why: 'Cihaz yanlış bir şey söyledi, assert yakaladı. witness ile böyle çalışılır.',
              },
            ],
          },
        ],
        prompt: 'Denetimi hangi satır yapıyor?',
        explain:
          'Yanlış anahtarla karşılaştırma tutmaz, ortada gönderilecek geçerli bir kanıt da olmaz.',
      },
      {
        learn: [
          {
            heading: 'Kılık değiştirmiş bir witness',
            body: [
              'Compact’te ownPublicKey() var. Kimin çağırdığını öğrenmenin güvenli yolu gibi duruyor. Ama buna da kullanıcının cihazı cevap verir ve istediğini söyleyebilir.',
              'Kimin çağırdığı önemliyse gizli anahtarı iste ve parmak izini karşılaştır.',
            ],
          },
        ],
        prompt: 'ownPublicKey() kimin çağırdığını kanıtlar mı?',
        options: [
          'Hayır. O da bir witness, çağıranı başka yolla denetle',
          'Evet, yerleşik özellik',
          'Evet, kullanıcı çevrimiçiyse',
          'Yalnızca test ağlarında',
        ],
        explain: 'Dokümanlar, çağıranı doğrulamak için kullanılmaması konusunda uyarıyor.',
      },
      {
        prompt: 'Kim çalıştırır?',
        labels: ['Kullanıcının cihazı', 'Ağ denetler'],
        items: [
          'witness’ın arkasındaki TypeScript',
          'Kurala uyulduğunun kanıtı',
          'Gizli anahtarı bulmak',
        ],
        explain: 'Gizli iş yerelde yapılır. Ağ yalnızca kanıtı ve açık sonucu görür.',
      },
      {
        prompt:
          'Bu devre gizli bir bakiyeyle karşılaştırma döndürüyor. Cevabın açık olabileceğini belirt',
        explain:
          'En iyisi karşılaştırmanın çevresi: bakiye değil, yalnızca evet ya da hayır açılmış olur.',
      },
    ],
  },
  104: {
    title: 'Şimdi mühürle, sonra kanıtla',
    summary: 'Taahhüt, değeri rastgele bir tuzla gizler ama değiştirilmesine izin vermez.',
    steps: [
      {
        heading: 'Kapalı zarf teklif',
        body: [
          'Teklifini göstermeden kilitlemek istiyorsun. persistentCommit teklifi rastgele bir tuzla (salt) karıştırır, sonuç ledger’da durabilir.',
        ],
        art: String.raw`
 teklif ######  --+
                  +--> «9f3c...»
 tuz    ######  --+     mühürlü

 aynı teklif, yeni tuz
                  +--> «02ab...»`,
      },
      {
        learn: [
          {
            heading: 'Zarfa ne giriyor?',
            body: ['İçine iki şey girer, tek bir hash çıkar. Hash’i gören ikisini de öğrenemez.'],
            notes: [
              'Tutarın.',
              'Yalnızca cihazının bildiği 32 rastgele bayt.',
              'Mühürlediğin değerin türü.',
              'Ledger’a yalnızca hash gider.',
            ],
          },
          {
            heading: 'Teklif mühürle',
            body: ['Tuzu senin yerine cihaz seçiyor.'],
            tasks: [
              {
                todo: 'Ana olarak 40’ı mühürle.',
                why: 'Ledger’da bir hash var. Tutar ve tuz Ana’da kaldı.',
              },
              {
                todo: 'Şimdi 41’i mühürle ve hash’e bak.',
                why: 'Yalnızca bir fazla, ama hash bambaşka. Tekliflerin yakın olduğunu kimse anlayamaz.',
              },
            ],
          },
        ],
        prompt: 'Burada neden disclose() yok?',
        options: [
          'Derleyici, tuzlu bir taahhüdü yeterince gizli sayar',
          'Teklifler zaten herkese açık',
          'sealedBid ledger’da değil',
          'Derleyici unuttu',
        ],
        explain: 'Bu yalnızca tuz gerçekten rastgeleyse geçerli.',
      },
      {
        learn: [
          {
            heading: 'Düz hash neden yetmez?',
            body: [
              'Hash’ten geriye kimse hesap yapamaz, ama herkes tahmin edebilir. 1’in, 2’nin, 3’ün hash’ini alır, biri tutana kadar sürdürür. Teklifler için bir bilgisayara saniyeler yeter.',
              'Tuz buna son verir. 32 rastgele bayt tahmin edilemez.',
            ],
            art: String.raw`
 zincirde       «7c41...»

 hash(38)  -->  05fd...
 hash(39)  -->  e09a...
 hash(40)  -->  «7c41...»  buldum!`,
          },
        ],
        prompt: 'Derleyici bu hali reddediyor. Risk ne?',
        options: [
          'Herkes olası teklifleri hash’leyip eşleşeni bulabilir',
          'Hash’ler çok yavaş',
          'Teklif sonradan değiştirilebilir',
          'Uint<64> bir teklif için küçük',
        ],
        explain: 'Tuz yoksa tahmini kolay değerler, hepsi denenerek bulunabilir.',
      },
      {
        learn: [
          {
            heading: 'Zarfı açmadan kanıtla',
            body: [
              'Teklifini kanıtlamak için devre onu ikinci kez mühürler ve karşılaştırır. Aynı teklif ile aynı tuz aynı hash’i verir.',
            ],
          },
          {
            heading: 'Hile yapmayı dene',
            body: ['Ana 40’ı çoktan mühürledi.'],
            tasks: [
              {
                todo: 'Ana olarak 50’yi kanıtla.',
                why: 'Başka tutar, başka hash. Mühürledikten sonra teklif değişmez.',
              },
              {
                todo: 'Ben tahmin etti. Ben olarak 40’ı kanıtla.',
                why: 'Tutar doğru, ama Ana’nın tuzu yok.',
              },
              { todo: 'Ana olarak 40’ı kanıtla.', why: 'Kanıtlandı ve tutar hâlâ zincirde değil.' },
            ],
          },
        ],
        prompt: 'Mühürlediğin teklif olduğunu kanıtla',
        explain: 'Devre taahhüdü yeniden hesaplar ve karşılaştırır. Teklif hiçbir yerde görünmez.',
      },
      {
        prompt: 'Her teklifte aynı tuzu kullanıyorsun. Ne ters gider?',
        options: [
          'Taahhütlerin birbiriyle ilişkilendirilebilir',
          'Sözleşme çalışmaz olur',
          'Tuz yeniden kullanılamaz, hiçbir şey derlenmez',
          'Hiçbir şey. İyi bir tuz yeter',
        ],
        explain: 'Her seferinde yeni bir rastgele değer kullan.',
      },
      {
        learn: [
          {
            heading: 'Denetimi yaz',
            body: [
              'sealedBid’i, bid ve salt’tan yeniden yaptığın mühürle karşılaştır. Farklıysa bir mesajla dur.',
            ],
            explain: 'assert(koşul, "mesaj"). Bu kalıp sana sürekli lazım olacak.',
          },
        ],
        prompt: 'bid değerini salt ile mühürle ve sealedBid’e yaz',
        explain: 'Açılı parantezdeki tür, mühürlediğin değerin türüdür.',
      },
    ],
  },
  105: {
    title: 'Bu ne sızdırıyor?',
    summary: 'Kod derlenip yine de istediğinden fazlasını açabilir. Onu bir gözlemci gibi oku.',
    steps: [
      {
        heading: 'Bir yabancı gibi oku',
        body: [
          'disclose() verdiğin kararı kaydeder. Kararın iyi olup olmadığını söylemez.',
          'Devreden ne çıktığını, bunu kimin aldığını ve bundan ne çıkarabileceğini sor.',
        ],
        art: String.raw`
 yazdığın
   disclose(getBalance() > n)

 devreden çıkan
   bakiye       ##########
   n'den büyük? «evet»`,
      },
      {
        learn: [
          {
            heading: 'Her satıra üç soru',
            body: [
              'Şu devreyi al. İçinden ne çıkıyor? Bir evet ya da hayır.',
              'Kime gidiyor? Soran uygulamaya. Ledger’a yazılmıyor.',
              'Bundan ne çıkarabilir? Bakiyenin n’den büyük olduğunu ya da olmadığını.',
            ],
          },
        ],
        prompt: 'Burada devreden ne çıkıyor?',
        options: [
          'Bakiyenin n’den büyük olup olmadığı',
          'Bakiyenin tamamı',
          'Hiçbir şey',
          'Sahibinin gizli anahtarı',
        ],
        explain:
          'Yalnızca karşılaştırma, o da yalnızca çağıran uygulamaya veya sözleşmeye. Zincire yazılmaz.',
      },
      {
        learn: [
          {
            heading: 'Casus ol',
            body: [
              'Ana’nın bakiyesi 1 ile 100 arasında. Her cevap tek başına zararsız. Sayıyı bulana kadar sor.',
            ],
            tasks: [
              {
                todo: 'İki komşu sayı bul: birinde evet, bir sonrakinde hayır.',
                why: 'Bakiye 73. 100’e kadar her sayıyı bulmaya yedi iyi soru yeter.',
              },
            ],
          },
        ],
        prompt: 'Bir uygulama farklı n değerleriyle tekrar tekrar soruyor. Ne olur?',
        options: [
          'Cevaplar bakiyeyi giderek daraltır',
          'Bir şey değişmez, her cevap gizli',
          'Sözleşme kendini kilitler',
          'Bakiye sıfırlanır',
        ],
        explain: 'Her evet veya hayır küçüktür. Birlikte sayıya yaklaşabilirler.',
      },
      {
        learn: [
          {
            heading: 'Dallanma da konuşur',
            body: [
              'Bu sözleşme kimin ne seçtiğini hiçbir yere yazmaz. Ama iki sayaçtan birini seçmek zorunda ve herkes hangisi olduğunu görür.',
            ],
          },
          {
            heading: 'Sayaçları izle',
            body: ['Düğmeleri bir an unut, bir yabancı gibi yalnızca ledger’a bak.'],
            tasks: [
              {
                todo: 'Ana olarak evet oyu ver.',
                why: 'Tam bu çağrıda yes arttı. Demek ki oy buydu.',
              },
              {
                todo: 'Ben olarak hayır oyu ver.',
                why: 'Yine aynı. İki sayaç var ve her oy kendini ele veriyor.',
              },
            ],
          },
        ],
        prompt: 'Bu oy gizli mi?',
        options: [
          'Hayır. Hangi sayacın arttığını herkes görür',
          'Evet, choice gizli bir girdi',
          'Evet, sayaçlar şifreli',
          'Yalnızca evet dersen',
        ],
        explain:
          'Hangi dalın çalıştığı ledger’da görünür. Derleyicinin disclose() istemesinin nedeni bu.',
      },
      {
        prompt: 'Bir gözlemci görebilir mi?',
        labels: ['Görünür', 'Gizli'],
        items: [
          'Değişen bir ledger alanı',
          'Taahhütte kullanılan tuz',
          'Hangi devreyi çağırdığın',
          'Kimsenin açmadığı bir witness değeri',
        ],
        explain: 'Ledger değişiklikleri ve çağrılar herkese açıktır. Ne zaman oldukları da.',
      },
      {
        prompt: 'Hangi sayacın arttığı herkese açık olacak. Bunu belirt ki derlensin',
        explain:
          'Artık derleniyor, ama oy hâlâ gizli değil. disclose() bir kabuldür, kalkan değil.',
      },
    ],
  },
  106: {
    title: 'Bir kilit yap',
    summary: 'Durum, witness, hash’lenmiş anahtar ve denetim: eksiksiz bir gizli sözleşme.',
    steps: [
      {
        heading: 'Yalnızca sahibi açabilir',
        body: [
          'Biri bir değer saklar. Onu yalnızca saklayan kişi silebilir ve gizli anahtarını kimse öğrenmez.',
        ],
        art: String.raw`
   UNSET  ---- set ---->  SET
     ^                     |
     |   «yalnızca sahibi»   |
     +------- clear -------+
              round + 1`,
      },
      {
        learn: [
          {
            heading: 'Zincir neyi hatırlıyor?',
            body: ['Sözleşme ledger’da dört şey tutuyor. Bunları herkes okuyabilir.'],
            notes: [
              'Birinin sakladığı sayı.',
              'Kilit boş mu (UNSET), dolu mu (SET).',
              'Kilitleyen kişinin parmak izi. Adı da değil, anahtarı da.',
              'Kilidin kaç kez yeniden açıldığı. 0’dan başlar.',
            ],
          },
          {
            heading: 'Sırrı cihazdan iste',
            body: [
              'Sahibi, kim olduğunu gizli bir anahtarla kanıtlar. Anahtar onun cihazında durur, bu yüzden sözleşme onu istemek zorunda.',
            ],
            notes: [
              'Kullanıcının cihazındaki uygulamaya sorar. Bu yüzden arkasından { } gelmez.',
              'Sorarken kullandığın ad.',
              'Gelen cevap: 32 bayt. Sen yazmadıkça zincire çıkmaz.',
            ],
          },
          {
            heading: 'Parmak izini çıkar',
            body: [
              'Anahtarın kendisi gizli kalmalı. Sözleşme bu yüzden onu bir hash’e çevirir: aynı girdi hep aynı 32 baytı verir, o bayttan geriye dönülemez.',
            ],
            notes: [
              'Parmak izini çıkarır.',
              'İçine üç şey girer, hepsi 32 bayt.',
              'Bir etiket. Aynı anahtar başka bir sözleşmede bu sayede farklı görünür.',
              'Gizli anahtar (secret key).',
            ],
            art: String.raw`
 anahtar      ####  --+
 round        0     --+--> «7c41...»
 etiket       lock  --+

 aynı girdi,  aynı parmak izi
 anahtara geri dönüş yok`,
          },
          {
            heading: 'Kilitle',
            body: ['Biri bir değer sakladığında set çalışır. Yukarıdan aşağıya oku.'],
            notes: [
              'Kilit boş mu? Değilse her şey burada durur ve hiçbir şey değişmez.',
              'Anahtarı ister, parmak izini çıkarır, yalnızca onu saklar.',
              'Kilit artık dolu.',
            ],
          },
          {
            heading: 'Kilidi dene',
            body: ['Şimdi sıra sende. Ledger’a ne düştüğüne, cihazda ne kaldığına bak.'],
            tasks: [
              {
                todo: 'Ana olarak bir sayı kilitle.',
                why: 'authority artık parmak izini tutuyor. Anahtarın kendisi Ana’da kaldı.',
              },
              {
                todo: 'Ben olarak bir şey kilitlemeyi dene.',
                why: 'İlk assert onu Ben’in cihazında durdurdu. Hiçbir şey gönderilmedi.',
              },
            ],
          },
        ],
        prompt: 'ledger, sahibi hakkında ne saklıyor?',
        options: [
          'round ile gizli anahtardan üretilmiş bir hash',
          'Gizli anahtarını',
          'Cüzdan adresini',
          'Adını',
        ],
        explain:
          'Buradaki publicKey yalnızca bir hash. Ondan anahtarı bulmak pratikte mümkün değil.',
      },
      {
        learn: [
          {
            heading: 'Sahibini nasıl tanıyor?',
            body: [
              'Kilidi açmak için anahtarını göstermezsin. Sözleşme onu yeniden ister, parmak izini yeniden çıkarır ve karşılaştırır.',
              'Yani clear için sırayla üç şey gerekir: dolu bir kilit, doğru parmak izi ve ancak ondan sonra değişiklik.',
            ],
            art: String.raw`
 saklanan           «7c41...»

 sahibi   ####  -->  7c41...  tamam
 yabancı  ####  -->  e09a...  dur`,
          },
          {
            heading: 'İçeri girmeyi dene',
            body: ['Ana 7 sayısını kilitledi.'],
            tasks: [
              {
                todo: 'Ben olarak açmayı dene.',
                why: 'Ben’in anahtarı başka bir parmak izi verir, denetim takılır.',
              },
              {
                todo: 'Ana olarak aç.',
                why: 'Doğru anahtar, aynı parmak izi. Anahtar cihazdan hiç çıkmadı.',
              },
            ],
          },
        ],
        prompt: 'clear devresini sıraya koy',
        explain: 'Durumu denetle, sahibini denetle, sonra değiştir.',
      },
      {
        learn: [
          {
            heading: 'round ne işe yarıyor?',
            body: [
              'Aynı kişinin yarın yeniden kilitlediğini düşün. Anahtar aynı, etiket aynı, zincirde de aynı parmak izi çıkardı. Herkes aynı kişi olduğunu anlardı.',
              'Bu yüzden clear, round’u bir artırır. round da parmak izinin bir parçası.',
            ],
            art: String.raw`
 aynı kişi, aynı anahtar

 round 0  -->  «7c41...»
 round 1  -->  «b2e8...»
 round 2  -->  «05fd...»`,
          },
          {
            heading: 'Değiştiğini gör',
            body: ['Ana bir şey kilitledi. authority’nin ilk harflerini aklında tut.'],
            tasks: [
              {
                todo: 'Ana olarak aç ve yeniden kilitle.',
                why: 'Aynı kişi, aynı anahtar, ama parmak izi başka. Çünkü round bir arttı.',
              },
            ],
          },
        ],
        prompt: 'round neden hash’e karıştırılıyor?',
        options: [
          'Aynı sahip her turda farklı görünsün diye',
          'Hash daha uzun olsun diye',
          'Kullanıcıları saymak için',
          'Counter bir okuyucu istediği için',
        ],
        explain: 'Yoksa her seferinde aynı hash çıkar ve turlar birbirine bağlanır.',
      },
      {
        prompt: 'Var olan değerin üstüne yazılmasını engelle',
        explain: 'set yalnızca kilit boşken çalışır.',
      },
      {
        learn: [
          {
            heading: 'disclose senin onayın',
            body: [
              'Bir witness’tan gelen ya da devreye verilen her şey gizli sayılır. Ledger’a çıkacak olursa derleyici seni durdurur.',
              'disclose ile şunu dersin: bunun herkese açık olacağını biliyorum.',
            ],
            notes: [
              'Çağıran kişiden gelir, yani önce gizlidir.',
              'Herkese açık olmasına izin verirsin.',
              'Artık ledger’da, herkes görür.',
            ],
          },
        ],
        prompt: 'Bu sözleşmede neler hâlâ herkese açık?',
        options: ['Saklanan değer', 'Gizli anahtar', 'witness’ın arkasındaki kod', 'Hiçbir şey'],
        explain: 'value, disclose(v) ile ledger’a gider. Yalnızca sahibinin anahtarı gizli kalır.',
      },
      {
        prompt: 'pk çağıranın anahtarı. Yalnızca authority devam edebilsin',
        explain: 'Mesajın sözleri sana kalmış. Denetimin kendisi kalmamış.',
      },
    ],
  },
  107: {
    title: 'Kendi token’ını bas',
    summary: 'Sözleşme kendi token’ını çıkarabilir. Hangisi olduğunu sözleşme ve etiket belirler.',
    steps: [
      {
        heading: 'Her token’ın bir rengi var',
        body: [
          'NIGHT protokolden gelir. Diğer token’lar sözleşmelerden gelir ve her birinin bir rengi (color) vardır: hangi token olduğunu söyleyen 32 bayt.',
          'Buradaki unshielded, yani bakiyelerini herkes görür.',
        ],
        art: String.raw`
 sözleşme adresi   --+
                     +--> «renk»
 etiket              |
 "nightcourse:token" +

 başka sözleşme, aynı etiket
                     +--> başkası`,
      },
      {
        learn: [
          {
            heading: 'Token üretmek',
            body: ['Token’ları tek bir çağrı yaratır. Üç şeyi bilmek ister.'],
            notes: [
              'Etiketin, 32 bayta tamamlanmış hali.',
              'Kaç tane. Bunu herkes bilebilir.',
              'Kime gidecekleri.',
              'Geriye renk gelir, sözleşme onu hatırlar.',
            ],
          },
        ],
        prompt: 'Biri sözleşmeni etiketiyle birlikte kopyalayıp token basıyor. Aynı token mı?',
        options: [
          'Hayır. Onun sözleşmesinin adresi başka, renk de farklı olur',
          'Evet, etiket aynı',
          'Evet, ilk o basarsa',
          'Yalnızca Preprod’da',
        ],
        explain: 'Renk ikisinden üretilir. Kimse senin token’ını başka bir sözleşmeden basamaz.',
      },
      {
        learn: [
          {
            heading: 'Solda sözleşme, sağda insan',
            body: [
              'Alıcı ya bir sözleşmedir ya bir kullanıcı. left sözleşme, right kullanıcı demek.',
              'kernel.self() bu sözleşmenin kendi adresidir. Burada ise token’lar bir kullanıcıya gidiyor:',
            ],
          },
        ],
        prompt: 'Burada yeni token’ları kim alıyor?',
        options: [
          'Sözleşmenin kendisi',
          'mint’i çağıran kişi',
          'Midnight Foundation',
          'Bütün cüzdanlar, eşit olarak',
        ],
        explain: 'kernel.self() sözleşmenin kendi adresi. Dağıtımı daha sonra transfer yapar.',
      },
      {
        learn: [
          {
            heading: 'Kim basabilir?',
            body: ['Bu sözleşmeyi Ana ağa koydu. owner, Ana’nın anahtarının parmak izini tutuyor.'],
            tasks: [
              {
                todo: 'Ben olarak basmayı dene.',
                why: 'mint’in ilk satırı parmak izlerini karşılaştırır. Ben sahibi değil.',
              },
              { todo: 'Ana olarak bas.', why: 'Token artık var, hangisi olduğunu color söylüyor.' },
            ],
          },
        ],
        prompt: 'Yabancıların token basmasını engelle',
        explain: 'Sahip, sırrı bildiğini kanıtlar. Bu satır olmasa herkes yeni token basabilirdi.',
      },
      {
        learn: [
          {
            heading: 'Açık ya da gizli',
            body: [
              'Unshielded token’lar çoğu zincirdeki gibidir: kimde ne kadar olduğunu herkes görebilir.',
              'Shielded token’lar sahibini ve tutarı gizler. Zincir yalnızca commitment’ları (mühürlü notlar) ve nullifier’ları (notun harcandığını gösteren işaretler) tutar.',
            ],
            art: String.raw`
 unshielded    Ana    «120»
               Ben     «45»

 shielded      9f3c...  mühürlü
               51d0...  mühürlü
               e771...  harcandı`,
          },
        ],
        prompt: 'Ne tür token?',
        labels: ['Açık (unshielded)', 'Gizli (shielded)'],
        items: [
          'Bakiyeye herkes bakabilir',
          'Zincir taahhüt ve nullifier tutar',
          'NIGHT',
          'Sözleşme kimde ne kadar olduğunu okuyamaz',
        ],
        explain: 'Bu seçim, sözleşmenin neyi kendisinin izlemesi gerektiğini belirler.',
      },
      {
        prompt:
          'Yalnızca sahibi transfer yapabilsin. ownerKey() gizli anahtardan sahibin anahtarını üretir',
        explain:
          'Token taşıyan her devre kendi denetimini ister. mint’teki denetim transfer’i korumaz.',
      },
    ],
  },
  108: {
    title: 'Listede olduğunu kanıtla',
    summary: 'Merkle ağacı, hangi üye olduğunu söylemeden üyeliğini kanıtlamanı sağlar.',
    steps: [
      {
        heading: 'Kimsenin okuyamadığı davetli listesi',
        body: [
          'Her üye, ledger’daki bir ağacın yaprağı. Yaprağından köke bir yol çıkar.',
          'Bir yol bildiğini kanıtlarsın. Zincir kökü görür, yaprağını görmez.',
        ],
        art: String.raw`
             «kök»        açık
           /    \
         ##      ##
        /  \    /  \
      ##   ##  ##   ##
            |
           sen          gizli`,
      },
      {
        learn: [
          {
            heading: 'Yapraklardan köke',
            body: [
              'Her üye en altta bir hash’tir. İki komşu birlikte hash’lenir, sonra onların sonuçları, ta ki tek bir hash kalana kadar: kök (root).',
              'Tek bir yaprak değişse kök de değişir.',
            ],
            art: String.raw`
 «kök»  =  hash( A , B )

 A  =  hash( 1 , 2 )
 B  =  hash( 3 , 4 )

 1 Ana  2 «sen»  3 Cem  4 boş`,
          },
          {
            heading: 'Kanıtın, yolun',
            body: [
              'Yukarı çıkarken yalnızca komşular gerekir. Devre kökü onlardan kendisi hesaplar.',
            ],
            notes: [
              'Yolundan kökü hesaplar.',
              'Kök herkese açık olabilir, çünkü bütün üyelerde aynı.',
              'Ledger’daki ağacın kökü bu mu?',
            ],
            art: String.raw`
 sen     2
 komşu   1  -->  A
 komşu   B  -->  «kök»

 ledger’daki kök mü?   «evet»`,
          },
          {
            heading: 'Kapıdan geç',
            body: ['Listeyi Ana yönetiyor. Şu an boş.'],
            tasks: [
              {
                todo: 'Cem olarak girmeyi dene.',
                why: 'Cem ağaçta yok, köke giden bir yolu da yok.',
              },
              {
                todo: 'Ana olarak Cem’i ekle. Sonra Cem olarak gir.',
                why: 'Herkes bir üyenin girdiğini görüyor. Hangisi olduğu yazmıyor. (used ne işe yarar, 01:30’da.)',
              },
            ],
          },
        ],
        prompt: 'Bir gözlemci bu denetimden ne öğrenir?',
        options: [
          'Üyelerden birinin işlem yaptığını',
          'Hangi yaprağın kullanıldığını',
          'Üyenin gizli anahtarını',
          'Bütün üyelerin adlarını',
        ],
        explain: 'Yalnızca kök açılır, o da bütün üyelerde ortaktır.',
      },
      {
        learn: [
          {
            heading: 'Yol tek başına yetmez',
            body: [
              'Ledger herkese açık, yani yaprağına giden yolu herkes çıkarabilir. Bu yüzden devre sırrını da ister.',
            ],
            notes: [
              'Yolun başladığı yaprak.',
              'Sırrından üretilir. Onu yalnızca sen çıkarabilirsin.',
            ],
          },
        ],
        prompt: 'Bu satırı çıkarırsan ne ters gider?',
        options: [
          'Bir yabancı, bir üyenin yolunu kullanabilir',
          'Ağaç daha hızlı dolar',
          'Üyeler yerini kaybeder',
          'Kök gizli olur',
        ],
        explain: 'Yollar ledger’dan hesaplanabilir. Bu satır, yolu senin sırrına bağlar.',
      },
      {
        learn: [
          {
            heading: 'Kök durmadan değişir',
            body: [
              'Her yeni üye kökü değiştirir. Sen kanıtını hazırlarken biri katılırsa elinde eski kök kalır.',
              'HistoricMerkleTree eski kökleri hatırlar ve kabul eder. Adındaki Historic bunu anlatır.',
            ],
            art: String.raw`
 10:00  kök «7c41...»  kanıtın
 10:01  kök  b2e8...   Cem katıldı
 10:02  sen «7c41...» ile geldin

 MerkleTree           ret
 HistoricMerkleTree   «kabul»`,
          },
        ],
        prompt: 'Sen kanıtını hazırlarken biri üye oldu. Kanıtın neden hâlâ geçerli?',
        options: [
          'HistoricMerkleTree eski kökleri de kabul eder',
          'Yeni üyeler bir gün bekler',
          'Kanıt kendini günceller',
          'Kök hiç değişmez',
        ],
        explain: 'Düz MerkleTree yalnızca son kökü kabul eder, orada kanıtın geçmezdi.',
      },
      {
        prompt: 'Listede üç üye var. Ne kadar iyi gizlenirsin?',
        options: [
          'Kötü. Gözlemci üçte bir ihtimalle doğru bilir',
          'Kusursuz, kanıt kanıttır',
          'Hiç, adın herkese açık',
          'Ücrete bağlı',
        ],
        explain: 'Üyelerin arasında saklanırsın. Ne kadar çok olurlarsa o kadar iyi.',
      },
      {
        learn: [
          {
            heading: 'Ağacı dik',
            body: [
              'Ledger’da members’ı tanımla, uygulaman okuyabilsin. 10 katlı bir HistoricMerkleTree, yaprakları Bytes<32> türünde.',
            ],
            explain: '10 kat 1.024 üyeye yer açar: 2’nin kendisiyle on kez çarpımı.',
          },
        ],
        prompt: 'member değerini members adlı ağaca ekle',
        explain: 'Eklenen değer bir hash. Herkese açık, ama kimsenin adını söylemiyor.',
      },
    ],
  },
  109: {
    title: 'Herkese tek giriş',
    summary: 'Nullifier hakkının kullanıldığını işaretler, kimin hakkı olduğunu göstermez.',
    steps: [
      {
        heading: 'İsimsiz bilet koçanı',
        body: [
          'Kimin girdiğini kimse bilmiyorsa, birinin iki kez girmesini nasıl önlersin? Aynı sır her zaman aynı koçanı üretir.',
          'Sözleşme gördüğü koçanları saklar. Bu koçana nullifier denir.',
        ],
        art: String.raw`
 sır     ####  -->  «51d0...»

 kullanılanlar
 [ 9f3c... ]
 [ «51d0...» ]   var, reddedildi
 [ e771... ]

 kimin?  bilinmiyor`,
      },
      {
        learn: [
          {
            heading: 'Koçanı üret',
            body: ['Koçan, sırrının hash’idir. Yalnızca senindir ama kimin olduğunu göstermez.'],
            notes: [
              'Sırrın.',
              'Bir etiket: bu hash bilet için.',
              'Aynı sır, aynı koçan. Her seferinde.',
            ],
          },
          {
            heading: 'Kullanılan koçanların kutusu',
            body: [
              'Sözleşme hangi koçanları gördüğünü hatırlamalı. Set bunun için var: bir değer içinde ya bir kez vardır ya hiç yoktur.',
            ],
            notes: ['x içinde var mı?', 'x’i içine koyar.'],
          },
          {
            heading: 'İki kez gir',
            body: ['Ben bir üye.'],
            tasks: [
              {
                todo: 'Ben olarak gir.',
                why: 'used içinde artık bir koçan var. Ben’in olduğunu söyleyen bir şey yok.',
              },
              { todo: 'Ben olarak bir daha gir.', why: 'Aynı sır, aynı koçan ve o zaten kutuda.' },
            ],
          },
        ],
        prompt: 'Giriş denetimini sıraya koy',
        explain: 'Koçanı üret, yeni olduğuna bak, sonra sakla.',
      },
      {
        learn: [
          {
            heading: 'Sormak da ele verir',
            body: [
              'Koçanın kutuda mı diye bakmak için işlemin onu söylemesi gerekir. Ledger’a sorulan soru da kayıt kadar açıktır.',
              'Bu yüzden derleyici yalnızca yazarken değil, burada da disclose() ister.',
            ],
          },
        ],
        prompt: 'Derleyici bu satırı reddediyor. Neden?',
        options: [
          'Ledger’da bir şey aramak, ne aradığını gösterir',
          'member() yalnızca listelerde çalışır',
          'Nullifier’lar karşılaştırılamaz',
          'assert iki koşul ister',
        ],
        explain:
          'nul senin sırrından üretildi. Derleyici bunu disclose() ile açıkça söylemeni istiyor.',
      },
      {
        learn: [
          {
            heading: 'İki etiket onları ayırır',
            body: [
              'Sırrın iki hash üretir: biri üye listesi, biri bilet için. Etiketler sayesinde kimse ikisinin aynı kişiye ait olduğunu göremez.',
            ],
            art: String.raw`
 sır + "member" --> 9f3c...
 sır + "ticket" --> «51d0...»

 aynı kişi mi?  «kimse bilemez»`,
          },
        ],
        prompt: 'Üye kaydın ile biletin hash’te farklı etiketler kullanıyor. Neden?',
        options: [
          'Etiket aynı olsa iki hash tutar ve seni gösterirdi',
          'Etiketler hash’i hızlandırır',
          'Derleyici onları numaralandırır',
          'Üyeler okuyabilsin diye',
        ],
        explain: 'Aynı sır, aynı etiket, aynı hash. Herkes bileti üyeye bağlayabilirdi.',
      },
      {
        prompt:
          'Ömür boyu tek giriş değil, etkinlik başına tek giriş istiyorsun. Hash’e ne eklersin?',
        options: [
          'Etkinliğin numarasını',
          'Üyenin adını',
          'Her seferinde rastgele bir değer',
          'İşlem ücretini',
        ],
        explain:
          'Böylece her etkinliğin ayrı koçanı olur. Rastgele değer, tekrar tekrar girmeye izin verirdi.',
      },
      {
        learn: [
          {
            heading: 'Önce yalnızca denetim',
            body: ['used içinde zaten varsa nul’u reddet. Koşulun önündeki ! “değil” demek.'],
            explain: 'Sesli oku: used içinde nul olmadığından emin ol.',
          },
        ],
        prompt: 'İki satır: nul daha önce used’a girdiyse reddet, sonra onu used’a ekle',
        explain: 'Önce denetle, sonra kaydet. İkinci satırı unutursan bilet sonsuza kadar geçer.',
      },
    ],
  },
  110: {
    title: 'Bir ağa yükle',
    summary: 'Önce yerelde, sonra Preprod’da dene. Proof server’ı ve sürümleri elinde tut.',
    steps: [
      {
        heading: 'Yüklenen ne?',
        body: [
          'Derleyince kodu ve her devre için iki anahtar alırsın. Biri kanıt üretir, diğeri kanıtı denetler.',
          'Yüklemek (deploy), başlangıç durumunu ve denetleme anahtarlarını ağa koyar. Karşılığında bir adres alırsın.',
        ],
        art: String.raw`
 lock.compact
      |
   derle
      |
      +--> üretme anahtarı  sende
      +--> denetleme anah. --+
      +--> ilk durum       --+
                             v
                         «adres»`,
      },
      {
        learn: [
          {
            heading: 'Kilidi derle',
            body: [
              'Komut compact compile. Arkasından dosyan, sonra sonucun gideceği klasör gelir.',
              'Dosyan lock.compact, klasör managed/lock. Komutun tamamını yaz.',
            ],
            explain: 'compile’dan sonra +0.37.0 yazarak belirli bir sürümü isteyebilirsin.',
          },
          {
            heading: 'Klasörde ne var?',
            body: [
              'contract/ uygulaman için. keys/ her devre için iki anahtar tutar: prover key kanıt üretir, verifier key denetler.',
              'Ağa yalnızca verifier key’ler ve ilk durum gider.',
            ],
            art: String.raw`
 managed/lock/
   contract/   JavaScript
   keys/       set.prover
               «set.verifier»
               clear.prover
               «clear.verifier»
   zkir/       kanıtlayıcı için`,
          },
          {
            heading: 'DUST yoksa hareket yok',
            body: [
              'Ağa koymak bir işlemdir ve işlemler DUST harcar. DUST satın alınmaz, onu NIGHT üretir.',
              'Preprod’da bir faucet sana bedava tNIGHT verir. Onu kaydet, biraz DUST birikmesini bekle, sonra sözleşmeni koy.',
            ],
          },
        ],
        prompt: 'Preprod’daki ilk sözleşmen',
        lines: [
          'Faucet’ten tNIGHT iste',
          'DUST üretmesi için kaydet',
          'DUST ile ödeyip yükle',
          'Sözleşme adresini sakla',
          'O adresteki bir devreyi çağır',
        ],
        explain: 'DUST yoksa işlem de yok. Bu yüzden faucet en başta.',
      },
      {
        learn: [
          {
            heading: 'Çalışacak üç yer',
            body: ['Aynı sözleşme hepsinde çalışabilir.'],
            notes: [
              'Bilgisayarında. Hızlıdır, istediğin zaman baştan başlarsın.',
              'Herkese açık test ağı. Token’larının değeri yoktur.',
              'Gerçek ağ. Burada hatalar para kaybettirir.',
            ],
          },
        ],
        prompt: 'Hangi ağ uyar?',
        labels: ['Yerel', 'Preprod', 'Mainnet'],
        items: [
          'Bir fikri saatte yirmi kez denemek',
          'Yayından önceki son kontrol',
          'Gerçek değeri olan token’lar',
          'İlk bloktan itibaren parası olan bir cüzdan',
        ],
        explain: 'Yerelde başla, Preprod’da bitir, Mainnet’e bilerek geç.',
      },
      {
        learn: [
          {
            heading: 'Kanıtlayan her şeyi görür',
            body: [
              'Kanıt üretmek için gizli girdilerin gerekir: anahtar, teklif, tuz. Bunu yapan programın adı proof server.',
              'Ağ onları hiç görmez, ama proof server görür.',
            ],
            art: String.raw`
 anahtar, teklif, tuz
       |
       v
 «proof server»   hepsini görür
       |
     kanıt
       v
 ağ             bunu görür`,
          },
        ],
        prompt: 'Proof server nerede çalışmalı?',
        options: [
          'Kullanıcının kendi makinesinde',
          'Herhangi bir ücretsiz açık sunucuda',
          'Blok gezgininde',
          'Sözleşmenin içinde',
        ],
        explain: 'Gizli girdiler ona gider, yani onu kim çalıştırıyorsa okuyabilir.',
      },
      {
        prompt: 'Ağ her devre için ne saklar?',
        options: [
          'Kanıtlarını denetleyen anahtarı',
          'Kanıtlarını üreten anahtarı',
          'witness’ların arkasındaki kodu',
          'Kullanıcıların gizli anahtarlarını',
        ],
        explain: 'Düğümlerin yalnızca denetlemesi gerekir. Kanıt, kullanıcının tarafında üretilir.',
      },
      {
        learn: [
          {
            heading: 'Sürümün ne?',
            body: [
              'Ağa koymadan önce derleyicini dokümandaki destek tablosuyla karşılaştır. compact compile komutunun arkasına --version ekle.',
            ],
            explain: 'Tabloda her ağ için hangi sürümlerin birlikte çalıştığı yazar.',
          },
        ],
        prompt: 'Derleniyor, ama ağ işlemlerini reddediyor. Önce neye bakarsın?',
        options: [
          'Derleyici, Midnight.js ve ağ sürümlerinin birbirine uyup uymadığına',
          'Sözleşmenin yeterince uzun olup olmadığına',
          'Devre adlarının İngilizce olup olmadığına',
          'Bugün başkasının yükleme yapıp yapmadığına',
        ],
        explain:
          'Midnight dokümanlarındaki destek tablosu (support matrix), birlikte denenmiş sürümleri listeler.',
      },
    ],
  },
  111: {
    title: 'Her oyuncuya bir satır',
    summary: 'Map her anahtar için bir değer tutar. İkisini de herkes okur.',
    steps: [
      {
        heading: 'Ledger’da bir tablo',
        body: [
          'Tek bir alan tek değer tutar. Map ise istediğin kadarını tutar, her birini anahtarıyla bulursun.',
          'insert() satır yazar, lookup() satırı okur, member() satırın olup olmadığını söyler.',
        ],
        art: String.raw`
 anahtar      değer
 +----------+--------+
 | 9f3c...  |     40 |
 | «51d0...»  |     «55» |
 | e771...  |     12 |
 +----------+--------+

 lookup(51d0...)  -->  «55»`,
      },
      {
        learn: [
          {
            heading: 'Tablo nasıl tanımlanır?',
            body: ['Bir satırın nasıl göründüğünü açılı ayraçların içine yazarsın.'],
            notes: [
              'Bir tablo: önce anahtarın, sonra değerin türü.',
              'Anahtar: puan kimin?',
              'Değer: kaç puan?',
            ],
          },
          {
            heading: 'Satır yazmak',
            body: [
              'Önce anahtar, sonra değer gelir. İkisi de ledger’a gider, bu yüzden ikisine de disclose() gerekir.',
            ],
          },
        ],
        prompt: 'Tabloya bir puan yaz',
        explain: 'insert önce anahtarı, sonra değeri alır.',
      },
      {
        learn: [
          {
            heading: 'Tabloyu doldur',
            body: ['Her satır bir oyuncuya ait.'],
            tasks: [
              { todo: 'Ana için 40 puan kaydet.', why: 'Yeni bir satır: anahtar Ana, değer 40.' },
              {
                todo: 'Şimdi Ana için 55 puan kaydet.',
                why: 'Dikkatli bak: Ana için hâlâ tek satır var.',
              },
            ],
          },
        ],
        prompt: 'Luna önce 40, sonra 55 kaydediyor. Map’te Luna için ne var?',
        options: ['55', '95', '40', 'İkisi de, arka arkaya'],
        explain: 'Bir anahtarın tek değeri olur. Yeniden yazınca eskisinin yerine geçer.',
      },
      {
        learn: [
          {
            heading: 'Okumadan önce bak',
            body: ['Şu ana kadar yalnızca Ana’nın puanı var.'],
            tasks: [
              {
                todo: 'Ben’in puanını sor.',
                why: 'Ben için satır yok, sözleşme de bunu açıkça söylüyor.',
              },
              {
                todo: 'Ben için bir puan kaydet ve yeniden sor.',
                why: 'lookup artık bir şey buluyor, uygulamaya da sayı geliyor.',
              },
            ],
          },
        ],
        prompt: 'Puanı olmayan bir oyuncuda bu satır ne yapar?',
        options: [
          'Çağrıyı anlaşılır bir mesajla durdurur',
          'Oyuncuya sıfır verir',
          'Oyuncuyu tabloya ekler',
          'Bir puan gelene kadar bekler',
        ],
        explain: 'Önce member() ile sor, sonra oku. Böylece olmayan bir satıra güvenmezsin.',
      },
      {
        learn: [
          {
            heading: 'Anahtarlar da açık',
            body: [
              'İnsanın aklına yalnızca değerler gelir. Oysa anahtar hemen yanında durur ve herkes ikisini de okur.',
            ],
            art: String.raw`
 herkesin gördüğü

 anahtar      değer
 «Ana»             55
 «Ben»            120`,
          },
        ],
        prompt: 'Derleyici bu satırı reddediyor. Neden?',
        options: [
          'Anahtar da ledger’a yazılıyor, bu yüzden disclose() ister',
          'Anahtar sayı olmak zorunda',
          'insert tek değer alır',
          'Puan önce gelmeli',
        ],
        explain: 'Map’te anahtarlar da değerler kadar açıktır.',
      },
      {
        prompt: 'Kimsenin adını göstermeyen bir puan tablosu istiyorsun. Anahtar ne olsun?',
        options: [
          'Oyuncunun sırrının etiketli bir hash’i',
          'Oyuncunun adı',
          'Oyuncunun gizli anahtarı',
          'Puanın kendisi',
        ],
        explain: 'Oyuncu satırın kendisine ait olduğunu kanıtlar, tablo ise kim olduğunu söylemez.',
      },
      {
        learn: [
          {
            heading: 'Önce denetimi yaz',
            body: [
              'scores içinde player için satır yoksa bir mesajla dur. Olup olmadığını member() söyler.',
            ],
            explain: 'player’ı sormak player’ı gösterir, bu yüzden burada da disclose() gerekir.',
          },
        ],
        prompt: 'player için kayıtlı puanı döndür',
        explain: 'Okurken de disclose() gerekir: hangi satıra baktığını herkes görür.',
      },
    ],
  },
  112: {
    title: 'Bir arada tut',
    summary: 'struct birbirine ait değerleri toplar, enum seçenekleri adlandırır.',
    steps: [
      {
        heading: 'Kendi türlerin',
        body: [
          'Biletin bir koltuğu, bir de türü var. struct ikisini tek değer yapar, böylece birlikte saklar ve taşırsın.',
          'Bilet türü ise bir enum: kısa bir isim listesi. Listede olmayan bir şey yazılamaz.',
        ],
        art: String.raw`
 «Ticket»
 +------------------+
 | seat   12        |
 | kind   STUDENT   |
 +------------------+

 «Kind»
   STANDARD | STUDENT`,
      },
      {
        learn: [
          {
            heading: 'struct: birbirine ait şeyler',
            body: [
              'Bilet, bir koltuk ve bir türdür. struct ile ikisini tek değer olarak taşırsın.',
            ],
            notes: [
              'Yeni türünün adı.',
              'Bir alan: ad, iki nokta, tür.',
              'Alanın türü kendi yazdığın bir tür olabilir.',
            ],
          },
          {
            heading: 'enum: listeden biri',
            body: [
              'Türü sayıyla da yazabilirdin, ama 1’in ne olduğunu kim hatırlar? enum seçeneklere ad verir, başkasına da izin vermez.',
            ],
            notes: ['Türün adı.', 'Birini böyle seçersin.'],
          },
        ],
        prompt: 'struct mı, enum mu?',
        items: [
          'Bir isim ve son kullanma tarihi',
          'Açık, kapalı veya tükendi',
          'Bir tutar ve kime gideceği',
          'Dört yönden biri',
        ],
        explain: 'Aynı anda birkaç değer: struct. Listeden tek biri: enum.',
      },
      {
        learn: [
          {
            heading: 'Bir tane yap ve sakla',
            body: ['Her alana bir değer vererek bilet oluşturursun.'],
            notes: [
              'Solda alan, sağda devrenin girdisi.',
              'Biletin tamamı holder anahtarıyla tabloya girer.',
            ],
          },
        ],
        prompt: 'Bir öğrenci bileti oluştur',
        explain: 'Her alanın adını yazar, değerini verirsin.',
      },
      {
        learn: [
          {
            heading: 'Koltuk ayır',
            body: ['tickets bir Map: her kişiye bir bilet.'],
            tasks: [
              {
                todo: 'Ana’ya 12 numaralı koltuğu ayır.',
                why: 'Ledger’da tek bir değer var, iki alan da içinde.',
              },
              {
                todo: 'Ana’nın koltuğunu sor.',
                why: 'lookup() bileti buldu, ama geriye yalnızca numara geldi.',
              },
            ],
          },
        ],
        prompt: 'Sondaki .seat ne yapar?',
        options: [
          'Biletin içinden tek bir alanı alır',
          'Yeni bir koltuk ayırır',
          'Diğer alanları gizler',
          'Koltukları sayar',
        ],
        explain: 'lookup biletin tamamını getirir, .seat içinden numarayı alır.',
      },
      {
        learn: [
          {
            heading: 'Bileti oluştur',
            body: ['t adında bir sabit yap: girdideki seat ile STUDENT türünde bir Ticket.'],
            explain: 'const bir değere ad verir. Sonradan değiştirilemez.',
          },
        ],
        prompt: 'Bu satırdan sonra herkes ne görür?',
        options: [
          'Biletin bütün alanlarını',
          'Yalnızca koltuğu',
          'Yalnızca türünü',
          'Hiçbir şeyi, struct’lar gizlidir',
        ],
        explain: 'Bir struct’ı açmak, içindeki her şeyi açmaktır. Gizli kalacakları içine koyma.',
      },
      {
        prompt: 'Gösteriye üçüncü bir bilet türü geliyor. Nereye yazılır?',
        options: [
          'enum’daki listeye, yeni bir isim olarak',
          'Koltuk numarasına',
          'İkinci bir ledger’a',
          'Hiçbir yere, enum iki değer alır',
        ],
        explain: 'enum’a istediğin kadar isim yazabilirsin.',
      },
      {
        prompt: 'Ticket adında bir struct yaz: seat Uint<16>, kind ise Kind türünde',
        explain: 'Önce ad, sonra tür, her alanın arkasına virgül.',
      },
    ],
  },
  113: {
    title: 'Çarpışmadan say',
    summary: 'Bir değeri okumak kanıtını ona bağlar. Counter okumadan ekler.',
    steps: [
      {
        heading: 'İki kişi, tek sayı',
        body: [
          'Bu satır sayıyı okur, bir ekler, geri yazar. Kanıtın artık okuduğun sayıya bağlı.',
          'Biri senden önce davranırsa o sayı eskir ve ağ işlemini reddeder.',
        ],
        art: String.raw`
 visits = 27

 Ana   27 okur   28 yazar   tamam
 Bo    «27» okur   28 yazar   «X»

 visits = 28`,
      },
      {
        learn: [
          {
            heading: 'Çarpıştır',
            body: ['Bu sözleşme ziyaretçileri sıradan bir sayıyla sayıyor.'],
            tasks: [
              {
                todo: 'Ana ile Ben’i aynı anda gönder.',
                why: 'İki kanıt da “0 okudum” diyordu. Ben’inki vardığında ledger’da çoktan 1 yazıyordu. İki ziyaretçi geldi, biri sayıldı.',
              },
            ],
          },
          {
            heading: 'Kanıt neye bağlı?',
            body: [
              'Satırı sağdan sola oku: sayıyı al, bir ekle, sonucu yaz. Kanıt tam olarak bunu söyler, aldığı sayı da içinde.',
            ],
            notes: [
              'O anki değeri okur. Bundan sonra değişmemesi gerekir.',
              'Topladıktan sonra hangi türü istediğini yeniden söylersin.',
            ],
          },
        ],
        prompt: 'Ana ile Bo ikisi de 27’yi okudu. Ana’nın işlemi önce ulaştı. Bo’nunki ne olur?',
        options: [
          'Reddedilir, çünkü sayı artık 27 değil',
          'Sayıyı 29 yapar',
          'Ana’nın ziyaretinin üstüne yazar',
          'Ertesi günü bekler',
        ],
        explain: 'Bo 27 hakkında bir şey kanıtladı. Ledger’da ise artık 28 yazıyor.',
      },
      {
        learn: [
          {
            heading: 'Bir tane daha iste',
            body: [
              'increment “yeni değer 28” demez, “bir tane daha” der. O sırada sayı kaç olursa olsun bu doğrudur.',
            ],
          },
          {
            heading: 'Aynı kalabalık, bu kez Counter ile',
            body: ['Burada yalnızca visits’in türü farklı.'],
            tasks: [
              {
                todo: 'İkisini yine aynı anda gönder.',
                why: 'İkisi de geçti, visits 2 oldu. Kimse beklemedi.',
              },
            ],
          },
        ],
        prompt: 'Burada iki kişi aynı anda işlem yapabiliyor. Neden?',
        options: [
          'Sayıyı okumadan bir artmasını ister',
          'Sayıyı herkese kilitler',
          'Kanıtın dışında çalışır',
          'Rastgele bir sayı seçer',
        ],
        explain:
          'Counter’a yalnızca “bir ekle” isteği gider. Bu, sayı kaç olursa olsun geçerlidir.',
      },
      {
        prompt: 'Kanıt o anki değere bağlı mı?',
        labels: ['Bağlı', 'Serbest'],
        items: [
          'visits = visits + 1',
          'round.increment(1)',
          'Değerin 27 olduğunu denetlemek',
          'Bir Counter’da round += 1',
        ],
        explain: 'Counter’da +=, increment yazmanın kısa yoludur.',
      },
      {
        learn: [
          {
            heading: 'Yine de olursa',
            body: [
              'Bazı kurallar o anki değere bakmak zorunda, örneğin “yer kaldı mı?”. O zaman iki kişi yine çarpışabilir.',
              'Bu bir felaket değil. Kanıt yapıldığında doğruydu, yalnızca eskidi.',
            ],
          },
        ],
        prompt: 'Bo’nun işlemi reddedildi. Uygulama ne yapmalı?',
        options: [
          'Yeni sayıyı okuyup yeni bir kanıt üretmeli',
          'Aynı kanıtı yeniden göndermeli',
          'Bo’ya yeni cüzdan açmalı',
          'Ücreti yükseltmeli',
        ],
        explain: 'Eski kanıt eski sayı hakkında. Yeniden göndermek işe yaramaz.',
      },
      {
        prompt: 'increment() bir Uint<16> alıyor. Tek çağrıda en fazla kaç ekler?',
        options: ['65.535', '16', '255', 'İstediğin kadar'],
        explain: '16 bit 0’dan 65.535’e kadar gider. Sayacın kendisi bunun çok üstüne çıkabilir.',
      },
      {
        learn: [
          {
            heading: 'Okumadan say',
            body: ['visits bir Counter. Bir ziyaret ekle.'],
            explain: 'İki yazım da yalnızca bir tane daha ister.',
          },
        ],
        prompt: 'Aynı anda gelen iki ziyaretçi de geçebilsin. visits’in türünü değiştir',
        explain: 'increment() yalnızca Counter’da vardır. Düz bir sayıda derleyici seni durdurur.',
      },
    ],
  },
  114: {
    title: 'Hep biten döngüler',
    summary: 'Devrenin boyu sabittir, bu yüzden her döngünün uzunluğu da sabittir.',
    steps: [
      {
        heading: 'Derleyici önce sayar',
        body: [
          'Devre sabit bir denetim dizisine dönüşür. Derleyici, döngünün kaç kez döneceğini kimse çağırmadan önce bilmek zorunda.',
          'Vector buna çok uygun, çünkü uzunluğu türünün parçası.',
        ],
        art: String.raw`
 prices: Vector<«4», Uint<32>>

 [ 3 ] [ 5 ] [ 2 ] [ 4 ]
   |     |     |     |
 bak   bak   bak   bak

 hep «4», asla fazlası değil`,
      },
      {
        learn: [
          {
            heading: 'Fiyatlar sırayla',
            body: [
              'prices bir Vector<4, …>: tam dört değerlik bir sıra. Döngü onları tek tek alır.',
            ],
            notes: [
              'Sırası gelen değerin adı.',
              'Değerlerin geldiği yer.',
              'Her fiyat için bir kez çalışır.',
            ],
          },
          {
            heading: 'Derleyici bunu neye çevirir?',
            body: [
              'Devre başa dönemez. Bu yüzden derleyici her turu açıkça yazar, döngü ortadan kalkar.',
              'Bunun için tur sayısını bilmesi gerekir.',
            ],
            art: String.raw`
 «4 tur» 4 satıra dönüşür

 assert(fiyat 1 > 0)
 assert(fiyat 2 > 0)
 assert(fiyat 3 > 0)
 assert(fiyat 4 > 0)`,
          },
          {
            heading: 'Sepeti denetle',
            body: ['Dört yer, dört fiyat.'],
            tasks: [
              {
                todo: 'Fiyatları olduğu gibi denetle.',
                why: 'Dördü de geçti, hiçbiri cihazdan çıkmadı.',
              },
              {
                todo: 'Bir fiyatı 0 yap ve yeniden denetle.',
                why: 'Tek bir kötü fiyat bütün çağrıyı durdurmaya yeter.',
              },
            ],
          },
        ],
        prompt: 'n, devrenin bir girdisi. Bu neden derlenmiyor?',
        options: [
          'Tur sayısı derleme anında belli olmalı',
          'Döngüler 1’den başlamalı',
          'n için disclose() gerekiyor',
          'Compact’te döngü yok',
        ],
        explain: 'n yerine düz bir sayı ya da bir Vector yazarsan derleyici sayabilir.',
      },
      {
        prompt: 'Derleyici bu sayıyı biliyor mu?',
        labels: ['Biliyor', 'Bilmiyor'],
        items: [
          'Vector<4, Uint<32>> uzunluğu',
          'Çağıranın gönderdiği girdi',
          'Kodda yazan 10',
          'Bir witness’ın döndürdüğü',
        ],
        explain: 'Kodda yazan baştan bellidir. Kullanıcının getirdiği sonradan belli olur.',
      },
      {
        learn: [
          {
            heading: 'fold bir şeyi yanında taşır',
            body: [
              'Toplam için o ana kadar ne biriktiğini hatırlaman gerekir. fold bunu yapar. Ona her değerde ne olacağını söyleyen küçük bir devre verirsin.',
            ],
            notes: [
              'Şimdiye kadar biriken.',
              'Sıradaki değer.',
              'Yeni toplam. Bir sonraki tura geçer.',
            ],
          },
        ],
        prompt: 'fold, bir devreyi bütün fiyatlarda çalıştırır. Hangisi onları toplar?',
        explain: 'fold sırayla devreyi, başlangıç değerini ve Vector’ü alır.',
      },
      {
        prompt: 'Fiyatlar 3, 5, 2 ve 4. fold ne verir?',
        explain: '0’dan başlar, toplamı taşıyarak gider: 3, 8, 10, 14.',
      },
      {
        learn: [
          {
            heading: 'Kasada öde',
            body: ['checkout dört fiyatı fold ile toplar.'],
            tasks: [
              {
                todo: '3, 5, 2 ve 4 ile kasaya git.',
                why: '14, tam hesapladığın gibi. Ledger’da yalnızca toplam var.',
              },
              {
                todo: 'Yalnızca iki şey al: son iki fiyatı 0 yap.',
                why: 'Yine dört yerin hepsinden geçer. Sıfırlar toplamı değiştirmez.',
              },
            ],
          },
        ],
        prompt: 'Sepet on ürün alıyor, bugün üç ürün var. Nasıl toplarsın?',
        options: [
          'On yer kullanır, yedisini 0 bırakırım',
          'Her sepet için sözleşmeyi değiştiririm',
          'Döngüyü üçten sonra durdururum',
          'On işlem gönderirim',
        ],
        explain: 'Her seferinde on yeri kanıtlarsın. Boş olanlar toplama bir şey katmaz.',
      },
      {
        learn: [
          {
            heading: 'fold’u yaz',
            body: [
              'prices’ı add ile topla, 0’dan başla, sonucu total’a yaz. Toplam herkese açık olabilir.',
            ],
            explain: 'Devre, başlangıç değeri, vektör. Sonra disclose(), çünkü total ledger’da.',
          },
        ],
        prompt: 'prices içinde gez, her price’ın 0’dan büyük olduğunu denetle',
        explain: 'Dört fiyat, dört denetim. Derleyici hepsini devreye yazar.',
      },
    ],
  },
  115: {
    title: 'Bir kez ayarla',
    summary: 'sealed alan yüklenirken yazılır. Sonra hiçbir devre onu değiştiremez.',
    steps: [
      {
        heading: 'Yerinde duran kural',
        body: [
          'constructor bir kez, sözleşme ağa yüklenirken çalışır. Başlangıç değerlerini orada verirsin.',
          'Bir alanı sealed yaparsan, ondan sonra hiçbir devre oraya yazamaz.',
        ],
        art: String.raw`
 yükleme           sonraki çağrılar
   |                   |
 constructor         buy()
   |                   |
   v                   v
 capacity «100»      sold  41
 «sealed»            değişebilir`,
      },
      {
        learn: [
          {
            heading: 'Bir kez, en başta',
            body: ['constructor bir devre değildir. Sonradan kimse çağıramaz.'],
            notes: [
              'Sözleşme ağa konurken çalışır, sonra bir daha asla.',
              'Buna sözleşmeyi ağa koyan karar verir.',
              'Ledger’daki ilk değer.',
            ],
          },
          {
            heading: 'Bir kelime onu kesinleştirir',
            body: [
              'sealed olmadan, yazdığın herhangi bir devre capacity’yi sonradan değiştirebilirdi. sealed varsa derleyici öyle bir devreyi reddeder.',
              'İnsanlar bilet almadan önce bunu koddan görebilir.',
            ],
          },
        ],
        prompt: 'Koltuk sayısını yüklemeden sonra kilitle',
        explain: 'sealed, export ile ledger arasına yazılır.',
      },
      {
        prompt: 'capacity sealed. Bu devreye ne olur?',
        options: [
          'Derleyici reddeder',
          'Yalnızca sahibinde çalışır',
          'Bir kez çalışır, bir daha çalışmaz',
          'Ücreti iki katına çıkar',
        ],
        explain: 'Hatayı yayından önce görürsün, kızgın bir kullanıcıdan duymazsın.',
      },
      {
        learn: [
          {
            heading: 'Bilet satmak',
            body: ['İki satır yeter: denetle, sonra say.'],
            notes: [
              'sold hâlâ capacity’den küçük mü?',
              'Değilse alıcının uygulamasına giden mesaj.',
              'Bir bilet daha satıldı.',
            ],
          },
          {
            heading: 'Hepsini sat',
            body: ['Bunu ağa koyan kişi 2 koltuk seçmiş.'],
            tasks: [
              {
                todo: 'Ana olarak bir bilet, Ben olarak bir bilet al.',
                why: 'sold, capacity’ye yetişti.',
              },
              {
                todo: 'Şimdi Cem de istiyor.',
                why: '2, 2’den küçük değil. Artık kimse koltuk da ekleyemez.',
              },
            ],
          },
        ],
        prompt: 'capacity 100 ve 100 bilet satıldı. buy() ne yapar?',
        options: [
          '“Sold out” diyerek durur',
          '101. bileti satar',
          'Kapasiteyi artırır',
          'Sayacı sıfırlar',
        ],
        explain: '100, 100’den küçük değil. Denetim tutmaz.',
      },
      {
        learn: [
          {
            heading: 'Başlangıç değerini ver',
            body: ['constructor içinde seats’i capacity’ye yaz. Bu bir girdi, derleyiciyi unutma.'],
            explain: 'constructor’ın girdileri de sen aksini söyleyene kadar gizli sayılır.',
          },
        ],
        prompt: 'Kilitli mi olsun, açık mı?',
        labels: ['sealed', 'Açık'],
        items: [
          'Salondaki koltuk sayısı',
          'Şu ana kadar satılan bilet',
          'Oylamanın biteceği gün',
          'Şu anki en yüksek teklif',
        ],
        explain: 'İnsanların katılırken güvendiğini kilitle. Değişmesi gerekeni açık bırak.',
      },
      {
        prompt: 'sealed, alanı kimin okuyabileceği hakkında ne söyler?',
        options: [
          'Hiçbir şey. Alan ledger’da, herkes okur',
          'Yalnızca sahibi okur',
          'Kimse okuyamaz',
          'Üyeler okur',
        ],
        explain: 'sealed yazmakla ilgilidir, gizlemekle değil.',
      },
      {
        prompt: 'buy için iki satır: sold, capacity’ye ulaştıysa dur, yoksa sold’a bir ekle',
        explain: 'Önce denetim gelir. Tersini yazarsan son koltuğu satamazsın.',
      },
    ],
  },
  116: {
    title: 'Bölmeden böl',
    summary: 'Zor işi cihaz yapsın. Devre yalnızca cevabı denetler.',
    steps: [
      {
        heading: 'Compact’te / yok',
        body: [
          'Compact toplar, çıkarır, çarpar. Bölme ve ondalık sayı yoktur.',
          'Bu yüzden bölmeyi cihazındaki bir witness yapar. Devre de geri çarpıp sonucun tutup tutmadığına bakar.',
        ],
        art: String.raw`
 17, 5 kişiye

 witness   kişi başı «3», kalan «2»

 devre     3 * 5 + 2 = 17   tamam
           2 < 5            tamam`,
      },
      {
        learn: [
          {
            heading: 'Kim ne yapıyor?',
            body: ['Cihazın bölmede iyi. Devre denetlemede iyi. İşi paylaşırlar.'],
            notes: [
              'Cihazına sorulan soru: total bölü people?',
              'Bir arada iki cevap: kişi başına düşen ve kalan.',
            ],
          },
          {
            heading: 'Tersinden denetle',
            body: ['3’ün doğru olduğunu çarparak görürsün: 3 kere 5, artı 2, 17 eder.'],
            notes: [
              'İki cevabı ayırır.',
              'Gereğinden fazla artırılmamış olmalı.',
              'Geri çarpınca toplamı vermeli.',
            ],
          },
          {
            heading: 'Böl, sonra yalan söyle',
            body: ['Cihaz dürüst de olabilir, hile de yapabilir.'],
            tasks: [
              {
                todo: '17’yi 5 kişiye dürüstçe böl.',
                why: 'Kişi başı 3, kalan 2. Ledger’a yalnızca share gitti.',
              },
              {
                todo: 'Aynısını yalancı bir cihazla yap.',
                why: 'Getirdiği sayılara bak. Toplamı 17 ediyor ama kalan fazla büyük.',
              },
            ],
          },
        ],
        prompt: 'Bölmeyi cihazına yaptıran kelime hangisi?',
        explain: 'witness’ın sözleşmede gövdesi yoktur. Cevabı uygulama getirir.',
      },
      {
        prompt: '20, 6 kişiye bölünüyor. Hangi cevap iki denetimden de geçer?',
        options: [
          'Kişi başı 3, kalan 2',
          'Kişi başı 2, kalan 8',
          'Kişi başı 4, kalan 4',
          'Kişi başı 3, kalan 0',
        ],
        explain: '3 * 6 + 2 = 20 eder ve 2, 6’dan küçüktür.',
      },
      {
        prompt: 'Bu satırı çıkar. 17, 5 kişiye bölünürken hangi yanlış cevap geçer?',
        options: [
          'Kişi başı 2, kalan 7',
          'Kişi başı 4, kalan 2',
          'Kişi başı 3, kalan 3',
          'Kişi başı 5, kalan 0',
        ],
        explain: '2 * 5 + 7 de 17 eder. O satır olmasa hileci herkese daha az dağıtabilirdi.',
      },
      {
        learn: [
          {
            heading: 'Virgülsüz yüzde',
            body: [
              'Compact’te 2,5 yoktur. Bu yüzden daha küçük parçalarla sayarsın, kuruş gibi: 2,50 değil, 250.',
              'Yüzdelerde bütün 10.000 parçaya bölünür.',
            ],
            art: String.raw`
 %100     10.000 parça
 %10       1.000
 %1          100
 %0,5         50`,
          },
        ],
        prompt: '%2,5’lik bir ücreti ondalık kullanmadan nasıl yazarsın?',
        options: ['10.000’de 250', '100’de 2,5', '100’de 25', '0,025'],
        explain: 'Yüzdenin yüzde birine baz puan denir. 10.000 tanesi %100 eder.',
      },
      {
        learn: [
          {
            heading: 'Her bölme bir şey atar',
            body: [
              'Tam sayılar artanı tutamaz. 90 bölü 10.000, 0 verir. Sıfırı sonradan çarpmak da kurtarmaz.',
              'Bu yüzden sayıları olabildiğince uzun süre büyük tut.',
            ],
            art: String.raw`
 90’ın %10’u

 90 / 10.000      =  «0»   gitti
 90 * 1.000       =  90.000
      / 10.000    =  «9»   doğru`,
          },
        ],
        prompt: '90’ın %2,5’ini alıyorsun. Önce ne yaparsın?',
        options: [
          '90’ı 250 ile çarpar, sonra 10.000’e bölerim',
          '90’ı 10.000’e böler, sonra 250 ile çarparım',
          '90’ı 100’e yuvarlarım',
          'Fark etmez',
        ],
        explain: 'Tam sayılarda kalan atılır. 90 bölü 10.000 sıfırdır ve sıfır kalır.',
      },
      {
        learn: [
          {
            heading: 'Kalanı küçük tut',
            body: ['rest’in people’dan küçük olduğunu denetle.'],
            explain: 'Bu satır people = 0 durumunu da reddeder: hiçbir kalan 0’dan küçük değildir.',
          },
        ],
        prompt: 'each ve rest gerçekten total ediyor mu, denetle',
        explain: 'Devrede çarpmak ucuzdur. Bölmek zor olsa da sonucu denetlemek kolaydır.',
      },
    ],
  },
  117: {
    title: 'Saat dolmadan',
    summary: 'Bir şeyleri ağın saati açıp kapatsın.',
    steps: [
      {
        heading: 'Sözleşmenin saati yok',
        body: [
          'Sözleşme, biri onu çağırana kadar uyur. Saat 20:00’de uyanıp gişeyi kapatamaz.',
          'Ama çağrıldığında sorabilir: 20:00’den önce mi, sonra mı? Her blokta bir saat yazar.',
        ],
        art: String.raw`
 18:00 ------- «20:00» ------- 22:00
                 |
   buy   olur    |   buy   olmaz
   enter olmaz   |   enter olur`,
      },
      {
        learn: [
          {
            heading: 'Saat bir sayıdır',
            body: [
              'Bilgisayarlar 1 Ocak 1970’ten beri geçen saniyeleri sayar. Bu sayıyı karşılaştırmak kolaydır ve her saat diliminde aynıdır.',
            ],
            art: String.raw`
 1 Oca 1970, 00:00               0
 1 Oca 2027, 20:00  «1798833600»
 bir saat sonra     1798837200
                          +3600`,
          },
          {
            heading: 'Dört soru',
            body: [
              'Saatin kendisini okuyamazsın. Yalnızca seninkiyle nasıl karşılaştığını sorabilirsin.',
              'Her biri true ya da false der.',
            ],
            notes: [
              't’den önce mi?',
              't’den önce ya da tam t mi?',
              't’den sonra mı?',
              'Tam t ya da sonrası mı?',
            ],
          },
          {
            heading: 'Satışı kapat',
            body: ['Son saatte ya da sonra gelen herkesi reddet.'],
            explain: '“O anda ya da sonra değil” ile “önce” aynı şeydir, iki yazım da doğru.',
          },
        ],
        prompt: 'Yalnızca son saatten önce. Hangi soru uyar?',
        explain: 'Lt, “less than” yani “küçüktür” demek: bloğun saati, son saatten küçük.',
      },
      {
        learn: [
          {
            heading: 'Saati çevir',
            body: [
              'clock, çağrını alan bloğun saati. Burada değiştirebilirsin, gerçek ağda sana soran olmaz.',
            ],
            tasks: [
              { todo: '18’de satın al.', why: 'Son saatten önce. sold arttı.' },
              { todo: '20’de satın al.', why: 'Burada tam vaktinde gelmek geç kalmaktır.' },
              {
                todo: '20’de içeri gir.',
                why: 'İki devre arada boşluk bırakmadan buluşuyor: birinin bittiği saniyede öteki başlıyor.',
              },
            ],
          },
        ],
        prompt: 'Saat tam 20:00:00. blockTimeLt(deadline) ne der?',
        options: ['false', 'true', '20:01’e kadar hiçbir şey', 'Alıcının saatine bağlı'],
        explain:
          '20:00, 20:00’den küçük değildir. İnsanlar tam bu saniyeyi deneyecek, hangi tarafa ait olduğuna sen karar ver.',
      },
      {
        prompt: 'deadline neden sealed bir alan?',
        options: [
          'Satış başladıktan sonra kimse kaydıramasın diye',
          'Kimse göremesin diye',
          'Sayılar mühürlü olmak zorunda olduğu için',
          'Ücretten tasarruf için',
        ],
        explain:
          'Herkes okuyabilir ama yalnızca constructor yazabildi. Kaydırılabilen bir son saat yalnızca öneridir.',
      },
      {
        prompt: 'Bloğun saati için iyi bir iş mi?',
        labels: ['Evet', 'Hayır'],
        items: [
          'Oylama cuma öğlen biter',
          'Kazananı saatin son rakamı belirler',
          'Bir yarışı saniyenin yüzde birine kadar ölçmek',
          'İadeler 30 gün sonra açılır',
        ],
        explain:
          'Bloğu üreten, saatinde biraz oynayabilir. Günlerde ve saatlerde önemi yok, şansta ve saliselerde var.',
      },
      {
        prompt: 'Son saatten itibaren insanları içeri al',
        explain:
          'Gte son saatin kendisini kapsar, buy ise dışarıda bırakır. İkisi birlikte her saniyeyi tam bir kez kapsar.',
      },
    ],
  },
  118: {
    title: 'Adım adım',
    summary: 'Sözleşmene aşamalar ver, her işlem yalnızca kendi aşamasında olsun.',
    steps: [
      {
        heading: 'Açık artırmanın bir sırası var',
        body: [
          'Önce herkes teklif verir, sonra zarflar açılır, sonra biter. Açılıştan sonra teklif verilebilseydi oyun adil olmazdı.',
          'Bu yüzden sözleşme hangi aşamada olduğunu hatırlar, her devre de önce onu sorar.',
        ],
        art: String.raw`
 «BIDDING»      bid
    |
    |  next
    v
 REVEALING    reveal
    |
    |  next
    v
 DONE         artık bir şey olmaz`,
      },
      {
        learn: [
          {
            heading: 'Aşamalara ad ver',
            body: [
              '0, 1 ve 2 de yazabilirsin. Ama bir yıl sonra 1’in ne olduğunu kimse bilmez, o yüzden ad ver.',
            ],
            notes: [
              'Olası bütün adların listesi.',
              'Yeni türün adı.',
              'Sıra sana kalmış. Yeni bir alan ilkiyle başlar.',
            ],
          },
          {
            heading: 'Önce sor, sonra yap',
            body: ['O anki aşama ledger’da durur. Devrenin ilk satırı onu karşılaştırır.'],
            notes: ['Sözleşmenin şu an bulunduğu yer.', 'Tür, nokta, ad.'],
          },
          {
            heading: 'Açılışı koru',
            body: ['Zarflar yalnızca REVEALING aşamasında açılabilir.'],
            explain: 'Başta tek bir satır, devrenin tamamı tek aşamaya ait oldu.',
          },
        ],
        prompt: 'Aşamaları hangi kelime sıralar?',
        explain:
          'enum bir ad listesidir. Bu türdeki bir değer her zaman tam olarak onlardan biridir.',
      },
      {
        learn: [
          {
            heading: 'Bir açık artırma yap',
            body: [
              'Ana ev sahibi. Ben ile Cem teklif veriyor. Her teklif, cihazda kalan bir tuzla mühürleniyor.',
            ],
            tasks: [
              { todo: 'Ben olarak 40, Cem olarak 55 teklif ver.', why: 'İki mühür, hiç sayı yok.' },
              {
                todo: 'Ben’in teklifini çok erken aç.',
                why: 'Doğru aşama değil, hiçbir şey olmadı.',
              },
              {
                todo: 'Ana olarak ilerlet, sonra Ben’in 40’ını aç.',
                why: 'highest şimdilik 40, önde Ben var.',
              },
              {
                todo: 'Cem’in 55’ini aç.',
                why: 'Önde Cem var. Aşama, kimsenin Ben’in 40’ına karşılık verememesini sağladı.',
              },
            ],
          },
        ],
        prompt: 'Diğerleri hâlâ teklif verirken Ben neden zarfını açamıyor?',
        options: [
          'Sonradan gelen, üstüne 1 ekleyip geçerdi',
          'Ledger’da yer yok',
          'Ben’in tuzu hazır değil',
          'Bir aşama bir saat sürmek zorunda',
        ],
        explain: 'Mühür tutarı, aşama ise anı korur. İkisi de gerekir.',
      },
      {
        prompt: 'Açık artırmayı sırala',
        lines: [
          'Herkes teklifini mühürler',
          'Ev sahibi REVEALING aşamasına geçer',
          'Herkes kendi teklifini açar',
          'Ev sahibi DONE aşamasına geçer',
        ],
        explain: 'Geri dönüş yok. next yalnızca ileri gider.',
      },
      {
        learn: [
          {
            heading: 'Sayfayı kim çevirebilir?',
            body: [
              'Burada yalnızca ev sahibi. Soru işareti kısa bir “eğer”dir: BIDDING ise REVEALING’e, değilse DONE’a git.',
            ],
            notes: ['Kilitteki denetimin aynısı.', 'Eşit değil.', 'a ise b, değilse c.'],
          },
        ],
        prompt: 'Ev sahibi Ana, tekliflerden sonra ortadan kayboldu. Ne olur?',
        options: [
          'Artırma takılıp kalır, onu bir son saat de ilerletemiyorsa',
          'Ağ yeni bir ev sahibi seçer',
          'Bir saat sonra kendiliğinden ilerler',
          'En yüksek teklif hemen kazanır',
        ],
        explain:
          'Her aşamada, onu kim bitirebilir diye sor. blockTimeGte ile süre dolunca bunu herkes yapabilir.',
      },
      {
        prompt: 'Teklifi yalnızca doğru aşamada kabul et',
        explain: 'Bu satırı tek bir devrede unutursan bütün sözleşmenin sırası bozulur.',
      },
    ],
  },
  119: {
    title: 'Token al, token öde',
    summary: 'Sözleşme token tutabilir. O ister, cüzdan öder.',
    steps: [
      {
        heading: 'Kuralları olan kavanoz',
        body: [
          'Bu bahşiş kavanozuna herkes bir şey koyabilir. Yalnızca sahibi alabilir ve bu, kodda yazıyor.',
          'Sözleşme cüzdanına uzanamaz. Ne kadar beklediğini söyler, cüzdanın da sana sorar.',
        ],
        art: String.raw`
 Ben’in cüzdanı
    |
    |  tip(30)
    v
 [ KAVANOZ  «30» ]
    |
    |  payOut   yalnız Ana’nın
    v           anahtarıyla
 Ana’nın cüzdanı`,
      },
      {
        learn: [
          {
            heading: 'Ödeme iste',
            body: [
              'Bu satır tek başına hiçbir şey taşımaz. Bir koşuldur: işlem ancak sözleşmeye ödeme yaparsa geçerlidir.',
            ],
            notes: [
              'Sözleşme alır.',
              'Hangi token: NIGHT.',
              'Korumasız demek herkese açık demek, tutar da öyle.',
            ],
          },
          {
            heading: 'STAR ile say',
            body: ['Compact’te ondalık sayı yok. Bu yüzden NIGHT en küçük parçasıyla sayılır.'],
            art: String.raw`
 1 NIGHT     «1.000.000» STAR
 0,5 NIGHT     500.000 STAR
 30 STAR       0,00003 NIGHT`,
          },
          {
            heading: 'Bahşişi al',
            body: ['amount kadar NIGHT iste.'],
            explain:
              'disclose olmasa derleyici reddederdi: sen aksini söyleyene kadar amount gizlidir.',
          },
        ],
        prompt: 'Sözleşme ödeme istiyor. Hangi çağrı?',
        explain: 'Hep sözleşmenin gözünden bak: o alır, sen ödersin.',
      },
      {
        learn: [
          {
            heading: 'Yeterince var mı?',
            body: [
              'Kavanoz kendi bakiyesine bakabilir. Gte, saatte olduğu gibi “büyük ya da eşit” demektir.',
            ],
            notes: [
              'Bende en az bu kadar var mı?',
              'Sözleşme öder.',
              'Sağ: bir kişi. Sol, başka bir sözleşme olurdu.',
            ],
          },
          {
            heading: 'Kavanozu doldur ve boşalt',
            body: [
              'Sözleşmeyi Ana kurdu. Burada gerçek token taşınmaz, ağın yapacağı hesabı laboratuvar yapar.',
            ],
            tasks: [
              { todo: 'Ben olarak 30 bırak.', why: 'Bakiye 30 oldu.' },
              { todo: 'Ben olarak ödeme almayı dene.', why: 'Bahşiş Ben’in, kavanoz Ana’nın.' },
              { todo: 'Ana olarak 50 al.', why: 'Hiçbir şey gönderilmeden reddedildi.' },
              { todo: '30 al.', why: 'Bakiye yeniden 0.' },
            ],
          },
        ],
        prompt: 'Ana 50 almak istiyor, kavanozda ise 30 var. Ne olmalı?',
        options: [
          'Sözleşme bunu önceden fark edip durur',
          'Ana 30 alır',
          'Ağ 20 borç verir',
          'Bakiye -20 olur',
        ],
        explain: 'Önce denetle, sonra gönder. Hata Ana’nın cihazında, anlaşılır bir mesajla çıkar.',
      },
      {
        prompt: 'Kim yapar?',
        labels: ['Sözleşme', 'Cüzdan'],
        items: [
          'Ne kadar ödeneceğini söyler',
          'Ödeyecek coinleri seçer',
          'Kimin alabileceğini denetler',
          'Senden onay ister',
        ],
        explain: 'Uygulaman yalnızca tip(30) çağırır. Hangi coinlerin olduğunu bilmesi gerekmez.',
      },
      {
        prompt: 'Preprod’da çalışıyor. Aynı kavanoz bugün Mainnet’te neden bahşiş alamayabilir?',
        options: [
          'Oradaki NIGHT’ın çoğu hâlâ Cardano’da, cüzdanda ödeyecek NIGHT yok',
          'Mainnet’te sözleşme yok',
          'Orada bahşiş yasak',
          'Derleyicisi farklı',
        ],
        explain:
          'Belgeler Aralık 2026 itibarıyla bu konuda uyarıyor. Cardano’daki NIGHT ücretler için DUST üretir ama sözleşmeye ödenemez. Yayına çıkmadan önce yeniden bak.',
      },
      {
        prompt: 'Kavanozda yeterince olduğundan emin ol',
        explain: 'Önce sahibi, sonra bakiye, sonra ödeme. Her ödemede bu üç adım vardır.',
      },
    ],
  },
  120: {
    title: 'Parçalarla kur',
    summary: 'Sık gereken bir denetimi modüle koy, yeniden kullan.',
    steps: [
      {
        heading: 'İki kez yazma',
        body: [
          'Kilit, token, bahşiş kavanozu: hepsi “sahibi bu mu?” diye soruyor. Bu kodu on kez kopyalayan bir kez hata yapar.',
          'Modül, kod için bir kutudur. Bir kez yazar, iyice test eder, her sözleşmede kullanırsın.',
        ],
        art: String.raw`
        +-----------+
        |  «Ownable»  |
        +-----------+
         |    |    |
         v    v    v
       ilan  mağaza  kavanoz`,
      },
      {
        learn: [
          {
            heading: 'Kutuda ne var?',
            body: [
              'Modülde küçük bir sözleşme gibi alanlar, witness’lar ve devreler olabilir. Dışarıdan yalnızca önünde export olanlar görünür.',
            ],
            notes: [
              'Adı olan bir kutu.',
              'Dışarıdan görünür.',
              'İçeride kalır, ama ona yine uygulaman cevap verir.',
            ],
          },
          {
            heading: 'Dışarı verilen iki araç',
            body: ['claim birini sahip yapar. assertOwner başka herkesi durdurur.'],
            notes: ['Bir anahtarın hash’ini not eder.', 'Karşılaştırır, uymuyorsa durdurur.'],
          },
        ],
        prompt: 'Kutuyu hangi kelime başlatır?',
        explain: 'Süslü parantezlerin arasındaki her şey Ownable modülüne aittir.',
      },
      {
        learn: [
          {
            heading: 'Kutudan çıkar',
            body: [
              'import, dışa açılan adları kullanılır yapar. Önek, adın nereden geldiğini gösterir.',
              'Modülün kendi dosyası da olabilir: Ownable.compact. O zaman import’tan sonra adını tırnak içinde yazarsın.',
            ],
            notes: ['owner, Ownable_owner olur.', 'Bu alanı uygulamana da gösterir.'],
          },
          {
            heading: 'İçeri al',
            body: ['Ownable modülünü Ownable_ önekiyle içe aktar.'],
            explain: 'Artık Ownable_claim() ve Ownable_assertOwner() yazarsın.',
          },
        ],
        prompt: 'Her adın önüne Ownable_ koyan kelime hangisi?',
        explain:
          'İki modülde de owner diye bir alan olabilir. Önek sayesinde birbirine karışmazlar.',
      },
      {
        learn: [
          {
            heading: 'Tek satırlık koruma',
            body: ['Bir ilan panosu. Herkes okur, yalnızca sahibi yazar.'],
            tasks: [
              {
                todo: 'Ana olarak yaz.',
                why: 'Sözleşmeyi Ana kurdu, constructor da Ownable_claim() çağırdı.',
              },
              { todo: 'Ben olarak yaz.', why: 'Mesaj modülün içinden geliyor.' },
            ],
          },
        ],
        prompt: 'Ownable_claim() nereye yazılmalı?',
        options: [
          'constructor içine, yalnızca ağa koyan sahip olsun diye',
          'Dışa açık bir devreye, herkes çağırsın diye',
          'Hiçbir yere, kendi çalışır',
          'Uygulamanın TypeScript’ine',
        ],
        explain: 'claim’i sözleşmenden dışa açsaydın sıradaki ziyaretçi panoyu elinden alabilirdi.',
      },
      {
        prompt: 'İnternette hazır bir modül buldun. Önce ne yaparsın?',
        options: [
          'Okur, inceleyen olmuş mu bakarım',
          'Kullanırım, başkaları da kullanıyor',
          'Adını değiştiririm',
          'Yarısını kopyalarım',
        ],
        explain:
          'Hataları senin hataların olur. OpenZeppelin’in Compact modülleri var, Midnight belgeleri bu kütüphanenin henüz güvenlik denetiminden geçmediğini belirtiyor.',
      },
      {
        prompt: 'Yalnızca sahibi yazabilsin',
        explain:
          'Değişikliğin üstünde duruyor. Sonra gelen bir denetim de burada iş görürdü, ama ilk bakışta görünmezdi.',
      },
    ],
  },
  121: {
    title: 'Başkaları kırmadan sen kır',
    summary: 'Derlenen kod yine de ardına kadar açık olabilir. Bir kupona saldır, sonra onar.',
    steps: [
      {
        heading: 'Hırsız gibi düşün',
        body: [
          'Derleyici yazım hatalarını ve unutulan disclose’u bulur. Ne istediğini bilmez.',
          'Bu yüzden hırsızın sorularını sor: Bunu kim çağırabilir? Kaç kez? Hangi değerlerle? Ledger’dan ne çıkarabilirim?',
        ],
        art: String.raw`
 derleniyor          [x]
 istediğimi yapıyor  «[?]»

   kim?       herkes mi?
   kaç kez?   sonsuz mu?
   hangi değer?  0? 9999?
   ne sızıyor?   tahmin mi?`,
      },
      {
        learn: [
          {
            heading: 'Güvenli görünüyor',
            body: [
              'Gizli kodlu bir kupon. Ledger’da yalnızca kodun hash’i var. Ne ters gidebilir ki?',
            ],
            notes: [
              'Herkese açık, isteyen kopyalar.',
              'Bunu herkes kendi cihazında hesaplayabilir.',
              'Sayıyor, ama ona bakan var mı?',
            ],
          },
          {
            heading: 'İçeri gir',
            body: [
              'Kodu bilmiyorsun, yalnızca 1 ile 9 arasında bir sayı olduğunu biliyorsun. hashCode bedava ve kimse görmüyor.',
            ],
            tasks: [
              {
                todo: 'Kodu bulana kadar hash’leri karşılaştır.',
                why: 'Buldun. Kodu hash ele verdi.',
              },
              { todo: 'Kuponu bununla kullan.', why: 'Kimse söylemeden içeridesin.' },
            ],
          },
        ],
        prompt: 'Kod 1 ile 9 arasında bir sayı, hash’i herkese açık. Ne kadar güvenli?',
        options: [
          'Hiç: dokuzunun da hash’ini al, karşılaştır',
          'Güvenli, hash geri çevrilemez',
          'Güvenli, hash uzunsa',
          'Biri redeem çağırana kadar güvenli',
        ],
        explain:
          'Hash’i geri çevirmiyorsun, ileriye doğru tahmin ediyorsun. Yaş, oy, tarih ve PIN hep böyle düşer.',
      },
      {
        prompt: 'Peki burada bir kupon kaç kez kullanılabilir?',
        options: [
          'İstediğin kadar: used sayılıyor ama hiç denetlenmiyor',
          'Bir kez',
          'Kişi başı bir kez',
          'Dokuz kez',
        ],
        explain: 'Saymak korumak değildir. Her işlemde, ikincisinde ne olur diye sor.',
      },
      {
        learn: [
          {
            heading: 'Tuz ekle',
            body: [
              'Onarılan kupon, uzun rastgele bir sayıyla mühürlü. Kuponu alan tuzu da aldı.',
              'Artık tahmin için hem doğru kod hem doğru tuz gerekir, tuz ise sayılamayacak kadar çok.',
            ],
            notes: [
              'Tuzlu hash, gizlemek için yapıldı.',
              '32 rastgele bayt. Asla sabit bir metin değil.',
            ],
          },
          {
            heading: 'Yeniden dene',
            body: ['Kod hâlâ 7 ve bunu biliyorsun. Ama tuz yalnızca Ana’nın kuponunda.'],
            tasks: [
              {
                todo: 'Ben olarak 7 ile kullan.',
                why: 'Doğru kod, yanlış tuz. Tahminin artık bir değeri yok.',
              },
              { todo: 'Ana olarak kullan.', why: 'Gerçek sahibi içeri girdi.' },
              { todo: 'Ana olarak bir daha.', why: 'İkinci açık da kapandı.' },
            ],
          },
        ],
        prompt: 'Kupon yalnızca bir kez geçsin',
        explain: 'Başta denetle, sonda işaretle. Biri olmadan öteki işe yaramaz.',
      },
      {
        learn: [
          {
            heading: 'Cihaza asla inanma',
            body: [
              'Dışarıdan gelen her şey uydurma olabilir: argümanlar, witness’lar ve ownPublicKey(). Ancak bir assert denetledikten sonra geçerlidir.',
            ],
            art: String.raw`
 dışarıdan gelen      değeri
 code, amount         iddia
 secretKey()          iddia
 ownPublicKey()       iddia

 «assert» sonrası       gerçek`,
          },
        ],
        prompt: 'Bir sözleşme, çağıranı ownPublicKey() ile denetliyor. Sorun ne?',
        options: [
          'Cevabı çağıranın kendi cihazı verir, cihaz ise yalan söyleyebilir',
          'Sorun yok, böyle yapılır',
          'Çok yavaş',
          'Yalnızca Mainnet’te çalışır',
        ],
        explain:
          'witness sayılır, sen de öyle davran. Bunun yerine kilitte olduğu gibi gizli bir anahtarı kanıtlat.',
      },
      {
        prompt: 'Bunu derleyici yakalar mı?',
        labels: ['Yakalar', 'Sen bulmalısın'],
        items: [
          'Bir sırda disclose eksik',
          'Sahibine ait bir devreyi herkes çağırabiliyor',
          'Tuz hep aynı',
          'Sayı yerine metin yazılmış',
          'Kupon iki kez geçiyor',
        ],
        explain:
          'Bu yüzden yanlış kişilerle, yanlış değerlerle ve ikinci denemelerle test edersin. Gerçek para işin içine girmeden başka birine de okut.',
      },
    ],
  },
};
