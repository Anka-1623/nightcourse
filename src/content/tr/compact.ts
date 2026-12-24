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
        prompt: 'Denetimi hangi satır yapıyor?',
        explain:
          'Yanlış anahtarla karşılaştırma tutmaz, ortada gönderilecek geçerli bir kanıt da olmaz.',
      },
      {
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
        prompt: 'clear devresini sıraya koy',
        explain: 'Durumu denetle, sahibini denetle, sonra değiştir.',
      },
      {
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
        prompt: 'Yabancıların token basmasını engelle',
        explain: 'Sahip, sırrı bildiğini kanıtlar. Bu satır olmasa herkes yeni token basabilirdi.',
      },
      {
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
        prompt: 'Giriş denetimini sıraya koy',
        explain: 'Koçanı üret, yeni olduğuna bak, sonra sakla.',
      },
      {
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
        prompt: 'Tabloya bir puan yaz',
        explain: 'insert önce anahtarı, sonra değeri alır.',
      },
      {
        prompt: 'Luna önce 40, sonra 55 kaydediyor. Map’te Luna için ne var?',
        options: ['55', '95', '40', 'İkisi de, arka arkaya'],
        explain: 'Bir anahtarın tek değeri olur. Yeniden yazınca eskisinin yerine geçer.',
      },
      {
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
        prompt: 'Bir öğrenci bileti oluştur',
        explain: 'Her alanın adını yazar, değerini verirsin.',
      },
      {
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
        prompt: 'fold, bir devreyi bütün fiyatlarda çalıştırır. Hangisi onları toplar?',
        explain: 'fold sırayla devreyi, başlangıç değerini ve Vector’ü alır.',
      },
      {
        prompt: 'Fiyatlar 3, 5, 2 ve 4. fold ne verir?',
        explain: '0’dan başlar, toplamı taşıyarak gider: 3, 8, 10, 14.',
      },
      {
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
        prompt: '%2,5’lik bir ücreti ondalık kullanmadan nasıl yazarsın?',
        options: ['10.000’de 250', '100’de 2,5', '100’de 25', '0,025'],
        explain: 'Yüzdenin yüzde birine baz puan denir. 10.000 tanesi %100 eder.',
      },
      {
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
        prompt: 'each ve rest gerçekten total ediyor mu, denetle',
        explain: 'Devrede çarpmak ucuzdur. Bölmek zor olsa da sonucu denetlemek kolaydır.',
      },
    ],
  },
};
