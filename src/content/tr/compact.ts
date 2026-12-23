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
};
