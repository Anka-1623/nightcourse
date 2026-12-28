import type { LessonText } from '../translate';

export const ecosystem: Record<number, LessonText> = {
  201: {
    title: 'Tek cüzdan, üç ayrı adres',
    summary:
      'Aynı kurtarma kelimelerinden üç bölüm açılır: herkese açık bölüm, gizli bölüm ve DUST bölümü.',
    steps: [
      {
        learn: [
          {
            heading: 'Neden tek bir adres yetmiyor?',
            body: [
              'Bankada tek bir hesap numaran vardır ve hesabındakileri yalnızca sen ve banka görürsünüz. Herkese açık bir zincirde ise adres camdan bir eve benzer: Onu bilen herkes içeriye bakabilir.',
              'Bu bazen sorun olmaz, bazen olur. Bu yüzden Midnight cüzdanında herkese açık şeyler ile gizli şeyler ayrı bölümlerde durur, ücretler için de bir bölüm daha vardır.',
              'Hangisinin ne olduğunu bilirsen yanlış adresi yapıştırmaz, gizli kalmasını istediğin bir şeyi de yanlışlıkla göstermezsin.',
            ],
          },
        ],
        heading: 'Bir cüzdanın üç bölümü var',
        body: [
          'Midnight cüzdanı üç bölümden oluşur. NIGHT, herkese açık (unshielded) bölümde durur. Gizli kalmasını istediğin token’lar gizli (shielded) bölümde, ücretler için kullanılan DUST ise kendi bölümünde durur.',
          'Her bölümün ayrı bir adresi vardır ama hepsi aynı gizli başlangıç değerinden (seed) türetilir.',
        ],
        art: String.raw`
           «tek seed»
               |
     +---------+---------+
     |         |         |
  herkese    gizli      DUST
   açık

  mn_addr...
  mn_shield-addr...
  mn_dust...`,
      },
      {
        prompt: 'Bu, cüzdanın hangi bölümüyle ilgili?',
        labels: ['Herkese açık', 'Gizli', 'DUST'],
        items: [
          'NIGHT’ın burada durur',
          'Token’ın tutarını ve sahibini gizler',
          'İşlem ücretleri buradan ödenir',
          'Adresi mn_shield-addr ile başlar',
        ],
        explain: 'Bir adresin başına bakarak hangi bölüme ait olduğunu anlayabilirsin.',
      },
      {
        prompt:
          'Herkese açık (unshielded) adresini internette paylaştın. İnsanlar bununla neyi görebilir?',
        options: [
          'Adreste ne olduğunu ve bütün giriş çıkışları',
          'Yalnızca bugünkü NIGHT bakiyeni',
          'Kurtarma kelimelerini',
          'Sen izin vermeden hiçbir şeyi',
        ],
        explain:
          'unshielded, herkese açık demektir. Token’larının görünmesini istemiyorsan gizli (shielded) adresini kullan.',
      },
      {
        prompt: 'Bir adres mn_addr_preprod1 ile başlıyor. Bundan ne anlarsın?',
        options: [
          'Adres Mainnet’e değil, Preprod ağına ait',
          'Bu, oluşturulan ilk adres',
          'Bu, gizli bir adres',
          'Bu adreste gerçek para var',
        ],
        explain:
          'Test ağlarındaki adreslerde ağın adı yazar. Mainnet adreslerinde ise ağ adı bulunmaz.',
      },
      {
        learn: [
          {
            heading: 'Cüzdanını yeni telefona taşı',
            body: [
              'Bu, altı kelimelik bir alıştırma cüzdanı. Gerçek kurtarma kelimelerini hiçbir siteye yazma.',
            ],
            tasks: [
              {
                todo: 'Yeni bir cüzdan oluştur.',
                why: 'Çıkan adresi aklında tut, birazdan lazım olacak.',
              },
              {
                todo: 'Kelimelerden birini bilerek yanlış yaz.',
                why: 'Hata mesajı çıkmadı, karşına bambaşka bir cüzdan geldi. Tehlikeli olan da bu, çünkü yanlış yazdığını fark etmeyebilirsin.',
              },
              {
                todo: 'Yeni telefonda bu kez doğru kelimeleri yaz.',
                why: 'Aynı adres geri geldi, onunla birlikte cüzdandaki her şey de.',
              },
            ],
          },
        ],
        prompt: 'Bilgisayarın bozuldu ama kurtarma kelimelerin elinde. Neleri geri alabilirsin?',
        options: [
          'Üç bölümün de anahtarlarını',
          'Yalnızca herkese açık bölümü',
          'Yalnızca DUST’ı',
          'Hiçbir şeyi, çünkü anahtarlar bilgisayardaydı',
        ],
        explain:
          'Aynı kelimeler her zaman aynı anahtarları üretir. Bu yüzden onları kimse görmemeli.',
      },
    ],
  },
  202: {
    title: 'Test cüzdanını doldur',
    summary: 'Faucet sana ücretsiz tNIGHT verir. Onu bir kez kaydettiğinde tDUST üretmeye başlar.',
    steps: [
      {
        learn: [
          {
            heading: 'Önce kaybedecek bir şey yokken dene',
            body: [
              'Kimse araba kullanmayı otoyolda öğrenmez. Cüzdan için de aynı şey geçerli: İlk denemende yanlış bir düğmeye basabilirsin, o sırada ortada gerçek para olmasa iyi olur.',
              'Test ağları bunun için var. Her şey gerçek ağdaki gibi çalışır, yalnızca token’ların parasal değeri yoktur.',
              'Yine de bir işlem yapabilmek için bu token’lardan biraz gerekir. Bu derste onları nereden alacağını ve aldığı halde neden birçok kişinin takılıp kaldığını göreceksin.',
            ],
          },
        ],
        heading: 'Denemeler için ücretsiz token',
        body: [
          'Test ağlarında faucet (musluk) denen sayfalar vardır. Bu sayfalar sana ücretsiz tNIGHT gönderir. Baştaki t, “test” anlamına gelir.',
          'tNIGHT’ın cüzdanında durması tek başına yetmez. Onu bir kez kaydetmen gerekir, ondan sonra işlem ücretleri için tDUST üretir.',
        ],
        art: String.raw`
 faucet
   |
   |  5.000 tNIGHT
   v
 cüzdanın
   |
   |  «Generate tDUST»
   v
 [ ####........ ]  tDUST`,
      },
      {
        prompt: 'Boş bir cüzdanı kullanıma hazırlamak için adımları sırala',
        lines: [
          'Herkese açık (unshielded) adresini kopyala',
          'Adresi faucet sayfasına yapıştır',
          'tNIGHT’ın cüzdana gelmesini bekle',
          'Lace’te Generate tDUST düğmesine bas',
          'tDUST deposunun dolmaya başladığını izle',
        ],
        explain: 'Bu birkaç dakika sürer. Sonra uygulamaları denemeye başlayabilirsin.',
      },
      {
        prompt: 'Faucet, yapıştırdığın adresi kabul etmiyor. En olası sebep nedir?',
        options: [
          'Gizli adresini ya da DUST adresini yapıştırmışsındır',
          'Yeterince DUST’ın yoktur',
          'Cüzdanın çok yenidir',
          'Faucet’ler yalnızca gece çalışır',
        ],
        explain:
          'tNIGHT herkese açık bölümde durur. Bu yüzden faucet, mn_addr_ ile başlayan adresi ister.',
      },
      {
        learn: [
          {
            heading: 'Neden ayrıca kaydetmen gerekiyor?',
            body: [
              'NIGHT, ürettiği DUST’ı hangi adrese göndereceğini kendiliğinden bilmez. Kayıt yaptığında ona bu adresi söylemiş olursun.',
            ],
            art: String.raw`
 tNIGHT geldi
        |
        |   hiçbir şey olmaz
        |
   «bir kez kaydet»
        |
        v
 tDUST  [#...........]
 tDUST  [####........]
 tDUST  [########....]`,
          },
        ],
        prompt: 'tNIGHT cüzdanına bir saat önce geldi ama hâlâ hiç tDUST yok. Neyi unuttun?',
        options: [
          'tNIGHT’ı kaydetmeyi',
          'Önce biraz tDUST satın almayı',
          'Ay sonunu beklemeyi, çünkü tDUST ayda bir gelir',
          'İkinci bir cüzdan açmayı',
        ],
        explain:
          'Kayıt, ayrı bir işlemdir ve kendiliğinden yapılmaz. Lace’te bunun için Generate tDUST düğmesine basarsın.',
      },
      {
        prompt: '5.000 tNIGHT’ın parasal değeri nedir?',
        options: [
          'Hiç yoktur, yalnızca test içindir',
          '5.000 NIGHT ile aynıdır',
          'NIGHT’ın yarısı kadardır',
          'Günün fiyatına göre değişir',
        ],
        explain:
          'Biri sana test token’ı satmaya kalkarsa uzak dur. Faucet onları zaten ücretsiz veriyor.',
      },
    ],
  },
  203: {
    title: 'DUST nasıl dolar, nasıl azalır?',
    summary:
      'DUST, onu üreten NIGHT’a bağlıdır. NIGHT’ı başkasına gönderirsen DUST da yavaş yavaş tükenir.',
    steps: [
      {
        learn: [
          {
            heading: '“Ama dün DUST’ım vardı!”',
            body: [
              'Bütün işlem ücretlerini DUST ile ödersin. DUST’ın yoksa ne kadar NIGHT’ın olursa olsun hiçbir işlem yapamazsın. Üstelik DUST bildiğin paraya benzemez: Satın alamazsın, sınırsızca biriktiremezsin.',
              'Yeni başlayanlar en çok bu yüzden şaşırır. Biri bütün NIGHT’ını başka yere gönderir, bir hafta sonra neden ücret ödeyemediğini anlayamaz.',
              'DUST’ın nasıl biriktiğini ve nasıl azaldığını bilirsen bunu önceden hesaba katabilirsin.',
            ],
          },
        ],
        heading: 'Zamanla dolar, NIGHT gidince azalır',
        body: [
          'DUST, kumbarada biriken bozuk para gibi değildir. Ağ onu her seferinde, elindeki NIGHT’a ve geçen süreye bakarak hesaplar.',
          'NIGHT’ını harcarsan onun ürettiği DUST azalmaya başlar. Yine de tamamen bitene kadar bu DUST ile ücret ödeyebilirsin.',
        ],
        art: String.raw`
 DUST
  |      ________
  |     /        \
  |    /          \
  |   /            \
  |  /              \
  +-----------------------> zaman
   bir hafta  «NIGHT»
   kadar      «harcandı»`,
      },
      {
        learn: [
          {
            heading: 'Günleri hızlı geçir',
            body: [
              'Beklediğinde DUST’a ne olduğunu, NIGHT’ı gönderdiğinde ne olduğunu burada dene.',
            ],
            tasks: [
              {
                todo: 'Depo dolana kadar bekle. İstersen dolduktan sonra “Bir gün sonra” düğmesine bir kez daha bas.',
                why: 'Depo dolduktan sonra daha fazla birikmez. Bu yüzden doluyken beklemenin bir faydası yok.',
              },
              {
                todo: 'Bütün NIGHT’ını gönder ve DUST bitene kadar bekle.',
                why: 'Boşalması da yaklaşık bir hafta sürdü. DUST’ını kullanmak istiyorsan bitmeden önce kullan.',
              },
            ],
          },
        ],
        prompt: 'NIGHT’ının yarısını arkadaşına gönderdin. Bu NIGHT’ın ürettiği DUST’a ne olur?',
        options: [
          'Yavaş yavaş azalır, bitene kadar onunla ücret ödeyebilirsin',
          'NIGHT ile birlikte arkadaşına geçer',
          'Gönderdiğin anda yok olur',
          'Eskisi gibi birikmeye devam eder',
        ],
        explain:
          'Sende kalan yarı, para üstü gibi yeni bir parça olarak geri döner. Onun DUST deposu da sıfırdan dolmaya başlar.',
      },
      {
        prompt: 'NIGHT’ına bir ay boyunca hiç dokunmadın. Ne kadar DUST’ın olur?',
        options: [
          'Üst sınır ne kadarsa o kadar',
          'Üst sınırın dört katı',
          'Hiç olmaz, çünkü süresi dolar',
          'NIGHT miktarınla aynı sayıda',
        ],
        explain: 'DUST yaklaşık bir haftada üst sınıra ulaşır ve orada kalır.',
      },
      {
        prompt: 'Arkadaşının hiç DUST’ı yok. Ona DUST gönderebilir misin?',
        options: [
          'Hayır, ama kendi NIGHT’ının DUST’ı onun adresinde üretmesini sağlayabilirsin',
          'Evet, diğer token’lar gibi gönderebilirsin',
          'Evet, ama yalnızca hafta sonları',
          'Hayır, ona yardım etmenin hiçbir yolu yok',
        ],
        explain:
          'DUST birinden diğerine gönderilemez. Ama NIGHT’ının DUST’ı hangi adreste üreteceğini sen seçersin.',
      },
      {
        prompt:
          'Bir uygulama, işlem ücretini senin yerine ödüyor. Bu sponsor işlemine ne yapabilir?',
        options: [
          'Ücretini öder, başka hiçbir şey yapamaz',
          'Gönderdiğin tutarı değiştirir',
          'Gizli anahtarını okur',
          'Sonraki işlemini senin yerine imzalar',
        ],
        explain:
          'Sen işlemi tamamlayıp mühürledikten sonra sponsor ona yalnızca ücret ekler. İçinde bir şey değiştirilirse işlem geçersiz olur.',
      },
    ],
  },
  204: {
    title: 'Hangi ağdasın?',
    summary: 'Dört ağdan üçü alıştırma içindir. Mainnet’teki token’lar ise gerçektir.',
    steps: [
      {
        learn: [
          {
            heading: 'Aynı cüzdan, bambaşka bir ağ',
            body: [
              'Cüzdanın her ağda aynı görünür. Düğmeler aynıdır, sayılar da birbirine benzer. Ama bir ağda yaptığın hata gerçek paraya mal olurken diğerlerinde hiçbir şey kaybetmezsin.',
              'Bunun tersi de can sıkar: Bazen insanlar, başka bir ağda gönderilmiş token’ları boşuna bekler.',
              'Bu yüzden her tıklamadan önce kısa bir kontrol yapmaya alış. Nereye bakacağını bu derste göreceksin.',
            ],
          },
        ],
        heading: 'Üçü deneme için, biri gerçek',
        body: [
          'Geliştiriciler önce kendi bilgisayarlarında çalışan yerel bir ağ kullanır. Preview ve Preprod ise herkesin kullanabildiği test ağlarıdır.',
          'Mainnet gerçek ağdır. Bir işlemi onaylamadan önce cüzdanının hangi ağa bağlı olduğunu mutlaka kontrol et.',
        ],
        art: String.raw`
 yerel      kendi bilgisayarın
 preview    test ağı, ilk deneme
 preprod    test ağı, son deneme
 -------------------------------
 «mainnet»    «gerçek değer»`,
      },
      {
        prompt: 'Bu, hangi ağ için doğru?',
        labels: ['Yerel', 'Test ağı', 'Mainnet'],
        items: [
          'Kendi bilgisayarında çalışır',
          'Adları Preview ve Preprod’dur',
          'NIGHT’ın burada gerçek değeri vardır',
          'Bir faucet’ten ücretsiz token alabilirsin',
        ],
        explain: 'Alıştırmalarını, hata yapmanın sana bir şey kaybettirmeyeceği ağlarda yap.',
      },
      {
        prompt:
          'Bir site, Mainnet’te ücretsiz NIGHT dağıtan bir faucet olduğunu söylüyor. Ne yaparsın?',
        options: [
          'Sayfayı kapatırım, çünkü Mainnet’te faucet olmaz',
          'Cüzdanımı bağlayıp ne olacağına bakarım',
          'Faucet’in açılması için istenen NIGHT’ı gönderirim',
          'Arkadaşlarımla da paylaşırım',
        ],
        explain:
          'Faucet yalnızca test ağlarında olur, çünkü oradaki token’ların parasal değeri yoktur. Gerçek parayı kimse böyle dağıtmaz.',
      },
      {
        prompt: 'Eski bir rehberde “testnet-02 ağını kullan” yazıyor. Ne yapmalısın?',
        options: [
          'Preview ya da Preprod kullanmalıyım, çünkü testnet-02 artık yok',
          'testnet-02’nin yeniden açılmasını beklemeliyim',
          'Onun yerine Mainnet’i kullanmalıyım',
          'Daha eski bir cüzdan sürümü kurmalıyım',
        ],
        explain:
          'Midnight bu ağı kapattı. Bir rehberde hâlâ bu ad geçiyorsa içindeki diğer bilgiler de eskimiş olabilir.',
      },
      {
        learn: [
          {
            heading: 'Ağın adı adresin içinde yazar',
            body: [
              'Bir adresi kopyalamadan önce başına bak. Mainnet dışındaki bütün ağların adı adresin başında yazar.',
            ],
            notes: [
              'Mainnet adresi. Arada ağ adı yoktur.',
              'Preprod adresi.',
              'Preview adresi.',
              'Kendi bilgisayarındaki yerel ağın adresi.',
            ],
          },
        ],
        prompt: 'Mainnet’teki NIGHT, Preprod adresine gönderilebilir mi?',
        options: [
          'Hayır, bir adres yalnızca kendi ağında geçerlidir',
          'Evet, adresler bütün ağlarda geçerlidir',
          'Evet, ama ulaşması bir hafta sürer',
          'Yalnızca adres gizliyse gönderilebilir',
        ],
        explain:
          'Ağın adı adresin bir parçasıdır. Bu sayede cüzdanlar yanlış ağa ait bir adresi fark edebilir.',
      },
    ],
  },
  205: {
    title: 'Bilgilerini kim görebilir?',
    summary:
      'Cüzdanın arka planda birkaç yardımcı kullanır. Her birinin senin hakkında ne gördüğünü bilmelisin.',
    steps: [
      {
        learn: [
          {
            heading: 'Gizli, ama kimden gizli?',
            body: [
              '“Midnight bilgilerini korur” cümlesi doğrudur ama eksiktir. Eksik olan kısım şu: Kimden korur?',
              'Cüzdan her işi tek başına yapmaz. Kanıtları bir program hazırlar, coin’lerini başka bir program arar. Bu yardımcılar işlerini yapabilmek için, zincirde gizli kalacak bazı bilgilerini görmek zorundadır.',
              'Bu yüzden yalnızca zincirde ne göründüğüne bakmak yetmez. Bu yardımcıları kimin çalıştırdığını da bilmelisin.',
            ],
          },
        ],
        heading: 'Üç yardımcı, üç farklı görüş',
        body: [
          'Proof server, kanıtlarını hazırlar. Bunu yapabilmek için gizli bilgilerini görmesi gerekir. Bu yüzden kendi bilgisayarında çalışmalıdır.',
          'Indexer, sana ait gizli coin’leri zincirde arar ve bunun için görüntüleme anahtarını (viewing key) ister. Düğüm (node) ise yalnızca zaten herkese açık olan bilgileri görür.',
        ],
        art: String.raw`
 yardımcı        ne görür

 proof server    «gizli bilgini»
 indexer         gizli geçmişini
 düğüm           yalnızca herkese
                 açık olanı`,
      },
      {
        learn: [
          {
            heading: 'Proof server hangi bilgileri alır?',
            body: [
              'Önce bir teklif mühürle, sonra sağdaki kutuya bak. O kutudaki her şey kanıtı hazırlamak için kullanılır. Yani kanıtı kim hazırlıyorsa hepsini görür.',
            ],
            tasks: [
              {
                todo: 'Ana olarak 40’lık bir teklif mühürle.',
                why: 'Zincirde yalnızca bir hash görünüyor. Proof server ise teklifi de salt’ı (tuzu) da görüyor.',
              },
            ],
          },
        ],
        prompt:
          'Tanımadığın biri sana hızlı ve ücretsiz bir proof server öneriyor. Onu kullanırsan neyi görür?',
        options: [
          'Kanıtlarını hazırlamak için kullanılan gizli bilgilerini',
          'Yalnızca hazırlanmış kanıtları',
          'Yalnızca herkese açık adresini',
          'Hiçbir şeyi, çünkü kanıt her şeyi gizler',
        ],
        explain:
          'Kanıt, bilgilerini zincirdekilerden gizler. Ama kanıtı hazırlayan bilgisayar o bilgileri görmek zorundadır.',
      },
      {
        prompt:
          'Muhasebecine görüntüleme anahtarını (viewing key) verdin. Bununla neleri yapabilir?',
        labels: ['Yapabilir', 'Yapamaz'],
        items: [
          'Sana gelen gizli coin’leri görmek',
          'Coin’lerini harcamak',
          'Senin yerine imza atmak',
          'Eski ödemelerini de görmek',
        ],
        explain: 'Görüntüleme anahtarıyla hesap defterini okuyabilir ama kasayı açamaz.',
      },
      {
        prompt:
          'Muhasebecini değiştirdin. Eskisine verdiğin görüntüleme anahtarını iptal edebilir misin?',
        options: [
          'Hayır, anahtar cüzdanına bağlıdır ve çalışmaya devam eder',
          'Evet, cüzdanın ayarlarından',
          'Gerek yok, bir yıl sonra süresi dolar',
          'Evet, bir ücret ödeyerek',
        ],
        explain:
          'Bu yüzden onu yalnızca, ilk günden bugüne kadar her şeyi görmesinde sakınca olmayan biriyle paylaş.',
      },
      {
        prompt:
          'Başka birinin çalıştırdığı bir indexer’a bağlandın. Ona hangi konuda güvenmiş oluyorsun?',
        options: [
          'Gizli işlem geçmişini görmesi konusunda',
          'Kurtarma kelimelerini saklaması konusunda',
          'NIGHT’ını saklaması konusunda',
          'Ağın kurallarını belirlemesi konusunda',
        ],
        explain: 'Indexer’ı çalıştıran kişi gizli geçmişini okuyabilir ama paranı harcayamaz.',
      },
    ],
  },
  206: {
    title: 'Blok gezginini okumayı öğren',
    summary:
      'Blok gezgini, herkesin görebildiği bilgileri gösterir. Asıl önemli olan, orada neyin yazmadığını fark etmektir.',
    steps: [
      {
        learn: [
          {
            heading: 'Söylenene inanma, kendin bak',
            body: [
              'Uygulama “tamamlandı” diyor. Arkadaşın “gönderdim” diyor. Gerçekten öyle mi? Herkese açık bir zincirde kimsenin sözüne güvenmek zorunda değilsin, çünkü kendin bakabilirsin.',
              'Baktığın sayfaya blok gezgini denir. Bu sayfa aynı zamanda bir ayna gibidir: Sen orada başkaları hakkında ne görüyorsan başkaları da senin hakkında onu görür.',
              'Bu yüzden gizliliği anlamanın en iyi yeri burasıdır. Orada yazmayanlar da en az yazanlar kadar ilginçtir.',
            ],
          },
        ],
        heading: 'Gizli bir çağrının herkese görünen yüzü',
        body: [
          'Blok gezgini (explorer), ağdaki bütün işlemleri gösteren bir sitedir. Bakmak için hesap açman gerekmez.',
          'Biri bir sözleşmeyi çağırdığında hangi sözleşmenin, hangi devresinin, ne zaman çağrıldığı görünür. Çağrıda kullanılan gizli bilgiler ise sözleşme onları özellikle açıklamadıkça görünmez.',
        ],
        art: String.raw`
 işlem          7c1e...
 saat           14:02:11
 sözleşme       02ab...
 devre          «enter»
 kanıt          geçerli
 girdiler       ########`,
      },
      {
        learn: [
          {
            heading: 'Olaya gezginin gözüyle bak',
            body: [
              'Blok gezgini yalnızca soldaki kutuyu gösterir, sağdakini hiçbir zaman göstermez. Bu örnekte Ana ve Ben üye.',
            ],
            tasks: [
              {
                todo: 'Ben olarak içeri gir, sonra sağdaki kutuyu elinle kapat.',
                why: 'enter devresinin çağrıldığını ve yeni bir koçan eklendiğini görüyorsun. Ama giren kişinin kim olduğunu göremiyorsun.',
              },
            ],
          },
        ],
        prompt: 'Blok gezginine bakan biri bunu görebilir mi?',
        labels: ['Görebilir', 'Göremez'],
        items: [
          'Hangi sözleşmenin çağrıldığı',
          'Hangi devrenin çağrıldığı',
          'Yalnızca kontrol edilen, açıklanmayan gizli bir bilgi',
          'Bloğun ne zaman üretildiği',
        ],
        explain:
          'Çağrının yapıldığı herkese açıktır. Çağrıda kullanılan gizli bilgiler ise görünmez.',
      },
      {
        prompt:
          'Biri, herkese açık (unshielded) bir NIGHT transferi yapıyor. Blok gezgininde ne görünür?',
        options: [
          'İki tarafın adresi ve gönderilen tutar',
          'Yalnızca gönderilen tutar',
          'Yalnızca bir işlem yapıldığı',
          'İki kişinin de gerçek adı',
        ],
        explain: 'Bu tür transferler, diğer blokzincirlerin çoğunda olduğu gibi herkese açıktır.',
      },
      {
        prompt: 'Biri sana gizli (shielded) bir token gönderiyor. Zincirde hangi bilgi kalır?',
        options: [
          'Bir taahhüt (commitment) ve şifrelenmiş ayrıntılar',
          'Adresin ve gönderilen tutar',
          'Gönderilen tutar, ama adresin değil',
          'Hiçbir bilgi kalmaz',
        ],
        explain:
          'Şifrelenmiş ayrıntıları yalnızca senin cüzdanın açabilir. Diğer herkes yalnızca yeni bir coin oluştuğunu görür.',
      },
      {
        prompt:
          'Bir sözleşmede voteYes ve voteNo adında iki devre var ve girdileri gizli. Yine de hangi bilgi ortaya çıkar?',
        options: [
          'Verilen oy, çünkü çağrılan devrenin adı herkese açıktır',
          'Hiçbir bilgi, çünkü girdiler gizlidir',
          'Oy verenin kurtarma kelimeleri',
          'Diğer herkesin verdiği oylar',
        ],
        explain:
          'Gizlilik için girdileri saklamak yetmez. Bazen yalnızca hangi devreyi çağırdığın bile her şeyi ele verir.',
      },
    ],
  },
  207: {
    title: 'Midnight ağını kim çalıştırıyor?',
    summary:
      'Blokları şimdilik seçilmiş işletmeciler üretiyor. Üretilen blokları ise isteyen herkes kontrol edebiliyor.',
    steps: [
      {
        learn: [
          {
            heading: 'Bu ağın arkasında kim var?',
            body: [
              '“Merkeziyetsiz” demek kolaydır. Ama bunun ne anlama geldiğini sormalısın: Blokları kim üretiyor? Kimin üretebileceğine kim karar veriyor? Bu kişiler sana ne yapabilir?',
              'Bu soruları sormak ayıp değildir. Tam tersine, bir ağ hakkında sorabileceğin en faydalı sorulardır. Dürüst cevap bazen “bu kısım henüz tamamlanmadı” olabilir.',
              'Burada Midnight’ın şu anki durumunu göreceksin. Durum zamanla değişir, güncel bilgi için resmi dokümanlara bak.',
            ],
          },
        ],
        heading: 'Küçük bir grup sırayla blok üretiyor',
        body: [
          'Mainnet’te blokları, Federated Node Operators denen seçilmiş bir işletmeci grubu üretiyor. Aralık 2026 itibarıyla durum böyle.',
          'Plan, ileride Cardano’daki stake havuzu işletmecilerinin de blok üretmesi. Midnight, Cardano’nun ortak zinciridir (partner chain). Bu katılım henüz başlamadı.',
        ],
        art: String.raw`
 «bugün»
 işletmeci 1 -> 2 -> 3 -> 1 ...
      sırayla blok üretir

 «ileride»
 + Cardano stake havuzları

 «isteyen herkes»
 tam düğüm, hepsini kontrol eder`,
      },
      {
        prompt: 'Kimseden izin almadan bir Midnight düğümü çalıştırabilir misin?',
        options: [
          'Evet, zinciri takip eden bir tam düğüm çalıştırabilirim',
          'Evet, üstelik hemen blok üretmeye başlar',
          'Hayır, her düğüm için onay almak gerekir',
          'Yalnızca bir milyon NIGHT’ım varsa',
        ],
        explain:
          'Zinciri takip etmek ve kontrol etmek herkese açıktır. Blok üretmek ise şimdilik herkese açık değildir.',
      },
      {
        prompt: 'Bu işi hangi sistem yapar, AURA mı GRANDPA mı?',
        items: [
          'Blok üretme sırasının kimde olduğunu belirler',
          'Bir bloğu kesinleştirir, artık geri alınamaz',
          'Blok üretenleri sırayla dolaşır',
          'Hangi zincirin geçerli sayılacağı için verilen oyları sayar',
        ],
        explain:
          'AURA blokların sırayla üretilmesini sağlar. GRANDPA ise üretilen blokların kesinleşmesini sağlar.',
      },
      {
        prompt:
          'Bir işletmeci, gizli işlemini bir bloğa ekliyor. Bu sırada senin hakkında ne öğrenir?',
        options: [
          'Yalnızca kanıtının geçerli olduğunu, gizli bilgilerini öğrenemez',
          'Cüzdanındaki bakiyeyi',
          'Gizli bilgilerini, ama yalnızca kısa bir süreliğine',
          'Görüntüleme anahtarını',
        ],
        explain: 'İşletmeci de herkes gibi yalnızca kanıtı kontrol eder.',
      },
      {
        prompt: 'NIGHT’ın Cardano’da duruyor. Midnight’ta ne işine yarar?',
        options: [
          'Kaydettiğinde Midnight’ta DUST üretir',
          'Hiçbir işe yaramaz',
          'Onunla her Midnight sözleşmesine ödeme yapabilirim',
          'Satabileceğim DUST’a dönüşür',
        ],
        explain: 'Kaydı Cardano’da yaparsın, DUST ise Midnight’ta birikir.',
      },
    ],
  },
  208: {
    title: 'Güvende kal, doğru soru sor',
    summary:
      'Kurtarma kelimelerine senden başka kimsenin ihtiyacı yoktur. İyi hazırlanmış bir soru da iyi cevap getirir.',
    steps: [
      {
        learn: [
          {
            heading: 'Kilit sağlam, peki ya sen?',
            body: [
              'Bir cüzdanın şifrelemesini kırmak neredeyse imkânsızdır. Sahibini kandırmak ise çok daha kolaydır: samimi bir mesaj, biraz acele, gerçeğe çok benzeyen bir sayfa…',
              'En savunmasız olduğun an, bir şeyin çalışmadığı ve yardım aradığın andır. Tanımadığın kişiler de sana tam o sırada yazar.',
              'Bu yüzden son derste iki şey var: Kimseye vermemen gereken bilgiler ve doğru kişilerin sana yardım edebilmesi için nasıl soru sorman gerektiği.',
            ],
          },
        ],
        heading: 'Kurtarma kelimelerin, cüzdanının kendisidir',
        body: [
          'Kurtarma kelimelerini ele geçiren kişi cüzdandaki her şeyi alabilir. Hiçbir destek ekibinin, yöneticinin ya da sitenin bu kelimelere ihtiyacı yoktur.',
          'Bir yerde takılırsan Midnight Discord’undaki #support kanalında sor. Orada yazılanları herkes gördüğü için yanlış bir öneri hemen fark edilir.',
        ],
        art: String.raw`
 +------------------------------+
 | Midnight Destek       şimdi  |
 |                              |
 | Cüzdanında sorun var.        |
 | «24 kelimeni bana gönder.»     |
 +------------------------------+

 bunu yazan destek ekibi değil`,
      },
      {
        prompt: 'Başkalarıyla paylaşabilir misin, yoksa yalnızca sende mi kalmalı?',
        labels: ['Paylaşabilirim', 'Bende kalmalı'],
        items: [
          'Gizli (shielded) adresin',
          'Kurtarma kelimelerin',
          'Aldığın hata mesajı',
          'Görüntüleme anahtarın',
        ],
        explain:
          'Adresini, sana token gönderilebilsin diye paylaşırsın. Kurtarma kelimeleri cüzdanını, görüntüleme anahtarı ise geçmişini açar.',
      },
      {
        prompt:
          'Kanalda bir soru sordun. Kendini “admin” olarak tanıtan biri özelden yazıp 24 kelimeni istedi. Ne yaparsın?',
        options: [
          'Cevap vermem ve hesabı şikâyet ederim',
          'Kelimelerin yalnızca yarısını gönderirim',
          'Admin olduğunu kanıtlarsa gönderirim',
          'Gönderirim, sonra kelimeleri değiştiririm',
        ],
        explain:
          'Bu kelimeleri istemenin hiçbir geçerli sebebi yoktur. İsteyen kişi sana yardım etmeye çalışmıyordur.',
      },
      {
        learn: [
          {
            heading: '“Yeni adresime gönder”',
            body: [
              'Bir arkadaşın sohbette “Cüzdanımı değiştirdim, bu adrese gönder” yazıyor. Böyle bir durumu deneme parasıyla bir kez yaşa.',
            ],
            tasks: [
              {
                todo: 'Sohbette yazan adrese bir miktar gönder.',
                why: 'Meğer arkadaşının hesabı çalınmış. Coin’ler artık tanımadığın birinde.',
              },
              {
                todo: 'Gönderdiğini geri almayı dene.',
                why: 'Bunu kimse geri alamaz. Yeni bir adrese göndermeden önce arkadaşını ara ve adresi ona sor.',
              },
            ],
          },
        ],
        prompt: 'Hangi soru en iyi cevabı alır?',
        options: [
          'Ne yaptığını, ne beklediğini, hata mesajını ve kullandığın sürümleri anlatan soru',
          '“Çalışmıyor, yardım edin” diyen soru',
          'Hiç açıklama yazmadan gönderilen bir ekran fotoğrafı',
          'Beş ayrı kanala yapıştırılan aynı cümle',
        ],
        explain:
          'Sürümleri yazman önemli. Midnight’ta birçok hatanın sebebi, birbiriyle uyumsuz sürümlerdir.',
      },
      {
        prompt: 'Midnight’ın yazılımında bir güvenlik açığı buldun. Bunu nereye bildirmelisin?',
        options: [
          'Herkese açık yazmadan, e-postayla Midnight destek ekibine',
          'Discord’daki destek kanalına',
          'Herkes haberdar olsun diye X’e',
          'Hiçbir yere, nasıl olsa biri fark eder',
        ],
        explain:
          'Midnight dokümanları bunun e-postayla bildirilmesini istiyor. Böylece açık, kötüye kullanılmadan önce kapatılabilir.',
      },
      {
        prompt:
          'Biri, Nightcourse’ta topladığın XP karşılığında sana NIGHT vereceğini söylüyor. Hangisi doğru?',
        options: [
          'XP yalnızca bu sitedeki bir puandır, karşılığı yoktur',
          'Bunun için önce 1.000 XP toplamak gerekir',
          'Ödemeler her pazartesi yapılır',
          'Almak için cüzdan bağlamak gerekir',
        ],
        explain: 'XP hiçbir şeyle değiştirilemez ve bu site senden asla cüzdan bağlamanı istemez.',
      },
    ],
  },
};
