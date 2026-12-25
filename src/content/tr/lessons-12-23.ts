import type { LessonText } from '../translate';

export const lessons12to23: Record<number, LessonText> = {
  12: {
    title: 'Bir kanıt neyi gösterir',
    summary: 'Doğrulayan, iddianın doğru olduğunu öğrenir. Nedenini değil.',
    steps: [
      {
        heading: 'İddia ve tanık',
        body: [
          'İddia (statement) herkese açıktır. Tanık (witness), onu doğru yapan gizli girdidir.',
          'Doğrulayan kanıtı denetler, tanığı hiç görmez.',
        ],
        art: String.raw`
 GİZLİ              HERKESE AÇIK
 tanık              iddia
 ##########       "üyedir"
      |                |
      +---> KANIT ---->+
                       v
                  «doğrulandı»`,
      },
      {
        learn: [
          {
            heading: 'Bir iddia, bir sır',
            body: [
              'İddia: “Ana’nın bakiyesi n’den büyük.” Arkasındaki sır Ana’nın cihazında kalır.',
            ],
            tasks: [
              { todo: 'n = 20 ile sor.', why: 'İddiadan eminsin ve bakiyeyi hâlâ bilmiyorsun.' },
            ],
          },
        ],
        prompt: 'Atölye örneğinde tanık hangisi?',
        options: [
          'Gizli belge ve içindeki alanlar',
          'Etkinliğin adı',
          'Onaylı kurumların listesi',
          'Doğrulayanın cevabı',
        ],
        explain: 'Kuralın kullandığı gizli girdiler.',
      },
      {
        heading: 'İki kapılı oda',
        body: [
          'Kilitli bir kapı iki yolu birleştiriyor. Anahtarı olan, hangi çıkışı söylersen oradan çıkabilir.',
          'Anahtarı olmayan tahmin etmek zorunda. Üst üste on doğru tahmin: 1.024’te 1.',
        ],
        art: String.raw`
        +-----[«kilit»]----+
        |                |
        | A            B |
        |                |
        +------+  +------+
               |  |
              giriş`,
      },
      {
        learn: [
          {
            heading: 'Mağarada dur',
            body: [
              'İçeride iki yolu birbirine bağlayan şifreli bir kapı var. Sen bir taraftan girersin, hangi taraftan çıkacağını ben söylerim.',
            ],
            tasks: [
              {
                todo: 'Şifreyi biliyorsun. Beş tur geç.',
                why: 'Bir blöfçü buraya 32 denemede 1 gelirdi. Üstelik şifreyi hiç söylemedin.',
              },
              {
                todo: 'Şimdi yakalanana kadar blöf yap.',
                why: 'Şans bir iki tur yardım eder. Her turda iş zorlaşır.',
              },
            ],
          },
        ],
        prompt: 'Hangi özellik?',
        labels: ['Tamlık', 'Sağlamlık', 'Sıfır bilgi'],
        items: [
          'Dürüst bir kanıtlayıcı seni ikna edebilir',
          'Yanlış bir iddia neredeyse hiç geçmez',
          'Tanık hakkında fazladan bir şey öğrenmezsin',
        ],
        explain: 'İngilizceleri: completeness, soundness, zero knowledge.',
      },
      {
        prompt: 'Uygun olmayan biri geçerli bir kanıtla girdi. Neye bakarsın?',
        options: [
          'Sağlamlığa ve kuralda eksik koşul olup olmadığına',
          'Yalnızca kanıtın dosya boyutuna',
          'Yaka kartının rengine',
          'Tanığın yayınlanıp yayınlanmadığına',
        ],
        explain: 'Sağlam bir sistem, kötü yazılmış bir kuralı da sadakatle kanıtlar.',
      },
    ],
  },
  13: {
    title: 'Kanıt sistemi seçmek',
    summary: 'Boyutu, üretme ve denetleme süresini, kurulumu gerçek cihazlarda karşılaştır.',
    steps: [
      {
        heading: 'Tek bir kazanan yok',
        body: [
          'Her aile bir şeyden ödün verir. Önemli olan, senin devrenin kullanıcılarının cihazında nasıl çalıştığı.',
        ],
        art: String.raw`
              kurulum       kanıt
 Groth16      devre başına  kısa
 PLONK        yeniden kull. kısa
 Bulletproofs yok           derli
 STARK        yok           büyük`,
      },
      {
        learn: [
          {
            heading: 'Setup nedir?',
            body: [
              'Bazı kanıt sistemleri ilk kanıttan önce ortak sayılar ister. Bunlar bir törende üretilir ve arkasındaki sırrı bilen biri sahte kanıt yapabilirdi.',
            ],
            notes: [
              'Böyle bir tören ister. Groth16’ya her devre için ayrı gerekir, PLONK birini birçok devrede kullanabilir.',
              'Gizli tören olmadan çalışır. STARK ve Bulletproofs böyledir.',
            ],
          },
        ],
        prompt: 'Ne tür kurulum?',
        labels: ['Şeffaf', 'Yapılandırılmış'],
        items: ['Groth16', 'STARK ailesi', 'İlk PLONK', 'Bulletproofs'],
        explain:
          'Groth16 her devre için ayrı kurulum ister. İlk PLONK kurulumunu yeniden kullanabilir.',
      },
      {
        prompt:
          'Kanıt üretmek dizüstünde iki saniye sürüyor, ama telefonun belleği yetmiyor. Neye bakarsın?',
        options: [
          'Kanıtlayıcının en yüksek bellek kullanımına ve üretme süresine',
          'Doğrulayanın hızına',
          'Logoya',
          'Blok gezginine',
        ],
        explain: 'Kullanıcı kanıtı üretemiyorsa hızlı doğrulama işe yaramaz.',
      },
      {
        prompt: 'Bir kurulum yeniden kullanılabiliyor. Bu, güven gerektirmediği anlamına mı gelir?',
        options: [
          'Hayır. Hâlâ kurulum törenine bağlı olabilir',
          'Evet, yeniden kullanım güveni kaldırır',
          'Evet, kanıtlar kısaysa',
          'Yalnızca STARK’larda',
        ],
        explain: 'En az bir katılımcının kendi sırrını yok etmiş olması gerekir.',
        art: String.raw`
 tören

 (1) sır   saklandı
 (2) sır   saklandı
 (3) sır   «yok edildi»
 (4) sır   saklandı

 bir dürüst kişi yeter`,
      },
    ],
  },
  14: {
    title: 'Herkes yine de ne öğrenebilir',
    summary: 'Kanıt tanığı gizler. Etrafındaki ipuçları senin işin.',
    steps: [
      {
        heading: 'Burada gizli, orada açık',
        body: [
          'Kanıt belgeni gizleyebilir. Ama saat, adres, ücret ya da bir teşekkür gönderisi seni gösterebilir.',
        ],
        art: String.raw`
 zincirde     üye: ########
 saat         14:02:11
 web sitesi   "«teşekkürler @sam!»"
              14:02’de atıldı
 ----------------------------
 kanıt kusursuzdu`,
      },
      {
        learn: [
          {
            heading: 'Gizli ama okunabilir',
            body: ['Bu oylama kimin ne seçtiğini hiç yazmaz. Oy verirken ledger’a bak.'],
            tasks: [
              {
                todo: 'Ana olarak evet oyu ver.',
                why: 'Tam bu anda bir sayaç oynadı. İzleyen herkes Ana’nın oyunu biliyor.',
              },
              {
                todo: 'Ben olarak hayır oyu ver.',
                why: 'Aynı sızıntı. Kanıt sağlamdı, tasarım değildi.',
              },
            ],
          },
        ],
        prompt: 'Gizli bir tasarım için üç sütun',
        labels: ['Doğrulayana gerekli', 'Herkes görür', 'Kullanıcıda kalır'],
        items: ['Üyelik kanıtı', 'İşlemin zaman damgası', 'Belgenin kendisi', 'Atölye kapasitesi'],
        explain: 'Verinin nerede duracağını seçmeden önce bunu yap.',
      },
      {
        prompt: 'Kayıt gizli, ama bir analiz aracı kullanıcı kimliklerini tutuyor. Ne yaparsın?',
        options: [
          'Aracın ne topladığını ve nereye gönderdiğini gözden geçirirsin',
          'Hiçbir şey, kanıt bunu kapsıyor',
          'Kanıtı büyütürsün',
          'Blokzinciri kapatırsın',
        ],
        explain: 'Kanıt, diğer veri akışları hakkında bir şey söylemez.',
      },
      {
        learn: [
          {
            heading: 'Yan yana iki liste',
            body: [
              'Zararsız bir liste ile başka bir zararsız liste, birlikte bir sırrı söyleyebilir.',
            ],
            art: String.raw`
 zincir              kapı kamerası
 18:02  ########     18:02  «Sam»
 18:07  ########     18:07  «Mia»
 18:31  ########     18:31  «Joe»`,
          },
        ],
        prompt: 'Zaman damgası gizliliğe neden zarar verebilir?',
        options: [
          'İnsanların başka yerde gördükleriyle eşleştirilebilir',
          'Gizli anahtarı açığa çıkarır',
          'Kanıtı bozar',
          'Veremez',
        ],
        explain: 'Zararsız iki bilgi birleşip bir isme dönüşebilir.',
      },
    ],
  },
  15: {
    title: 'Kanıtı uygulamaya uydur',
    summary: 'Yanlış veriyle yapılan doğru hesap yine yanlıştır.',
    steps: [
      {
        heading: 'Eksik girdi, sağlam kanıt',
        body: [
          'Kanıt, bir denetim toplamının doğru hesaplandığını gösterebilir. Önceden dışarıda bırakılan bir kaydı fark edemez.',
        ],
        art: String.raw`
 verilen            gerçek
  120                120
   80                 80
                    «450» eksik
 -----              -----
  200  kanıt: OK     650`,
      },
      {
        learn: [
          {
            heading: 'Kanıtın göremediği',
            body: [
              'Kanıt, hesabın doğru yapıldığını gösterir. İçine giren sayının gerçek olup olmadığını bilmez.',
            ],
            art: String.raw`
 gerçek yaş   15
 yazılan      «25»
      |
      v
 25 >= 18  ?  evet
      |
      v
 kanıt        «geçerli»

 peki 25’i kim onayladı?`,
          },
        ],
        prompt: 'Kanıt bunu kapsar mı?',
        labels: ['Kanıt gösterebilir', 'Başka delil gerek'],
        items: [
          'Toplam doğru hesaplandı',
          'Hiçbir kayıt dışarıda kalmadı',
          'Oy, oy hakkı olan birinden geldi',
          'Kimse oy vermeye zorlanmadı',
        ],
        explain: 'Kanıta neyin verildiğini hep sor.',
      },
      {
        learn: [
          {
            heading: 'Hakkı var, ama kaç kez?',
            body: [
              'Ben listede ve bunu kanıtlayabilir. Tek başına bu, Ben’in yeniden gelmesini engellemez.',
            ],
            tasks: [
              { todo: 'Ben olarak gir.', why: 'Kanıtlandı, isim görünmedi.' },
              {
                todo: 'Ben olarak bir daha gir.',
                why: 'Bunu ikinci bir kural yaptı: her üye bir kez. Üyelik kanıtı bunu kapsamıyordu.',
              },
            ],
          },
        ],
        prompt: 'Seçmenler oy hakkını kanıtlayabiliyor. Oylama için başka ne gerekir?',
        options: [
          'Birinin iki kez oy vermesini önleyecek bir yol',
          'Herkese açık isimler',
          'Daha büyük bir kanıt',
          'Bir token fiyatı',
        ],
        explain: 'Oy hakkı ile kişi başına tek oy farklı kurallardır.',
      },
      {
        prompt: 'Bir işlem grubunun doğruluğu kanıtlandı. Verisi de gizli mi?',
        options: [
          'Şart değil. Bunlar ayrı özellikler',
          'Evet, her zaman',
          'Evet, hızlıysa',
          'Yalnızca cumaları',
        ],
        explain: 'Doğru çalışma ve gizlilik farklı tasarım kararlarından gelir.',
      },
    ],
  },
  16: {
    title: 'Çalışan sistemler ne öğretiyor',
    summary: 'Gerçek projeler kanıtları gizlilik, kimlik, ölçek ve geçmiş için kullanıyor.',
    steps: [
      {
        heading: 'Aynı araç, farklı işler',
        body: ['Bu sistemlerin hepsi kanıt kullanıyor. Neyi kanıtladıkları farklı.'],
        art: String.raw`
 Zcash        gizli ödemeler
 Privado ID   kimlik belgeleri
 ZKsync       ölçekleme
 Starknet     ölçekleme
 Mina         özyinelemeli kanıt`,
      },
      {
        learn: [
          {
            heading: 'Her biri tek satırda beş proje',
            body: [
              'Ayrıntılarını bilmen gerekmez. Her birinin kanıtı ne için kullandığını aklında tut.',
            ],
            notes: [
              'Göndereni, alanı ve tutarı gizli kalabilen ödemeler.',
              'Belgeyi göstermeden, hakkındaki bir şeyin doğru olduğunu göstermek.',
              'Yer kazanmak için birçok işlemi tek kanıta sığdırmak.',
              'Bir önceki kanıtı da içeren kanıt, o da öncekini. Zincir küçük kalır.',
            ],
          },
        ],
        prompt: 'Burada neyle anılıyor?',
        labels: ['Ödeme', 'Kimlik', 'Ölçek', 'Özyineleme'],
        items: ['Zcash', 'Privado ID', 'Starknet', 'Mina'],
        explain: 'Örneği moda kelimeyle değil, yaptığı işle eşleştir.',
      },
      {
        prompt: 'Büyük bir işlem grubunu ucuza doğrulamak istiyorsun. En yakın örnek?',
        options: ['ZKsync veya Starknet', 'Privado ID', 'Tornado Cash', 'Kâğıt fiş'],
        explain: 'Geçerlilik kanıtları, bir grubun tamamını tek seferde denetletir.',
      },
      {
        prompt: 'Küçük bir kanıt bütün geçmişi kapsıyor. Verinin tamamı elinde mi?',
        options: [
          'Hayır. Neye bağlandığını ve verinin nereden alınacağını sor',
          'Evet, kanıtın içinde',
          'Evet, kanıtlar her şeyi saklar',
          'Yalnızca özyinelemeliyse',
        ],
        explain: 'Geçmişi kanıtlamak ile saklamak farklı şeyler.',
        art: String.raw`
 [tx][tx][tx][tx][tx][tx]
            |
            v
        «[kanıt]»

 denetlenecek kadar küçük,
 verinin kopyası değil`,
      },
    ],
  },
  17: {
    title: 'Neyin açıklanacağını tasarlamak',
    summary:
      'Neyin açık olacağına tek tek karar ver. Benzersiz bir ayrıntı kanıtı boşa çıkarabilir.',
    steps: [
      {
        heading: 'Herkesin ne göreceğini sen seç',
        body: [
          'Midnight uygulamaları açıkta doğrulayıp ayrıntıları koruyabilir. Hangi bilginin nereye gideceğine sen karar verirsin.',
        ],
        art: String.raw`
 HERKES GÖRÜR
 atölye      Cmt 14:00
 kalan yer   20'de 6
 üye mi?     «kanıtlandı»

 GİZLİ KALIR
 ad          ##############
 seri no     ##############`,
      },
      {
        learn: [
          {
            heading: 'Mühürlü mü, açık mı?',
            body: [
              'Burada biri şuna karar vermiş: teklif sende kalsın, zincire yalnızca mühürlü zarf gitsin. Çağrıdan sonra iki kutuyu karşılaştır.',
            ],
            tasks: [
              {
                todo: 'Ana olarak 40’ı mühürle.',
                why: 'Solda herkesin gördüğü, sağda sende kalan. Bu çizgiyi çekmek tasarımcı olarak senin işin.',
              },
            ],
          },
        ],
        prompt: 'Atölye kaydı',
        labels: ['Açık', 'Gizli'],
        items: [
          'Başlama saati',
          'Kalan yer sayısı',
          'Başvuranın adı',
          'Belgenin seri numarası',
          'Kaç yerin sponsorlu olduğu',
        ],
        explain: 'Tek bir kişiyi gösteren her şey gizli kalır.',
      },
      {
        prompt: 'Hangi tasarım mantıklı?',
        options: [
          'Kapasiteyi yayınla, belgenin seri numarasını gizli tut',
          'Herkes denetlesin diye seri numaralarını yayınla',
          'Başvuranların listesini yayınla',
          'Atölyenin başlama saatini gizle',
        ],
        explain: 'Seri numarası benzersizdir, sahibini ele verebilir.',
      },
      {
        prompt: 'Kanıtın hangi kuralı uygulayacağına kim karar verir?',
        options: [
          'Uygulamanın politikası ve kodu',
          'Ağ, kendiliğinden',
          'Kullanıcının cüzdanı',
          'Zinciri okuyan herkes',
        ],
        explain: 'Ağ kanıtı denetler. Senin politikanı yazmaz.',
      },
      {
        learn: [
          {
            heading: 'Tersi',
            body: [
              'Bu sözleşme yayınlamak için yapıldı. Kodundaki disclose kelimesi buna izin veriyor.',
            ],
            tasks: [
              {
                todo: 'Bir mesaj kaydet.',
                why: 'Ledger’da kelimesi kelimesine duruyor. disclose olmasaydı sözleşme derlenmezdi bile.',
              },
            ],
          },
        ],
        prompt: 'Compact’te yayınlamak açıkça belirtilir',
        explain:
          'disclose(), gizli bir değerin bilerek açıldığını belirtir. O olmadan derleyici reddeder.',
      },
    ],
  },
  18: {
    title: 'Hesaplar ve harcanmamış çıktılar',
    summary: 'Aynı bakiye, iki farklı tutma biçimi.',
    steps: [
      {
        heading: 'Tek sayı veya çok parça',
        body: [
          'Bir kulübün 10 kredisi var, 4’ünü gönderiyor. Hesap modelinde yalnızca sayı değişir.',
          'Çıktılarla, 7’lik parçayı bütünüyle harcar ve 3 geri alır.',
        ],
        art: String.raw`
 HESAP      10  --->  6

 ÇIKTILAR  [7]  --->  [4] giden
                      [«3»] para üstü
           [3]  --->  [3] duruyor`,
      },
      {
        prompt: '4 gönderdikten sonra kulübün toplamı ne kadar?',
        options: ['6, iki tane 3’lük çıktıda', '3, tek çıktıda', '7, tek çıktıda', '10'],
        explain: 'Para üstü olarak 3, bir de hiç dokunmadığı 3.',
      },
      {
        learn: [
          {
            heading: 'Bir çıktıyı harca',
            body: ['Bu modelde bakiyen değil, parçaların var. Onları tüketir, yenilerini alırsın.'],
            tasks: [
              {
                todo: '60’ı eksik parçayla ödemeyi dene.',
                why: 'Reddedildi: ücret de hesaba girer.',
              },
              {
                todo: 'Şimdi doğru öde.',
                why: 'Eski parçalar gitti, para üstü ise sana ait yeni bir parça.',
              },
            ],
          },
        ],
        prompt: 'Kulüp, 6 göndermek için 9 kredilik bir çıktı harcıyor. Ücret yok. Para üstü?',
        options: ['3 kredi', '6 kredi', '9 kredi', '0'],
        explain: 'Çıktı bütünüyle harcanır. 9 − 6 geri gelir.',
      },
      {
        prompt: 'İki işlemin ikisi birden başarılı olamıyor. Neden olabilir?',
        options: [
          'Aynı çıktıyı kullanıyor ya da ortak durumda çakışıyorlar',
          'Aynı gün gönderildiler',
          'Ücretleri farklı',
          'Farklı cüzdanlardan geliyorlar',
        ],
        explain: 'Bağımsız çıktılar bazı çakışmaları önler, hepsini değil.',
      },
      {
        prompt: 'İki ayrı soru',
        labels: ['Durum nasıl tutulur', 'Ne açıklanır'],
        items: [
          'Hesap mı, UTXO mu?',
          'Tutar görünüyor mu?',
          'Gözlemciler harcama bağlantılarını izleyebilir mi?',
          'Tek bir ortak sayaç mı var?',
        ],
        explain: 'Bir UTXO tamamen açık da olabilir, gizli (shielded) de.',
      },
    ],
  },
  19: {
    title: 'Kachina: ortak ve gizli durum',
    summary: 'Ortak durum izin veriyorsa, gizli girdiler açık bir değişikliği gerekçelendirebilir.',
    steps: [
      {
        heading: 'İki durum, tek sözleşme',
        body: [
          'Kachina modelinde sözleşme, gizli verini kullanarak herkesin denetleyebileceği bir değişiklik önerir.',
        ],
        art: String.raw`
 SENİN CİHAZIN    ORTAK DEFTER
 +-----------+    +-----------+
 | ######### |    | yer: 1    |
 | ######### |    |           |
 +-----------+    +-----------+
       |                ^
       +--- «kanıt» ------+`,
      },
      {
        learn: [
          {
            heading: 'İki kanıt, tek durum',
            body: [
              'Bu sözleşme ziyaretçiyi, sayıyı okuyup bir fazlasını yazarak sayar. Ana ile Ben birer doğru kanıt üretir.',
            ],
            tasks: [
              {
                todo: 'İkisini aynı anda gönder.',
                why: 'Ben’in kanıtı vardığında ortak durum değişmişti. Kanıt doğruydu, ama artık değil.',
              },
            ],
          },
        ],
        prompt: 'İki kişinin de kanıtı geçerli, ama tek yer kaldı. Ne olur?',
        options: [
          'İlk başaran yeri alır, ikincisi yer kontrolüne takılır',
          'İkisi de girer',
          'İkisi de giremez',
          'Yer bölünür',
        ],
        explain: 'Her işlem, karşılaştığı duruma göre denetlenir.',
      },
      {
        prompt: 'Yer bulamayan kişi hâlâ üye sayılır mı?',
        options: [
          'Evet. Uygunluk ile boş yer ayrı konular',
          'Hayır, kanıt yok olur',
          'Hayır, üyeliğini kaybeder',
          'Yalnızca yeniden öderse',
        ],
        explain: 'Belgesinde sorun yok. Salon dolu.',
      },
      {
        prompt: 'Önerilen bir değişiklik kuralları ne zaman sağlamalı?',
        options: [
          'Kabul edildiği anda, ilgili ortak duruma göre',
          'Yalnızca yazıldığı anda',
          'Yalnızca kullanıcı giriş yaptığında',
          'Kanıt varsa hiçbir zaman',
        ],
        explain: 'Sen hazırladıktan sonra durum değişmiş olabilir.',
      },
      {
        learn: [
          {
            heading: 'İki kutuya da bak',
            body: ['Her çağrının açık ve gizli bir yanı vardır.'],
            tasks: [
              {
                todo: 'Ana olarak bir sayı kilitle.',
                why: 'Sayı ve parmak izi ortak tarafta. Gizli anahtar yalnızca Ana’nın tarafında.',
              },
            ],
          },
        ],
        prompt: 'Nerede durur?',
        labels: ['Ortak durum', 'Gizli durum'],
        items: ['Yer sayacı', 'Üyelik belgesi', 'Kaydın açık veya kapalı olması', 'Doğum tarihin'],
        explain: 'Sayaç herkese gerekli. Doğum tarihin kimseye gerekli değil.',
      },
    ],
  },
  20: {
    title: 'Gizli ve açık işlemler',
    summary: 'Shielding belirli verileri korur. Görünmezlik pelerini değildir.',
    steps: [
      {
        heading: 'Önce taahhüt, sonra nullifier',
        body: [
          'Taahhüt (commitment), gizli bir değerin yerini tutar. Nullifier onun kullanıldığını işaretler, hangisi olduğunu göstermez.',
        ],
        art: String.raw`
 AÇIK (UNSHIELDED)
 çıktı #12 --> harcandı  Mert'e 40

 GİZLİ (SHIELDED)
 taahhüt      9f3c...
 taahhüt      02ab...
 taahhüt      e771...
 nullifier    «51d0...» hangisi?`,
      },
      {
        learn: [
          {
            heading: 'İsimsiz koçan',
            body: [
              'Ana da Ben de üye listesinde. used, girenlerin koçanlarını toplar, böylece kimse iki kez giremez.',
            ],
            tasks: [
              {
                todo: 'Ben olarak gir.',
                why: 'used içinde bir koçan belirdi. Nullifier bu. Ondan Ana mı Ben mi anlayabilir misin? Kimse anlayamaz.',
              },
              {
                todo: 'Ben olarak yeniden dene.',
                why: 'Aynı sır aynı koçanı verir, bu yüzden reddedildi.',
              },
            ],
          },
        ],
        prompt: 'Hangisi?',
        labels: ['Taahhüt', 'Nullifier'],
        items: [
          'Gizli bir değerin yerini tutar',
          'Bir kaynağın kullanıldığını gösterir',
          'Aynı notun iki kez harcanmasını önler',
        ],
        explain: 'Biri değeri gizler, diğeri yeniden kullanımı engeller.',
      },
      {
        prompt: 'Bir hazine, ödemelerini topluluğun denetlemesini istiyor. Hangisi uyar?',
        options: [
          'Açık (unshielded) işlemler',
          'Yalnızca gizli işlemler',
          'Hiç kayıt tutmamak',
          'Gizli bir tablo',
        ],
        explain: 'Burada amaç zaten görünür olmak.',
      },
      {
        prompt: 'Bir ödeme shielded. Yine de bir şey sızabilir mi?',
        options: [
          'Evet. Açık alanlar ve zincir dışı kayıtlar ipucu verebilir',
          'Hayır, her şey gizli',
          'Yalnızca gizli anahtar',
          'Yalnızca test ağlarında',
        ],
        explain: 'Shielding, kapsadığı verileri korur.',
      },
    ],
  },
  21: {
    title: 'Bir istekten kabul edilmiş işleme',
    summary: 'Gönderildi, bloğa girdi ve başarılı oldu: üçü farklı şeyler.',
    steps: [
      {
        heading: 'Bir işlemin yolu',
        body: [
          'İşlemin bir bloğa girip yine de istediğini yapmamış olabilir.',
          'Midnight, ücret gibi garantili etkileri başarısız olabilecek kısımdan ayırır.',
        ],
        art: String.raw`
 hazırla --> kanıtla --> gönder
                         |
                         v
                     bloğa girdi
                       /    \
             garantili     olabilir
               ücret       «yer?»`,
      },
      {
        learn: [
          {
            heading: 'Bir satın almayı izle',
            body: [
              'Bir bilet dükkânının ziyaretçisisin, cüzdandaki düğmelere de sen basıyorsun. Bu, gerçek bir uygulamanın yaptıklarının modeli.',
            ],
            tasks: [
              {
                todo: 'Cüzdanı bağla.',
                why: 'Sayfa artık sorabilir. Kendisi hiçbir şey imzalayamaz.',
              },
              {
                todo: 'Bilet al ve kesinleşene kadar ilerle.',
                why: 'Beş durak. Sonuncuya kadar “satın alındı” demek yalnızca bir söz olurdu.',
              },
            ],
          },
        ],
        prompt: 'Aşamaları sırala',
        lines: [
          'İşlemi hazırla',
          'Kanıtı üret',
          'Bir düğüme gönder',
          'Bir bloğa gir',
          'İşlemin sonucuna bak',
        ],
        explain: 'Sonuç en son bakacağın şeydir, asıl önemli olan da odur.',
      },
      {
        prompt: 'İşlemin blokta, ama cüzdan hâlâ “bekliyor” diyor. Neden?',
        options: [
          'İndeksleyicisi geride kalmış ya da daha çok onay bekliyor olabilir',
          'İşlem sahte',
          'Ücret iade edildi',
          'Kanıtların süresi dolar',
        ],
        explain: 'Cüzdanın gördüğü, zincirin gerisinde kalabilir.',
      },
      {
        prompt: 'Ücret alındı. Uygulama “Yer ayrıldı” diyebilir mi?',
        options: [
          'Henüz değil. İşlemin sonucuna ayrıca bakmalı',
          'Evet, ödendiyse tamamdır',
          'Evet, sayfa yenilenince',
          'Yalnızca DUST kaldıysa',
        ],
        explain: 'Ücret ve sonuç ayrı ele alınır.',
      },
      {
        prompt: 'Kanıtını uzaktaki bir servis üretiyor. Bu neyi değiştirir?',
        options: [
          'Gizli girdilerini görebilir, yani gizlilik tasarımının parçası olur',
          'Hiçbir şeyi',
          'Kanıt herkese açılır',
          'Ücret kalkar',
        ],
        explain: 'Yerelde ve uzakta kanıt üretmek farklı güven kararlarıdır.',
      },
    ],
  },
  22: {
    title: 'NIGHT ve DUST',
    summary: 'NIGHT, DUST üretir. DUST ücretleri öder.',
    steps: [
      {
        heading: 'Cüzdan değil, pil',
        body: [
          'NIGHT herkese açık token’dır. Onu tutmak, bir sınıra kadar DUST üretir.',
          'DUST gizlidir (shielded), başkasına aktarılamaz ve ücretlerle tükenir.',
        ],
        art: String.raw`
  NIGHT              DUST
 +-------+      +--------------+
 |       | ---> | ########.... |]
 +-------+      +--------------+
  sende kalır     «ücreti öder»`,
      },
      {
        learn: [
          {
            heading: 'Pili doldur',
            body: [
              'Ne kadar NIGHT’ın olduğunu seç, sonra zamanı ilerlet. 1 DUST’lık ücret yalnızca örnek, gerçek ücretler değişir.',
            ],
            tasks: [
              {
                todo: 'Dolana kadar bekle.',
                why: 'Her NIGHT için 5 DUST, yaklaşık yedi günde. Sonra durur.',
              },
              {
                todo: 'Bir ücret öde.',
                why: 'NIGHT’ın değişmedi. Yalnızca DUST harcandı, o da yeniden dolar.',
              },
              {
                todo: 'NIGHT’ını gönder ve bekle.',
                why: 'NIGHT gidince DUST, dolduğu hızda erir.',
              },
            ],
          },
        ],
        prompt: 'İşlem ücretleri hangisini tüketir?',
        options: ['DUST', 'NIGHT', 'İkisini de', 'Hiçbirini'],
        explain: 'NIGHT sende kalır ve üretmeye devam eder.',
      },
      {
        prompt: 'NIGHT’ını ikiye katla. DUST daha mı hızlı dolar?',
        options: [
          'Hayır, yine yaklaşık bir hafta sürer',
          'Evet, iki kat hızlı',
          'Evet, anında',
          'Hiç dolmaz',
        ],
        explain: 'Üretim hızı ve sınır birlikte büyür.',
      },
      {
        prompt: 'NIGHT mı, DUST mı?',
        labels: ['NIGHT', 'DUST'],
        items: ['Açık (unshielded)', 'Aktarılamaz', 'Diğerini üretir', 'Zamanla azalabilir'],
        explain: 'Dayandığı NIGHT artık onu desteklemiyorsa DUST azalır.',
      },
      {
        prompt: 'Bir sponsor, öğrencinin kayıt ücretini karşılıyor. Sponsora ne gerekir?',
        options: [
          'Neyi karşılayacağının sınırlarını koyan bir politika',
          'Öğrencinin gizli anahtarı',
          'Öğrenciden NIGHT',
          'Hiçbir şey',
        ],
        explain: 'Öğrencinin NIGHT’a ihtiyacı yok, ama sponsorun DUST’ı sınırlı.',
      },
    ],
  },
  23: {
    title: 'Zswap: ya hep ya hiç takaslar',
    summary: 'İki taraf birlikte tamamlanır ya da hiçbiri olmaz.',
    steps: [
      {
        heading: 'Yarım takas yok',
        body: [
          'Radyo ekibi, 2 atölye kredisi karşılığında 3 ekipman kredisi veriyor. Atomik demek, iki ayağın da tamamlanması ya da hiçbirinin olmaması demek.',
        ],
        art: String.raw`
 RADYO EKİBİ           ARTFORCE
     | ---- 3 ekipman ---> |
     |                     |
     | <--- 2 atölye ----- |

     «ya ikisi ya hiçbiri»`,
      },
      {
        learn: [
          {
            heading: 'Anlaşmayı kapat',
            body: ['Ana 4 SUN karşılığında 10 MOON veriyor. Ben’in teklifini sen yapıyorsun.'],
            tasks: [
              {
                todo: 'İki teklifi birleştir.',
                why: 'Bir şey eksik ve hesabı tutmayan işlem kabul edilmez. Kimse yarım kalmış bir takasla baş başa kalmaz.',
              },
              { todo: 'Hesabı denk getir.', why: 'Şimdi ikisi de aynı anda el değiştirdi.' },
            ],
          },
        ],
        prompt: 'Takasın yalnızca bir ayağı var. Ne olmalı?',
        options: [
          'Hiçbir şey tamamlanmaz',
          'İlk ayak tamamlanır',
          'Eksik ayak tahmin edilir',
          'Ücret ikiye katlanır',
        ],
        explain: 'Atomik olmak tam da budur.',
      },
      {
        prompt: 'Atomiklik mi, gizlilik mi?',
        labels: ['Atomiklik', 'Gizlilik'],
        items: [
          'İki aktarım birlikte tamamlanır',
          'Dışarıdakiler şartları göremez',
          'Kimse yarı ödenmiş kalmaz',
        ],
        explain: 'Biri olmadan diğeri olabilir.',
      },
      {
        prompt:
          'Bir eşleştirici teklifleri zincir dışında buluşturdu. Zincirdeki gizlilik onun gördüklerini siler mi?',
        options: [
          'Hayır. Şartları zaten gördü',
          'Evet, takas tamamlanınca',
          'Evet, bir hafta sonra',
          'Yalnızca iki taraf da isterse',
        ],
        explain: 'O verileri nasıl sakladığı ayrı bir konu.',
      },
      {
        prompt: '2 atölye kredisine 3 ekipman. Neyin dengelenmesi gerekir?',
        options: [
          'Her varlığın kendi içinde',
          'Toplam kredi sayısının',
          'Dolar karşılığının',
          'Cüzdan sayısının',
        ],
        explain: '3 çıkar 3 girer, 2 çıkar 2 girer. Birbirine eşit olmaları gerekmez.',
        art: String.raw`
              ekip   artforce
 ekipman       -3      +3   = 0
 atölye        +2      -2   = 0`,
      },
    ],
  },
};
