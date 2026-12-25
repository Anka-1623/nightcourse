import type { LessonText } from '../translate';

export const app: Record<number, LessonText> = {
  401: {
    title: 'Derleyici sana ne verir?',
    summary: 'Tek bir sözleşmeden uygulaman için JavaScript, kanıtlar için anahtarlar çıkar.',
    steps: [
      {
        heading: 'Sözleşme, uygulamanın yarısıdır',
        body: [
          'Bilet satan bir sözleşme yazdın. İnsanlara düğmesi olan bir sayfa lazım, o düğmenin de sözleşmeye ulaşması gerekiyor.',
          'Aradaki köprüyü derleyici kurar. Dosyanı bir klasöre çevirir, uygulaman da oradakileri kullanır.',
        ],
        art: String.raw`
 show.compact
      |
      |  compact compile
      v
 managed/show/
   «contract/»  JavaScript ve tipler
   «keys/»      kanıt üretir, denetler
   «zkir/»      kanıtlayıcı için devre
   «compiler/»  neyin neyle uyduğu`,
      },
      {
        learn: [
          {
            heading: 'Derle',
            body: [
              'Sözleşmen show.compact, sonuç managed/show klasörüne gidecek. Komutu kilit dersinden biliyorsun.',
            ],
            explain: 'Önce dosya, sonra klasör. Klasör yoksa senin için oluşturulur.',
          },
          {
            heading: 'Klasörü aç',
            body: ['Dört klasör var, her birinin okuyucusu başka.'],
            notes: [
              'Uygulaman için: JavaScript fonksiyonu olarak devreler ve tipleri.',
              'Her devre için iki tane. Biri kanıtı üretir, öteki ağda denetler.',
              'Kanıtlayıcının dilinde devre.',
              'Bir paket listesi. Hangi dosyaların birlikte üretildiğini söyler.',
            ],
          },
        ],
        prompt: 'Hangi klasörde?',
        items: [
          'Uygulamanın içe aktardığı kod',
          'Ağın bir kanıtı denetlemek için kullandığı şey',
          'TypeScript tipleri',
          'Devrenin kanıtlayıcı için yazılmış hali',
        ],
        explain: 'Uygulaman ilk klasörü içe aktarır. Diğer ikisi kanıtlar için.',
      },
      {
        learn: [
          {
            heading: 'İki dil, tek değer',
            body: [
              'Compact ile TypeScript’in tipleri farklıdır. Çeviriyi derleyici yapar, sen yalnızca ne çıkacağını bil.',
            ],
            art: String.raw`
 COMPACT        TYPESCRIPT

 Boolean        boolean
 Uint<32>       «bigint»      40n
 Counter        «bigint»      0n
 Bytes<32>      «Uint8Array»  32 bayt
 Set<...>       member(x)`,
          },
        ],
        prompt: 'Sözleşmende bir Uint<32> var. TypeScript’te karşına ne çıkar?',
        options: [
          'Bir bigint, 40n gibi',
          'Bir number, 40 gibi',
          'Bir string, "40" gibi',
          'Bir Uint8Array',
        ],
        explain:
          'Compact’in sayıları JavaScript’in number tipine sığmayacak kadar büyük olabilir, bu yüzden hepsi bigint olarak gelir.',
      },
      {
        prompt: 'Peki bir Bytes<32>?',
        options: [
          '32 elemanlı bir Uint8Array',
          '32 harfli bir string',
          'Bir bigint',
          '32 string’lik bir dizi',
        ],
        explain: 'Bayt bayt olarak kalır. Sayfada göstermek istersen metne kendin çevirirsin.',
      },
      {
        learn: [
          {
            heading: 'Test için daha hızlısı',
            body: [
              'En uzun süren iş anahtarları üretmek. compile’dan hemen sonra --skip-zk yazarsan derleyici onları atlar.',
            ],
            explain: 'Deneme yaparken iyidir. Ağa çıkmadan önce onsuz yeniden derle.',
          },
        ],
        prompt: '--skip-zk ile derleme çok hızlanır. Çıkan sonuçla neyi yapamazsın?',
        options: [
          'Gerçek kanıt üretmeyi',
          'Testte devreleri çağırmayı',
          'TypeScript tiplerini kullanmayı',
          'Testte zinciri okumayı',
        ],
        explain: 'Anahtarları atlar. Test ederken sorun değil, ama ağa bununla çıkılmaz.',
      },
      {
        prompt:
          'Sözleşmeyi değiştirip yeniden derledin. Sitene yeni keys/ klasörünü kopyaladın, compiler/ klasörünü unuttun. Ne olur?',
        options: [
          'Midnight.js anahtarların listeye uymadığını görür ve kullanmaz',
          'Ağ iki sürümü de kabul eder',
          'Eksik liste tarayıcıda üretilir',
          'Yalnızca sayfa eski görünür',
        ],
        explain:
          'Her anahtarı compiler/ içindeki listeyle karşılaştırır. keys/, zkir/ ve compiler/ hep birlikte kopyalanır.',
      },
    ],
  },
  402: {
    title: 'Sözleşmeye cevap ver',
    summary: 'Witness, bir devreye gizli veri veren TypeScript fonksiyonudur.',
    steps: [
      {
        heading: 'Sözleşme sorar, uygulaman cevaplar',
        body: [
          'Sözleşmede witness secretKey(): Bytes<32> yazıyor. Gövdesi yok, çünkü cevap uygulamandan geliyor.',
          'Fonksiyonun gizli durumu alır ve iki şey döndürür: bundan sonraki gizli durum ve istenen değer.',
        ],
        art: String.raw`
 DEVRE              UYGULAMAN

 secretKey()  --->  arar, bulur
              <---  [«state», «key»]

 state   saklanır
 key     kanıta girer`,
      },
      {
        learn: [
          {
            heading: 'Uygulama neyi hatırlar?',
            body: [
              'Cevap vermeden önce uygulamanın cihazda ne saklayacağına karar ver. Burada tek bir şey var: bir anahtar.',
            ],
            notes: [
              'Gizli durumun adı. Sen seçersin.',
              'Kimse anahtarın üstüne yanlışlıkla yazamaz.',
              'Bayt. Sözleşmedeki Bytes<32> bunu bekler.',
            ],
          },
          {
            heading: 'Cevabın ilk satırını oku',
            body: ['Uzun görünüyor ama yalnızca ne girdiğini ve ne çıktığını söylüyor.'],
            notes: [
              'Sözleşmedekiyle aynı ad.',
              'Giren: uygulamanın sakladığı şey.',
              'Çıkan: saklanacak durum, sonra sözleşmenin istediği değer.',
            ],
          },
        ],
        prompt: 'Sözleşmeye anahtarını ver. Gizli durum olduğu gibi kalsın',
        explain: 'Önce durum, sonra değer. Yerlerini karıştırırsan TypeScript uyarır.',
      },
      {
        prompt: 'Sözleşmede adı secretKey, sen uygulamada secret_key yazdın. Ne olur?',
        options: [
          'Sözleşme nesnesi oluşturulamaz bile',
          'Anahtar sıfırlarla dolar',
          'İlk çağrı ağda başarısız olur',
          'Hiçbir şey, önemli olan sıra',
        ],
        explain: 'Adlar birebir aynı olmalı. Hatayı kullanıcının önünde değil, hemen fark edersin.',
      },
      {
        learn: [
          {
            heading: 'Anahtar, kişinin kendisidir',
            body: ['Sözleşme isim bilmez. Aynı anahtarı getiren, aynı kişidir.'],
            tasks: [
              {
                todo: 'Ana olarak bilet al.',
                why: 'tickets, Ana’nın anahtarının hash’ini tutuyor.',
              },
              { todo: 'Ben olarak gir.', why: 'Başka anahtar, başka hash, bilet yok.' },
              { todo: 'Ana olarak gir.', why: 'Yalnızca anahtar hâlâ aynı olduğu için oldu.' },
            ],
          },
        ],
        prompt:
          'Biri, her çağrıda yeni bir rastgele anahtar üreten bir witness yazdı. Bilete ne olur?',
        options: [
          'Kapıda anahtar farklı olur, bilet bulunamaz',
          'Bilet pahalanır',
          'Anahtarı herkes görür',
          'Hiçbir şey, rastgele hep daha güvenlidir',
        ],
        explain: 'Anahtarı bir kez üret, gizli durumda sakla, sonra hep sakladığını döndür.',
      },
      {
        learn: [
          {
            heading: 'İyi bir anahtar nereden gelir?',
            body: [
              'Anahtar tahmin edilemez olmalı. Doğum günü, isim ya da o anki saat tahmin edilebilir.',
              'Tarayıcıda gerçek rastlantı veren bir kaynak var: crypto.getRandomValues. Boş bir bayt listesi verirsin, o doldurur.',
            ],
            art: String.raw`
 new Uint8Array(4)
   [ 0,   0,   0,   0 ]
           |
   getRandomValues
           v
   [ «201», «17», «94», «230» ]

 bir anahtarda 32 tane var`,
          },
        ],
        prompt: 'O anahtarı bir kez üret: 32 rastgele bayt',
        explain:
          'crypto tarayıcıda hazır gelir. Math.random() tahmin edilebilir, anahtar için asla kullanma.',
      },
      {
        prompt: 'Bir witness’ın döndürdüğü değeri kim değiştirebilir?',
        options: [
          'Uygulamayı kendi cihazında çalıştıran kişi',
          'Yalnızca sen, yani geliştirici',
          'Yalnızca ağ',
          'Hiç kimse, derleyici kilitler',
        ],
        explain:
          'Bu yüzden devre, eline geçen her şeyi kontrol etmeli. Laboratuvarda cihaza yalan söyletebilirsin.',
      },
    ],
  },
  403: {
    title: 'Ağ olmadan test et',
    summary: 'Derlenmiş sözleşme bilgisayarında çalışır, bir test milisaniyeler sürer.',
    steps: [
      {
        heading: 'Bellekte bir tiyatro',
        body: [
          'Midnight’ın runtime’ı devrelerini doğrudan bilgisayarında çalıştırabilir. Bir gösteri açar, buy çağırır, zincire bakarsın.',
          'En işe yarayan testler, yasak olanı deneyenlerdir. Sözleşme reddediyorsa işini yapıyordur.',
        ],
        art: String.raw`
 tek koltuk

 Ana  buy     tamam      sold 1
 Ben  buy     «Sold out»   sold 1

 4 test, bir saniyeden kısa`,
      },
      {
        learn: [
          {
            heading: 'Önce elle',
            body: ['Test dediğin şu: düğmeye bas, sonuca bak. Bu tiyatroda iki koltuk var.'],
            tasks: [
              {
                todo: 'İki koltuğu da sat, Ana’ya ve Ben’e.',
                why: 'sold 2 oldu. Test tam olarak bu sayıya bakardı.',
              },
              {
                todo: 'Şimdi olmaması gerekeni dene: Cem olarak al.',
                why: 'Doğru mesajla reddedildi. İşte geçmiş bir test.',
              },
            ],
          },
        ],
        prompt: 'Böyle bir test için ne gerekir?',
        options: [
          'Derlenmiş sözleşme ve runtime',
          'İçinde tNIGHT olan bir cüzdan',
          'Bir proof server',
          'Preprod’da bir hesap',
        ],
        explain: 'Bu sitedeki laboratuvar da aynı şekilde çalışıyor, yalnızca tarayıcında.',
      },
      {
        learn: [
          {
            heading: 'Test nasıl kurulur?',
            body: ['Cümle gibi oku: it sells a ticket, yani “bilet satar”.'],
            notes: [
              'Adı. Test kalınca bunu görürsün, bu yüzden ne olması gerektiğini yaz.',
              'İçinde beklenecek bir şey var.',
              'Bitene kadar bekle, sonra devam et.',
              'Yardımcımız: hangi devre, kimin anahtarı.',
            ],
          },
        ],
        prompt: 'Bir bilet satıldı. Zincirin de öyle dediğini kontrol et',
        explain: 'Sondaki n önemli: sold bir bigint, 1 ile 1n aynı şey değil.',
      },
      {
        learn: [
          {
            heading: 'Hayır cevabını beklemek',
            body: ['Devre reddederse hata fırlatır. Bu testte bu iyi haberdir.'],
            notes: [
              'Neyin izlendiği: çağrının tamamı.',
              'Reddedilmesi gerek. Geçerse test kalır.',
              'Hem de bu mesajla.',
            ],
          },
        ],
        prompt: 'Ben’in bileti yok. enter’ın onu “No ticket” diyerek reddettiğini kontrol et',
        explain: 'Mesajı her zaman yaz. Yazmazsan test, bambaşka bir şey bozulduğunda da geçer.',
      },
      {
        prompt: 'expect(...).rejects önündeki await’i unuttun. Tehlikesi ne?',
        options: [
          'Test, kontrol çalışmadan bitebilir',
          'Sözleşme iki bilet satar',
          'Runtime gerçek bir işlem gönderir',
          'Hata mesajı çevrilir',
        ],
        explain:
          'Devreler promise döndürür. Beklemeyen bir test yeşil yanıp hiçbir şey kanıtlamayabilir.',
      },
      {
        learn: [
          {
            heading: 'Testleri çalıştır',
            body: ['Projede test adında bir komut var. Onu npm senin için başlatır.'],
            explain: 'Her değişiklikten sonra yap. Bir saniye sürer, hiçbir şeye mal olmaz.',
          },
        ],
        prompt: 'Bütün testler yeşil. Neyi hâlâ denemedin?',
        options: [
          'Kanıtları, ücretleri ve cüzdanı',
          'İkinci biletin reddedildiğini',
          'Sayacın arttığını',
          'Yabancıların dışarıda kaldığını',
        ],
        explain: 'Bunun için ağ gerekir: önce kendi bilgisayarındaki bir ağ, sonra Preprod.',
      },
    ],
  },
  404: {
    title: 'Cüzdanla tanış',
    summary: 'Sayfan sorar, cüzdan karar verir. Anahtarlar cüzdandan çıkmaz.',
    steps: [
      {
        heading: 'Sayfanda anahtar yok',
        body: [
          'Lace gibi bir cüzdan kendini window.midnight içine koyar. Sayfan onu orada bulur ve bir ağa bağlanmak ister.',
          'Kullanıcı evet ya da hayır der. Sonrasında sayfan adres, kanıt ve işlem isteyebilir, gerisini cüzdan yapar.',
        ],
        art: String.raw`
 SAYFAN              CÜZDAN

 connect(network) -> «İzin var mı?»
                  <- evet

 düğmesi var         anahtarı var`,
      },
      {
        learn: [
          {
            heading: 'Bak bakalım kimler var',
            body: [
              'Her cüzdan window.midnight içine bir kayıt bırakır. Bu satır, uygulamanın konuşabileceklerini bulur.',
            ],
            notes: [
              'Cüzdan yoksa bu da yoktur. O zaman boş bir nesne al.',
              'Bütün kayıtlar liste olarak. Adları önemsiz.',
              'Cüzdan arayüzünün 4. sürümünü konuşanları tut.',
            ],
          },
          {
            heading: 'Cüzdan yoksa da çökme',
            body: [
              'Birçok ziyaretçinin henüz cüzdanı yok. Object.values’a cüzdanları ver, yoksa boş bir nesne ver.',
            ],
            explain: 'Liste boşsa sayfan cüzdanın nasıl kurulacağını anlatabilir.',
          },
        ],
        prompt: 'Lace, window.midnight içinde hangi adla durur?',
        options: [
          'Rastgele bir adla, her sayfa açılışında yenisiyle',
          'Her zaman “lace” adıyla',
          'Kullanıcının adresiyle',
          'Ağın adıyla',
        ],
        explain:
          'Bu yüzden bütün kayıtları dolaş, rdns ve apiVersion alanlarına bak. Lace orada io.lace.wallet yazar.',
      },
      {
        learn: [
          {
            heading: 'Cüzdanın kapısını çal',
            body: [
              'Burada iki rolü de sen oynuyorsun: soran sayfa ve karar veren kişi. Bu bir model, gerçek cüzdan açılmaz.',
            ],
            tasks: [
              {
                todo: 'Bağlanmak iste ve hayır de.',
                why: 'Buna hakkı var. Sayfan bozulmamalı, düğmeyi yeniden sunmalı.',
              },
              {
                todo: 'Yeniden iste ve evet de.',
                why: 'Sayfa artık soru sorabilir. Hâlâ hiçbir anahtar görmedi.',
              },
            ],
          },
        ],
        prompt: 'Cüzdandan NETWORK ağına bağlanmasını iste, cevabı api olarak sakla',
        explain:
          'Cüzdan şimdi bir pencere açar. Birinin tıklaması zaman alabilir, bu yüzden bekliyorsun.',
      },
      {
        learn: [
          {
            heading: 'Evet demek, doğru ağ demek değil',
            body: [
              'Biri başka ağdaki bir cüzdanla da evet diyebilir. Bu yüzden uygulama iki şeye bakar.',
            ],
            notes: [
              'Bağlantı gerçekten var mı?',
              'Ya da. Durmak için ikisinden biri yeter.',
              'Cüzdan hangi ağda? NETWORK seninki.',
            ],
          },
        ],
        prompt: 'Uygulaman Preprod’da, cüzdan Preview’a ayarlı. Sayfan ne yapmalı?',
        options: [
          'Kullanıcıdan cüzdanın ağını değiştirmesini istemeli',
          'Devam etmeli, adresler aynı',
          'Cüzdanın ağını kendisi değiştirmeli',
          'İşlemi ikisine de göndermeli',
        ],
        explain: 'Bunlar ayrı ağlar. Birindeki sözleşme diğerinde yoktur.',
      },
      {
        prompt: 'İki cüzdan kurulu. Hangisini kullanırsın?',
        options: [
          'Kullanıcının seçtiğini',
          'Listedeki ilkini',
          'NIGHT’ı daha çok olanı',
          'İkisini birden',
        ],
        explain: 'Cüzdan standardı bunu istiyor. Sahte bir cüzdan kendini öne atmaya çalışabilir.',
      },
      {
        prompt: 'Cüzdan sayfana neyi asla vermez?',
        options: [
          'Kurtarma kelimelerini',
          'Token almak için bir adresi',
          'Bağlı olduğu ağı',
          'Kullandığı indexer’ın adresini',
        ],
        explain:
          'Bir sayfa kurtarma kelimelerini istiyorsa kapat. Dürüst bir sayfanın onlara ihtiyacı yoktur.',
      },
    ],
  },
  405: {
    title: 'Altı yardımcı',
    summary: 'Midnight.js altı provider ister. Tarayıcıda üçünü cüzdan üstlenir.',
    steps: [
      {
        heading: 'Kim ne yapıyor?',
        body: [
          'Düğmen ile zincir arasında altı iş var. Midnight.js, bir işi yapana provider der.',
          'Biri bağlandığında bunları bir kez bir araya getirirsin. Ondan sonra her çağrı tek satırdır.',
        ],
        art: String.raw`
 SAYFAN
   private state  sırları saklar
   public data    zinciri okur
   zk config      anahtar getirir

 «CÜZDAN»
   proof          kanıtı üretir
   wallet         ücreti ekler
   midnight       gönderir`,
      },
      {
        learn: [
          {
            heading: 'Tanıman gereken altı ad',
            body: [
              'Onlara her Midnight uygulamasında rastlarsın. Ezberlemen gerekmez, bir şey bozulunca nereye bakacağını bil yeter.',
            ],
            notes: [
              'Sırları bu cihazda saklar.',
              'Ledger’da ne olduğunu indexer’a sorar.',
              'Devrenin anahtarlarını sitenden getirir.',
              'Kanıtı üretir.',
              'Ücreti ekler.',
              'Biten işlemi gönderir.',
            ],
          },
        ],
        prompt: 'Biri tarayıcıda bilet alırken bunu kim yapar?',
        labels: ['Sayfan', 'Cüzdan'],
        items: [
          'Ücreti DUST ile öder',
          'Biletin gizli anahtarını saklar',
          'İşlemi gönderir',
          'Devrenin anahtarlarını getirir',
          'Kaç koltuk kaldığını sorar',
        ],
        explain: 'Bir şeye mal olan işler cüzdanda. Sözleşmenle ilgili olanlar sayfanda.',
      },
      {
        learn: [
          {
            heading: 'Adım adım bir satın alma',
            body: ['Yine ziyaretçi ol. Bu kez sonuna kadar git.'],
            tasks: [
              {
                todo: 'Cüzdanı bağla.',
                why: 'Altı yardımcı tam bu anda, bir kez bir araya getirilir.',
              },
              {
                todo: 'Bilet al ve her adımı izle.',
                why: 'Sırayı aklında tut, sonraki soru bununla ilgili.',
              },
            ],
          },
        ],
        prompt: 'Biri “Bilet al”a bastı. Hangi sırayla ne olur?',
        lines: [
          'Devre cihazda çalışır',
          'Kanıt üretilir',
          'Cüzdan ücreti ekler',
          'İşlem gönderilir',
          'Indexer kesinleştiğini bildirir',
        ],
        explain: 'Bir kontrol takılacaksa ilk adımda takılır. O zaman kanıt da ücret de yoktur.',
      },
      {
        prompt: 'Kullanıcı tarayıcıda sitenin verilerini sildi. Ne kayboldu?',
        options: [
          'Biletin gizli anahtarı',
          'Biletin zincirdeki kaydı',
          'Cüzdandaki NIGHT',
          'Sözleşme',
        ],
        explain: 'Gizli durum yalnızca o cihazda durur. İnsanları bir şey kaybetmeden önce uyar.',
      },
      {
        learn: [
          {
            heading: 'Önce onu denetle',
            body: [
              'Parola, biletin sırrını bu cihazda korur. validatePassword, parola zayıfsa durdurur. Onu her şeyden önce çağır.',
            ],
            explain: 'Böylece henüz hiçbir şey kaybolmadan hata verir.',
          },
        ],
        prompt:
          'Gizli durum bir parolayla şifreleniyor. Parolanın yeterince uzun olduğuna ne zaman bakarsın?',
        options: ['İlk işlemden önce', 'İlk işlemden sonra', 'Sayfa kapanırken', 'Hiç, ağ bakar'],
        explain:
          'Kaydetme, göndermeden sonra gelir. O anda takılırsa işlem gitmiş, sır kaybolmuş olur.',
      },
      {
        prompt: 'Sayfan bir indexer’ı proje kimliğiyle kullanıyor. Bu kimliği kim okuyabilir?',
        options: [
          'Sayfayı açan herkes',
          'Yalnızca sen',
          'Yalnızca cüzdanı olanlar',
          'Hiç kimse, şifreli',
        ],
        explain:
          'Web sayfasındaki her şey herkese açıktır. Bu sayfaya özel bir kimlik kullan, gizlemen gereken bir şey koyma.',
      },
    ],
  },
  406: {
    title: 'Gösteriyi aç',
    summary: 'Sözleşmeyi bir kişi ağa koyar. Diğer herkes ona adresiyle katılır.',
    steps: [
      {
        heading: 'Tiyatro bir kez, her misafir bir kez',
        body: [
          'deployContract ağa yeni bir sözleşme koyar ve sana adresini söyler. Tiyatro bunu bir kez yapar.',
          'Misafirler o adresle findDeployedContract kullanır. Bilet almak için kimsenin ağa bir şey koyması gerekmez.',
        ],
        art: String.raw`
 TİYATRO    deployContract
              |
              v
            «adres»
            |  |  |
            v  v  v
 MİSAFİRLER findDeployedContract`,
      },
      {
        learn: [
          {
            heading: 'Ağa koymak için ne gerekir?',
            body: ['deployContract altı yardımcını ve birkaç ayrıntı ister.'],
            notes: [
              'Derleyicinin ürettiği şey, witness’ların da bağlı.',
              'Sırrın durduğu çekmecenin adı.',
              'Çekmecede ilk başta ne var: yeni bir anahtar.',
            ],
          },
        ],
        prompt: 'Constructor koltuk sayısını istiyor. seats değerini ilet',
        explain: 'args bir liste, sırası sözleşmenin constructor’ındaki gibi.',
      },
      {
        learn: [
          {
            heading: 'Adresi geri ver',
            body: [
              'Misafirlere adres lazım. show.deployTxData.public içinde, contractAddress adıyla duruyor. Onu döndür.',
            ],
            explain: 'public, herkesin bilebileceği kısımdır. Adresin yeri sayfandır.',
          },
        ],
        prompt: 'Tiyatro işlemi onayladı ve sekmeyi hemen kapattı. Ne olabilir?',
        options: [
          'Sözleşme ağda, ama ona bakım yapacak anahtar hiç saklanmadı',
          'Sözleşme silinir',
          'Koltuklar iki kez satılır',
          'Cüzdan ücreti geri alır',
        ],
        explain:
          'Sayfa anahtarı ancak işlem kesinleşince saklar. “Lütfen bu sayfayı kapatma” diye yaz.',
      },
      {
        prompt: 'Bir misafirin gösteriye katılması için ne gerekir?',
        options: [
          'Sözleşmenin adresi',
          'Tiyatronun gizli anahtarı',
          'Zincirin bir kopyası',
          'Tiyatronun izni',
        ],
        explain: 'Çoğu uygulama adresi doğrudan sayfanın içine yazar.',
      },
      {
        learn: [
          {
            heading: 'İlk ziyaret, ikinci ziyaret',
            body: [
              'Anahtar bir kez üretilir. Sayfan her ziyarette yenisini üretseydi, misafir geri geldiğinde yabancı olurdu.',
            ],
            art: String.raw`
 İLK ZİYARET
   çekmece boş     --> «yeni anahtar»

 İKİNCİ ZİYARET
   anahtar duruyor --> «dokunma»

 şimdi yeni anahtar = bilet gitti`,
          },
        ],
        prompt: 'Bu satır neden önce saved değerine bakıyor?',
        options: [
          'Yeni sır eskisinin yerine geçer, bilet de kaybolurdu',
          'İki sır iki ücret demek',
          'Ağ kişi başı tek sırra izin veriyor',
          'Sayfa daha hızlı açılsın diye',
        ],
        explain:
          'initialPrivateState olarak ne verirsen saklananın üstüne yazılır. Yalnızca ilk ziyarette ver.',
      },
      {
        prompt: 'Adres doğru, ama findDeployedContract reddediyor. En olası sebep ne?',
        options: [
          'Derlenmiş dosyaların sözleşmenin başka bir sürümüne ait',
          'Biletler tükenmiş',
          'Misafirin NIGHT’ı yok',
          'Tiyatro çevrimdışı',
        ],
        explain:
          'Sendeki anahtarları ağdakilerle karşılaştırır. Böylece kimse yanlışlıkla başka bir sözleşmeyi çağırmaz.',
      },
    ],
  },
  407: {
    title: 'Al, gir, oku',
    summary: 'Devre çağırmak kanıt ve ücret ister. Zinciri okumak ikisini de istemez.',
    steps: [
      {
        heading: 'Sözleşmeye giden iki yol',
        body: [
          'Her devre, callTx üzerinde bir fonksiyondur. Tek çağrı devreyi çalıştırır, kanıtı üretir, cüzdana sorar ve kesinleşmesini bekler.',
          'Okumak için indexer’a sorarsın. Ücretsizdir ve cüzdan gerekmez.',
        ],
        art: String.raw`
 DEĞİŞTİR show.callTx.buy()
          kanıt, ücret, «bekleme»

 OKU      queryContractState(...)
          cüzdan yok, «hemen»`,
      },
      {
        learn: [
          {
            heading: 'Devre bir fonksiyona dönüşür',
            body: ['Bu enterShow. buyTicket’ı birazdan kendin yazacaksın.'],
            notes: [
              'Çağırabileceğin bütün devreler. Adları sözleşmeden gelir.',
              'Kanıt, cüzdan, ağ: hepsini bekliyorsun.',
              'İşlemin numarası. Gezginde arayabilirsin.',
            ],
          },
        ],
        prompt: 'buy’ı çağır, sonucu tx olarak sakla',
        explain: 'Bu biraz sürebilir. Bir şeyler olduğunu göster, yoksa insanlar bir daha basar.',
      },
      {
        prompt: 'Biletler tükenmiş ve biri “Bilet al”a bastı. Bu neye mal olur?',
        options: [
          'Hiçbir şeye, kontrol daha kanıt üretilmeden takılır',
          'Ücret gider, bilet gelmez',
          'Ücretin yarısına',
          'Bir koltuğa',
        ],
        explain:
          'Sözleşmenin kendi mesajını alırsın: “Sold out”. Sayfanda onu anlaşılır bir cümleye çevir.',
      },
      {
        learn: [
          {
            heading: 'Indexer’a sor',
            body: ['Okumak için yalnızca adres gerekir. Cüzdan yok, ücret yok.'],
            notes: [
              'Sözleşmenin şu anki durumunu getirir.',
              'Bu adreste sözleşme yok. Ya yazım hatası ya yanlış ağ.',
            ],
          },
        ],
        prompt: 'show herkese açık zinciri tutuyor. Kaç koltuk kaldığını döndür',
        explain: 'İkisi de bigint, sonuç da öyle. Bunun için kimse cüzdan bağlamadı.',
      },
      {
        learn: [
          {
            heading: 'İki kişi, tek koltuk',
            body: ['İki koltuğun ilkini Cem aldı bile.'],
            tasks: [
              {
                todo: 'Ana ile Ben aynı anda alsın.',
                why: 'İki sayfa da “1 kaldı” diyordu, iki kanıt da doğruydu. Ledger ilk geleni aldı.',
              },
            ],
          },
        ],
        prompt: 'Sayfanda “1 koltuk kaldı” yazıyor. İki kişi aynı anda “Bilet al”a bastı. Ne olur?',
        options: [
          'Biri bileti alır, diğeri reddedilir',
          'İkisi de bilet alır',
          'İkisi de alamaz',
          'Sözleşme bir koltuk ekler',
        ],
        explain:
          'Okuduğun bilgi bir saniye sonra eskimiş olabilir. Son sözü sayfan değil, sözleşme söyler.',
      },
      {
        prompt: 'Bir çağrının bütün sonucunu neden log’a yazmamalısın?',
        options: [
          'Gizli kısmında kullanıcının sırları var',
          'Konsola sığmaz',
          'Ağ log tutmaya izin vermiyor',
          'DUST harcar',
        ],
        explain: 'tx.public zararsız, onu zaten herkes görebilir. tx.private’a dokunma.',
      },
    ],
  },
  408: {
    title: 'Ücreti başkası ödesin',
    summary: 'Sponsor DUST’ı ekler. Çağrının sahibi yine kullanıcıdır.',
    steps: [
      {
        heading: 'Yeni gelenin DUST’ı yok',
        body: [
          'Biri cüzdan kurdu, sayfanı açtı, bilet istiyor. DUST olmadan hiçbir şey yürümez.',
          'Bu yüzden ücreti tiyatro ödeyebilir. Misafir kanıtı üretir ve işlemi mühürler, tiyatro yalnızca DUST’ı ekler.',
        ],
        art: String.raw`
 MİSAFİR 0 DUST      TİYATRO

 kanıtlar
 imzalar, mühürler
          --------> «DUST» ekler
                    gönderir

 sır burada kalır    sırrı görmez`,
      },
      {
        learn: [
          {
            heading: 'Tiyatronun pili',
            body: [
              'Başkaları için ödeyene DUST gerekir, DUST da NIGHT’tan gelir. Nasıl dolup boşaldığını dene.',
            ],
            tasks: [
              {
                todo: 'Dolana kadar günleri ilerlet.',
                why: 'NIGHT miktarı ne olursa olsun yaklaşık bir hafta. Daha çok NIGHT, daha büyük pil demek.',
              },
              {
                todo: 'Bir misafirin ücretini öde.',
                why: 'Misafire hiçbir şey gerekmedi. NIGHT duruyor, yalnızca DUST harcandı.',
              },
            ],
          },
          {
            heading: 'Misafir neden önce mühürler?',
            body: [
              'İşlemini başkasına vermek riskli gelebilir. Mühür bunu çözer: tiyatro ücret ekleyebilir ama mektubu değiştiremez.',
            ],
            art: String.raw`
 +---------------------+
 |  1 bilet al         |
 |  kanıt  tamam       |
 |  «MİSAFİR MÜHÜRLEDİ»  |
 +---------------------+
   + ücret 1 DUST   tiyatro

 mektubu değiştir  -->  ret`,
          },
        ],
        prompt: 'Sponsorlu alışverişi sıraya koy',
        lines: [
          'Misafir kanıtı üretir',
          'Misafir işlemi imzalar ve mühürler',
          'Tiyatro DUST’ı ekler',
          'Tiyatro işlemi ağa gönderir',
        ],
        explain: 'Önce mühürle, sonra ver. Tersi olsaydı tiyatro bir şeyleri değiştirebilirdi.',
      },
      {
        prompt: 'Tiyatro mühürlü işlemde neyi değiştirebilir?',
        options: [
          'Hiçbir şeyi, yalnızca ücreti ekler',
          'Biletin kime ait olduğunu',
          'Bilet sayısını',
          'Misafirin gizli anahtarını',
        ],
        explain: 'Biri çağrıyı sonradan değiştirirse ağ işlemi geri çevirir.',
      },
      {
        learn: [
          {
            heading: 'Sözleşme kimin ödediğini sormaz',
            body: ['Burada bütün ücretleri tiyatronun ödediğini düşün. Ledger’da ödeyeni ara.'],
            tasks: [
              {
                todo: 'Ana olarak bilet al.',
                why: 'tickets içinde Ana’nın anahtarından bir kayıt var. Ödeyen hiçbir yerde yok.',
              },
              {
                todo: 'Ana olarak gir.',
                why: 'Kapıyı anahtar açtı, ücreti kimin ödediği önemli değildi.',
              },
            ],
          },
        ],
        prompt: 'Ödeyen tiyatro. Sözleşme biletin kimin olduğunu nereden biliyor?',
        options: [
          'Misafirin bildiğini kanıtladığı gizli anahtardan',
          'Ücreti kimin ödediğinden',
          'İşlemlerin sırasından',
          'Misafirin IP adresinden',
        ],
        explain: 'Midnight’ta ödemek ile bir şeye yetkili olmak iki ayrı şey.',
      },
      {
        prompt: 'Compact’te ownPublicKey() var. Çağıranın kim olduğunu kanıtlamaya neden yaramaz?',
        options: [
          'Ne döndüreceğine çağıranın cihazı karar verir',
          'Yalnızca Mainnet’te çalışır',
          'Fazladan DUST harcar',
          'Herkes için aynıdır',
        ],
        explain:
          'O da herhangi bir witness gibidir. Çağırana token göndermek için kullan, yetki kontrolü için asla.',
      },
      {
        learn: [
          {
            heading: 'Çok sayıda küçük pil',
            body: [
              'NIGHT’ın cüzdanda parçalar halinde durur ve her parçanın kendi DUST’ı vardır. Bir ücret, sonraki bloğa kadar bunlardan birini meşgul eder.',
            ],
            art: String.raw`
 tek parça     [ 10.000 ]
   aynı anda «1 ücret»

 beş parça     [ 2.000 ]
               [ 2.000 ]
               [ 2.000 ]
               [ 2.000 ]
               [ 2.000 ]
   aynı anda «5 ücret»`,
          },
        ],
        prompt:
          'Tiyatronun cüzdanında NIGHT tek parça halinde duruyor. Beş misafir aynı anda sponsorluk istedi. Ne olur?',
        options: [
          'Sırayla yürür, çünkü her ücret DUST’ı bir sonraki bloğa kadar bağlar',
          'Beşi tek işleme girer',
          'Misafirler kendileri öder',
          'Tiyatro NIGHT’ını kaybeder',
        ],
        explain:
          'Her NIGHT parçasının kendi DUST’ı vardır. Birkaç parçaya bölersen aynı anda daha çok ücret ödenir.',
      },
    ],
  },
  409: {
    title: 'Yayından sonra',
    summary: 'Sözleşmeye kimin bakım yapacağına karar ver, sürümleri birbirine uygun tut.',
    steps: [
      {
        heading: 'Yedek anahtar birinde',
        body: [
          'Midnight’ın kanıt sistemi gelişiyor. Bir gün bir devrenin ağda yeni bir anahtara ihtiyacı olabilir.',
          'Onu sözleşmenin bakım yetkilisi değiştirir (maintenance authority). Bu tek kişi, birkaç kişi birlikte ya da hiç kimse olabilir.',
        ],
        art: String.raw`
 «BAKIM YETKİLİSİ»

 yapabilir  devreye anahtar ekler
            devre anahtarını siler
            görevi devreder

 tek kişi   hızlı ama riskli
 birkaçı    birlikte imzalar
 hiç kimse  bir daha değişmez`,
      },
      {
        learn: [
          {
            heading: 'Ağ, her devre için bir anahtar tutar',
            body: [
              'Sözleşmeyi ağa koyduğunda buy ve enter için birer verifier key de gitti. Ağ kanıtları onlarla denetler.',
              'Bakım, bu listeyi değiştirmek demek. Koltuklar, biletler ve sırlar bu listede değil.',
            ],
            art: String.raw`
 AĞDA

 anahtar  buy    «key»   değiştiri-
          enter  «key»   lebilir

 ledger   sold      2   yalnızca
          tickets ...   devreler`,
          },
        ],
        prompt: 'Bakım yetkilisi bunu doğrudan yapabilir mi?',
        labels: ['Evet', 'Hayır'],
        items: [
          'Bir devreyi kapatmak',
          'Bir misafirin gizli anahtarını okumak',
          'Görevi başkasına devretmek',
          'sold’a elle yeni bir sayı yazmak',
        ],
        explain:
          'Veriyi değil, anahtarları yönetir. Ama devre ekleyebilen yeni kurallar da getirebilir, kimi seçtiğine dikkat et.',
      },
      {
        prompt: 'Midnight.js ile ağa koydun ve bakım hakkında hiçbir şey yazmadın. Görev kimin?',
        options: [
          'Tarayıcında ya da sunucunda saklanan yeni bir anahtarın',
          'Midnight Foundation’ın',
          'Hiç kimsenin',
          'İlk bileti alan kişinin',
        ],
        explain: 'Yedeğini al. Kaybedersen sözleşmeye bir daha bakım yapamazsın.',
      },
      {
        prompt: 'Kuralları senin bile değiştiremeyeceğine söz veriyorsun. Ne yaparsın?',
        options: [
          'Bakım yetkisinden vazgeçerim',
          'Anahtarı gizli tutarım',
          'Kaynak kodu silerim',
          'Siteye yazarım',
        ],
        explain:
          'Bunun geri dönüşü yok. Kanıt sistemi sonradan değişirse yeni bir sözleşmeye taşınman gerekir.',
      },
      {
        learn: [
          {
            heading: 'Belirli bir sürümü al',
            body: [
              'compact update en yeni derleyiciyi getirir, o da ağın için fazla yeni olabilir. Sana gereken sürümü ekle: 0.37.0.',
            ],
            explain: 'Sayı destek tablosundan alınır, akıldan yazılmaz.',
          },
        ],
        prompt: 'Yeni bir derleyici çıktı. Ağına uyup uymadığına nereden bakarsın?',
        options: [
          'Midnight dokümanlarındaki destek tablosundan',
          'En yeni videodan',
          'Mainnet’te denerim',
          'Cüzdanın ayarlarından',
        ],
        explain:
          'En yeni sürüm her zaman doğru sürüm değildir. Derleyici, runtime ve Midnight.js birbirine uymalı.',
      },
      {
        learn: [
          {
            heading: 'Son bir test turu',
            body: [
              'Her büyük adımdan önce olmaması gerekeni bir daha dene. Ana’nın bileti var ve çoktan içeride.',
            ],
            tasks: [
              { todo: 'Ana olarak ikinci kez gir.', why: 'Reddedildi. Bilet bir kez geçerli.' },
              {
                todo: 'Ana olarak ikinci bir bilet al.',
                why: 'Bu da reddedildi. Artık bir adım ileri gidebilirsin.',
              },
            ],
          },
        ],
        prompt: 'Mainnet’e güvenli yol hangisi?',
        lines: [
          'Bellekte testler',
          'Kendi bilgisayarında bir ağ',
          'Test token’larıyla Preprod',
          'Mainnet',
        ],
        explain: 'Her adım başka hataları yakalar, erken yakalananlar en ucuz olanlardır.',
      },
    ],
  },
};
