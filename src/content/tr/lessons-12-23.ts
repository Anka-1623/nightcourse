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
