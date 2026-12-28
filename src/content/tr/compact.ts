import type { LessonText } from '../translate';

export const compact: Record<number, LessonText> = {
  101: {
    title: 'İlk sözleşmeni oku',
    summary:
      'ledger, sözleşmenin herkese açık kaydıdır. circuit ise bu kaydın hangi kurallarla değişebileceğini belirler.',
    steps: [
      {
        learn: [
          {
            heading: 'Midnight’ın neden kendi dili var?',
            body: [
              'Çoğu blokzincirde bir sözleşmeyi ağdaki bütün bilgisayarlar yeniden çalıştırır ve ona verilen bütün bilgileri görür. Bu basit bir yöntem ama hiçbir şey gizli kalamaz.',
              'Midnight’ta ise sözleşme senin kendi cihazında çalışır. Ağa yalnızca kurallara uyduğunu gösteren bir kanıt gider. Compact bunun için tasarlandı: Yazdığın koddan hem kuralları hem de o kuralları kanıtlamak için gerekenleri üretir.',
              'Bu yüzden Compact okurken aklında hep aynı soru olacak: “Bunu kim görüyor?” Cevabı dilin üç parçası veriyor. Şimdi onlarla tanışacaksın.',
            ],
          },
        ],
        heading: 'Bu kısacık kod, eksiksiz bir sözleşme',
        body: [
          'Compact, Midnight’ta sözleşme yazmak için kullanılan dildir. Buradaki sözleşme herkesin görebildiği tek bir sayı tutar ve isteyen herkes bu sayıyı bir artırabilir.',
        ],
        art: String.raw`
 ledger     «zincirde»
            herkes görür

 circuit    «değişikliği kanıtlar»
            verdiklerinle çalışır

 witness    «senin cihazında»
            gizli veriyi getirir`,
      },
      {
        learn: [
          {
            heading: 'Sözleşmenin hafızası: ledger',
            body: [
              'Bir sözleşmenin neyi hatırlayacağını ledger satırları belirler. Bu sözleşmenin hatırladığı tek şey var: round adındaki bir sayaç.',
            ],
            notes: [
              'Uygulamanın bu değeri adıyla okuyabilmesini sağlar.',
              'Değerin zincirde duracağını söyler. Yani onu herkes görebilir.',
              'Değerin adı. İstediğin adı verebilirsin.',
              'Değerin türü. Counter, artırılıp azaltılabilen bir sayaçtır.',
            ],
          },
          {
            heading: 'Sözleşmenin kuralı: circuit',
            body: [
              'Kimse ledger’a doğrudan yazamaz. Değişiklik yapmak için sözleşmedeki bir devreyi (circuit) çağırmak gerekir. Her çağrıyla birlikte, kurala uyulduğunu gösteren bir kanıt da gönderilir.',
              'Peki neden bu kadar dolaylı? Çünkü herkes ledger’a doğrudan yazabilseydi, biri sayıyı bir milyon yapabilirdi. Devre tek giriş kapısıdır ve bu kapıdan yalnızca “bir artır” isteği geçer.',
            ],
            notes: [
              'Devrenin adı. Dışarıdan bilgi alsaydı parantezin içinde yazardı, bu devre bir şey almıyor.',
              'Devrenin geriye ne döndürdüğü. Boş köşeli parantez “hiçbir şey” demektir.',
              'round sayacını bir artırır.',
            ],
          },
          {
            heading: 'Şimdi çalıştır',
            body: [
              'Bu, tarayıcında çalışan gerçek bir sözleşme. Yanındaki panelde ledger’ın o anki halini görüyorsun.',
            ],
            tasks: [
              {
                todo: 'Ana olarak sayacı bir artır.',
                why: 'round bir arttı. Ağın bilmesi gereken tek şey de bu.',
              },
              {
                todo: 'Şimdi aynısını Ben olarak yap.',
                why: 'Bu da kabul edildi, çünkü sözleşmede “kim çağırıyor?” diye soran bir satır yok.',
              },
            ],
          },
          {
            heading: 'Üçüncü parça: witness',
            body: [
              'Bazı sözleşmeler gizli bir bilgiye ihtiyaç duyar, örneğin bir gizli anahtara. Bu bilgiyi kullanıcının cihazından getiren parçaya witness denir.',
              'Bu sayaç gizli bir bilgi kullanmadığı için witness’a gerek yok. İlk witness’ını 00:30’daki derste göreceksin.',
            ],
          },
        ],
        prompt: 'Bu işlerin hangisini hangi parça yapar?',
        items: [
          'Herkesin okuyabildiği bir sayıyı tutmak',
          'O sayının hangi kuralla değişeceğini belirlemek',
          'Gizli anahtarı kullanıcının cihazından getirmek',
        ],
        explain: 'Hafıza, kural ve gizli bilgi: Her Compact sözleşmesi bu üç parçadan kurulur.',
      },
      {
        prompt: 'circuit increment’in başındaki export ne işe yarar?',
        options: [
          'Devreyi kullanıcıların dışarıdan çağırabilmesini sağlar',
          'Çağıran kişinin adını yayınlar',
          'Sözleşmeyi başka bir zincire kopyalar',
          'Devreyi çağırmayı ücretsiz yapar',
        ],
        explain:
          'Başında export olmayan devreleri yalnızca sözleşmenin kendisi kullanabilir. Onlar birer yardımcıdır.',
      },
      {
        prompt: 'Parantezden sonra gelen [] ne anlama gelir?',
        options: [
          'Devrenin geriye hiçbir şey döndürmediği',
          'Devrenin bir liste döndürdüğü',
          'Devrenin içinin boş olduğu',
          'Sonucun şifreli olduğu',
        ],
        explain:
          'Bu devre sayacı değiştirir ama çağırana bir cevap vermez. Compact’te bu, boş köşeli parantezle ([]) gösterilir.',
      },
      {
        prompt: 'Satırları doğru sıraya koyup sözleşmeyi yeniden kur',
        explain:
          'Önce dil sürümü, sonra kütüphane, sonra hafıza (ledger), en son da onu değiştiren kural (circuit) gelir.',
      },
      {
        learn: [
          {
            heading: 'İlk satırı kendin yaz',
            body: [
              'Devre hazır ama artıracağı sayaç henüz yok. Ledger’da round adında bir Counter tanımla. Uygulaman da okuyabilsin diye başına export koy.',
              'Bu satır olmadan devrenin artıracağı bir şey olmaz. Çünkü devre, işi bitince her şeyi unutur. Bir sonraki çağrıya yalnızca ledger’da yazılı olan kalır.',
            ],
            explain:
              'Sırası hep aynı: export, ledger, ad, tür. Neredeyse her sözleşmede böyle bir satır görürsün.',
          },
          {
            heading: 'Sırada kuralın kendisi var',
            body: [
              'Sayaç artık var ama henüz kimse onu değiştiremiyor. Bunun için devrenin içine asıl işi yapan satırı yazacaksın.',
              'Yazılışı şöyle: sayacın adı, nokta, yapılacak iş ve parantez içinde kaç artacağı. Satırın sonuna noktalı virgül koyarsın ki derleyici satırın nerede bittiğini bilsin.',
            ],
          },
        ],
        prompt: 'Sıra sende: Bu devre çağrıldığında round bir artsın',
        explain: 'Counter’da round += 1 yazmak da aynı işi yapar.',
      },
    ],
  },
  102: {
    title: 'Sen izin vermedikçe gizli',
    summary:
      'Gizli bir değeri ledger’a yazmaya kalkarsan derleyici seni durdurur. Yazılmasını gerçekten istiyorsan bunu disclose() ile belirtirsin.',
    steps: [
      {
        learn: [
          {
            heading: 'Sırlar dışarı nasıl sızar?',
            body: [
              'Veri sızıntılarının çoğu dâhice saldırılardan kaynaklanmaz. Biri fazladan bir bilgiyi kaydetmiştir ve kimse fark etmemiştir. Blokzincirde bu daha da kötüdür, çünkü zincire yazılan bir şey silinemez.',
              'Compact bu yüzden işi tersine çevirir: Kullanıcıdan gelen her şey baştan gizli sayılır. Bir şey herkese açık olacaksa bunu senin açıkça yazman gerekir. Unutursan sonuç bir sızıntı değil, bir hata mesajı olur.',
              'Şimdi o hatayı görecek, nedenini anlayacak ve düzelteceksin.',
            ],
          },
        ],
        heading: 'Bu sözleşme derlenmiyor',
        body: [
          'Bir devreye dışarıdan verilen değerler gizli sayılır. Böyle bir değeri ledger’a yazarsan herkese göstermiş olursun. Bu yüzden derleyici durur ve “Bunu bilerek mi yapıyorsun?” diye sorar.',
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
            heading: 'Derleyici burada neyi fark etti?',
            body: [
              'Başka dillerde bir sızıntıyı çoğu zaman iş işten geçince fark edersin. Compact ise sözleşme daha çalışmadan şuna bakar: Gizli bir değer herkesin gördüğü ledger’a ulaşabiliyor mu?',
            ],
            notes: [
              'Çağıran kişiden gelen değer. Bu yüzden gizli sayılır.',
              'Bir metin. Sözleşme bu metni saklayabilir ama içinde ne yazdığına bakamaz.',
              'Değeri ledger’a, yani herkesin okuyabildiği yere yazar.',
            ],
          },
          {
            heading: 'Bilerek yaptığını belirt',
            body: [
              'disclose() ile derleyiciye şunu söylersin: “Bu değerin herkese açık olabileceğini biliyorum.” disclose() yalnızca bir izindir, kendisi bir şey yayınlamaz. Değeri ledger’a yazan, soldaki = işaretidir.',
            ],
          },
          {
            heading: 'Zincire bir mesaj yaz',
            body: ['İstediğin bir mesajı yaz ve başkalarının ne gördüğüne bak.'],
            tasks: [
              {
                todo: 'Ana olarak bir mesaj kaydet.',
                why: 'Yazdığın metin “Herkes görür” bölümünde kelimesi kelimesine duruyor. disclose() ile izin verdiğin şey tam olarak buydu.',
              },
              {
                todo: 'Ben olarak üstüne başka bir mesaj yaz.',
                why: 'Ledger’da artık yeni metin duruyor. Ama eskisi silinmiş sayılmaz, zincirin geçmişinde hâlâ bulunabilir.',
              },
            ],
          },
        ],
        prompt: 'Boşluğu doldur, sözleşme derlensin',
        explain:
          'disclose(), bu değerin herkese açık olmasını bilerek istediğini derleyiciye bildirir.',
      },
      {
        prompt: 'disclose() tek başına ne yapar?',
        options: [
          'Hiçbir şey yayınlamaz, yalnızca değerin herkese açık olmasına izin verir',
          'Değeri hemen zincire gönderir',
          'Değeri şifreler',
          'Kullanıcıdan onay ister',
        ],
        explain:
          'disclose() bir izindir. Değeri herkesin görmesine yol açan şey, onu ledger’a yazmaktır.',
      },
      {
        prompt: 'disclose() kodda nereye yazılmalı?',
        options: [
          'Değerin herkese açık hale geldiği yere olabildiğince yakın',
          'Devrenin en başına, bütün girdilere birden',
          'Yalnızca uygulamanın arayüzüne',
          'Bir yorum satırına',
        ],
        explain:
          'İzni çok erken verirsen, derleyici o değerin aklına gelmeyen başka bir yoldan sızmasına da ses çıkarmaz.',
      },
      {
        learn: [
          {
            heading: 'Gizli bir değerden hesaplanan sonuç da gizlidir',
            body: [
              'Gizli bir değerle hesap yaparsan, derleyici sonucu da gizli sayar. Yoksa bir sır, ondan hesaplanan küçük bilgilerle parça parça dışarı sızabilirdi.',
            ],
            notes: [
              'Kullanıcının cihazından gelir, yani gizlidir.',
              'Gizli değerden hesaplandığı için bu sonuç da hâlâ gizlidir.',
              'Sonucun dışarı çıkmasına ancak burada izin verilir.',
            ],
          },
        ],
        prompt: 'Derleyici bunları gizli mi sayar, herkese açık mı?',
        labels: ['Gizli', 'Herkese açık'],
        items: [
          'export edilmiş bir devreye dışarıdan verilen değer',
          'Bir witness’ın döndürdüğü değer',
          'ledger’da duran bir değer',
          'Gizli bir değerden hesaplanan sayı',
        ],
        explain:
          'Kural basit: Gizli bir değerden türeyen her şey, sen izin verene kadar gizli kalır.',
      },
      {
        learn: [
          {
            heading: 'Bunu neden elle yazıyorsun?',
            body: [
              'Derleyici disclose() kelimesini senin yerine ekleyebilirdi. Bilerek eklemiyor, çünkü o mesajın herkes için mi yazıldığını yoksa oraya yanlışlıkla mı girdiğini yalnızca sen bilirsin.',
              'Buradaki durum açık: Bu sözleşme herkesin okuduğu bir ilan panosu, yani mesajın görünmesi normal. İznini, değerin ledger’a yazıldığı yerde, değerin çevresine yaz.',
            ],
          },
        ],
        prompt: 'Derleyici bu satırda durdu. Satırı düzelt',
        explain:
          'Neredeyse her sözleşmede disclose() yazacaksın. Her seferinde kendine sor: Bunu gerçekten herkes görebilir mi?',
      },
    ],
  },
  103: {
    title: 'Cihazdan iste, sonra kontrol et',
    summary:
      'witness, devreye kullanıcının cihazından gizli bilgi getirir. Gelen cevabı kontrol etmeden asla güvenme.',
    steps: [
      {
        learn: [
          {
            heading: 'Gizli bilgi devreye nereden geliyor?',
            body: [
              'Bir kilidin anahtarını, bir ödemenin de bakiyeni bilmesi gerekir. Ama ikisi de ledger’da duramaz, çünkü orayı herkes okuyor. O halde devre bu bilgilere nasıl ulaşacak?',
              'Cevap: Senin cihazına sorarak. Bilgi cihazında kalır, kanıt da orada hazırlanır. Compact’te bu soruya witness denir.',
              'Ama bir sorun var: Cihaz kullanıcıya ait ve kullanıcı hile yapabilir. Bu yüzden dersin iki yarısı var: önce sormak, sonra kontrol etmek.',
            ],
          },
        ],
        heading: 'witness’ın kodu sözleşmede yazmaz',
        body: [
          'Sözleşme yalnızca “böyle bir bilgiye ihtiyacım var” der. O bilgiyi bulup getiren kod TypeScript ile yazılır ve kullanıcının kendi cihazındaki uygulamada çalışır.',
          'Kendi cihazında çalıştığı için, her kullanıcı bu kodu istediği gibi değiştirebilir.',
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
            heading: 'Soruyu sözleşme sorar, cevabı cihaz verir',
            body: [
              'Sözleşme, witness’ın adını ve ne tür bir cevap geleceğini bilir. O cevabın nasıl bulunacağı ise tamamen uygulamaya bağlıdır.',
            ],
            notes: [
              'Arkasından { } gelmez, çünkü kodu burada değil uygulamadadır.',
              'Sorunun adı: “Bakiyen kaç?”',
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
            heading: 'Ana’nın cihazına bir soru sor',
            body: [
              'Kendini bir uygulamanın yerine koy. Ana’nın bakiyesini göremezsin. Öğrenebileceğin tek şey, bakiyenin senin seçtiğin bir sayıdan büyük olup olmadığı.',
            ],
            tasks: [
              {
                todo: 'n için 20 yazıp sor.',
                why: 'Bakiyeyi cihaz getirdi, karşılaştırmayı devre yaptı, sana yalnızca cevap ulaştı. Bakiyenin yerinde ###### yazıyor.',
              },
              {
                todo: 'Şimdi cevabın “hayır” olacağı bir sayı bul.',
                why: 'Bakiyeyi hâlâ bilmiyorsun ama hangi iki sayının arasında olduğunu öğrendin. Yani her cevap biraz bilgi verir.',
              },
            ],
          },
        ],
        prompt: 'Sözleşme, witness’tan gelen cevaba neden hemen güvenmemeli?',
        options: [
          'Çünkü kullanıcı kendi cihazında istediği kodu çalıştırabilir',
          'Çünkü witness’lar her zaman yanlış cevap verir',
          'Çünkü ağ, cevabı yolda değiştirir',
          'Çünkü witness’ın cevabı herkese açıktır',
        ],
        explain:
          'Kanıt yalnızca devrenin doğru çalıştığını gösterir. Cevabı getiren kod devrenin dışındadır, yani kanıt onun dürüst olduğunu söylemez.',
      },
      {
        learn: [
          {
            heading: 'Bu yüzden devre cevabı kontrol eder',
            body: [
              'Cihazdan her türlü cevap gelebilir, yalan bile. Sözleşme, cevabı kullanmadan önce kontrol ettiği için güvende kalır.',
            ],
            notes: [
              'Cihazın verdiği cevap. Doğru da olabilir, yalan da.',
              'Gelen anahtardan bir parmak izi hesaplar.',
              'Bunu ledger’daki parmak iziyle karşılaştırır. Uyuşmuyorsa çağrı burada durur.',
            ],
          },
          {
            heading: 'Cihazın yalan söylesin',
            body: [
              'Bu sözleşme bir tutarı kişilere eşit bölüyor. Bölmeyi cihaz yapıyor, sonucun doğru olup olmadığını devre kontrol ediyor.',
            ],
            tasks: [
              {
                todo: 'Dürüst cihazla 17’yi 5 kişiye böl.',
                why: 'Kişi başına düşeni (each) ve kalanı (rest) cihaz hesapladı. Devre kontrol etti ve doğru buldu.',
              },
              {
                todo: 'Cihazı “Yalancı” olarak ayarla ve yeniden böl.',
                why: 'Cihaz yanlış bir sonuç verdi ve bir assert satırı bunu yakaladı. witness kullanırken izleyeceğin yol hep budur: Cevabı al, kontrol et.',
              },
            ],
          },
        ],
        prompt: 'Bu iki satırdan hangisi kontrolü yapıyor?',
        explain:
          'Anahtar yanlışsa karşılaştırma tutmaz. O zaman geçerli bir kanıt da oluşmaz, yani ağa gönderilecek bir şey kalmaz.',
      },
      {
        learn: [
          {
            heading: 'Güvenli görünen ama güvenli olmayan bir yol',
            body: [
              'Compact’te ownPublicKey() adında hazır bir fonksiyon var. Adına bakınca, sözleşmeyi kimin çağırdığını güvenle öğrenebileceğini sanırsın. Oysa bu soruya da kullanıcının cihazı cevap verir ve cihaz istediğini söyleyebilir.',
              'Çağıranın kim olduğu önemliyse, ondan gizli anahtarını iste ve anahtarın parmak izini kayıttakiyle karşılaştır.',
            ],
          },
        ],
        prompt: 'ownPublicKey(), sözleşmeyi kimin çağırdığını kanıtlar mı?',
        options: [
          'Hayır, o da bir witness’tır. Çağıranı ayrıca kontrol etmek gerekir',
          'Evet, çünkü dilin içinde hazır gelir',
          'Evet, kullanıcı çevrimiçiyse',
          'Yalnızca test ağlarında kanıtlar',
        ],
        explain:
          'Midnight dokümanları da bu konuda uyarıyor: Çağıranın kimliğini doğrulamak için ownPublicKey() kullanma.',
      },
      {
        prompt: 'Bu iş nerede yapılır?',
        labels: ['Kullanıcının cihazında', 'Ağda kontrol edilir'],
        items: [
          'witness’ın arkasındaki TypeScript kodunun çalışması',
          'Kurala uyulduğunu gösteren kanıt',
          'Gizli anahtarın bulunup getirilmesi',
        ],
        explain:
          'Gizli bilgilerle yapılan her iş kullanıcının cihazında kalır. Ağ yalnızca kanıtı ve herkese açık sonucu görür.',
      },
      {
        learn: [
          {
            heading: 'Dışarı tam olarak ne çıkabilir?',
            body: [
              'Bir uygulama, birinin yeterli parası olup olmadığını bilmek istiyor. Örneğin araba kiralarken. Ama tam olarak kaç parası olduğunu bilmesine gerek yok.',
              'Bu yüzden devre karşılaştırmayı cihazda yapar ve yalnızca sonucu döndürür. Sonuç gizli bir değerden hesaplandığı için o da gizli sayılır. Dışarı çıkmasına senin izin vermen gerekir.',
              'disclose() kelimesini nereye koyduğuna dikkat et: getBalance() çevresine koyarsan bakiyenin tamamına izin vermiş olursun, karşılaştırmanın çevresine koyarsan yalnızca “evet” ya da “hayır” cevabına.',
            ],
          },
        ],
        prompt:
          'Devre, gizli bakiyenin n’den büyük olup olmadığını döndürsün. Bu cevabın herkese açık olabileceğini de belirt',
        explain:
          'disclose() bakiyenin değil, karşılaştırmanın çevresinde duruyor. Böylece yalnızca “evet” ya da “hayır” cevabına izin vermiş oluyorsun, bakiye gizli kalıyor.',
      },
    ],
  },
  104: {
    title: 'Şimdi mühürle, sonra kanıtla',
    summary:
      'Taahhüt (commitment), bir değeri göstermeden sabitler: Kimse değerin ne olduğunu göremez, sen de onu sonradan değiştiremezsin.',
    steps: [
      {
        learn: [
          {
            heading: 'Göstermediğin bir şeyi nasıl kanıtlarsın?',
            body: [
              'Kapalı zarfla yapılan bir açık artırmada kimse teklifleri önceden göremez, kimse de kendi teklifini sonradan değiştiremez. Kâğıtla bu mümkündür, çünkü zarf herkesin önünde, masada durur.',
              'Blokzincirde ise yazılan her şeyi herkes anında görür. 40 yazarsan sıradaki kişi 41 verir. Hiçbir şey yazmazsan da sonradan istediğini iddia edebilirsin.',
              'Demek ki dijital bir zarfa ihtiyacın var: İçini kimse göremesin ama içindeki de değişmesin. Buna taahhüt (commitment) denir. Aynı yönteme oylamalarda, oyunlarda ve Midnight’ın gizli token’larında da rastlayacaksın.',
            ],
          },
        ],
        heading: 'Kapalı zarfla teklif vermek',
        body: [
          'Bir açık artırmada teklifini kimseye göstermeden vermek istiyorsun. persistentCommit, teklifini salt (tuz) denen rastgele bir değerle karıştırıp tek bir koda çevirir. Bu kod, teklifini ele vermeden ledger’da durabilir.',
        ],
        art: String.raw`
 teklif ######  --+
                  +--> «9f3c...»
 salt   ######  --+     mühürlü

 aynı teklif, yeni salt
                  +--> «02ab...»`,
      },
      {
        learn: [
          {
            heading: 'Zarfın içine ne koyuyoruz?',
            body: [
              'Zarfa iki şey giriyor: teklifin ve salt. Dışarı tek bir hash çıkıyor. Bu hash’i gören biri ikisini de öğrenemez.',
            ],
            notes: [
              'Teklif ettiğin tutar.',
              'Rastgele 32 bayt. Onu yalnızca senin cihazın bilir.',
              'Mühürlediğin değerin türü, yani burada bir tam sayı.',
              'Ledger’a yalnızca ortaya çıkan hash yazılır.',
            ],
          },
          {
            heading: 'Bir teklif mühürle',
            body: [
              'Salt’ı senin yerine cihazın rastgele seçiyor. Sana yalnızca tutarı yazmak kalıyor.',
            ],
            tasks: [
              {
                todo: 'Ana olarak 40’lık bir teklif mühürle.',
                why: 'Ledger’da yalnızca bir hash var. Tutar da salt da Ana’nın cihazında kaldı.',
              },
              {
                todo: 'Şimdi 41’i mühürle ve iki hash’i karşılaştır.',
                why: 'Teklif yalnızca bir arttı ama hash bambaşka oldu. Yani hash’lere bakan biri, iki teklifin birbirine yakın olduğunu bile anlayamaz.',
              },
            ],
          },
        ],
        prompt: 'Bu satırda neden disclose() yazmıyor?',
        options: [
          'Derleyici, salt ile mühürlenmiş bir değeri yeterince gizli kabul eder',
          'Çünkü teklifler zaten herkese açıktır',
          'Çünkü sealedBid ledger’da değildir',
          'Derleyici hatayı gözden kaçırmıştır',
        ],
        explain:
          'Ama bu yalnızca salt gerçekten rastgeleyse doğrudur. Tahmin edilebilir bir salt seçersen teklifin de tahmin edilebilir.',
      },
      {
        learn: [
          {
            heading: 'Salt olmasa ne olurdu?',
            body: [
              'Bir hash’e bakıp içindeki değeri geriye doğru hesaplamak mümkün değil. Ama tahmin etmek mümkün: 1’in, 2’nin, 3’ün hash’ini alır, ledger’daki hash’i bulana kadar devam edersin. Teklif gibi küçük sayılarda bu, bir bilgisayarın birkaç saniyesini alır.',
              'Salt bu yöntemi işe yaramaz hale getirir. Çünkü tahmin eden kişinin 32 rastgele baytı da bilmesi gerekir, bunu denemeyle bulmak imkânsızdır.',
            ],
            art: String.raw`
 zincirde       «7c41...»

 hash(38)  -->  05fd...
 hash(39)  -->  e09a...
 hash(40)  -->  «7c41...»  buldum!`,
          },
        ],
        prompt: 'Derleyici, salt kullanmayan bu kodu reddediyor. Buradaki tehlike nedir?',
        options: [
          'İsteyen herkes olası tekliflerin hash’ini alıp eşleşeni bulabilir',
          'Hash hesaplamak çok yavaştır',
          'Teklif sonradan değiştirilebilir',
          'Uint<64> bir teklif için fazla küçüktür',
        ],
        explain:
          'Tahmin edilebilir bir değeri yalnızca hash’lemek onu gizlemez. Biri bütün olasılıkları deneyip doğrusunu bulabilir.',
      },
      {
        learn: [
          {
            heading: 'Zarfı açmadan kanıtla',
            body: [
              'Teklifini kanıtlarken devre onu aynı salt ile bir kez daha mühürler ve ledger’daki hash ile karşılaştırır. Teklif ve salt aynıysa hash de aynı çıkar.',
            ],
          },
          {
            heading: 'Hile yapmayı dene',
            body: ['Ana daha önce 40’ı mühürledi. Bakalım bunu değiştirebiliyor mu?'],
            tasks: [
              {
                todo: 'Ana olarak “teklifim 50’ydi” diye kanıtlamayı dene.',
                why: 'Tutar farklı olunca hash de farklı çıktı. Yani mühürledikten sonra teklifini değiştiremezsin.',
              },
              {
                todo: 'Ben, Ana’nın teklifini tahmin etti. Ben olarak 40’ı kanıtlamayı dene.',
                why: 'Tutar doğruydu ama Ben, Ana’nın salt’ını bilmiyor. Bu yüzden hash yine tutmadı.',
              },
              {
                todo: 'Ana olarak 40’ı kanıtla.',
                why: 'Kanıt kabul edildi. Üstelik teklifin kaç olduğu hâlâ zincirde yazmıyor.',
              },
            ],
          },
        ],
        prompt: 'Bunun gerçekten mühürlediğin teklif olduğunu kanıtlayan satırı tamamla',
        explain:
          'Devre teklifi yeniden mühürleyip ledger’daki hash ile karşılaştırır. Teklifin kendisi hiçbir yerde görünmez.',
      },
      {
        prompt: 'Bütün tekliflerinde aynı salt’ı kullanırsan ne olur?',
        options: [
          'Aynı tutarı ikinci kez teklif ettiğin hash’ten anlaşılabilir',
          'Sözleşme çalışmayı bırakır',
          'Aynı salt iki kez kullanılamadığı için kod derlenmez',
          'Hiçbir şey olmaz, iyi bir salt her teklif için yeter',
        ],
        explain:
          'Aynı teklif ve aynı salt hep aynı hash’i verir, bu da mühürlerini birbirine bağlar. Bu yüzden her teklif için yeni bir rastgele değer kullan.',
      },
      {
        learn: [
          {
            heading: 'Kontrol satırını yaz',
            body: [
              'bid ve salt ile teklifi yeniden mühürle, sonucu sealedBid ile karşılaştır. İkisi aynı değilse bir mesajla dur.',
            ],
            explain:
              'Kalıp şöyle: assert(koşul, "mesaj"). Koşul doğru değilse çağrı durur. Bunu çok sık kullanacaksın.',
          },
          {
            heading: 'Önce teklifi mühürle',
            body: [
              'Az önce kontrol satırını yazdın. Ama kontrolün karşılaştıracağı bir şey olmalı. Onu bu satır sağlıyor: Kimse teklif vermeden önce zarfı masaya koyuyor.',
              'persistentCommit önce değeri, sonra salt’ı alır. Sonucu sealedBid’e yazarsın. disclose() gerekmez, çünkü salt teklifi zaten gizliyor.',
            ],
          },
        ],
        prompt: 'bid değerini salt ile mühürle ve sonucu sealedBid’e yaz',
        explain:
          'Açılı parantezin içine mühürlediğin değerin türünü yazarsın. bid bir Uint<64> olduğu için burada da Uint<64> yazıyor.',
      },
    ],
  },
  105: {
    title: 'Bu kod neyi ele veriyor?',
    summary:
      'Kodun sorunsuz derlenmesi, gizli kalması gerekeni sakladığı anlamına gelmez. Ona dışarıdan bakan birinin gözüyle bak.',
    steps: [
      {
        learn: [
          {
            heading: 'Kod derleniyor. Peki güvenli mi?',
            body: [
              'Derleyici sana “Bunu bilerek mi yaptın?” diye sorar. “Bunu yapman doğru mu?” diye soramaz. Her yere disclose() yazarsan kod sorunsuz derlenir ve bütün sırları herkese anlatır.',
              'Bu hatayı deneyimli kişiler de yapar, çünkü insan kendi koduna içeriden bakar. Dışarıdaki biri ise yalnızca ledger’ı görür: Ne değişti, ne zaman değişti, kaç kez değişti?',
              'Bu derste karşı tarafa geçeceksin. Sözleşme ikisini de hiçbir yerde göstermediği halde, birinin bakiyesini ve bir başkasının oyunu öğreneceksin.',
            ],
          },
        ],
        heading: 'Kodu bir yabancının gözüyle oku',
        body: [
          'disclose() yalnızca “buna izin verdim” demektir. İzin vermenin doğru bir karar olup olmadığını sana söylemez.',
          'Bunu anlamak için üç soru sor: Devreden dışarı ne çıkıyor? Bunu kim görüyor? Gören kişi bundan başka neleri anlayabilir?',
        ],
        art: String.raw`
 yazdığın
   disclose(getBalance() > n)

 devreden çıkan
   bakiye       ##########
   n’den büyük? «evet»`,
      },
      {
        learn: [
          {
            heading: 'Her satır için üç soru',
            body: [
              'Üç soruyu bu devreye soralım. Dışarı ne çıkıyor? Yalnızca bir “evet” ya da “hayır”.',
              'Bunu kim görüyor? Soruyu soran uygulama. Cevap ledger’a yazılmadığı için herkes görmüyor.',
              'Uygulama bundan ne anlayabilir? Bakiyenin n’den büyük olup olmadığını, fazlasını değil.',
            ],
          },
        ],
        prompt: 'Bu devreden dışarı ne çıkıyor?',
        options: [
          'Bakiyenin n’den büyük olup olmadığı bilgisi',
          'Bakiyenin tam olarak kaç olduğu',
          'Hiçbir şey',
          'Bakiye sahibinin gizli anahtarı',
        ],
        explain:
          'Yalnızca karşılaştırmanın sonucu çıkar. Onu da yalnızca devreyi çağıran uygulama ya da sözleşme görür, zincire yazılmaz.',
      },
      {
        learn: [
          {
            heading: 'Casus gibi düşün',
            body: [
              'Ana’nın bakiyesi 1 ile 100 arasında. Aldığın her cevap tek başına zararsız görünüyor. Tam sayıyı bulana kadar sormaya devam et.',
            ],
            tasks: [
              {
                todo: 'Art arda iki sayı bul: İlkinde cevap “evet”, bir sonrakinde “hayır” olsun.',
                why: 'Bakiyeyi buldun: 73. Akıllıca sorarsan 1 ile 100 arasındaki her sayıyı en fazla yedi soruda bulabilirsin.',
              },
            ],
          },
        ],
        prompt:
          'Bir uygulama, aynı soruyu her seferinde farklı bir n ile tekrar tekrar soruyor. Ne olur?',
        options: [
          'Her cevapla bakiyenin olabileceği aralık daralır',
          'Hiçbir şey, çünkü her cevap gizlidir',
          'Sözleşme kendini kilitler',
          'Bakiye sıfırlanır',
        ],
        explain:
          'Tek bir “evet” ya da “hayır” çok az şey söyler. Ama çok sayıda cevap bir araya gelince bakiye ortaya çıkar.',
      },
      {
        learn: [
          {
            heading: 'if de bilgi verebilir',
            body: [
              'Bu sözleşme kimin ne oy verdiğini hiçbir yere yazmıyor. Ama her oyda iki sayaçtan birini artırmak zorunda ve hangisinin arttığını herkes görüyor.',
            ],
          },
          {
            heading: 'Sayaçları izle',
            body: ['Bastığın düğmeleri unut. Dışarıdan bakan biri gibi yalnızca ledger’ı izle.'],
            tasks: [
              {
                todo: 'Ana olarak “evet” oyu ver.',
                why: 'Ana oy verdiği anda yes sayacı arttı. Demek ki Ana “evet” demiş.',
              },
              {
                todo: 'Ben olarak “hayır” oyu ver.',
                why: 'Yine aynı şey oldu. Hangi sayacın arttığına bakan herkes, verilen oyu anlar.',
              },
            ],
          },
        ],
        prompt: 'Bu sözleşmede oylar gizli mi?',
        options: [
          'Hayır, hangi sayacın arttığını herkes görür',
          'Evet, çünkü choice gizli bir girdi',
          'Evet, çünkü sayaçlar şifreli',
          'Yalnızca “evet” oyları gizli',
        ],
        explain:
          'if’in hangi tarafının çalıştığı ledger’daki değişiklikten anlaşılır. Derleyici bu yüzden burada disclose() ister.',
      },
      {
        prompt: 'Dışarıdan bakan biri bunu görebilir mi?',
        labels: ['Görebilir', 'Göremez'],
        items: [
          'Ledger’da değişen bir değeri',
          'Mühürlerken kullanılan salt’ı',
          'Hangi devreyi çağırdığını',
          'disclose() ile izin verilmemiş bir witness cevabını',
        ],
        explain:
          'Ledger’daki değişiklikler, hangi devrenin çağrıldığı ve bunun ne zaman olduğu herkese açıktır.',
      },
      {
        learn: [
          {
            heading: 'Derleyici bir if için neden disclose() istiyor?',
            body: [
              'Bu satır bir yere bir şey kaydetmiyor, dolayısıyla izin verecek bir şey yok gibi görünüyor. Ama hangi sayacın artacağına if karar veriyor ve sayaçları herkes görüyor. Yani oy, yan kapıdan dışarı çıkıyor.',
              'disclose() yazarak bunu bildiğini kabul edersin. El kaldırarak yapılan bir oylama için bu sorun değil. Gizli bir oylama için sözleşmeyi başka türlü kurman gerekir, bunu ilk projede yapacaksın.',
            ],
          },
        ],
        prompt: 'Hangi sayacın arttığını herkes görecek. Bunu bildiğini belirt ki kod derlensin',
        explain:
          'Kod artık derleniyor ama oy hâlâ gizli değil. disclose() bir şeyi gizlemez, yalnızca açığa çıkacağını kabul ettiğini gösterir.',
      },
    ],
  },
  106: {
    title: 'Bir kilit yap',
    summary:
      'Bir ledger, bir witness, bir parmak izi ve bir kontrol: Bunlar birleşince sahibini tanıyan ama adını bilmeyen bir kilit ortaya çıkıyor.',
    steps: [
      {
        learn: [
          {
            heading: 'Adını vermeden bir şeyin sahibi olabilir misin?',
            body: [
              'Vestiyere paltonu bıraktığında sana numaralı bir fiş verirler. Fişi getiren paltoyu alır, kimse adını sormaz.',
              'Sözleşmenin de aynı işi yapması gerekiyor: Yarın geldiğinde aynı kişi olduğunu anlamalı. Ama adını ya da adresini saklarsa sahibinin kim olduğunu herkes okur. Anahtarını saklarsa isteyen herkes senmiş gibi davranabilir.',
              'Çözüm, anahtarının parmak izini saklamak. Sahibi olan neredeyse her Midnight sözleşmesinde bu yöntemi göreceksin. Burada onu, önceki derslerde öğrendiğin parçalardan kendin kuracaksın.',
            ],
          },
        ],
        heading: 'Yalnızca sahibinin açabildiği bir kilit',
        body: [
          'Biri bu sözleşmeye bir sayı kilitliyor. O sayıyı yalnızca kilitleyen kişi silebilir ve bunu yaparken gizli anahtarını kimseye göstermez.',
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
            heading: 'Zincirde neler duruyor?',
            body: ['Sözleşme ledger’da dört bilgi tutuyor. Dördünü de herkes okuyabilir.'],
            notes: [
              'Kilitlenen sayı.',
              'Kilidin durumu: boş (UNSET) ya da dolu (SET).',
              'Kilitleyen kişinin parmak izi. Adı da anahtarı da burada yazmaz.',
              'Kilidin şimdiye kadar kaç kez açıldığı. 0’dan başlar.',
            ],
          },
          {
            heading: 'Gizli anahtarı cihazdan iste',
            body: [
              'Kilidin sahibi, sahibi olduğunu gizli anahtarıyla kanıtlar. Bu anahtar kendi cihazında durduğu için sözleşmenin onu witness ile istemesi gerekir.',
            ],
            notes: [
              'Cevabı kullanıcının cihazındaki uygulama verir. Bu yüzden arkasından { } gelmez.',
              'Anahtarı isterken kullandığın ad.',
              'Gelen cevap 32 bayttır. Sen yazmadığın sürece zincire çıkmaz.',
            ],
          },
          {
            heading: 'Anahtarın parmak izini hesapla',
            body: [
              'Anahtarın kendisi zincire yazılamaz, çünkü o zaman herkes görür. Bu yüzden sözleşme ondan bir hash hesaplar. Aynı anahtar hep aynı hash’i verir ama hash’e bakan biri anahtarı bulamaz.',
            ],
            notes: [
              'Parmak izini hesaplayan fonksiyon.',
              'Hesaba üç değer girer, her biri 32 bayttır.',
              'Bir etiket. Bu etiket sayesinde aynı anahtarın parmak izi her sözleşmede farklı çıkar.',
              'Gizli anahtar (secret key).',
            ],
            art: String.raw`
 anahtar      ####  --+
 round        0     --+--> «7c41...»
 etiket       lock  --+

 aynı girdi, aynı parmak izi
 parmak izinden anahtar bulunmaz`,
          },
          {
            heading: 'Kilitleme devresi: set',
            body: [
              'Biri sayı kilitlemek istediğinde set devresi çalışır. Satırları yukarıdan aşağıya oku.',
            ],
            notes: [
              'Kilit boş mu diye bakar. Doluysa çağrı durur ve hiçbir şey değişmez.',
              'Anahtarı cihazdan ister, parmak izini hesaplar ve ledger’a yalnızca parmak izini yazar.',
              'Kilidin durumunu “dolu” yapar.',
            ],
          },
          {
            heading: 'Kilidi dene',
            body: ['Şimdi sen dene. Ledger’a ne yazıldığına ve cihazda ne kaldığına dikkat et.'],
            tasks: [
              {
                todo: 'Ana olarak bir sayı kilitle.',
                why: 'authority alanında artık Ana’nın parmak izi var. Anahtarın kendisi ise Ana’nın cihazından hiç çıkmadı.',
              },
              {
                todo: 'Kilit doluyken Ben olarak bir sayı kilitlemeyi dene.',
                why: 'İlk assert, kilidin dolu olduğunu gördü ve çağrıyı daha Ben’in cihazındayken durdurdu. Ağa hiçbir şey gönderilmedi.',
              },
            ],
          },
        ],
        prompt: 'Kilidin sahibiyle ilgili ledger’da ne yazıyor?',
        options: [
          'Gizli anahtarından ve round değerinden hesaplanmış bir hash',
          'Gizli anahtarını',
          'Cüzdan adresini',
          'Adını',
        ],
        explain:
          'publicKey burada bir hash hesaplıyor. Bu hash’e bakıp gizli anahtarı bulmak pratikte imkânsızdır.',
      },
      {
        learn: [
          {
            heading: 'Kilit sahibini nasıl tanıyor?',
            body: [
              'Kilidi açmak isteyen kişi anahtarını kimseye göstermez. Devre anahtarı cihazdan yeniden ister, parmak izini yeniden hesaplar ve ledger’dakiyle karşılaştırır.',
              'Yani clear devresi sırayla şunları yapar: Kilidin dolu olduğunu kontrol eder, parmak izini kontrol eder ve ancak ikisi de uygunsa kilidi açar.',
            ],
            art: String.raw`
 saklanan           «7c41...»

 sahibi   ####  -->  7c41...  açar
 yabancı  ####  -->  e09a...  açamaz`,
          },
          {
            heading: 'Başkasının kilidini açmayı dene',
            body: ['Ana 7 sayısını kilitledi.'],
            tasks: [
              {
                todo: 'Ben olarak kilidi açmayı dene.',
                why: 'Ben’in anahtarından başka bir parmak izi çıktı. Ledger’dakiyle uyuşmadığı için kontrolden geçemedi.',
              },
              {
                todo: 'Kilidi Ana olarak aç.',
                why: 'Anahtar doğru olduğu için parmak izi uyuştu. Üstelik anahtar cihazdan hiç çıkmadı.',
              },
            ],
          },
        ],
        prompt: 'clear devresinin satırlarını doğru sıraya koy',
        explain:
          'Önce kilidin durumunu, sonra sahibini kontrol et. Değişikliği ancak ondan sonra yap.',
      },
      {
        learn: [
          {
            heading: 'round neden gerekli?',
            body: [
              'Aynı kişinin yarın yeniden bir sayı kilitlediğini düşün. Anahtar ve etiket aynı olduğu için parmak izi de aynı çıkardı. Böylece herkes “bu, dünkü kişi” diyebilirdi.',
              'Bunu önlemek için clear her çalıştığında round bir artar. round parmak izi hesabına da girdiğinden, bir sonraki parmak izi bambaşka olur.',
            ],
            art: String.raw`
 aynı kişi, aynı anahtar

 round 0  -->  «7c41...»
 round 1  -->  «b2e8...»
 round 2  -->  «05fd...»`,
          },
          {
            heading: 'Parmak izinin değiştiğini gör',
            body: [
              'Ana bir sayı kilitledi. authority değerinin ilk birkaç karakterini aklında tut.',
            ],
            tasks: [
              {
                todo: 'Ana olarak kilidi aç, sonra yeniden bir sayı kilitle.',
                why: 'Kişi de anahtar da aynı ama parmak izi değişti, çünkü round bir arttı.',
              },
            ],
          },
        ],
        prompt: 'Parmak izi hesabına neden round da ekleniyor?',
        options: [
          'Aynı kişinin parmak izi her turda farklı çıksın diye',
          'Hash daha uzun olsun diye',
          'Kullanıcıları saymak için',
          'Counter mutlaka bir yerde okunmak zorunda olduğu için',
        ],
        explain:
          'round eklenmeseydi aynı kişi her seferinde aynı hash ile görünürdü ve farklı turlardaki işlemleri birbirine bağlanabilirdi.',
      },
      {
        prompt: 'Kilit doluyken üstüne yazılmasını engelle',
        explain: 'Böylece set yalnızca kilit boşken (UNSET) çalışır.',
      },
      {
        learn: [
          {
            heading: 'disclose() ile izin veriyorsun',
            body: [
              'witness’tan gelen ya da devreye dışarıdan verilen her değer gizli sayılır. Böyle bir değeri ledger’a yazmaya kalkarsan derleyici seni durdurur.',
              'disclose() yazarak şunu demiş olursun: “Bunun herkese açık olacağını biliyorum ve kabul ediyorum.”',
            ],
            notes: [
              'Çağıran kişiden geldiği için başta gizlidir.',
              'Herkese açık olmasına izin verirsin.',
              'Değer ledger’a yazılır ve artık herkes görür.',
            ],
          },
        ],
        prompt: 'Bu sözleşmede hangi bilgi herkese açık?',
        options: ['Kilitlenen sayı', 'Gizli anahtar', 'witness’ın arkasındaki kod', 'Hiçbir şey'],
        explain:
          'value, disclose(v) ile ledger’a yazıldığı için onu herkes görür. Gizli kalan şey, sahibinin anahtarıdır.',
      },
      {
        learn: [
          {
            heading: 'Kilidin en önemli satırı',
            body: [
              'Bu noktada devre, çağıran kişinin anahtarından bir parmak izi hesapladı ve pk’ye koydu. Ama bu tek başına bir şey sağlamaz: Karşılaştırma yapmazsan herkes devam edip kilidi açabilir.',
              'Bu yüzden pk’yi, kilitlenirken kaydedilen parmak iziyle, yani authority ile karşılaştır. Farklılarsa çağrıyı durdur. assert tam olarak bu işe yarar: Koşul doğru değilse sonraki satırların hiçbiri çalışmaz.',
            ],
          },
        ],
        prompt:
          'pk, çağıran kişinin parmak izi. Yalnızca kilidin sahibi (authority) devam edebilsin',
        explain:
          'Mesaja istediğini yazabilirsin. Ama karşılaştırmayı değiştirirsen kilidi başkası da açabilir.',
      },
    ],
  },
  107: {
    title: 'Kendi token’ını bas',
    summary:
      'Bir sözleşme kendi token’ını üretebilir. O token’ı diğerlerinden ayıran kimlik, sözleşmenin adresinden ve senin seçtiğin bir etiketten hesaplanır.',
    steps: [
      {
        learn: [
          {
            heading: 'Kendi token’ına neden ihtiyaç duyarsın?',
            body: [
              'Sadakat puanı, giriş bileti, kulüp payı… Sayılabilen, birine ait olan ve başkasına devredilebilen her şey için token uygundur.',
              'Zor olan token üretmek değil. Zor olan, senden başka kimsenin fazladan üretememesi ve seninkinin bir taklitle karıştırılmamasıdır. Bunları sağlayamazsan token’ın hiçbir değeri olmaz.',
              'İkisi de sözleşmedeki birkaç satırla belirleniyor. Bu derste o satırları göreceksin.',
            ],
          },
        ],
        heading: 'Her token’ın bir “rengi” var',
        body: [
          'NIGHT’ı Midnight ağının kendisi üretir. Diğer token’ları ise sözleşmeler üretir. Hangi token olduğunu gösteren 32 baytlık kimliğe renk (color) denir.',
          'Buradaki token unshielded türünde. Yani kimde kaç tane olduğunu herkes görebilir.',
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
            heading: 'Token nasıl üretilir?',
            body: [
              'Token üretmek için tek bir fonksiyon çağırırsın. Bu fonksiyon senden üç bilgi ister.',
            ],
            notes: [
              'Token’a verdiğin etiket. pad, etiketi 32 bayta tamamlar.',
              'Kaç tane üretileceği. Bu sayıyı herkes görebilir.',
              'Üretilen token’ların kime verileceği.',
              'Fonksiyon geriye token’ın rengini verir, sözleşme de onu saklar.',
            ],
          },
        ],
        prompt:
          'Biri sözleşmeni etiketine kadar kopyaladı ve token üretti. Onun token’ı seninkiyle aynı mı?',
        options: [
          'Hayır. Onun sözleşmesinin adresi farklı olduğu için renk de farklı çıkar',
          'Evet, çünkü etiket aynı',
          'Evet, token’ı önce o ürettiyse',
          'Yalnızca Preprod’da aynıdır',
        ],
        explain:
          'Renk hem adresten hem etiketten hesaplanır. Bu yüzden senin token’ını başka bir sözleşme üretemez.',
      },
      {
        learn: [
          {
            heading: 'left sözleşme, right kullanıcı demek',
            body: [
              'Token’ı alacak taraf bir sözleşme de olabilir, bir kullanıcı da. Alıcı sözleşmeyse left, kullanıcıysa right yazarsın.',
              'kernel.self(), kodun içinde bulunduğu sözleşmenin adresidir. Aşağıdaki satırda ise token’lar bir kullanıcıya gönderiliyor:',
            ],
          },
        ],
        prompt: 'Bu satırda yeni token’lar kime veriliyor?',
        options: [
          'Sözleşmenin kendisine',
          'mint devresini çağıran kişiye',
          'Midnight Foundation’a',
          'Bütün cüzdanlara eşit olarak',
        ],
        explain:
          'kernel.self() sözleşmenin kendi adresidir. Token’lar önce sözleşmede durur, daha sonra transfer devresiyle dağıtılır.',
      },
      {
        learn: [
          {
            heading: 'Kimler token üretebilir?',
            body: [
              'Bu sözleşmeyi ağa Ana yükledi. owner alanında onun anahtarının parmak izi duruyor.',
            ],
            tasks: [
              {
                todo: 'Ben olarak token üretmeyi dene.',
                why: 'mint devresi ilk satırında parmak izlerini karşılaştırıyor. Ben sözleşmenin sahibi olmadığı için durduruldu.',
              },
              {
                todo: 'Ana olarak token üret.',
                why: 'Token üretildi. Hangi token olduğunu color alanı gösteriyor.',
              },
            ],
          },
        ],
        prompt: 'Sahibinden başka kimse token üretemesin',
        explain:
          'Bu satır olmasaydı isteyen herkes sınırsız token üretebilirdi. Çok üretilen token da değerini yitirir.',
      },
      {
        learn: [
          {
            heading: 'Herkese açık ve gizli token’lar',
            body: [
              'Unshielded token’lar çoğu zincirdeki token’lar gibidir: Kimde kaç tane olduğuna herkes bakabilir.',
              'Shielded token’lar hem sahibini hem tutarı gizler. Zincirde iki şey görünür: commitment’lar (içi görünmeyen mühürlü notlar) ve nullifier’lar (bir notun harcandığını gösteren işaretler).',
            ],
            art: String.raw`
 unshielded    Ana    «120»
               Ben     «45»

 shielded      9f3c...  mühürlü
               51d0...  mühürlü
               e771...  harcandı`,
          },
        ],
        prompt: 'Bu özellik hangi token türüne ait?',
        labels: ['Unshielded (herkese açık)', 'Shielded (gizli)'],
        items: [
          'Bakiyeye isteyen herkes bakabilir',
          'Zincirde yalnızca commitment ve nullifier durur',
          'NIGHT',
          'Sözleşme bile kimde ne kadar olduğunu okuyamaz',
        ],
        explain:
          'Hangisini seçtiğin önemli: Shielded token’da bakiyeleri sözleşme de göremez, takip etmesi gereken bir şey varsa bunu kendisi kaydetmelidir.',
      },
      {
        learn: [
          {
            heading: 'Tek bir kapıyı kilitlemek yetmez',
            body: [
              'mint devresi kimin çağırdığını kontrol ediyor. Ama üretilen token’lar sözleşmede duruyor ve onları transfer devresi dağıtıyor. transfer hiçbir şeyi kontrol etmezse, yabancı biri token üretemez ama hepsini kendine gönderebilir.',
              'export edilen her devre ayrı bir kapıdır ve her kapının kendi kilidi olmalıdır. Bu yüzden aynı kontrolü burada da ilk satıra yazman gerekiyor.',
            ],
          },
        ],
        prompt:
          'Token’ları yalnızca sahibi gönderebilsin. ownerKey(), gizli anahtardan parmak izini hesaplar',
        explain:
          'Token gönderen her devrenin kendi kontrolü olmalı. mint devresindeki kontrol, transfer devresini korumaz.',
      },
    ],
  },
  108: {
    title: 'Listede olduğunu kanıtla',
    summary:
      'Merkle ağacı sayesinde, hangi üye olduğunu söylemeden listede olduğunu kanıtlayabilirsin.',
    steps: [
      {
        learn: [
          {
            heading: 'Yalnızca üyeler girebilsin, ama kimse adını söylemesin',
            body: [
              'Bir kulüp kapıdan yalnızca üyelerini almak istiyor. Kolay yolu belli: Herkes adını söyler, görevli listeye bakar. Ama o zaman kulüp kimin ne zaman geldiğini bilir. Blokzincirde ise bunu herkes bilir.',
              'Peki kim olduğunu söylemen gerçekten gerekli mi? Kapının bilmesi gereken tek şey, üyelerden biri olman.',
              'Merkle ağacı bunu mümkün kılar. Gizli oylamalar, isimsiz biletler ve Midnight’ın gizli token’ları da aynı yönteme dayanır. Bu yüzden bu derste acele etme.',
            ],
          },
        ],
        heading: 'Adların okunamadığı bir davetli listesi',
        body: [
          'Üyeler ledger’da bir ağaç olarak saklanıyor ve her üye bu ağacın bir yaprağı. Her yapraktan ağacın tepesine, yani köke (root) giden bir yol var.',
          'Sen köke giden bir yol bildiğini kanıtlıyorsun. Zincir yalnızca kökü görüyor, hangi yapraktan başladığını görmüyor.',
        ],
        art: String.raw`
             «kök»     herkes görür
           /    \
         ##      ##
        /  \    /  \
      ##   ##  ##   ##
            |
           sen     yalnız sen bil`,
      },
      {
        learn: [
          {
            heading: 'Yapraklardan köke',
            body: [
              'En alttaki her yaprak, bir üyeyi temsil eden bir hash’tir. Yan yana duran iki yaprak birlikte hash’lenir, çıkan sonuçlar da ikişer ikişer hash’lenir. En sonda tek bir hash kalır: kök (root).',
              'Tek bir yaprak bile değişse kök de değişir. Yani bu tek hash, bütün listeyi temsil eder.',
            ],
            art: String.raw`
 «kök»  =  hash( A , B )

 A  =  hash( 1 , 2 )
 B  =  hash( 3 , 4 )

 1 Ana  2 «sen»  3 Cem  4 boş`,
          },
          {
            heading: 'Kanıtın, köke giden yolundur',
            body: [
              'Kendi yaprağından köke çıkmak için bütün listeyi bilmen gerekmez. Yol üzerindeki komşu hash’ler yeterlidir. Devre, kökü bunlardan kendisi hesaplar.',
            ],
            notes: [
              'Verdiğin yoldan kökü hesaplar.',
              'Kök herkese gösterilebilir, çünkü bütün üyelerde aynıdır ve seni ele vermez.',
              'Hesaplanan kökün ledger’daki ağaca ait olup olmadığına bakar.',
            ],
            art: String.raw`
 sen     2
 komşu   1  -->  A
 komşu   B  -->  «kök»

 ledger’daki kök mü?   «evet»`,
          },
          {
            heading: 'Kapıdan geçmeyi dene',
            body: ['Üye listesini Ana yönetiyor. Liste şu anda boş.'],
            tasks: [
              {
                todo: 'Cem olarak içeri girmeyi dene.',
                why: 'Cem henüz ağaçta değil. Bu yüzden köke giden bir yolu da yok.',
              },
              {
                todo: 'Ana olarak Cem’i listeye ekle, sonra Cem olarak gir.',
                why: 'Herkes bir üyenin içeri girdiğini görüyor ama hangi üye olduğunu bilmiyor. (used alanının ne işe yaradığını 01:30’daki derste göreceksin.)',
              },
            ],
          },
        ],
        prompt: 'Dışarıdan bakan biri bu kontrolden ne öğrenir?',
        options: [
          'Üyelerden birinin işlem yaptığını, ama hangisinin yaptığını değil',
          'Hangi yaprağın kullanıldığını',
          'Üyenin gizli anahtarını',
          'Bütün üyelerin adlarını',
        ],
        explain:
          'Bu satırda yalnızca kök herkese açılıyor. Kök bütün üyelerde aynı olduğu için kimseyi ele vermez.',
      },
      {
        learn: [
          {
            heading: 'Köke giden yolu bilmek tek başına yetmez',
            body: [
              'Ledger herkese açık olduğu için, senin yaprağından köke giden yolu başkaları da çıkarabilir. Bu yüzden devre senden gizli anahtarını da ister.',
            ],
            notes: [
              'Yolun başladığı yaprak.',
              'Gizli anahtarından hesaplanır. Onu senden başka kimse hesaplayamaz.',
            ],
          },
        ],
        prompt: 'Bu satırı silersen ne ters gider?',
        options: [
          'Üye olmayan biri, bir üyenin yolunu kullanıp içeri girebilir',
          'Ağaç daha hızlı dolar',
          'Üyeler listeden silinir',
          'Kök gizli hale gelir',
        ],
        explain:
          'Yolu ledger’a bakan herkes çıkarabilir. Bu satır, yolu kullanan kişinin o yaprağın gerçek sahibi olmasını şart koşar.',
      },
      {
        learn: [
          {
            heading: 'Kök her yeni üyeyle değişir',
            body: [
              'Listeye her yeni üye eklendiğinde kök değişir. Sen kanıtını hazırlarken biri üye olursa elindeki kök eskimiş olur.',
              'HistoricMerkleTree eski kökleri de hatırlar ve kabul eder. Adındaki Historic (geçmişe ait) kelimesi bunu anlatır.',
            ],
            art: String.raw`
 10:00  kök «7c41...»  kanıtın
 10:01  kök  b2e8...   Cem katıldı
 10:02  sen «7c41...» ile geldin

 MerkleTree           reddeder
 HistoricMerkleTree   «kabul eder»`,
          },
        ],
        prompt: 'Sen kanıtını hazırlarken listeye yeni biri eklendi. Kanıtın neden hâlâ geçerli?',
        options: [
          'Çünkü HistoricMerkleTree eski kökleri de kabul eder',
          'Çünkü yeni üyeler bir gün bekletilir',
          'Çünkü kanıt kendini günceller',
          'Çünkü kök hiçbir zaman değişmez',
        ],
        explain:
          'Düz bir MerkleTree yalnızca en son kökü kabul eder. Orada kanıtın reddedilirdi ve baştan hazırlaman gerekirdi.',
      },
      {
        prompt: 'Listede yalnızca üç üye var. Kimliğin ne kadar iyi gizlenir?',
        options: [
          'Pek iyi gizlenmez. Rastgele tahmin eden biri bile üçte bir ihtimalle seni bulur',
          'Kusursuz gizlenir, kanıt varsa başka bir şey gerekmez',
          'Hiç gizlenmez, adın herkese açıktır',
          'Ödediğin ücrete bağlıdır',
        ],
        explain:
          'Diğer üyelerin arasına karışarak gizlenirsin. Liste ne kadar kalabalıksa o kadar iyi gizlenirsin.',
      },
      {
        learn: [
          {
            heading: 'Ağacı tanımla',
            body: [
              'Ledger’da members adında bir ağaç tanımla ve uygulaman okuyabilsin diye export et. Türü HistoricMerkleTree olsun, 10 katı bulunsun ve yaprakları Bytes<32> türünde olsun.',
              'Neden düz bir liste değil de ağaç? Çünkü listede hangi satırın sana ait olduğunu göstermen gerekirdi. Peki neden Historic? Çünkü öyle olmasaydı, her yeni üye o sırada kanıt hazırlayan herkesin kanıtını geçersiz kılardı.',
            ],
            explain:
              '10 kat, 1.024 üyeye yer açar. Her kat yer sayısını ikiye katlar: 2, 4, 8… 1.024.',
          },
          {
            heading: 'Listeye nasıl üye eklenir?',
            body: [
              'Ağaç başta boştur ve yalnızca yönetici (admin) üye ekleyebilir. İlk satır bunu zaten kontrol ediyor.',
              'Eklenecek değer member: Yeni üyenin kendi sırrından hesaplayıp yöneticiye gönderdiği bir hash. Yani yönetici bile o sırrı bilmez. member dışarıdan geldiği için, ledger’a yazılmadan önce derleyici senden izin ister.',
            ],
          },
        ],
        prompt: 'member değerini members ağacına ekle',
        explain:
          'Ağaca eklenen şey bir hash olduğu için herkese açık olması sorun değil. Kimin olduğu ondan anlaşılmaz.',
      },
    ],
  },
  109: {
    title: 'Herkese tek giriş hakkı',
    summary:
      'Nullifier, bir giriş hakkının kullanıldığını gösterir ama kimin kullandığını göstermez.',
    steps: [
      {
        learn: [
          {
            heading: 'İsimsiz olsun, ama yalnızca bir kez',
            body: [
              'Önceki derste bir üye, kim olduğunu söylemeden listede olduğunu kanıtladı. Gizlilik için güzel, ama kötüye kullanılabilir: Kimin girdiğini kimse bilmiyorsa aynı kişi yüz kez de girebilir.',
              'Oylamalarda, kuponlarda ve biletlerde bu her şeyi bozar. İlk akla gelen çözüm, girenlerin adını yazmak. Ama o zaman da gizlilik ortadan kalkar.',
              'Demek ki “bu hak kullanıldı” diyen ama “kim kullandı” demeyen bir işarete ihtiyacın var. Bu dersin konusu o işaret. Midnight’ın gizli token’ları da aynı coin iki kez harcanmasın diye bunu kullanır.',
            ],
          },
        ],
        heading: 'Üzerinde isim yazmayan bilet koçanı',
        body: [
          'İçeri kimin girdiğini kimse bilmiyorsa, aynı kişinin ikinci kez girmesini nasıl önlersin? Çözüm şu: Her kişinin gizli anahtarından bir koçan hesaplanır ve aynı anahtar hep aynı koçanı verir.',
          'Sözleşme daha önce gördüğü koçanları saklar. Aynı koçan ikinci kez gelirse reddeder. Bu koçana nullifier denir.',
        ],
        art: String.raw`
 sır     ####  -->  «51d0...»

 kullanılanlar
 [ 9f3c... ]
 [ «51d0...» ]   var, reddedildi
 [ e771... ]

 kimin?  kimse bilemez`,
      },
      {
        learn: [
          {
            heading: 'Koçanı hesapla',
            body: [
              'Koçan, gizli anahtarının hash’idir. Senden başka kimse onu hesaplayamaz, ona bakan biri de kime ait olduğunu anlayamaz.',
            ],
            notes: [
              'Gizli anahtarın.',
              'Bir etiket. Bu hash’in bilet için kullanıldığını belirtir.',
              'Aynı anahtardan her seferinde aynı koçanı hesaplar.',
            ],
          },
          {
            heading: 'Kullanılmış koçanların kutusu',
            body: [
              'Sözleşme hangi koçanları gördüğünü hatırlamalı. Bunun için Set (küme) kullanırız: Bir değer kümede ya vardır ya yoktur, aynı değer iki kez bulunamaz.',
            ],
            notes: ['x değeri kümede var mı diye bakar.', 'x değerini kümeye ekler.'],
          },
          {
            heading: 'İki kez girmeyi dene',
            body: ['Ben üye listesinde, yani bir giriş hakkı var.'],
            tasks: [
              {
                todo: 'Ben olarak içeri gir.',
                why: 'used kümesinde artık bir koçan var. Ama bu koçanın Ben’e ait olduğunu gösteren hiçbir şey yok.',
              },
              {
                todo: 'Ben olarak bir kez daha girmeyi dene.',
                why: 'Aynı anahtardan aynı koçan çıktı ve o koçan zaten kümedeydi. Bu yüzden ikinci giriş reddedildi.',
              },
            ],
          },
        ],
        prompt: 'Giriş kontrolünün satırlarını doğru sıraya koy',
        explain:
          'Önce koçanı hesapla, sonra daha önce kullanılmış mı diye bak, en son kümeye ekle.',
      },
      {
        learn: [
          {
            heading: 'Soru sormak bile bilgi verir',
            body: [
              'Koçanın kümede olup olmadığını sormak için onu söylemen gerekir. Ledger’a sorduğun her soru, ledger’a yazdıkların gibi herkese görünür.',
              'Bu yüzden derleyici, yalnızca yazarken değil sorarken de disclose() ister.',
            ],
          },
        ],
        prompt: 'Derleyici bu satırı kabul etmiyor. Neden?',
        options: [
          'Ledger’da bir değeri aradığında, neyi aradığını herkes görür',
          'member() yalnızca listelerde çalıştığı için',
          'Nullifier’lar karşılaştırılamadığı için',
          'assert iki koşul istediği için',
        ],
        explain:
          'nul, gizli anahtarından hesaplandığı için gizli sayılır. Derleyici, onu herkese göstermeyi kabul ettiğini disclose() ile belirtmeni istiyor.',
      },
      {
        learn: [
          {
            heading: 'Farklı etiketler izini kaybettirir',
            body: [
              'Gizli anahtarından iki ayrı hash hesaplanır: Biri üye listesi, diğeri bilet için. Etiketleri farklı olduğu için, bu iki hash’in aynı kişiye ait olduğunu kimse anlayamaz.',
            ],
            art: String.raw`
 sır + "member" --> 9f3c...
 sır + "ticket" --> «51d0...»

 aynı kişi mi?  «kimse bilemez»`,
          },
        ],
        prompt: 'Üye kaydın ve biletin hesaplanırken farklı etiketler kullanılıyor. Neden?',
        options: [
          'Etiket aynı olsaydı iki hash de aynı çıkar ve biletin kime ait olduğu anlaşılırdı',
          'Farklı etiketler hash’i hızlandırdığı için',
          'Derleyici etiketleri numaralandırdığı için',
          'Üyeler okuyabilsin diye',
        ],
        explain:
          'Aynı anahtar ve aynı etiket hep aynı hash’i verir. O zaman bilete bakan herkes onu üye listesindeki kayıtla eşleştirebilirdi.',
      },
      {
        prompt:
          'Herkesin ömür boyu bir kez değil, her etkinlikte bir kez girebilmesini istiyorsun. Hash’e ne eklersin?',
        options: [
          'Etkinliğin numarasını',
          'Üyenin adını',
          'Her seferinde rastgele bir değer',
          'İşlem ücretini',
        ],
        explain:
          'Etkinlik numarası eklenince her etkinlik için ayrı bir koçan çıkar. Rastgele bir değer ekleseydin koçan her seferinde değişir, aynı kişi istediği kadar girebilirdi.',
      },
      {
        learn: [
          {
            heading: 'Önce yalnızca kontrol satırı',
            body: [
              'nul zaten used kümesindeyse çağrıyı durdur. Bir koşulun başına koyduğun ! işareti “değil” demektir.',
            ],
            explain: 'Satırı sesli okuyunca şunu der: “used kümesinde nul olmadığından emin ol.”',
          },
          {
            heading: 'Önce sor, sonra kaydet',
            body: [
              'Şimdi iki satırı birlikte yazacaksın. Birincisi bu koçan daha önce kullanıldı mı diye soruyor. İkincisi koçanı kutuya koyuyor ki aynı soru bir dahaki sefere “evet” cevabını alsın.',
              'nul gizli anahtarından hesaplandı ve iki satır da onu herkese gösteriyor. Bu yüzden ikisinde de disclose() gerekir. Bunda bir sakınca yok, çünkü koçana bakan biri kime ait olduğunu anlayamaz.',
            ],
          },
        ],
        prompt: 'İki satır yaz: nul zaten used kümesindeyse durdur, değilse nul’u kümeye ekle',
        explain:
          'Önce kontrol et, sonra kaydet. İkinci satırı unutursan koçan hiç kaydedilmez ve aynı biletle sonsuza kadar girilir.',
      },
    ],
  },
  110: {
    title: 'Sözleşmeni ağa yükle',
    summary:
      'Önce bilgisayarında, sonra Preprod’da dene. Proof server’ı kendi makinende çalıştır ve sürümlerin birbiriyle uyumlu olduğundan emin ol.',
    steps: [
      {
        learn: [
          {
            heading: 'Sözleşmen ekranından dünyaya çıkıyor',
            body: [
              'Sözleşmelerin şimdiye kadar yalnızca bu tarayıcıda çalıştı. Başka kimse onları çağıramadı, sayfayı kapatınca da yok oldular. Bir sözleşme ancak herkesin ulaşabildiği bir ağda duruyorsa işe yarar.',
              'Yeni başlayanların en çok takıldığı yer de burasıdır. Sorun çoğu zaman kodda değildir: DUST yoktur, sürümler uyuşmuyordur ya da proof server yanlış yerdedir.',
              'Bu yüzden bu derste ağa giden yolu konuşacağız: Neler gönderiliyor, bunun bedeli ne ve hangi bilgi bilgisayarından asla çıkmamalı?',
            ],
          },
        ],
        heading: 'Ağa tam olarak ne yüklenir?',
        body: [
          'Sözleşmeni derlediğinde uygulaman için kod ve her devre için iki anahtar elde edersin. Bu anahtarlardan biri kanıt üretir, diğeri kanıtı kontrol eder.',
          'Yükleme (deploy) sırasında ağa, sözleşmenin başlangıç durumu ve kontrol anahtarları gönderilir. Karşılığında sözleşmenin adresini alırsın.',
        ],
        art: String.raw`
 lock.compact
      |
   derle
      |
      +--> prover anahtarı  sende
      +--> verifier anahtarı -+
      +--> ilk durum         -+
                              v
                          «adres»`,
      },
      {
        learn: [
          {
            heading: 'Kilidi derle',
            body: [
              'Derlemek için compact compile komutunu kullanırsın. Arkasından önce dosyanın adını, sonra çıktının yazılacağı klasörü yazarsın.',
              'Dosyan lock.compact, klasörün managed/lock. Komutu baştan sona yaz.',
              'Peki neden derliyoruz? Çünkü ağ, Compact dilini anlamaz. Derleyici yazdığın metni bilgisayarın çalıştırabileceği bir hale çevirir. Kanıt üretmek ve kontrol etmek için gereken anahtarları da o hazırlar.',
            ],
            explain:
              'Belirli bir derleyici sürümünü kullanmak istersen compile’dan sonra örneğin +0.37.0 yazabilirsin.',
          },
          {
            heading: 'Derleyici klasöre ne koydu?',
            body: [
              'contract/ klasörü uygulamanın kullanacağı kodu içerir. keys/ klasöründe her devre için iki anahtar vardır: prover kanıt üretir, verifier kanıtı kontrol eder.',
              'Bunlardan ağa yalnızca verifier anahtarları gider, bir de sözleşmenin başlangıç durumu.',
            ],
            art: String.raw`
 managed/lock/
   contract/   JavaScript
   keys/       set.prover
               «set.verifier»
               clear.prover
               «clear.verifier»
   zkir/       kanıt üretmek için`,
          },
          {
            heading: 'DUST yoksa işlem de yok',
            body: [
              'Sözleşme yüklemek de bir işlemdir ve her işlemin ücreti DUST ile ödenir. DUST satın alınmaz, elindeki NIGHT onu zamanla üretir.',
              'Test ağı Preprod’da, faucet denen bir sayfadan ücretsiz tNIGHT alırsın. Onu DUST üretimi için kaydeder, biraz DUST birikince sözleşmeni yüklersin.',
            ],
          },
        ],
        prompt: 'Preprod’a ilk sözleşmeni yüklerken hangi sırayı izlersin?',
        lines: [
          'Faucet’ten ücretsiz tNIGHT al',
          'tNIGHT’ı DUST üretmesi için kaydet',
          'Ücreti DUST ile ödeyip sözleşmeyi yükle',
          'Sana verilen sözleşme adresini sakla',
          'O adresteki sözleşmenin bir devresini çağır',
        ],
        explain:
          'DUST olmadan hiçbir işlem yapamazsın. Bu yüzden ilk iş faucet’ten tNIGHT almaktır.',
      },
      {
        learn: [
          {
            heading: 'Sözleşmeni çalıştırabileceğin üç yer',
            body: [
              'Aynı sözleşme üçünde de çalışabilir. Fark, hata yaptığında ne kaybettiğindedir.',
            ],
            notes: [
              'Kendi bilgisayarındaki ağ. Hızlıdır ve istediğin zaman sıfırlayabilirsin.',
              'Herkese açık test ağı. Buradaki token’ların parasal bir değeri yoktur.',
              'Gerçek ağ. Burada yapılan hata gerçek para kaybettirebilir.',
            ],
          },
        ],
        prompt: 'Bu iş için hangi ağ daha uygun?',
        labels: ['Yerel', 'Preprod', 'Mainnet'],
        items: [
          'Aynı fikri bir saat içinde yirmi kez denemek',
          'Yayına almadan önce son kez kontrol etmek',
          'Gerçek değeri olan token’larla çalışmak',
          'Cüzdanın en baştan token’la dolu gelmesi',
        ],
        explain:
          'Yerelde geliştir, Preprod’da son kontrolleri yap, Mainnet’e ise ancak emin olduğunda geç.',
      },
      {
        learn: [
          {
            heading: 'Proof server bütün sırlarını görür',
            body: [
              'Kanıt hazırlamak için gizli bilgilerin gerekir: anahtarın, teklifin, salt’ın. Bu işi yapan programa proof server denir.',
              'Ağ bu bilgileri hiçbir zaman görmez, ama proof server hepsini görür.',
            ],
            art: String.raw`
 anahtar, teklif, salt
       |
       v
 «proof server»   hepsini görür
       |
     kanıt
       v
 ağ      yalnızca kanıtı görür`,
          },
        ],
        prompt: 'Proof server nerede çalışmalı?',
        options: [
          'Kullanıcının kendi makinesinde',
          'İnternetteki herhangi bir ücretsiz sunucuda',
          'Blok gezgininin (explorer) içinde',
          'Sözleşmenin içinde',
        ],
        explain:
          'Gizli bilgiler ona gönderildiği için, proof server’ı çalıştıran kişi hepsini okuyabilir. O kişi sen olmalısın.',
      },
      {
        prompt: 'Ağ, her devre için hangi bilgiyi saklar?',
        options: [
          'O devrenin kanıtlarını kontrol eden anahtarı',
          'O devrenin kanıtlarını üreten anahtarı',
          'witness’ların arkasındaki kodu',
          'Kullanıcıların gizli anahtarlarını',
        ],
        explain:
          'Ağdaki bilgisayarların yalnızca kontrol etmesi gerekir. Kanıtı üretmek kullanıcının işidir.',
      },
      {
        learn: [
          {
            heading: 'Hangi sürümü kullanıyorsun?',
            body: [
              'Sözleşmeni yüklemeden önce derleyici sürümünü Midnight dokümanlarındaki destek tablosuyla karşılaştır. Sürümü öğrenmek için compact compile komutunun sonuna --version ekle.',
            ],
            explain:
              'Destek tablosu (support matrix), her ağda hangi sürümlerin birlikte çalıştığını gösterir.',
          },
        ],
        prompt:
          'Kodun derleniyor ama ağ, gönderdiğin işlemleri reddediyor. İlk olarak neye bakarsın?',
        options: [
          'Derleyici, Midnight.js ve ağ sürümlerinin birbiriyle uyumlu olup olmadığına',
          'Sözleşmenin yeterince uzun olup olmadığına',
          'Devre adlarının İngilizce olup olmadığına',
          'O gün başka birinin yükleme yapıp yapmadığına',
        ],
        explain:
          'Midnight dokümanlarındaki destek tablosu, birlikte denenmiş sürümleri listeler. Sürümler uyuşmuyorsa ağ işlemleri kabul etmez.',
      },
    ],
  },
  111: {
    title: 'Her oyuncu için bir satır',
    summary:
      'Map, her anahtar için bir değer tutan tablodur. Hem anahtarları hem değerleri herkes okuyabilir.',
    steps: [
      {
        learn: [
          {
            heading: 'Tek bir sayı yetmediğinde',
            body: [
              'Sayaç tek bir sayıyı, kilit tek bir sahibi hatırlıyordu. Ama bir oyunda bin oyuncu olabilir ve her birinin ayrı bir puanı vardır. Bin tane ledger satırı yazamazsın, üstelik kimlerin oynayacağını önceden bilmiyorsun.',
              'Demek ki kullanıldıkça büyüyen bir tabloya ihtiyacın var. Compact’te bunun adı Map.',
              'Map çok kullanışlıdır ama bir tuzağı var: Tablodaki her şey herkese açıktır, çoğu kişinin unuttuğu anahtar sütunu da dahil.',
            ],
          },
        ],
        heading: 'Ledger’da bir tablo tutmak',
        body: [
          'Şimdiye kadar her alan tek bir değer tutuyordu. Map ise istediğin kadar satırı olan bir tablodur. Her satırı kendi anahtarıyla bulursun.',
          'Üç işlem yeterli: insert() satır yazar, lookup() satırı okur, member() o satırın olup olmadığını söyler.',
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
            body: [
              'Tablodaki bir satırın hangi türlerden oluştuğunu açılı parantezin (< >) içine yazarsın.',
            ],
            notes: [
              'Bir tablo. Önce anahtarın, sonra değerin türü yazılır.',
              'Anahtar: Bu puan kimin?',
              'Değer: Kaç puanı var?',
            ],
          },
          {
            heading: 'Tabloya satır yazmak',
            body: [
              'insert’e önce anahtarı, sonra değeri verirsin. İkisi de ledger’a yazılacağı için ikisinde de disclose() gerekir.',
            ],
          },
        ],
        prompt: 'Oyuncunun puanını tabloya yaz',
        explain: 'insert önce anahtarı (oyuncu), sonra değeri (puan) alır.',
      },
      {
        learn: [
          {
            heading: 'Tabloya puan gir',
            body: ['Tablodaki her satır bir oyuncuya ait.'],
            tasks: [
              {
                todo: 'Ana için 40 puan kaydet.',
                why: 'Tabloda yeni bir satır oluştu. Anahtarı Ana, değeri 40.',
              },
              {
                todo: 'Şimdi yine Ana için, bu kez 55 puan kaydet.',
                why: 'Dikkat et: Yeni bir satır eklenmedi, Ana’nın satırındaki 40’ın yerini 55 aldı.',
              },
            ],
          },
        ],
        prompt: 'Luna önce 40, daha sonra 55 puan kaydetti. Tabloda Luna için ne yazar?',
        options: ['55', '95', '40', 'Alt alta ikisi de'],
        explain:
          'Her anahtarın yalnızca bir değeri vardır. Aynı anahtarla yeniden yazarsan yeni değer eskisinin yerine geçer.',
      },
      {
        learn: [
          {
            heading: 'Okumadan önce var mı diye bak',
            body: ['Şu anda tabloda yalnızca Ana’nın puanı var.'],
            tasks: [
              {
                todo: 'Ben’in puanını sor.',
                why: 'Tabloda Ben için bir satır yok. Sözleşme de bunu anlaşılır bir mesajla bildirdi.',
              },
              {
                todo: 'Ben için bir puan kaydet ve yeniden sor.',
                why: 'Artık Ben için bir satır var. lookup() onu buldu ve puanı uygulamaya döndürdü.',
              },
            ],
          },
        ],
        prompt: 'Oyuncunun hiç puanı yoksa bu satır ne yapar?',
        options: [
          'Çağrıyı anlaşılır bir mesajla durdurur',
          'Oyuncuya sıfır puan verir',
          'Oyuncuyu tabloya ekler',
          'Puan girilene kadar bekler',
        ],
        explain:
          'Önce member() ile satırın olup olmadığını sor, sonra lookup() ile oku. Böylece var olmayan bir satırı okumaya kalkmazsın.',
      },
      {
        learn: [
          {
            heading: 'Yalnızca değerler değil, anahtarlar da görünür',
            body: [
              'Gizlilik deyince akla genellikle değerler gelir. Oysa anahtar da tabloda değerin hemen yanında durur ve herkes ikisini de okuyabilir.',
            ],
            art: String.raw`
 herkesin gördüğü

 anahtar      değer
 «Ana»             55
 «Ben»            120`,
          },
        ],
        prompt: 'Derleyici bu satırı kabul etmiyor. Neden?',
        options: [
          'Anahtar da ledger’a yazıldığı için onda da disclose() gerekir',
          'Anahtar bir sayı olmak zorunda olduğu için',
          'insert yalnızca tek değer aldığı için',
          'Puanın önce yazılması gerektiği için',
        ],
        explain: 'Map’te anahtarlar da en az değerler kadar herkese açıktır.',
      },
      {
        prompt:
          'Oyuncuların kim olduğunu göstermeyen bir puan tablosu istiyorsun. Anahtar olarak ne kullanırsın?',
        options: [
          'Oyuncunun gizli anahtarından, bir etiketle hesaplanan hash’i',
          'Oyuncunun adını',
          'Oyuncunun gizli anahtarının kendisini',
          'Puanın kendisini',
        ],
        explain:
          'Böylece oyuncu, satırın kendisine ait olduğunu kanıtlayabilir. Tabloya bakan biri ise kim olduğunu anlayamaz.',
      },
      {
        learn: [
          {
            heading: 'Önce kontrol satırını yaz',
            body: [
              'scores tablosunda player için bir satır yoksa çağrıyı bir mesajla durdur. Satırın olup olmadığını member() söyler.',
              'Neden doğrudan okumuyoruz? Çünkü satır yoksa lookup() döndürecek bir şey bulamaz ve çağrı teknik bir hatayla biter. Kontrolü sen yaparsan kullanıcı neyin eksik olduğunu anlar.',
            ],
            explain:
              'player’ı ararken onu herkese göstermiş olursun. Bu yüzden burada da disclose() gerekir.',
          },
          {
            heading: 'Şimdi puanı geri döndür',
            body: [
              'Devrelerin çoğu şimdiye kadar bir şeyi değiştiriyordu. Bu devre ise yalnızca bir soruya cevap veriyor: “Bu oyuncunun kaç puanı var?” Cevap vermek için return kullanılır.',
              'Az önceki kontrol sayesinde satırın var olduğunu biliyorsun. Artık onu güvenle okuyup puanı uygulamaya döndürebilirsin.',
            ],
          },
        ],
        prompt: 'player için kayıtlı puanı döndür',
        explain:
          'Tablodan okurken bile hangi satıra baktığın görünür. Bu yüzden okurken de disclose() yazarsın.',
      },
    ],
  },
  112: {
    title: 'Birbirine ait bilgileri bir arada tut',
    summary:
      'struct, birbirine ait bilgileri tek bir değerde toplar. enum ise bir değerin alabileceği seçeneklere ad verir.',
    steps: [
      {
        learn: [
          {
            heading: 'Dağınık duran bilgiler birbirine karışır',
            body: [
              'Bir biletin koltuk numarası ve türü var. Bunları iki ayrı tabloda tutabilirdin. Ama er ya da geç biri güncellenir, diğeri unutulur ve 12 numaralı koltuk yanlış biletle eşleşir.',
              'Birbirine ait bilgiler birlikte saklanmalı. Yalnızca birkaç seçeneğin anlamlı olduğu yerde de başka bir şey yazılamamalı.',
              'Compact’te bu iki iş için birer araç var. Bunlar sözleşmene yeni bir yetenek katmaz ama birçok hatayı baştan imkânsız hale getirir.',
            ],
          },
        ],
        heading: 'Kendi türlerini oluştur',
        body: [
          'Bir biletin koltuk numarası ve türü var. struct bu iki bilgiyi tek bir değerde birleştirir, böylece onları birlikte saklar ve birlikte kullanırsın.',
          'Biletin türü ise bir enum: seçeneklerden oluşan kısa bir liste. Bu listede olmayan bir tür yazılamaz.',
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
            heading: 'struct: birbirine ait bilgiler',
            body: [
              'Bilet, koltuk numarası ve türden oluşur. struct sayesinde ikisini tek bir değer gibi taşırsın.',
            ],
            notes: [
              'Oluşturduğun yeni türün adı.',
              'Bir alan. Önce adı, iki nokta, sonra türü yazılır.',
              'Bir alanın türü, senin tanımladığın bir tür de olabilir.',
            ],
          },
          {
            heading: 'enum: listedeki seçeneklerden biri',
            body: [
              'Bilet türünü sayıyla da yazabilirdin ama bir ay sonra 1’in öğrenci mi tam bilet mi olduğunu kim hatırlar? enum seçeneklere ad verir ve listede olmayan bir değere izin vermez.',
            ],
            notes: ['Oluşturduğun türün adı.', 'Listeden bir seçeneği böyle yazarsın.'],
          },
        ],
        prompt: 'Bunlar için struct mı uygun, enum mu?',
        items: [
          'Bir isim ve onun son kullanma tarihi',
          'Açık, kapalı ya da tükendi',
          'Bir tutar ve kime gideceği',
          'Dört yönden biri',
        ],
        explain:
          'Birkaç bilgiyi aynı anda tutacaksan struct, bir listeden yalnızca birini seçeceksen enum kullanırsın.',
      },
      {
        learn: [
          {
            heading: 'Bir bilet oluştur ve sakla',
            body: ['Bilet oluşturmak için struct’taki her alana bir değer verirsin.'],
            notes: [
              'Soldaki biletin alanı, sağdaki devreye dışarıdan verilen değer.',
              'Biletin tamamını, holder anahtarıyla tabloya yazar.',
            ],
          },
        ],
        prompt: 'Öğrenci bileti oluşturan satırı tamamla',
        explain:
          'Her alanın önce adını, sonra değerini yazarsın. Bilet türünü tutan alanın adı kind.',
      },
      {
        learn: [
          {
            heading: 'Bir koltuk ayır',
            body: ['tickets bir Map. Her kişi için bir bilet tutuyor.'],
            tasks: [
              {
                todo: 'Ana’ya 12 numaralı koltuğu ayır.',
                why: 'Ledger’a tek bir değer yazıldı. Koltuk numarası da bilet türü de onun içinde.',
              },
              {
                todo: 'Ana’nın koltuk numarasını sor.',
                why: 'lookup() biletin tamamını buldu ama uygulamaya yalnızca koltuk numarası döndü.',
              },
            ],
          },
        ],
        prompt: 'Satırın sonundaki .seat ne işe yarar?',
        options: [
          'Biletin içinden yalnızca koltuk numarasını alır',
          'Yeni bir koltuk ayırır',
          'Diğer alanları gizler',
          'Koltukları sayar',
        ],
        explain:
          'lookup() sana biletin tamamını verir. .seat ise onun içinden koltuk numarasını seçer.',
      },
      {
        learn: [
          {
            heading: 'Bileti oluştur',
            body: [
              't adında bir sabit oluştur. Bu sabit, koltuğu devreye verilen seat, türü de STUDENT olan bir Ticket olsun.',
            ],
            explain: 'const, bir değere ad verir. Bu ada sonradan başka bir değer veremezsin.',
          },
        ],
        prompt: 'Bu satır çalıştıktan sonra herkes neyi görebilir?',
        options: [
          'Biletteki bütün alanları',
          'Yalnızca koltuk numarasını',
          'Yalnızca bilet türünü',
          'Hiçbir şeyi, çünkü struct’lar gizlidir',
        ],
        explain:
          'Bir struct’a disclose() uygularsan içindeki her şey herkese açık olur. Gizli kalması gereken bilgileri o struct’a koyma.',
      },
      {
        prompt: 'Üçüncü bir bilet türü ekleyeceksin. Bunu nereye yazarsın?',
        options: [
          'enum’daki listeye, yeni bir ad olarak',
          'Koltuk numarasının yanına',
          'İkinci bir ledger alanına',
          'Hiçbir yere, enum en fazla iki değer alır',
        ],
        explain: 'enum listesine istediğin kadar seçenek yazabilirsin.',
      },
      {
        learn: [
          {
            heading: 'Bileti kendin tanımla',
            body: [
              'Bu dersteki bütün devreler, Ticket adında bir tür tanımlı olduğu için çalışabildi. Şimdi o türü sen yazacaksın. Yani her bilette hangi bilgilerin bulunması gerektiğine sen karar veriyorsun.',
              'Kind bir üst satırda zaten tanımlı. Bu yüzden onu, tıpkı Uint<16> gibi, bir alanın türü olarak kullanabilirsin.',
            ],
          },
        ],
        prompt: 'Ticket adında bir struct yaz. seat alanı Uint<16>, kind alanı Kind türünde olsun',
        explain: 'Her alanda önce ad, sonra tür gelir. Alanları virgülle ayırırsın.',
      },
    ],
  },
  113: {
    title: 'Çakışmadan say',
    summary:
      'Bir değeri okursan kanıtın o değere bağlanır. Counter ise sayıyı okumadan artırır, bu yüzden aynı anda gelen kişiler çakışmaz.',
    steps: [
      {
        learn: [
          {
            heading: 'Tek başına çalışıyor, kalabalıkta bozuluyor',
            body: [
              'Sözleşmeni deniyorsun, her şey yolunda. Sonra aynı anda yüz kişi geliyor ve çoğu hata alıyor. Kod aynı kod, peki değişen ne?',
              'Kanıt hazırlamak zaman alır ve bu sırada ledger değişmeye devam eder. Kanıtın “sayı 27’ydi” diyorsa ama sayı artık 28 olduysa ağ onu reddetmek zorundadır.',
              'Tek başına denerken bunu fark etmezsin. Bu yüzden burada önce bilerek bir çakışma çıkaracak, sonra tek bir kelimeyi değiştirerek onu ortadan kaldıracaksın.',
            ],
          },
        ],
        heading: 'Aynı sayıya aynı anda iki kişi',
        body: [
          'Bu satır önce sayıyı okur, sonra bir ekler ve sonucu geri yazar. Böylece kanıtın, okuduğun sayıya bağlanmış olur.',
          'Sen kanıtını hazırlarken başka biri sayıyı değiştirirse okuduğun sayı eskimiş olur ve ağ işlemini reddeder.',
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
            heading: 'İki kişiyi çakıştır',
            body: [
              'Bu sözleşme ziyaretçileri sıradan bir sayıyla sayıyor. Bakalım iki kişi aynı anda gelirse ne olacak.',
            ],
            tasks: [
              {
                todo: 'Ana ve Ben’in çağrısını aynı anda gönder.',
                why: 'İkisinin kanıtı da “sayaçta 0 okudum” diyordu. Ben’inki ulaştığında sayaç çoktan 1 olmuştu, bu yüzden reddedildi. İki kişi geldi ama yalnızca biri sayıldı.',
              },
            ],
          },
          {
            heading: 'Kanıt hangi değere bağlı?',
            body: [
              'Satırı sağdan sola oku: Sayıyı oku, bir ekle, sonucu yaz. Kanıt bu adımların hepsini içerir, okuduğun sayı dahil.',
            ],
            notes: [
              'Sayının o anki değerini okur. İşlemin geçerli olması için bu değerin değişmemesi gerekir.',
              'Toplama yapınca sonucun hangi türde olacağını yeniden belirtirsin.',
            ],
          },
        ],
        prompt:
          'Ana da Bo da sayacı 27 olarak okudu. Ana’nın işlemi önce ulaştı. Bo’nun işlemine ne olur?',
        options: [
          'Reddedilir, çünkü sayaç artık 27 değil',
          'Sayacı 29 yapar',
          'Ana’nın ziyaretini siler',
          'Ertesi güne kadar bekler',
        ],
        explain:
          'Bo’nun kanıtı “sayaç 27’ydi” diyor. Ledger’da ise artık 28 yazıyor, yani kanıt eskidi.',
      },
      {
        learn: [
          {
            heading: '“28 yap” değil, “bir artır” de',
            body: [
              'increment, “yeni değer 28 olsun” demez, “bir artır” der. O sırada sayaç kaç olursa olsun bu istek geçerlidir. Bu yüzden sayıyı okumaya gerek kalmaz.',
            ],
          },
          {
            heading: 'Aynı durumu Counter ile dene',
            body: [
              'Bu sözleşmenin öncekinden tek farkı visits alanının türü: Artık sıradan bir sayı değil, Counter.',
            ],
            tasks: [
              {
                todo: 'Ana ve Ben’in çağrısını yine aynı anda gönder.',
                why: 'İki çağrı da kabul edildi ve visits 2 oldu. Kimsenin beklemesi ya da yeniden denemesi gerekmedi.',
              },
            ],
          },
        ],
        prompt: 'Bu satırda iki kişi aynı anda işlem yapabiliyor. Neden?',
        options: [
          'Çünkü sayıyı okumadan yalnızca “bir artır” diyor',
          'Çünkü sayıyı diğer herkese kilitliyor',
          'Çünkü kanıtın dışında çalışıyor',
          'Çünkü rastgele bir sayı seçiyor',
        ],
        explain:
          'Counter’a yalnızca “bir artır” isteği gider. Sayaç o anda kaç olursa olsun bu istek doğrudur.',
      },
      {
        prompt: 'Bu durumda kanıt, sayının o anki değerine bağlı mı?',
        labels: ['Bağlı', 'Bağlı değil'],
        items: [
          'visits = visits + 1',
          'round.increment(1)',
          'Değerin 27 olduğunu kontrol etmek',
          'Bir Counter’da round += 1 yazmak',
        ],
        explain:
          'Counter’da += yazmak, increment() yazmanın kısa yoludur. Bu yüzden o da sayıyı okumaz.',
      },
      {
        learn: [
          {
            heading: 'Bazen çakışma kaçınılmazdır',
            body: [
              'Bazı kurallar o anki değere bakmak zorundadır. Örneğin “yer kaldı mı?” sorusunu sayıyı okumadan cevaplayamazsın. O zaman iki kişi yine çakışabilir.',
              'Bu büyük bir sorun değil. Kanıt hazırlandığı anda doğruydu, yalnızca o arada sayı değişti.',
            ],
          },
        ],
        prompt: 'Bo’nun işlemi bu yüzden reddedildi. Uygulama ne yapmalı?',
        options: [
          'Sayının yeni değerini okuyup yeni bir kanıt hazırlamalı',
          'Aynı kanıtı yeniden göndermeli',
          'Bo’ya yeni bir cüzdan açmalı',
          'İşlem ücretini yükseltmeli',
        ],
        explain: 'Eski kanıt eski sayıya ait. Onu kaç kez gönderirsen gönder yine reddedilir.',
      },
      {
        prompt: 'increment() bir Uint<16> alıyor. Tek bir çağrıda sayacı en fazla kaç artırabilir?',
        options: ['65.535', '16', '255', 'İstediğin kadar'],
        explain:
          '16 bitlik bir sayı 0 ile 65.535 arasında olabilir. Bu sınır tek seferde yapılan artış içindir, sayacın kendisi çok daha büyüyebilir.',
      },
      {
        learn: [
          {
            heading: 'Sayıyı okumadan artır',
            body: ['visits artık bir Counter. Ona bir ziyaret ekleyen satırı yaz.'],
            explain:
              'increment(1) de += 1 de olur. İkisi de sayıyı okumadan yalnızca “bir artır” der.',
          },
          {
            heading: 'Farkı tek bir kelime yaratıyor',
            body: [
              'Devreye dokunmuyorsun. Değiştireceğin şey ledger’daki visits alanının türü. Uint<64> kullanırsan her ziyaretçinin önce sayıyı okuması gerekir. Counter kullanırsan kimsenin okuması gerekmez.',
              'Yani tür seçimi küçük bir ayrıntı değil. Sözleşmenin kalabalığı kaldırıp kaldıramayacağını bu seçim belirler.',
            ],
          },
        ],
        prompt: 'Aynı anda gelen iki ziyaretçi de sayılsın. visits alanını doğru türle tanımla',
        explain:
          'increment() yalnızca Counter türünde vardır. Sıradan bir sayıda kullanırsan derleyici kabul etmez.',
      },
    ],
  },
  114: {
    title: 'Ne zaman biteceği belli döngüler',
    summary:
      'Bir devrenin boyu sabittir. Bu yüzden içindeki her döngünün kaç kez döneceği de baştan belli olmalıdır.',
    steps: [
      {
        learn: [
          {
            heading: 'Döngü neden istediği kadar dönemez?',
            body: [
              'Çoğu programlama dilinde “iş bitene kadar tekrarla” diyebilirsin. Bazen o iş hiç bitmez ve program donar. Blokzincirde donan bir sözleşme herkesin sorunu olurdu.',
              'Kanıtlar açısından bir sebep daha var. Kanıtı üreten ve kontrol eden anahtarlar derleme sırasında hazırlanır ve yalnızca belirli büyüklükteki bir devreye uyar. Kaç kez döneceği belli olmayan bir döngünün ise belirli bir büyüklüğü yoktur.',
              'Bu büyük bir kısıtlama gibi görünebilir. Pratikte ise bir üst sınır belirlersin, örneğin en fazla on ürün, ve kullanmadığın yerleri boş bırakırsın.',
            ],
          },
        ],
        heading: 'Derleyici önce turları sayar',
        body: [
          'Derleyici bir devreyi, sayısı değişmeyen bir kontrol listesine çevirir. Bu yüzden döngünün kaç kez döneceğini, devre daha hiç çağrılmadan bilmek zorundadır.',
          'Vector bu iş için uygundur, çünkü kaç eleman içerdiği türünün içinde yazar.',
        ],
        art: String.raw`
 prices: Vector<«4», Uint<32>>

 [ 3 ] [ 5 ] [ 2 ] [ 4 ]
   |     |     |     |
 > 0?  > 0?  > 0?  > 0?

 her zaman tam «4» tur`,
      },
      {
        learn: [
          {
            heading: 'Fiyatlara sırayla bak',
            body: [
              'prices bir Vector<4, …>, yani tam dört değerden oluşan bir dizi. Döngü bu değerleri tek tek ele alır.',
            ],
            notes: [
              'O turda sırası gelen değere verilen ad.',
              'Değerlerin alındığı dizi.',
              'Her fiyat için bir kez çalışır.',
            ],
          },
          {
            heading: 'Derleyici döngüyü neye dönüştürür?',
            body: [
              'Bir devre başa dönüp aynı satırı yeniden çalıştıramaz. Bu yüzden derleyici her turu ayrı bir satır olarak açar ve ortada döngü kalmaz.',
              'Bunu yapabilmek için kaç tur olacağını bilmesi gerekir.',
            ],
            art: String.raw`
 «4 tur», 4 satır demek

 assert(fiyat 1 > 0)
 assert(fiyat 2 > 0)
 assert(fiyat 3 > 0)
 assert(fiyat 4 > 0)`,
          },
          {
            heading: 'Bir sepeti kontrol et',
            body: ['Sepette dört ürün yeri ve her biri için bir fiyat var.'],
            tasks: [
              {
                todo: 'Fiyatları değiştirmeden kontrol et.',
                why: 'Dört fiyat da kontrolden geçti ve hiçbiri cihazından dışarı çıkmadı.',
              },
              {
                todo: 'Fiyatlardan birini 0 yapıp yeniden kontrol et.',
                why: 'Tek bir hatalı fiyat, çağrının tamamını durdurmaya yetti.',
              },
            ],
          },
        ],
        prompt: 'n, devreye dışarıdan verilen bir sayı. Bu döngü neden derlenmiyor?',
        options: [
          'Döngünün kaç kez döneceği derleme sırasında belli olmadığı için',
          'Döngüler 1’den başlamak zorunda olduğu için',
          'n’in çevresinde disclose() eksik olduğu için',
          'Compact’te hiç döngü olmadığı için',
        ],
        explain:
          'n yerine kodda sabit bir sayı yazarsan ya da bir Vector kullanırsan derleyici tur sayısını bilir.',
      },
      {
        prompt: 'Derleyici, derleme sırasında bu sayıyı biliyor mu?',
        labels: ['Biliyor', 'Bilmiyor'],
        items: [
          'Vector<4, Uint<32>> türündeki uzunluk',
          'Çağıran kişinin gönderdiği değer',
          'Kodun içine yazılmış 10',
          'Bir witness’tan gelen cevap',
        ],
        explain:
          'Kodda yazan sayılar baştan bellidir. Kullanıcıdan gelenler ise ancak devre çağrıldığında belli olur.',
      },
      {
        learn: [
          {
            heading: 'fold, ara toplamı yanında taşır',
            body: [
              'Fiyatları toplarken o ana kadarki toplamı aklında tutman gerekir. fold bunu senin için yapar. Ona, her fiyatta ne yapılacağını anlatan küçük bir devre verirsin.',
            ],
            notes: [
              'O ana kadarki toplam.',
              'Sıradaki fiyat.',
              'Yeni toplam. Bir sonraki tura bununla devam edilir.',
            ],
          },
        ],
        prompt:
          'fold, verdiğin devreyi bütün fiyatlarda sırayla çalıştırır. Fiyatları toplamak için hangi devreyi verirsin?',
        explain: 'fold sırasıyla üç şey alır: kullanılacak devre, başlangıç değeri ve Vector.',
      },
      {
        prompt: 'Fiyatlar 3, 5, 2 ve 4. Bu fold’un sonucu kaçtır?',
        explain: '0’dan başlar ve her adımda sıradaki fiyatı ekler: 3, 8, 10, 14.',
      },
      {
        learn: [
          {
            heading: 'Kasada ödeme yap',
            body: ['checkout devresi dört fiyatı fold ile topluyor.'],
            tasks: [
              {
                todo: '3, 5, 2 ve 4 fiyatlarıyla ödeme yap.',
                why: 'Sonuç, az önce hesapladığın gibi 14. Ledger’a yalnızca toplam yazıldı, tek tek fiyatlar yazılmadı.',
              },
              {
                todo: 'Yalnızca iki ürün al: Son iki fiyatı 0 yap.',
                why: 'Devre yine dört yere de baktı. Ama 0 olanlar toplamı değiştirmedi.',
              },
            ],
          },
        ],
        prompt:
          'Sepette en fazla on ürün olabiliyor. Bugün üç ürün var. Toplamı nasıl hesaplarsın?',
        options: [
          'On yerin hepsini kullanır, boş kalan yediye 0 yazarım',
          'Her sepet için sözleşmeyi değiştiririm',
          'Döngüyü üçüncü üründen sonra durdururum',
          'On işlem gönderirim',
        ],
        explain:
          'Devre her seferinde on yere de bakar. Boş yerlerde 0 yazdığı için toplam değişmez.',
      },
      {
        learn: [
          {
            heading: 'fold satırını yaz',
            body: [
              'prices dizisini add devresiyle topla. 0’dan başla ve sonucu total alanına yaz. Toplamın herkese açık olması sorun değil.',
            ],
            explain:
              'Önce devre, sonra başlangıç değeri, sonra dizi. total ledger’da olduğu için de disclose() gerekir.',
          },
          {
            heading: 'Dört kontrolü tek seferde yaz',
            body: [
              'Aynı assert satırını her fiyat için dört kez yazabilirdin. Çalışırdı da. Ama bir gün kuralı değiştirmek istersen dört yerde birden değiştirmen gerekir ve büyük ihtimalle birini unutursun.',
              'Döngüyle kuralı bir kez yazarsın. for (const price of prices) fiyatları sırayla ele alır, süslü parantezin içindeki satır da her fiyat için bir kez çalışır.',
            ],
          },
        ],
        prompt: 'prices içindeki her fiyatın 0’dan büyük olduğunu kontrol eden döngüyü yaz',
        explain:
          'Dört fiyat için dört kontrol demek. Derleyici dördünü de devreye ayrı ayrı yazar.',
      },
    ],
  },
  115: {
    title: 'Bir kez belirle, bir daha değişmesin',
    summary:
      'sealed bir alana yalnızca sözleşme yüklenirken yazılabilir. Sonrasında hiçbir devre onu değiştiremez.',
    steps: [
      {
        learn: [
          {
            heading: 'Değişebilen bir kurala güvenir misin?',
            body: [
              'Yalnızca 100 tane olduğu için bir bilet aldın. Bir hafta sonra organizatör bu sayıyı 1.000’e çıkardı ve senin nadir biletin sıradan bir bilete dönüştü.',
              'Sıradan bir sitede bunu engelleyemezsin. Bir sözleşmede ise bunun mümkün olup olmadığını önceden görebilirsin, yeter ki sözleşme bunu açıkça belirtsin.',
              'sealed kelimesi bunun için var. Sözleşmeyi yazan kişinin bile bozamayacağı bir söz vermek demek.',
            ],
          },
        ],
        heading: 'Sonradan değiştirilemeyen bir kural',
        body: [
          'constructor, sözleşme ağa yüklenirken yalnızca bir kez çalışır. Alanların başlangıç değerlerini orada verirsin.',
          'Bir alanı sealed (mühürlü) olarak tanımlarsan, yüklemeden sonra hiçbir devre ona yazamaz.',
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
            heading: 'Yalnızca bir kez, en başta çalışır',
            body: [
              'constructor bir devre değildir. Sözleşme yüklendikten sonra onu kimse çağıramaz.',
            ],
            notes: [
              'Sözleşme ağa yüklenirken çalışır, sonra bir daha çalışmaz.',
              'Bu sayıyı, sözleşmeyi yükleyen kişi belirler.',
              'Ledger’a yazılan ilk değer.',
            ],
          },
          {
            heading: 'Tek kelimeyle kesinleştir',
            body: [
              'sealed olmasaydı, sözleşmedeki herhangi bir devre capacity değerini sonradan değiştirebilirdi. sealed yazınca derleyici böyle bir devreyi kabul etmez.',
              'Böylece insanlar bilet almadan önce koda bakıp koltuk sayısının değişmeyeceğini görebilir.',
            ],
          },
        ],
        prompt: 'Koltuk sayısı, sözleşme yüklendikten sonra değiştirilemesin',
        explain: 'sealed kelimesi, export ile ledger arasına yazılır.',
      },
      {
        prompt: 'capacity alanı sealed. Bu devreye ne olur?',
        options: [
          'Derleyici kabul etmez',
          'Yalnızca sahibi çağırırsa çalışır',
          'Bir kez çalışır, bir daha çalışmaz',
          'Çalışır ama iki kat ücret alır',
        ],
        explain:
          'Hatayı daha sözleşmeyi yayınlamadan görürsün, kızgın bir kullanıcıdan öğrenmezsin.',
      },
      {
        learn: [
          {
            heading: 'Bir bilet sat',
            body: [
              'Bunun için iki satır yeterli: Önce yer var mı diye bak, sonra satılan bileti say.',
            ],
            notes: [
              'Satılan bilet sayısı (sold) koltuk sayısından (capacity) hâlâ az mı?',
              'Yer kalmadıysa alıcının göreceği mesaj.',
              'Satılan bilet sayısını bir artırır.',
            ],
          },
          {
            heading: 'Bütün biletleri sat',
            body: ['Sözleşmeyi yükleyen kişi koltuk sayısını 2 olarak belirlemiş.'],
            tasks: [
              {
                todo: 'Ana ve Ben olarak birer bilet al.',
                why: 'sold artık capacity ile aynı: ikisi de 2.',
              },
              {
                todo: 'Şimdi Cem olarak bilet almayı dene.',
                why: '2, 2’den küçük olmadığı için satış durdu. capacity mühürlü olduğundan artık kimse koltuk da ekleyemez.',
              },
            ],
          },
        ],
        prompt: 'capacity 100 ve şimdiye kadar 100 bilet satıldı. buy() çağrılırsa ne olur?',
        options: [
          '“Sold out” mesajıyla durur',
          '101. bileti satar',
          'Koltuk sayısını artırır',
          'Satılan bilet sayısını sıfırlar',
        ],
        explain: '100, 100’den küçük değildir. Koşul sağlanmadığı için assert çağrıyı durdurur.',
      },
      {
        learn: [
          {
            heading: 'Başlangıç değerini belirle',
            body: [
              'constructor’ın içinde seats değerini capacity alanına yaz. seats dışarıdan geldiği için derleyicinin senden ne isteyeceğini unutma.',
            ],
            explain:
              'constructor’a verilen değerler de, sen disclose() yazana kadar gizli sayılır.',
          },
        ],
        prompt: 'Bu bilgi sealed mı olmalı, değişebilir mi kalmalı?',
        labels: ['sealed olmalı', 'Değişebilir kalmalı'],
        items: [
          'Salondaki koltuk sayısı',
          'Şimdiye kadar satılan bilet sayısı',
          'Oylamanın biteceği gün',
          'O anki en yüksek teklif',
        ],
        explain:
          'İnsanların katılırken güvendiği bilgileri sealed yap. Zamanla değişmesi gerekenleri değişebilir bırak.',
      },
      {
        prompt: 'sealed yazmak, alanı kimin okuyabileceğini değiştirir mi?',
        options: [
          'Hayır. Alan ledger’da durduğu için onu herkes okuyabilir',
          'Evet, artık yalnızca sahibi okuyabilir',
          'Evet, artık kimse okuyamaz',
          'Evet, artık yalnızca üyeler okuyabilir',
        ],
        explain: 'sealed yalnızca yazmayı engeller, bir şeyi gizlemez.',
      },
      {
        learn: [
          {
            heading: 'Satırların sırası neden önemli?',
            body: [
              'Önce yer kalıp kalmadığına bak, sonra bileti say. Önce sayarsan, karşılaştırma yaparken sold çoktan bir artmış olur. 100 koltuklu bir salonda 100. alıcı boş yer varken geri çevrilir.',
              'Kontrolü hiç yazmazsan da kimse geri çevrilmez. capacity tek başına yalnızca bir sayıdır, hiçbir satışı durdurmaz. Onu gerçek bir kurala dönüştüren şey assert satırıdır.',
            ],
          },
        ],
        prompt: 'buy için iki satır yaz: Yer kalmadıysa durdur, kaldıysa sold’u bir artır',
        explain:
          'Önce kontrol gelmeli. Satırların yerini değiştirirsen son koltuğu hiçbir zaman satamazsın.',
      },
    ],
  },
  116: {
    title: 'Bölmeden bölme yap',
    summary:
      'Compact’te bölme yoktur. Hesabı cihaz yapar, devre de sonucun doğru olup olmadığını kontrol eder.',
    steps: [
      {
        learn: [
          {
            heading: 'Bölme yapamıyorsan hesabı nasıl bölüşürsün?',
            body: [
              'Üç arkadaş hesabı bölüşüyor, bir dükkân %2,5 komisyon alıyor, ödül beş kazanana dağıtılıyor… Sözleşmelerde sürekli bölme yapmak gerekir ama Compact’te bölme yoktur.',
              'Bunun sebebi kanıtlardır. Bir devrede toplamayı ve çarpmayı kanıtlamak kolaydır, tam sayılarla bölmeyi kanıtlamak ise kolay değildir.',
              'Buradaki çözüm başka yerlerde de işine yarayacak: Bazı işleri yapmak zor ama sonucunu kontrol etmek kolaydır. O zaman işi cihaza yaptırır, sonucu devrede kontrol edersin.',
            ],
          },
        ],
        heading: 'Compact’te bölme işareti yok',
        body: [
          'Compact’te toplama, çıkarma ve çarpma yapabilirsin ama bölme yoktur. Ondalık sayılar da yoktur.',
          'Bu yüzden bölmeyi, kullanıcının cihazındaki bir witness yapar. Devre de sonucu geri çarparak doğru olup olmadığını kontrol eder.',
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
            heading: 'Hangi işi kim yapıyor?',
            body: [
              'Cihazın için bölme yapmak kolaydır. Devre için ise sonucu kontrol etmek kolaydır. Bu yüzden işi aralarında paylaşırlar.',
            ],
            notes: [
              'Cihaza sorulan soru: total, people kişiye bölününce ne çıkar?',
              'Cihaz iki sayı döndürür: kişi başına düşen ve artan.',
            ],
          },
          {
            heading: 'Sonucu tersinden kontrol et',
            body: [
              'Bölmenin doğru olup olmadığını çarparak anlarsın: 3 × 5 = 15, artan 2’yi de eklersen 17.',
            ],
            notes: [
              'Cihazdan gelen iki sayıya ayrı ayrı ad verir.',
              'Artan sayı kişi sayısından küçük olmalı, yoksa herkese biraz daha dağıtılabilirdi.',
              'Geri çarpınca baştaki toplamı vermeli.',
            ],
          },
          {
            heading: 'Önce böl, sonra yalan söylet',
            body: ['Cihaz dürüst davranabilir ya da hile yapmayı deneyebilir. İkisini de gör.'],
            tasks: [
              {
                todo: 'Dürüst cihazla 17’yi 5 kişiye böl.',
                why: 'Kişi başına 3 düştü, 2 arttı. Ledger’a yalnızca kişi başına düşen (share) yazıldı.',
              },
              {
                todo: 'Aynı bölmeyi yalancı cihazla yap.',
                why: 'Cihazın getirdiği sayılara bak: Toplamları gerçekten 17 ediyor ama artan sayı fazla büyük. Bu yüzden reddedildi.',
              },
            ],
          },
        ],
        prompt: 'Bölme işini kullanıcının cihazına bırakan kelime hangisi?',
        explain:
          'witness’ın kodu sözleşmede yazmaz. Cevabı kullanıcının cihazındaki uygulama getirir.',
      },
      {
        prompt: '20, 6 kişiye bölünüyor. Hangi cevap iki kontrolden de geçer?',
        options: [
          'Kişi başına 3, artan 2',
          'Kişi başına 2, artan 8',
          'Kişi başına 4, artan 4',
          'Kişi başına 3, artan 0',
        ],
        explain: '3 × 6 + 2 = 20 eder, artan 2 de 6’dan küçüktür. İki koşul da sağlanır.',
      },
      {
        prompt:
          'Bu satırı sildiğini düşün. 17, 5 kişiye bölünürken hangi yanlış cevap kabul edilir?',
        options: [
          'Kişi başına 2, artan 7',
          'Kişi başına 4, artan 2',
          'Kişi başına 3, artan 3',
          'Kişi başına 5, artan 0',
        ],
        explain:
          '2 × 5 + 7 de 17 eder. Bu satır olmazsa hile yapan biri herkese hakkından az verip kalanı kendine ayırabilir.',
      },
      {
        learn: [
          {
            heading: 'Ondalık kullanmadan yüzde yazmak',
            body: [
              'Compact’te 2,5 yazamazsın. Çözüm, daha küçük bir birimle saymaktır. 2,50 lira yerine 250 kuruş demek gibi.',
              'Yüzdeler için de aynısı yapılır: Bütün, 100 yerine 10.000 parçaya bölünür.',
            ],
            art: String.raw`
 %100     10.000 parça
 %10       1.000
 %1          100
 %0,5         50`,
          },
        ],
        prompt: '%2,5’lik bir komisyonu ondalık kullanmadan nasıl yazarsın?',
        options: ['10.000’de 250', '100’de 2,5', '100’de 25', '0,025'],
        explain:
          'Yüzde birin yüzde birine baz puan denir. 10.000 baz puan %100 eder, 250 baz puan da %2,5.',
      },
      {
        learn: [
          {
            heading: 'Her bölmede bir şey kaybolur',
            body: [
              'Tam sayılarla bölme yaparken küsurat atılır. Örneğin 90 bölü 10.000’in sonucu 0 olur. Bu 0’ı sonradan neyle çarparsan çarp yine 0 kalır.',
              'Bu yüzden önce çarp, bölmeyi en sona bırak.',
            ],
            art: String.raw`
 90’ın %10’u

 90 / 10.000      =  «0»   yanlış
 90 * 1.000       =  90.000
      / 10.000    =  «9»   doğru`,
          },
        ],
        prompt: '90’ın %2,5’ini hesaplayacaksın. Önce ne yaparsın?',
        options: [
          'Önce 90’ı 250 ile çarpar, sonra 10.000’e bölerim',
          'Önce 90’ı 10.000’e böler, sonra 250 ile çarparım',
          '90’ı 100’e yuvarlarım',
          'İki sıra da aynı sonucu verir',
        ],
        explain:
          'Tam sayılarda küsurat atıldığı için 90 bölü 10.000 sıfırdır. Önce bölersen elinde hep 0 kalır.',
      },
      {
        learn: [
          {
            heading: 'Artan sayıyı kontrol et',
            body: [
              'Artan sayının (rest) kişi sayısından (people) küçük olduğunu kontrol eden satırı yaz.',
            ],
            explain:
              'Bu satır, kişi sayısının 0 olmasını da engeller, çünkü hiçbir sayı 0’dan küçük olamaz.',
          },
          {
            heading: 'Peki sayılar gerçekten tutuyor mu?',
            body: [
              'rest kontrolü, artan sayının fazla büyük olmasını engelliyor. Ama cihaz “kişi başına 1000, artan 0” da diyebilir ve bu cevap ilk kontrolden geçer.',
              'Bu yüzden ikinci soruyu da sormalısın: Hepsini geri birleştirince baştaki toplamı buluyor muyum? İki kontrol birlikte yazıldığında geriye tek bir doğru cevap kalır.',
            ],
          },
        ],
        prompt: 'each ve rest geri çarpıldığında gerçekten total ediyor mu, kontrol et',
        explain:
          'Bir devrede çarpma yapmak kolaydır. Bu yüzden devre bölme yapamasa da bölmenin sonucunu rahatça kontrol edebilir.',
      },
    ],
  },
  117: {
    title: 'Süre dolmadan',
    summary:
      'Bir şeyin ne zaman başlayıp ne zaman biteceğini, ağın saatine bakarak kontrol edebilirsin.',
    steps: [
      {
        learn: [
          {
            heading: '“Cumaya kadar” demek de bir kuraldır',
            body: [
              'Bilet satışı biter, oylama kapanır, iade 30 gün sonra başlar… Pek çok anlaşma zamana bağlıdır. Tartışma da hep aynı yerden çıkar: Kimin saati geçerli?',
              'Kendi bilgisayarının saati işe yaramaz, çünkü onu istediğin gibi geri alabilirsin. Herkesin aynı saate bakması ve kimsenin o saati tek başına değiştirememesi gerekir.',
              'Ağda böyle bir saat var: Her bloğun üzerinde bir zaman yazar. Bu derste sözleşmenin bu saati nasıl sorduğunu ve herkesin tartıştığı o son saniyede ne olduğunu göreceksin.',
            ],
          },
        ],
        heading: 'Sözleşme kendi kendine harekete geçemez',
        body: [
          'Bir sözleşme, biri onu çağırana kadar hiçbir şey yapmaz. Saat 20:00 olunca kendiliğinden uyanıp gişeyi kapatamaz.',
          'Ama çağrıldığı anda şunu sorabilir: “Saat 20:00’yi geçti mi?” Çünkü her bloğun üzerinde bir saat yazar.',
        ],
        art: String.raw`
 18:00 ------- «20:00» ------- 22:00
                 |
   buy   açık    |   buy   kapalı
   enter kapalı  |   enter açık`,
      },
      {
        learn: [
          {
            heading: 'Bilgisayar için saat bir sayıdır',
            body: [
              'Bilgisayarlar zamanı, 1 Ocak 1970’ten beri geçen saniyeyle ölçer. Bu sayıları karşılaştırmak kolaydır ve sayı her saat diliminde aynıdır.',
            ],
            art: String.raw`
 1 Oca 1970, 00:00               0
 1 Oca 2027, 20:00  «1798833600»
 bir saat sonra     1798837200
                          +3600`,
          },
          {
            heading: 'Sorabileceğin dört soru',
            body: [
              'Saatin kaç olduğunu doğrudan okuyamazsın. Yalnızca verdiğin bir saatten önce mi, sonra mı olduğunu sorabilirsin.',
              'Bu soruların cevabı hep true (evet) ya da false (hayır) olur.',
            ],
            notes: [
              'Saat t’den önce mi?',
              'Saat t’den önce ya da tam t mi?',
              'Saat t’den sonra mı?',
              'Saat tam t ya da t’den sonra mı?',
            ],
          },
          {
            heading: 'Satışı zamanında kapat',
            body: ['Süre dolduğu anda ya da daha sonra gelen herkesi reddeden satırı yaz.'],
            explain:
              '“Süre dolmadı” demekle “süreden önce” demek aynı şeydir. Bu yüzden iki yazım da kabul edilir.',
          },
        ],
        prompt: 'Yalnızca süre dolmadan önce satış yapılsın. Hangi soru uygun?',
        explain:
          'Lt, İngilizce “less than” (küçüktür) kelimelerinin kısaltmasıdır. Yani bloğun saati, son saatten küçük olmalıdır.',
      },
      {
        learn: [
          {
            heading: 'Saati değiştirerek dene',
            body: [
              'clock, çağrının gireceği bloğun saatini gösteriyor. Burada onu istediğin gibi değiştirebilirsin. Gerçek ağda ise saati sen seçemezsin.',
            ],
            tasks: [
              {
                todo: 'Saat 18’deyken bilet al.',
                why: 'Süre henüz dolmamıştı, bu yüzden satış kabul edildi ve sold arttı.',
              },
              {
                todo: 'Saat 20’deyken bilet almayı dene.',
                why: 'Tam 20’de süre dolmuş sayılır, bu yüzden geç kaldın.',
              },
              {
                todo: 'Saat 20’deyken içeri gir.',
                why: 'İki devre birbirini boşluksuz tamamlıyor: Bilet satışının bittiği saniyede içeri giriş başlıyor.',
              },
            ],
          },
        ],
        prompt: 'Saat tam 20:00:00 ve deadline da 20:00. blockTimeLt(deadline) ne döndürür?',
        options: [
          'false',
          'true',
          '20:01’e kadar hiçbir şey döndürmez',
          'Alıcının saatine göre değişir',
        ],
        explain:
          '20:00, 20:00’den küçük değildir, bu yüzden cevap false olur. İnsanlar tam bu saniyeyi deneyecektir, hangi tarafa ait olduğuna sen karar vermelisin.',
      },
      {
        prompt: 'deadline neden sealed olarak tanımlanmış?',
        options: [
          'Satış başladıktan sonra kimse süreyi değiştiremesin diye',
          'Süreyi kimse göremesin diye',
          'Bütün sayılar sealed olmak zorunda olduğu için',
          'Daha az ücret ödemek için',
        ],
        explain:
          'Süreyi herkes okuyabilir ama yalnızca constructor yazabilir. Sonradan değiştirilebilen bir son tarihe kimse güvenemez.',
      },
      {
        prompt: 'Bu iş için bloğun saatini kullanmak doğru mu?',
        labels: ['Evet', 'Hayır'],
        items: [
          'Oylamayı cuma günü öğlen bitirmek',
          'Kazananı, saatin son rakamına göre seçmek',
          'Bir yarışı saniyenin yüzde biri hassasiyetle ölçmek',
          'İadeleri 30 gün sonra başlatmak',
        ],
        explain:
          'Bloğu üreten kişi, bloğun saatini az da olsa oynatabilir. Günler ya da saatler söz konusuysa bu önemsizdir, ama şans oyunlarında ve saniyelik yarışlarda önemlidir.',
      },
      {
        learn: [
          {
            heading: 'Aynı çizginin öbür tarafı',
            body: [
              'buy devresi süre dolana kadar, enter devresi ise süre dolduğu andan itibaren çalışır. İkisi de aynı ana iki ayrı taraftan bakıyor.',
              'Dört sorudan hangisi uygun? “Sonra mı?” diye sorarsan, sürenin dolduğu o saniyede kimse bir şey yapamaz: Satış bitmiştir ama kapı da henüz açılmamıştır. Bu yüzden o saniyeyi de kapsayan soruyu seçmelisin.',
            ],
          },
        ],
        prompt: 'Süre dolduğu andan itibaren insanları içeri al',
        explain:
          'Gte tam o anı da kapsar, buy devresindeki Lt ise kapsamaz. Böylece her saniye iki devreden yalnızca birine ait olur.',
      },
    ],
  },
  118: {
    title: 'Adım adım ilerleyen sözleşme',
    summary: 'Sözleşmeni aşamalara böl ve her işleme yalnızca kendi aşamasında izin ver.',
    steps: [
      {
        learn: [
          {
            heading: 'Doğru işlem, yanlış zaman',
            body: [
              'Zarf açmak serbest, teklif vermek de serbest. Ama biri açılmış bir zarfı gördükten sonra teklif verirse artırma hileli olur. Oysa attığı her adım tek başına kurala uygundu.',
              'Demek ki birçok sözleşmede “kim çağırıyor?” ve “ne gönderiyor?” diye bakmak yetmez. “Şu anda buna izin var mı?” diye de bakmak gerekir.',
              'Oylamalar, oyunlar, satışlar ve emanet işlemleri hep böyle aşamalardan oluşur. Bunu, daha önce gördüğün enum ile ve her devreye tek bir assert ekleyerek kuracaksın.',
            ],
          },
        ],
        heading: 'Açık artırmanın bir sırası var',
        body: [
          'Önce herkes kapalı zarfla teklif verir, sonra zarflar açılır, sonra açık artırma biter. Zarflar açıldıktan sonra hâlâ teklif verilebilseydi bu adil olmazdı.',
          'Bu yüzden sözleşme hangi aşamada olduğunu hatırlar. Her devre de işe başlamadan önce doğru aşamada olup olmadığına bakar.',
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
 DONE         artırma bitti`,
      },
      {
        learn: [
          {
            heading: 'Aşamalara ad ver',
            body: [
              'Aşamaları 0, 1 ve 2 diye de yazabilirdin. Ama bir yıl sonra 1’in ne anlama geldiğini kimse hatırlamaz. Bu yüzden onlara ad veriyoruz.',
            ],
            notes: [
              'Olası bütün aşamaların listesi.',
              'Oluşturduğun türün adı.',
              'Sırayı sen belirlersin. Bu türdeki yeni bir alan, listedeki ilk değerle başlar.',
            ],
          },
          {
            heading: 'Önce aşamayı kontrol et',
            body: [
              'O anki aşama ledger’da yazar. Devre ilk satırında onu olması gereken aşamayla karşılaştırır.',
            ],
            notes: [
              'Sözleşmenin şu anda bulunduğu aşama.',
              'Listeden bir aşama. Önce türün adı, nokta, sonra aşamanın adı yazılır.',
            ],
          },
          {
            heading: 'Zarf açmayı koru',
            body: [
              'Zarflar yalnızca REVEALING (açılış) aşamasında açılabilsin. Bunu kontrol eden satırı yaz.',
            ],
            explain:
              'Başa koyduğun bu tek satır, devrenin tamamını yalnızca bu aşamada kullanılabilir yaptı.',
          },
        ],
        prompt: 'Aşamaları listeleyen kelime hangisi?',
        explain:
          'enum bir ad listesidir. Bu türdeki bir değer, her zaman listedeki adlardan tam olarak biridir.',
      },
      {
        learn: [
          {
            heading: 'Bir açık artırma yönet',
            body: [
              'Artırmayı Ana yönetiyor, Ben ve Cem teklif veriyor. Her teklif, cihazdan çıkmayan bir salt ile mühürleniyor.',
            ],
            tasks: [
              {
                todo: 'Ben olarak 40, Cem olarak 55 teklif et.',
                why: 'Ledger’da iki mühür görünüyor ama tekliflerin kaç olduğu görünmüyor.',
              },
              {
                todo: 'Ben’in teklifini şimdiden açmayı dene.',
                why: 'Henüz açılış aşamasına geçilmediği için sözleşme izin vermedi.',
              },
              {
                todo: 'Ana olarak sonraki aşamaya geç, sonra Ben olarak 40’ı aç.',
                why: 'Şimdilik en yüksek teklif 40 ve Ben önde.',
              },
              {
                todo: 'Cem olarak 55’i aç.',
                why: 'Cem öne geçti. Teklif aşaması kapandığı için kimse Ben’in 40’ını görüp ona göre yeni teklif veremedi.',
              },
            ],
          },
        ],
        prompt: 'Diğerleri hâlâ teklif verirken Ben’in zarfını açmasına neden izin verilmiyor?',
        options: [
          'Teklifini görenler 1 fazlasını verip onu geçebileceği için',
          'Ledger’da yer kalmadığı için',
          'Ben’in salt’ı henüz hazır olmadığı için',
          'Her aşama en az bir saat sürmek zorunda olduğu için',
        ],
        explain:
          'Mühür, teklifin kaç olduğunu gizler. Aşama ise zarfların erken açılmasını önler. Adil bir artırma için ikisi de gerekir.',
      },
      {
        prompt: 'Açık artırmanın adımlarını sıraya koy',
        lines: [
          'Herkes teklifini mühürler',
          'Artırmayı yöneten kişi REVEALING aşamasına geçer',
          'Herkes kendi teklifini açar',
          'Artırmayı yöneten kişi DONE aşamasına geçer',
        ],
        explain: 'next devresi yalnızca ileri gider. Bir önceki aşamaya dönülemez.',
      },
      {
        learn: [
          {
            heading: 'Bir sonraki aşamaya kim geçirebilir?',
            body: [
              'Burada yalnızca artırmayı yöneten kişi (host) geçirebilir. Satırdaki soru işareti kısa bir “eğer” gibidir: Aşama BIDDING ise REVEALING’e, değilse DONE’a geçilir.',
            ],
            notes: [
              'Kilit dersindeki sahip kontrolünün aynısı.',
              '“Eşit değil” demektir.',
              'a doğruysa b, değilse c.',
            ],
          },
        ],
        prompt: 'Artırmayı yöneten Ana, teklifler verildikten sonra ortadan kayboldu. Ne olur?',
        options: [
          'Artırma takılıp kalır. Bunu önlemek için süre dolunca da ilerleyebilmesi gerekir',
          'Ağ, artırmaya yeni bir yönetici seçer',
          'Bir saat sonra kendiliğinden sonraki aşamaya geçer',
          'En yüksek teklif hemen kazanır',
        ],
        explain:
          'Her aşama için “Bunu kim bitirebilir?” diye sor. blockTimeGte ile süre kontrolü eklersen, süre dolunca aşamayı herkes ilerletebilir.',
      },
      {
        learn: [
          {
            heading: 'Arka kapıyı da kapat',
            body: [
              'reveal devresini korudun. Ama bid devresini korumazsan biri bütün zarfların açılmasını bekler, en yüksek teklifi okur ve bir fazlasını verir.',
              'Bu yüzden bid devresinin ilk satırı “hâlâ teklif aşamasında mıyız?” diye sormalı. Onu en başa koy ki ondan önce hiçbir şey hesaplanmasın ve kaydedilmesin.',
            ],
          },
        ],
        prompt: 'Tekliflerin yalnızca teklif aşamasında verilebilmesini sağla',
        explain:
          'Bu satırı tek bir devrede bile unutursan bütün sıra bozulur, çünkü o devre her aşamada çağrılabilir.',
      },
    ],
  },
  119: {
    title: 'Token al ve öde',
    summary:
      'Bir sözleşme token alıp saklayabilir. Ne kadar istediğini söyler, ödemeyi ise cüzdan yapar.',
    steps: [
      {
        learn: [
          {
            heading: 'Bir programa para emanet etmek',
            body: [
              'Birine saklasın diye para verdiğinde o kişiye güvenirsin. Bir sözleşme de aynı işi yapabilir, üstelik kurallarını herkes okuyabilir: Kim para koyabilir, kim alabilir, ne zaman alabilir?',
              'Böylece bahşiş kavanozu, emanet ya da ortak kasa gibi şeyler başında bir kasadar olmadan çalışır. Ama hatanın en pahalıya patladığı yer de burasıdır: Burada unutulan bir kontrolün sonucu yanlış bir sayı değil, kaybolan paradır.',
              'Bu yüzden derste sıraya dikkat et: Kim talep ediyor, kim ödüyor ve para çıkmadan önce neler kontrol ediliyor?',
            ],
          },
        ],
        heading: 'Kuralları kodda yazan bir bahşiş kavanozu',
        body: [
          'Bu kavanoza herkes bahşiş bırakabilir ama içindekini yalnızca sahibi alabilir. Bu kural kodda yazıyor.',
          'Sözleşme, cüzdanından kendi başına para çekemez. Yalnızca ne kadar beklediğini söyler, cüzdanın da ödemeden önce sana sorar.',
        ],
        art: String.raw`
 Ben’in cüzdanı
    |
    |  tip(30)
    v
 [ KAVANOZ  «30» ]
    |
    |  payOut   yalnızca Ana
    v           çağırabilir
 Ana’nın cüzdanı`,
      },
      {
        learn: [
          {
            heading: 'Ödeme talep et',
            body: [
              'Bu satır tek başına token taşımaz, bir koşul koyar: İşlem ancak sözleşmeye bu ödemeyi de içeriyorsa geçerlidir.',
            ],
            notes: [
              '“Sözleşme alıyor” demektir.',
              'Hangi token’ın istendiği. Burada NIGHT.',
              'İstenen tutar. Unshielded ödemeler herkese açık olduğu için tutar da görünür.',
            ],
          },
          {
            heading: 'NIGHT’ı STAR ile say',
            body: [
              'Compact’te ondalık sayı olmadığı için NIGHT, STAR denen en küçük birimiyle sayılır. Lirayı kuruşla saymak gibi.',
            ],
            art: String.raw`
 1 NIGHT     «1.000.000» STAR
 0,5 NIGHT     500.000 STAR
 30 STAR       0,00003 NIGHT`,
          },
          {
            heading: 'Bahşişi alan satırı yaz',
            body: ['amount kadar NIGHT talep et.'],
            explain:
              'amount dışarıdan geldiği için gizli sayılır. disclose() yazmazsan derleyici kabul etmez.',
          },
        ],
        prompt: 'Sözleşme ödeme almak istiyor. Hangi fonksiyonu kullanır?',
        explain:
          'Adlar hep sözleşmenin gözünden yazılmıştır: receive sözleşmenin aldığı, send sözleşmenin gönderdiği anlamına gelir.',
      },
      {
        learn: [
          {
            heading: 'Kavanozda yeterince var mı?',
            body: [
              'Sözleşme kendi bakiyesini kontrol edebilir. Gte, süre dersindeki gibi “büyük ya da eşit” demektir.',
            ],
            notes: [
              'Sözleşmenin bakiyesi en az bu kadar mı?',
              'Sözleşme ödeme yapar.',
              'right, alıcının bir kullanıcı olduğunu söyler. Alıcı başka bir sözleşme olsaydı left yazardın.',
            ],
          },
          {
            heading: 'Kavanozu doldur ve boşalt',
            body: [
              'Bu sözleşmeyi Ana yükledi. Burada gerçek token kullanılmıyor, ağın yapacağı hesabı laboratuvar taklit ediyor.',
            ],
            tasks: [
              { todo: 'Ben olarak 30 bahşiş bırak.', why: 'Kavanozun bakiyesi 30 oldu.' },
              {
                todo: 'Ben olarak kavanozdan para almayı dene.',
                why: 'Bahşişi Ben bıraktı ama kavanozun sahibi Ana. Bu yüzden Ben para alamaz.',
              },
              {
                todo: 'Ana olarak 50 almayı dene.',
                why: 'Kavanozda 50 olmadığı için çağrı reddedildi ve ağa hiçbir şey gönderilmedi.',
              },
              {
                todo: 'Bu kez Ana olarak 30 al.',
                why: 'Ödeme yapıldı ve kavanozun bakiyesi yeniden 0 oldu.',
              },
            ],
          },
        ],
        prompt: 'Kavanozda 30 var ama Ana 50 almak istiyor. Doğrusu ne olur?',
        options: [
          'Sözleşme bunu ödeme yapmadan önce fark edip durur',
          'Ana 30 alır',
          'Ağ, eksik kalan 20’yi borç verir',
          'Bakiye -20’ye düşer',
        ],
        explain:
          'Önce bakiyeyi kontrol et, sonra gönder. Böylece Ana hatayı kendi cihazında, anlaşılır bir mesajla görür.',
      },
      {
        prompt: 'Bu işi sözleşme mi yapar, cüzdan mı?',
        labels: ['Sözleşme', 'Cüzdan'],
        items: [
          'Ne kadar ödeneceğini söyler',
          'Ödemede kullanılacak coin’leri seçer',
          'Parayı kimin alabileceğini kontrol eder',
          'Senden onay ister',
        ],
        explain:
          'Uygulaman yalnızca tip(30) devresini çağırır. Cüzdanında hangi coin’lerin olduğunu bilmesi gerekmez.',
      },
      {
        prompt:
          'Kavanoz Preprod’da sorunsuz çalışıyor. Aynı kavanoz bugün Mainnet’te neden bahşiş alamayabilir?',
        options: [
          'Mainnet’te NIGHT’ın çoğu hâlâ Cardano’da tutulduğu için cüzdanda ödenecek NIGHT olmayabilir',
          'Mainnet’te sözleşme çalıştırılamadığı için',
          'Mainnet’te bahşiş yasak olduğu için',
          'Mainnet’in derleyicisi farklı olduğu için',
        ],
        explain:
          'Aralık 2026 itibarıyla Midnight dokümanları bu konuda uyarıyor. Cardano’daki NIGHT, ücretler için DUST üretir ama bir sözleşmeye ödenemez. Yayına almadan önce son durumu yeniden kontrol et.',
      },
      {
        learn: [
          {
            heading: 'Para çıkmadan önceki son kontrol',
            body: [
              'İlk satır, çağıranın Ana olduğundan emin oldu. Ama kavanozun sahibi bile içindekinden fazlasını alamaz.',
              'Bu satırı yazmazsan ödemeyi sonradan ağ reddeder ve boşuna kanıt hazırlanmış olur. Yazarsan devre daha Ana’nın cihazındayken durur ve nedenini söyler.',
            ],
          },
        ],
        prompt: 'Ödeme yapmadan önce kavanozda yeterince para olduğunu kontrol et',
        explain:
          'Önce sahibini, sonra bakiyeyi kontrol et, en son ödemeyi yap. Para gönderen her devre bu üç adımı izlemeli.',
      },
    ],
  },
  120: {
    title: 'Hazır parçalarla kur',
    summary: 'Sık kullandığın bir kontrolü modüle koyar, her sözleşmede yeniden kullanırsın.',
    steps: [
      {
        learn: [
          {
            heading: 'Neden kopyalamak yerine yeniden kullanmalı?',
            body: [
              'Sahip kontrolünü şimdiye kadar birkaç sözleşmede yazdın. Diyelim ki içinde bir hata buldun. Kaç dosyada düzeltmen gerekir? Hepsini bulabilir misin?',
              'Gerçek projelerde bu sorun çok daha büyüktür. Bu yüzden herkesin ihtiyaç duyduğu parçalar tek bir yerde yazılır, çok iyi test edilir ve her yerde o parça kullanılır.',
              'Compact’te böyle bir parçaya modül denir. Dersin sonunda bir devreyi korumak için tek bir satır yazman yetecek.',
            ],
          },
        ],
        heading: 'Aynı kodu iki kez yazma',
        body: [
          'Kilit, token, bahşiş kavanozu… Hepsinde “çağıran kişi sahibi mi?” kontrolü vardı. Bu kodu her seferinde kopyalarsan er ya da geç birinde hata yaparsın.',
          'Modül, kod için bir kutu gibidir. Kontrolü bir kez yazar, iyice test eder ve her sözleşmede aynısını kullanırsın.',
        ],
        art: String.raw`
        +-----------+
        |  «Ownable»  |
        +-----------+
         |    |    |
         v    v    v
       ilan dükkân kavanoz`,
      },
      {
        learn: [
          {
            heading: 'Kutunun içinde ne var?',
            body: [
              'Bir modülün içinde, küçük bir sözleşme gibi alanlar, witness’lar ve devreler bulunabilir. Dışarıdan yalnızca başında export yazanlar kullanılabilir.',
            ],
            notes: [
              'Modülün, yani kutunun adı.',
              'Bu alan modülün dışından da görülebilir.',
              'Modülün içinde kalır ama cevabını yine senin uygulaman verir.',
            ],
          },
          {
            heading: 'Modülün sunduğu iki devre',
            body: [
              'claim, onu çağıran kişiyi sahip yapar. assertOwner ise sahibi olmayan herkesi durdurur.',
            ],
            notes: [
              'Çağıran kişinin anahtarının hash’ini kaydeder.',
              'Çağıranın hash’ini kayıtlı olanla karşılaştırır, uyuşmazsa durdurur.',
            ],
          },
        ],
        prompt: 'Modülü başlatan kelime hangisi?',
        explain: 'Süslü parantezlerin arasındaki her şey Ownable modülünün parçasıdır.',
      },
      {
        learn: [
          {
            heading: 'Modülü sözleşmende kullan',
            body: [
              'import, modülün dışarıya açtığı adları sözleşmende kullanılabilir yapar. Başlarına eklenen önek (prefix), hangi modülden geldiklerini gösterir.',
              'Modül ayrı bir dosyada da durabilir, örneğin Ownable.compact. O zaman import’tan sonra dosyanın adını tırnak içinde yazarsın.',
            ],
            notes: [
              'Modüldeki owner, burada Ownable_owner adını alır.',
              'Bu alanı uygulamanın da okuyabilmesini sağlar.',
            ],
          },
          {
            heading: 'Modülü içe aktar',
            body: ['Ownable modülünü, adların başına Ownable_ gelecek şekilde içe aktar.'],
            explain:
              'Bundan sonra devreleri Ownable_claim() ve Ownable_assertOwner() diye çağırırsın.',
          },
        ],
        prompt: 'Modülden gelen adların başına Ownable_ ekleyen kelime hangisi?',
        explain:
          'İki ayrı modülde owner adında birer alan olabilir. Önek sayesinde bunlar birbirine karışmaz.',
      },
      {
        learn: [
          {
            heading: 'Tek satırla koruma',
            body: ['Bu sözleşme bir ilan panosu. Herkes okuyabilir ama yalnızca sahibi yazabilir.'],
            tasks: [
              {
                todo: 'Ana olarak panoya bir ilan yaz.',
                why: 'Kabul edildi, çünkü sözleşmeyi Ana yükledi. constructor da o sırada Ownable_claim() çağırıp Ana’yı sahip yaptı.',
              },
              {
                todo: 'Ben olarak yazmayı dene.',
                why: 'Ben sahibi olmadığı için durduruldu. Gördüğün hata mesajı da modülün içinden geliyor.',
              },
            ],
          },
        ],
        prompt: 'Ownable_claim() nerede çağrılmalı?',
        options: [
          'constructor’da. Böylece yalnızca sözleşmeyi yükleyen kişi sahip olur',
          'Dışa açık bir devrede. Böylece herkes çağırabilir',
          'Hiçbir yerde, kendiliğinden çalışır',
          'Uygulamanın TypeScript kodunda',
        ],
        explain:
          'Ownable_claim() herkese açık bir devre olsaydı, sıradaki ziyaretçi onu çağırıp panonun yeni sahibi olurdu.',
      },
      {
        prompt: 'İnternette işine yarayan hazır bir modül buldun. İlk olarak ne yaparsın?',
        options: [
          'Kodu okur, güvenlik incelemesinden geçip geçmediğine bakarım',
          'Başkaları da kullandığına göre hemen kullanırım',
          'Adını değiştiririm',
          'Yarısını kopyalarım',
        ],
        explain:
          'Kullandığın modüldeki her hata artık senin sözleşmenin de hatasıdır. Örneğin OpenZeppelin’in Compact modülleri var ama Midnight dokümanları bu kütüphanenin henüz güvenlik denetiminden geçmediğini belirtiyor.',
      },
      {
        learn: [
          {
            heading: 'Hazırladığın parçayı kullan',
            body: [
              'Şu anda post devresini herkes çağırıp ilanı değiştirebilir. Sahip kontrolünü yeniden yazman gerekmiyor, çünkü modülde assertOwner adıyla hazır duruyor.',
              'Önek yüzünden onu Ownable_assertOwner() diye çağırırsın. Parantezin içi boş kalır, çünkü gizli anahtarı cihazdan kendisi ister.',
            ],
          },
        ],
        prompt: 'Panoya yalnızca sahibi yazabilsin',
        explain:
          'Kontrolü değişiklikten önceye koyduk. Sonraya koysan da çalışırdı, çünkü kontrol başarısız olunca bütün çağrı iptal olur. Ama başta durunca kodu okuyan herkes onu hemen görür.',
      },
    ],
  },
  121: {
    title: 'Başkası bozmadan önce sen boz',
    summary:
      'Bir kod derleniyor diye güvenli sayılmaz. Bu derste bir kupona önce saldıracak, sonra açıklarını kapatacaksın.',
    steps: [
      {
        learn: [
          {
            heading: 'Hatayı önce kim bulacak?',
            body: [
              'Sözleşmen derleniyor ve bütün örnekler çalışıyor. Peki bitti mi? Aslında yalnızca onu senin düşündüğün gibi kullananlar için çalıştığını göstermiş oldun.',
              'Başkaları onu farklı kullanacak. Sözleşme gece gündüz herkese açıktır, kodu okunabilir ve çoğu zaman işin içinde kazanılacak bir şey vardır. Hata eninde sonunda bulunur, mesele kimin bulacağıdır.',
              'Bu yüzden son Compact dersinde saldıran sen olacaksın. İlk bakışta gayet makul görünen bir kuponu kıracak, sonra onaracak ve burada kullandığın soruları kendi sözleşmelerine de soracaksın.',
            ],
          },
        ],
        heading: 'Hırsız gibi düşün',
        body: [
          'Derleyici yazım hatalarını ve unutulan disclose() çağrılarını yakalar. Ama senin aslında ne yapmak istediğini bilemez.',
          'Bu yüzden bir hırsızın soracağı soruları sen sor: Bunu kim çağırabilir? Kaç kez çağırabilir? Hangi değerleri verebilir? Ledger’a bakıp neyi anlayabilir?',
        ],
        art: String.raw`
 derleniyor          [x]
 istediğimi yapıyor  «[?]»

   kim çağırabilir?  herkes mi?
   kaç kez?          sınırsız mı?
   hangi değerle?    0? 9999?
   ne görünüyor?     tahmin mi?`,
      },
      {
        learn: [
          {
            heading: 'İlk bakışta güvenli görünüyor',
            body: [
              'Bu, gizli kodu olan bir kupon. Ledger’da kodun kendisi değil, yalnızca hash’i duruyor. Sence bunda ne sorun olabilir?',
            ],
            notes: [
              'Ledger’da durduğu için herkes görüp kopyalayabilir.',
              'Bu hash’i isteyen herkes kendi cihazında hesaplayabilir.',
              'Kullanım sayısını tutuyor. Peki bu sayıya bakan bir satır var mı?',
            ],
          },
          {
            heading: 'Kuponun kodunu kır',
            body: [
              'Kodu bilmiyorsun, yalnızca 1 ile 9 arasında bir sayı olduğunu biliyorsun. hashCode’u istediğin kadar çalıştırabilirsin: Ücretsizdir ve kimse görmez.',
            ],
            tasks: [
              {
                todo: '1’den başlayarak sayıları dene ve hash’i ledger’dakiyle aynı olanı bul.',
                why: 'Buldun! Kodu sana ledger’daki hash ele verdi.',
              },
              {
                todo: 'Bulduğun kodla kuponu kullan.',
                why: 'Kupon kabul edildi. Oysa kodu sana kimse söylememişti.',
              },
            ],
          },
        ],
        prompt: 'Kod 1 ile 9 arasında bir sayı ve hash’i herkese açık. Bu kupon ne kadar güvenli?',
        options: [
          'Hiç güvenli değil. Dokuz sayının da hash’ini alıp karşılaştırmak yeter',
          'Güvenli, çünkü hash geri çevrilemez',
          'Hash yeterince uzunsa güvenli',
          'Biri redeem devresini çağırana kadar güvenli',
        ],
        explain:
          'Hash’i geri çevirmene gerek yok, olası bütün değerleri denemen yeterli. Yaş, oy, tarih ve PIN gibi az seçeneği olan her şey bu yolla bulunabilir.',
      },
      {
        prompt: 'Bu kodla aynı kupon kaç kez kullanılabilir?',
        options: [
          'Sınırsız. used sayılıyor ama hiçbir satır ona bakmıyor',
          'Bir kez',
          'Kişi başı bir kez',
          'Dokuz kez',
        ],
        explain:
          'Saymak tek başına koruma sağlamaz. Her işlem için kendine sor: “Bu ikinci kez yapılırsa ne olur?”',
      },
      {
        learn: [
          {
            heading: 'Kodu salt ile mühürle',
            body: [
              'Onarılan kupon, uzun ve rastgele bir sayıyla (salt) mühürleniyor. Kuponu kime verdiysen salt’ı da yalnızca ona verdin.',
              'Artık tahmin eden kişinin hem kodu hem salt’ı bilmesi gerekiyor. Olası salt sayısı o kadar fazla ki hepsini denemek imkânsız.',
            ],
            notes: [
              'Salt kullanan bir hash. Değer gizlemek için tasarlanmıştır.',
              'Rastgele 32 bayt. Hiçbir zaman sabit bir metin olmamalı.',
            ],
          },
          {
            heading: 'Onarılan kuponu kırmayı dene',
            body: [
              'Kod hâlâ 7 ve bunu artık biliyorsun. Ama salt yalnızca kuponun sahibi Ana’da var.',
            ],
            tasks: [
              {
                todo: 'Ben olarak, 7 koduyla kuponu kullanmayı dene.',
                why: 'Kod doğruydu ama Ben salt’ı bilmediği için reddedildi. Kodu tahmin etmek artık tek başına işe yaramıyor.',
              },
              {
                todo: 'Kuponu Ana olarak kullan.',
                why: 'Kuponun gerçek sahibinde hem kod hem salt var. Bu yüzden kabul edildi.',
              },
              {
                todo: 'Kuponu Ana olarak bir kez daha kullanmayı dene.',
                why: 'İkinci kullanım reddedildi. Böylece ikinci açık da kapanmış oldu.',
              },
            ],
          },
          {
            heading: 'Geriye bir açık kaldı',
            body: [
              'Salt sayesinde artık kimse kodu tahmin edemiyor. Ama kuponun gerçek sahibi onu istediği kadar kullanabilir, çünkü ikinci kullanımı durduran bir şey yok.',
              'Son satır, redeemed değerini zaten true yapıyor. Eksik olan, bu değere bakan bir satır: Kupon kullanıldıysa çağrıyı en başta durdurmalı. Bir değerin başına koyduğun ! işareti “değil” demektir.',
            ],
          },
        ],
        prompt: 'Kuponun yalnızca bir kez kullanılabilmesini sağla',
        explain:
          'Başta “kullanılmış mı?” diye bakıyoruz, sonda “kullanıldı” diye işaretliyoruz. İkisinden biri eksik olursa koruma çalışmaz.',
      },
      {
        learn: [
          {
            heading: 'Cihazdan gelene kontrol etmeden inanma',
            body: [
              'Dışarıdan gelen her değer uydurulmuş olabilir: devreye verilen değerler, witness cevapları ve ownPublicKey(). Bir assert kontrol edene kadar hepsi yalnızca birer iddiadır.',
            ],
            art: String.raw`
 dışarıdan gelen   güvenilir mi?
 code, amount      hayır
 secretKey()       hayır
 ownPublicKey()    hayır

 «assert» geçerse    evet`,
          },
        ],
        prompt:
          'Bir sözleşme, çağıranın kim olduğunu ownPublicKey() ile kontrol ediyor. Buradaki sorun nedir?',
        options: [
          'Cevabı çağıranın kendi cihazı veriyor ve cihaz yalan söyleyebilir',
          'Sorun yok, doğrusu budur',
          'Çok yavaş çalışır',
          'Yalnızca Mainnet’te çalışır',
        ],
        explain:
          'ownPublicKey() de bir witness sayılır, cevabına güvenemezsin. Bunun yerine, kilit dersindeki gibi çağırandan gizli anahtarı bildiğini kanıtlamasını iste.',
      },
      {
        prompt: 'Bu hatayı derleyici mi yakalar, senin mi bulman gerekir?',
        labels: ['Derleyici yakalar', 'Sen bulmalısın'],
        items: [
          'Gizli bir değerde disclose() unutulmuş',
          'Yalnızca sahibinin kullanması gereken devreyi herkes çağırabiliyor',
          'Her seferinde aynı salt kullanılıyor',
          'Sayı olması gereken yere metin yazılmış',
          'Aynı kupon iki kez kullanılabiliyor',
        ],
        explain:
          'Bu yüzden sözleşmeni yanlış kişiyle, yanlış değerlerle ve ikinci denemelerle test et. Gerçek para kullanılmadan önce de kodu başka birine okut.',
      },
    ],
  },
};
