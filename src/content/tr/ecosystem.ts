import type { LessonText } from '../translate';

export const ecosystem: Record<number, LessonText> = {
  201: {
    title: 'Tek cüzdan, üç adres',
    summary: 'Tek bir seed üç kapı açar: açık cüzdan, gizli cüzdan ve DUST.',
    steps: [
      {
        heading: 'Bir cüzdanın içinde üç cüzdan',
        body: [
          'Midnight cüzdanının üç bölümü var: NIGHT için açık (unshielded), saklamak istediğin token’lar için gizli (shielded), ücretler için DUST.',
          'Her birinin adresi ayrı, hepsi aynı seed’den türüyor.',
        ],
        art: String.raw`
           «tek seed»
               |
     +---------+---------+
     |         |         |
   açık      gizli      DUST

  mn_addr...
  mn_shield-addr...
  mn_dust...`,
      },
      {
        prompt: 'Cüzdanın hangi bölümü?',
        labels: ['Açık', 'Gizli', 'DUST'],
        items: [
          'NIGHT’ını tutar',
          'Tutarı ve sahibini gizler',
          'Ücretleri öder',
          'Adresi mn_shield-addr ile başlar',
        ],
        explain: 'Adresin başı, hangi bölüme ait olduğunu söyler.',
      },
      {
        prompt: 'Açık adresini internette paylaştın. İnsanlar ne görür?',
        options: [
          'İçindekileri ve bütün giriş çıkışları',
          'Yalnızca bugünkü NIGHT bakiyeni',
          'Seed’ini',
          'İznin olmadan hiçbir şeyi',
        ],
        explain:
          'Unshielded, herkese açık demek. Saklamak istediklerin için gizli adresini kullan.',
      },
      {
        prompt: 'Bir adres mn_addr_preprod1 ile başlıyor. Bu sana ne söyler?',
        options: [
          'Mainnet’e değil, Preprod’a ait',
          'Oluşturulan ilk adres',
          'Gizli bir adres',
          'İçinde gerçek para var',
        ],
        explain: 'Test ağları adını adrese yazar. Mainnet yazmaz.',
      },
      {
        learn: [
          {
            heading: 'Cüzdanı geri getir',
            body: ['Altı kelimelik bir alıştırma cüzdanı. Gerçek kelimeleri hiçbir siteye yazma.'],
            tasks: [
              { todo: 'Cüzdan oluştur.', why: 'Adresi aklında tut.' },
              {
                todo: 'Bir kelimeyi yanlış yaz.',
                why: 'Bozuk değil, yalnızca başka bir cüzdan. Bu daha kötü, çünkü hata mesajı çıkmaz.',
              },
              {
                todo: 'Yeni telefonda doğru kelimeleri kullan.',
                why: 'Kelimelere ait olan her şey geri geldi.',
              },
            ],
          },
        ],
        prompt: 'Bilgisayarın bozuldu, ama kurtarma kelimelerin duruyor. Neyi geri alırsın?',
        options: [
          'Üç bölümün de anahtarlarını',
          'Yalnızca açık bölümü',
          'Yalnızca DUST’ı',
          'Hiçbirini, anahtarlar bilgisayardaydı',
        ],
        explain: 'Aynı seed her zaman aynı anahtarları verir. Bu yüzden gizli kalmalı.',
      },
    ],
  },
  202: {
    title: 'Test cüzdanını doldur',
    summary: 'Faucet tNIGHT verir. Kaydedersen tDUST üretmeye başlar.',
    steps: [
      {
        heading: 'Alıştırma parası',
        body: [
          'Test ağlarının bir faucet’i var: sana bedava tNIGHT gönderen bir sayfa. Baştaki t, test demek.',
          'Elinde tutmak yetmez. Bir kez kaydedersin, ondan sonra ücretler için tDUST üretir.',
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
        prompt: 'Boş cüzdandan hazır cüzdana',
        lines: [
          'Açık (unshielded) adresini kopyala',
          'Faucet’e yapıştır',
          'tNIGHT’ın gelmesini bekle',
          'Lace’te Generate tDUST’ı seç',
          'tDUST deposunun dolmasını izle',
        ],
        explain: 'Birkaç dakika sürer, sonra uygulamaları deneyebilirsin.',
      },
      {
        prompt: 'Faucet adresini kabul etmiyor. Büyük ihtimalle neden?',
        options: [
          'Gizli adresi ya da DUST adresini yapıştırdın',
          'DUST’ın çok az',
          'Cüzdanın çok yeni',
          'Faucet’ler yalnızca gece çalışır',
        ],
        explain: 'tNIGHT açık bir token. mn_addr_ ile başlayan adresi ister.',
      },
      {
        learn: [
          {
            heading: 'Kayıt neden gerekli?',
            body: [
              'NIGHT, DUST’ının nereye gideceğini bilmez. Kaydederken ona söylersin: bu adrese.',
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
        prompt: 'tNIGHT bir saat önce geldi, hâlâ tDUST yok. Eksik olan ne?',
        options: [
          'Henüz kaydetmedin',
          'Önce biraz satın almalısın',
          'tDUST ayda bir gelir',
          'İkinci bir cüzdan gerekiyor',
        ],
        explain: 'Kaydetmek ayrı bir işlem. Lace’teki düğmenin adı Generate tDUST.',
      },
      {
        prompt: '5.000 tNIGHT’ın değeri ne?',
        options: [
          'Sıfır. Yalnızca test için',
          '5.000 NIGHT ile aynı',
          'NIGHT’ın yarısı',
          'Güne göre değişir',
        ],
        explain: 'Biri sana test token’ı satmaya kalkarsa uzak dur. Faucet bedava.',
      },
    ],
  },
  203: {
    title: 'DUST’ını canlı tut',
    summary: 'DUST, arkasındaki NIGHT’ı izler. NIGHT gidince o da söner.',
    steps: [
      {
        heading: 'Büyür, sonra söner',
        body: [
          'DUST kutuda duran bozuk para gibi değil. Ağ onu NIGHT’ından ve geçen süreden hesaplar.',
          'NIGHT’ı harcarsan ürettiği DUST azalmaya başlar. Sıfıra inene kadar onunla ödeme yapabilirsin.',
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
            heading: 'Bir dakikada bir ay',
            body: ['Beklediğinde ve NIGHT’ın gittiğinde DUST’a ne olduğunu dene.'],
            tasks: [
              {
                todo: 'Doldur. İstersen sonra bir kez daha “Bir gün sonra”ya bas.',
                why: 'Dolu, doludur. Fazlasını beklemenin anlamı yok.',
              },
              {
                todo: 'Bütün NIGHT’ını gönder ve DUST bitene kadar bekle.',
                why: 'Yine yaklaşık bir hafta. DUST’ı kullanacaksan öncesinde kullan.',
              },
            ],
          },
        ],
        prompt: 'NIGHT’ının yarısını arkadaşına gönderdin. Ürettiği DUST’a ne olur?',
        options: [
          'Yavaş yavaş azalır, bitene kadar ücret öder',
          'Arkadaşına geçer',
          'O anda yok olur',
          'Büyümeye devam eder',
        ],
        explain: 'Sende kalan yarı, para üstü olarak döner ve sıfırdan dolmaya başlar.',
      },
      {
        prompt: 'NIGHT’ına bir ay dokunmadın. Ne kadar DUST’ın var?',
        options: [
          'Sınırın izin verdiği kadar',
          'Sınırın dört katı',
          'Hiç, süresi doldu',
          'NIGHT’ın kadar',
        ],
        explain: 'Yaklaşık bir haftada dolar, sonra sınırda bekler.',
      },
      {
        prompt: 'Arkadaşının hiç DUST’ı yok. Ona gönderebilir misin?',
        options: [
          'Hayır, ama NIGHT’ın onun adresinde DUST üretebilir',
          'Evet, her token gibi',
          'Evet, ama yalnızca hafta sonu',
          'Hayır, yardım etmenin yolu da yok',
        ],
        explain: 'DUST devredilemez. NIGHT’ının hangi adresi dolduracağını ise sen seçersin.',
      },
      {
        prompt: 'Bir uygulama ücreti senin yerine ödüyor. Sponsor işlemine ne yapabilir?',
        options: [
          'Ücretini öder, o kadar',
          'Tutarı değiştirir',
          'Gizli anahtarını okur',
          'Sonrakini senin yerine imzalar',
        ],
        explain: 'İşlemi önce sen tamamlayıp kilitlersin. Bir şey değişirse geçersiz olur.',
      },
    ],
  },
  204: {
    title: 'Bu hangi ağ?',
    summary: 'Üç ağ alıştırma için. Mainnet’teki token’lar gerçek.',
    steps: [
      {
        heading: 'Üçü alıştırma, biri gerçek',
        body: [
          'Geliştiriciler kendi bilgisayarlarındaki yerel ağda başlar. Preview ve Preprod herkese açık test ağlarıdır.',
          'Mainnet gerçek olandır. Bir şeyi onaylamadan önce cüzdanının hangi ağda olduğuna bak.',
        ],
        art: String.raw`
 yerel      kendi bilgisayarın
 preview    açık, ilk denemeler
 preprod    açık, son denemeler
 -------------------------------
 «mainnet»    «gerçek değer»`,
      },
      {
        prompt: 'Nereye ait?',
        labels: ['Yerel', 'Test ağı', 'Mainnet'],
        items: [
          'Kendi bilgisayarında çalışır',
          'Preview ve Preprod',
          'Gerçek değeri olan NIGHT',
          'Herkese açık faucet token verir',
        ],
        explain: 'Hatanın bedava olduğu yerde alıştırma yap.',
      },
      {
        prompt: 'Bir site, bedava NIGHT veren Mainnet faucet’i sunuyor. Ne yaparsın?',
        options: [
          'Kapatırım. Mainnet’in faucet’i yok',
          'Cüzdanımı bağlar, bakarım',
          'Açılması için biraz NIGHT gönderirim',
          'Arkadaşlarımla paylaşırım',
        ],
        explain: 'Faucet yalnızca test ağlarında olur, çünkü oradaki token’lar değersizdir.',
      },
      {
        prompt: 'Eski bir rehber testnet-02’yi kullan diyor. Şimdi ne yaparsın?',
        options: [
          'Preview ya da Preprod’u kullanırım, testnet-02 kapandı',
          'Geri gelmesini beklerim',
          'Onun yerine Mainnet’i kullanırım',
          'Daha eski bir cüzdan kurarım',
        ],
        explain: 'Midnight onu kapattı. Rehberde bu ad geçiyorsa kalanına da şüpheyle bak.',
      },
      {
        learn: [
          {
            heading: 'Adres sana söyler',
            body: ['Bir adresi kopyalamadan önce başına bak. Ağın adı orada yazar, Mainnet hariç.'],
            notes: [
              'Mainnet. Arada ağ adı yok.',
              'Preprod.',
              'Preview.',
              'Kendi bilgisayarındaki bir ağ.',
            ],
          },
        ],
        prompt: 'Preprod adresine Mainnet NIGHT’ı alabilir misin?',
        options: [
          'Hayır, adres yalnızca kendi ağında çalışır',
          'Evet, adresler her yerde çalışır',
          'Evet, ama bir hafta sürer',
          'Yalnızca gizliysa',
        ],
        explain: 'Ağın adı adresin içinde. Cüzdanlar bu karışıklığı fark edebilir.',
      },
    ],
  },
  205: {
    title: 'Seni kim görebilir?',
    summary: 'Cüzdanının yardımcıları var. Her birinin ne gördüğünü bil.',
    steps: [
      {
        heading: 'Üç yardımcı, üç bakış',
        body: [
          'Proof server kanıtlarını üretir, bu yüzden gizli verini görür. Yeri kendi bilgisayarın.',
          'İndeksleyici (indexer) zincirde gizli paralarını arar. Bunun için görüntüleme anahtarını (viewing key) ister. Düğüm ise yalnızca herkese açık olanı görür.',
        ],
        art: String.raw`
 yardımcı        ne görür

 proof server    «sırlarını»
 indeksleyici    anahtarla
                 geçmişini
 düğüm           açık veriyi`,
      },
      {
        learn: [
          {
            heading: 'Proof server ne alır?',
            body: [
              'Bir teklif mühürle, sonra sağdaki kutuya bak. Oradakilerin hepsi kanıta girer, yani kanıtı kim üretirse onları görür.',
            ],
            tasks: [
              {
                todo: 'Ana olarak 40’ı mühürle.',
                why: 'Zincir bir hash görür. Proof server ise teklifi ve tuzu görür.',
              },
            ],
          },
        ],
        prompt: 'Tanımadığın biri hızlı, bedava bir proof server sunuyor. Ne görür?',
        options: [
          'Kanıtlarının arkasındaki gizli veriyi',
          'Yalnızca bitmiş kanıtları',
          'Yalnızca açık adresini',
          'Hiçbir şeyi, kanıt her şeyi gizler',
        ],
        explain: 'Kanıt verini zincirden gizler, kanıtı üreten bilgisayardan gizlemez.',
      },
      {
        prompt: 'Görüntüleme anahtarın muhasebecinde. Neler mümkün?',
        labels: ['Mümkün', 'Değil'],
        items: [
          'Aldığın gizli paraları görmek',
          'Paralarını harcamak',
          'Senin yerine imza atmak',
          'Eski ödemeleri de okumak',
        ],
        explain: 'Bu anahtar defteri açar, kasayı açmaz.',
      },
      {
        prompt: 'Muhasebecini değiştirdin. Eski görüntüleme anahtarını iptal edebilir misin?',
        options: [
          'Hayır, seed’ine bağlı ve çalışmaya devam eder',
          'Evet, cüzdan ayarlarından',
          'Bir yıl sonra süresi dolar',
          'Evet, ücretini ödeyerek',
        ],
        explain: 'Yalnızca ilk günden beri her şeyi görmesinde sakınca olmayan biriyle paylaş.',
      },
      {
        prompt: 'Başkasının çalıştırdığı bir indeksleyiciye bağlandın. Ona neyi emanet ediyorsun?',
        options: ['Gizli geçmişini', 'Seed’ini', 'NIGHT’ını', 'Ağın kurallarını'],
        explain: 'Geçmişini okuyabilir, ama paranı harcayamaz.',
      },
    ],
  },
  206: {
    title: 'Gezgini oku',
    summary: 'Blok gezgini herkesin gördüğünü gösterir. Neyin eksik olduğuna dikkat et.',
    steps: [
      {
        heading: 'Gizli bir çağrının açık yüzü',
        body: [
          'Blok gezgini (explorer) bütün işlemleri gösteren bir sitedir. Bakmak için hesap gerekmez.',
          'Bir sözleşme çağrısında hangi sözleşme, hangi devre ve ne zaman olduğu görünür. Sözleşme açmadıkça içine ne girdiği gizli kalır.',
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
            heading: 'Gezgin gibi bak',
            body: ['Gezgin soldaki kutuyu gösterir, sağdakini asla. Burada Ana ile Ben üye.'],
            tasks: [
              {
                todo: 'Ben olarak gir, sonra sağdaki kutuyu elinle kapat.',
                why: 'enter’ın çağrıldığını ve yeni bir koçan olduğunu görüyorsun. Kim olduğunu görmüyorsun.',
              },
            ],
          },
        ],
        prompt: 'Ziyaretçi bunu görebilir mi?',
        labels: ['Görünür', 'Gizli'],
        items: [
          'Hangi sözleşmenin çağrıldığı',
          'Hangi devrenin çağrıldığı',
          'Yalnızca denetlenen bir sır',
          'Bloğun ne zaman üretildiği',
        ],
        explain: 'Çağrı herkese açık. Gizli girdiler değil.',
      },
      {
        prompt: 'Biri açık (unshielded) NIGHT gönderiyor. Gezgin ne gösterir?',
        options: [
          'Adresleri ve tutarı',
          'Yalnızca tutarı',
          'Yalnızca bir şey olduğunu',
          'İki kişinin de adını',
        ],
        explain: 'Açık transferler, çoğu zincirdeki kadar görünürdür.',
      },
      {
        prompt: 'Biri sana gizli bir token gönderiyor. Zincirde ne kalır?',
        options: [
          'Bir taahhüt ve şifreli ayrıntılar',
          'Adresin ve tutar',
          'Tutar kalır, adresin kalmaz',
          'Hiçbir şey',
        ],
        explain: 'Ayrıntıları cüzdanın açabilir. Diğerleri yalnızca bir para olduğunu görür.',
      },
      {
        prompt: 'Bir sözleşmede voteYes ve voteNo diye iki devre var, girdileri gizli. Ne sızar?',
        options: [
          'Oyun kendisi, çünkü devrenin adı herkese açık',
          'Hiçbir şey, girdiler gizli',
          'Oy verenin seed’i',
          'Diğer herkesin oyu',
        ],
        explain: 'Gizlilik, girdileri saklamakla bitmez. Neyi çağırdığın her şeyi anlatabilir.',
      },
    ],
  },
  207: {
    title: 'Midnight’ı kim çalıştırıyor?',
    summary: 'Blokları seçilmiş işletmeciler üretir. Herkes denetleyebilir.',
    steps: [
      {
        heading: 'Küçük bir grup sırayla üretir',
        body: [
          'Mainnet’te blokları Federated Node Operators denen seçilmiş bir grup üretiyor. Aralık 2026’da durum bu.',
          'Plan, Midnight’ın bağlı olduğu Cardano’dan stake havuzu işletmecilerini de eklemek. Bu henüz açılmadı.',
        ],
        art: String.raw`
 «bugün»
 işletmeci 1 -> 2 -> 3 -> 1 ...
      sırayla blok üretir

 «ileride»
 + Cardano stake havuzları

 «isteyen herkes»
 tam düğüm, hepsini denetler`,
      },
      {
        prompt: 'Kimseye sormadan bir Midnight düğümü çalıştırabilir misin?',
        options: [
          'Evet, zinciri izleyen bir tam düğüm',
          'Evet, hemen blok da üretir',
          'Hayır, her düğüm için onay gerekir',
          'Yalnızca bir milyon NIGHT ile',
        ],
        explain: 'İzlemek ve denetlemek herkese açık. Blok üretmek şimdilik değil.',
      },
      {
        prompt: 'İki sistem işi bölüşüyor',
        items: [
          'Sıranın kimde olduğunu söyler',
          'Bir bloğu kesinleştirir',
          'Sırayı döndürür',
          'Zincire verilen oyları sayar',
        ],
        explain: 'AURA blokları üretir, GRANDPA kalıcı olmalarını sağlar.',
      },
      {
        prompt: 'Bir işletmeci gizli işlemini bloğa koyuyor. Ne öğrenir?',
        options: [
          'Kanıtın geçerli olduğunu, gizli verini değil',
          'Bakiyeni',
          'Gizli verini, ama yalnızca bir anlığına',
          'Görüntüleme anahtarını',
        ],
        explain: 'O da kanıtı herkes gibi denetler.',
      },
      {
        prompt: 'Cardano’da NIGHT’ın var. Midnight’ta ne işe yarar?',
        options: [
          'Kaydedersen DUST üretir',
          'Hiçbir işe yaramaz',
          'Her Midnight sözleşmesine ödeme yapar',
          'Satabileceğin DUST’a dönüşür',
        ],
        explain: 'Kayıt Cardano’da yapılır, DUST Midnight’ta birikir.',
      },
    ],
  },
  208: {
    title: 'Güvende kal, iyi sor',
    summary: 'Kurtarma kelimelerin kimseye gerekmez. İyi soru iyi cevap getirir.',
    steps: [
      {
        heading: 'Kelimelerin cüzdanının ta kendisi',
        body: [
          'Kurtarma kelimeleri kimdeyse cüzdandaki her şey onundur. Hiçbir destek ekibinin, adminin ya da sitenin onlara ihtiyacı yok.',
          'Takılırsan Midnight Discord’undaki #support kanalında sor. Orada yazılanı başkaları da görür.',
        ],
        art: String.raw`
 +------------------------------+
 | Midnight Destek       şimdi  |
 |                              |
 | Cüzdanında sorun var.        |
 | «24 kelimeni bana gönder.»     |
 +------------------------------+

 destek değil`,
      },
      {
        prompt: 'Paylaşılır mı, sende mi kalır?',
        labels: ['Paylaşılır', 'Sende kalır'],
        items: [
          'Gizli adresin',
          'Kurtarma kelimelerin',
          'Aldığın hata mesajı',
          'Görüntüleme anahtarın',
        ],
        explain:
          'Adres, sana bir şey gönderilmesi için. Diğer ikisi cüzdanını ya da geçmişini açar.',
      },
      {
        prompt: 'Soru sordun, bir “admin” özelden 24 kelimeni istedi. Ne yaparsın?',
        options: [
          'Cevap vermem, hesabı bildiririm',
          'Yarısını gönderirim',
          'Kanıt ister, sonra gönderirim',
          'Gönderir, sonra değiştiririm',
        ],
        explain: 'Bunu istemenin iyi bir nedeni olamaz. İsteyen, yardım etmiyordur.',
      },
      {
        learn: [
          {
            heading: 'Yeni adres',
            body: [
              'Bir arkadaşın sohbette yazıyor: “Cüzdanım yeni, buraya gönder.” Bunu bir kez oyun parasıyla yaşa.',
            ],
            tasks: [
              {
                todo: 'Sohbetten gelen adrese bir şey gönder.',
                why: 'Arkadaşının hesabı çalınmıştı. Coinler artık bir yabancıda.',
              },
              {
                todo: 'Geri almayı dene.',
                why: 'Kimse yapamaz. Yeni bir adrese ödemeden önce arkadaşını ara.',
              },
            ],
          },
        ],
        prompt: 'Hangi soru en iyi cevabı alır?',
        options: [
          'Ne yaptığın, ne beklediğin, hata mesajı ve sürümlerin',
          '“Çalışmıyor, yardım edin”',
          'Açıklamasız bir ekran fotoğrafı',
          'Beş kanala aynı cümle',
        ],
        explain: 'Sürümler önemli: Midnight’ta birçok hata, uyuşmayan sürümlerden çıkar.',
      },
      {
        prompt: 'Midnight’ın yazılımında güvenlik açığı buldun. Nereye bildirirsin?',
        options: [
          'Herkese açık yazmadan, Midnight desteğine e-postayla',
          'Destek kanalına',
          'Herkes bilsin diye X’e',
          'Hiçbir yere, biri fark eder',
        ],
        explain:
          'Midnight dokümanları e-posta istiyor. Böylece kötüye kullanılmadan kapatılabilir.',
      },
      {
        prompt: 'Biri Nightcourse XP’n karşılığında NIGHT teklif ediyor. Doğrusu ne?',
        options: [
          'XP yalnızca bu sitedeki puandır',
          'Önce 1.000 XP gerekir',
          'Her pazartesi ödenir',
          'Cüzdanını bağlaman gerekir',
        ],
        explain: 'XP hiçbir şeyle değiştirilemez. Bu site senden asla cüzdan istemez.',
      },
    ],
  },
};
