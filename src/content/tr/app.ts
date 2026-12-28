import type { LessonText } from '../translate';

export const app: Record<number, LessonText> = {
  401: {
    title: 'Derleyici sana neler hazırlıyor?',
    summary:
      'Derleyici tek bir sözleşmeden, uygulaman için JavaScript kodunu ve kanıtlar için gereken anahtarları üretir.',
    steps: [
      {
        learn: [
          {
            heading: 'Sözleşme tek başına neden yetmiyor?',
            body: [
              'Sözleşmende güzel kurallar var ama kullanıcı bir kurala tıklayamaz. Kullanıcı bir sayfa görür ve o sayfa, Compact’i hiç bilmeyen bir dille yazılmıştır.',
              'Demek ki ikisinin arasında bir çeviriye ihtiyaç var. Bu çeviri kusursuz olmalı, çünkü sayfa ile sözleşme tek bir ayrıntıda bile anlaşamazsa hiçbir şey çalışmaz.',
              'Bu çeviriyi elle yazmazsın, derleyici hazırlar. Bu derste derleyicinin neler ürettiğine ve hangi parçanın kimin işine yaradığına bakacağız.',
            ],
          },
        ],
        heading: 'Sözleşme, uygulamanın yalnızca yarısı',
        body: [
          'Bilet satan bir sözleşme yazdın. Ama insanların tıklayacağı bir düğmesi olan bir sayfaya, o düğmenin de sözleşmeye ulaşmaya ihtiyacı var.',
          'Bu köprüyü derleyici kurar. Sözleşme dosyandan bir klasör üretir, uygulaman da o klasördeki dosyaları kullanır.',
        ],
        art: String.raw`
 show.compact
      |
      |  compact compile
      v
 managed/show/
   «contract/»  uygulaman için kod
   «keys/»      kanıt anahtarları
   «zkir/»      kanıt için devre
   «compiler/»  dosyaların listesi`,
      },
      {
        learn: [
          {
            heading: 'Sözleşmeyi derle',
            body: [
              'Sözleşmenin dosyası show.compact, çıktı da managed/show klasörüne yazılacak. Komutu, kilidi derlerken kullandığın komuttan biliyorsun.',
            ],
            explain:
              'Önce dosyanın adı, sonra klasör yazılır. Klasör henüz yoksa derleyici onu oluşturur.',
          },
          {
            heading: 'Çıkan klasöre bak',
            body: ['İçinde dört klasör var ve her birini başka biri kullanıyor.'],
            notes: [
              'Uygulaman kullanır. Devreler burada JavaScript fonksiyonu olarak, tipleriyle birlikte durur.',
              'Her devre için iki anahtar. Biri kanıtı üretir, diğeriyle ağ kanıtı kontrol eder.',
              'Devrenin, kanıtı üreten programın anlayacağı dilde yazılmış hali.',
              'Bir tür içindekiler listesi. Hangi dosyaların aynı derlemeden çıktığını gösterir.',
            ],
          },
        ],
        prompt: 'Bu, hangi klasörde bulunur?',
        items: [
          'Uygulamanın içe aktardığı (import ettiği) kod',
          'Ağın kanıtları kontrol etmek için kullandığı anahtar',
          'TypeScript tipleri',
          'Devrenin, kanıt üreten program için yazılmış hali',
        ],
        explain: 'Uygulaman contract/ klasörünü içe aktarır. keys/ ve zkir/ ise kanıtlar içindir.',
      },
      {
        learn: [
          {
            heading: 'Aynı değer, iki farklı dilde',
            body: [
              'Compact’teki türlerle TypeScript’teki türler aynı değildir. Dönüşümü derleyici yapar, senin yalnızca neyin neye dönüştüğünü bilmen gerekir.',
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
        prompt:
          'Sözleşmende Uint<32> türünde bir değer var. TypeScript’te hangi türle karşına çıkar?',
        options: [
          'bigint, örneğin 40n',
          'number, örneğin 40',
          'string, örneğin "40"',
          'Uint8Array',
        ],
        explain:
          'Compact’teki sayılar, JavaScript’in number türüne sığmayacak kadar büyük olabilir. Bu yüzden hepsi bigint olarak gelir.',
      },
      {
        prompt: 'Peki Bytes<32> türündeki bir değer?',
        options: [
          '32 elemanlı bir Uint8Array olarak',
          '32 harfli bir string olarak',
          'Bir bigint olarak',
          '32 string’den oluşan bir dizi olarak',
        ],
        explain:
          'Baytlar olduğu gibi, bayt olarak gelir. Sayfada göstermek istersen metne kendin çevirmen gerekir.',
      },
      {
        learn: [
          {
            heading: 'Test ederken daha hızlı derle',
            body: [
              'Derlemenin en uzun süren kısmı anahtarları üretmektir. compile’dan hemen sonra --skip-zk yazarsan derleyici bu kısmı atlar.',
            ],
            explain:
              'Bir şeyler denerken bunu kullanabilirsin. Ağa yüklemeden önce --skip-zk olmadan yeniden derlemelisin.',
          },
        ],
        prompt: '--skip-zk ile derleme çok hızlanır. Peki çıkan dosyalarla neyi yapamazsın?',
        options: [
          'Gerçek kanıt üretemezsin',
          'Testte devreleri çağıramazsın',
          'TypeScript tiplerini kullanamazsın',
          'Testte ledger’ı okuyamazsın',
        ],
        explain:
          'Bu seçenek anahtarları üretmez. Test için sorun değildir ama anahtarlar olmadan ağa çıkamazsın.',
      },
      {
        prompt:
          'Sözleşmeyi değiştirip yeniden derledin. Sitene yeni keys/ klasörünü kopyaladın ama compiler/ klasörünü unuttun. Ne olur?',
        options: [
          'Midnight.js, anahtarların listeyle uyuşmadığını fark eder ve onları kullanmaz',
          'Ağ iki sürümü de kabul eder',
          'Eksik liste tarayıcıda kendiliğinden oluşturulur',
          'Yalnızca sayfanın görünümü eski kalır',
        ],
        explain:
          'Midnight.js her anahtarı compiler/ içindeki listeyle karşılaştırır. Bu yüzden keys/, zkir/ ve compiler/ klasörlerini her zaman birlikte kopyala.',
      },
    ],
  },
  402: {
    title: 'Sözleşmenin sorusuna cevap ver',
    summary:
      'witness, uygulamanda yazdığın bir TypeScript fonksiyonudur ve devreye gizli bilgiyi verir.',
    steps: [
      {
        learn: [
          {
            heading: 'Gizli anahtar nereden geliyor?',
            body: [
              'Compact derslerinde sözleşme bir gizli anahtar istiyordu ve laboratuvarda bu anahtar hazır duruyordu. Kendi uygulamanda ise onu sana kimse vermez. Cevap veren kısmı senin yazman gerekir.',
              'Kısa bir fonksiyon ama çok şey ona bağlı. Bir sonraki sefer farklı bir anahtar verirse kullanıcı biletini kaybeder. Anahtar kolay tahmin edilirse onu başkası kullanabilir.',
              'Bu yüzden bu derste iki şeyi öğreneceksin: sözleşmeye nasıl cevap verileceğini ve sağlam bir anahtarın nasıl üretileceğini.',
            ],
          },
        ],
        heading: 'Sözleşme sorar, uygulaman cevap verir',
        body: [
          'Sözleşmede witness secretKey(): Bytes<32> satırı var ama kodu yok. Çünkü cevabı senin uygulaman verecek.',
          'Yazacağın fonksiyon, uygulamanın cihazda sakladığı bilgiyi (gizli durumu) alır ve iki şey döndürür: bundan sonra saklanacak gizli durum ve sözleşmenin istediği değer.',
        ],
        art: String.raw`
 DEVRE              UYGULAMAN

 secretKey()  --->  anahtarı bulur
              <---  [«state», «key»]

 state   cihazda saklanır
 key     kanıtta kullanılır`,
      },
      {
        learn: [
          {
            heading: 'Uygulama cihazda ne saklayacak?',
            body: [
              'Cevap vermeden önce uygulamanın cihazda hangi bilgiyi saklayacağına karar vermelisin. Burada tek bir bilgi var: bir anahtar.',
            ],
            notes: [
              'Gizli duruma verdiğin ad. İstediğin adı seçebilirsin.',
              'Anahtarın yanlışlıkla değiştirilmesini engeller.',
              'Bayt dizisi. Sözleşmedeki Bytes<32> türünün karşılığı.',
            ],
          },
          {
            heading: 'Fonksiyonun ilk satırını oku',
            body: [
              'Uzun görünüyor ama yalnızca iki şey söylüyor: Fonksiyona ne giriyor, fonksiyondan ne çıkıyor?',
            ],
            notes: [
              'Sözleşmedeki witness ile aynı ad.',
              'Giren: uygulamanın cihazda sakladığı bilgi.',
              'Çıkan: önce saklanacak durum, sonra sözleşmenin istediği değer.',
            ],
          },
        ],
        prompt: 'Sözleşmeye anahtarı ver. Gizli durum değişmeden kalsın',
        explain: 'Önce durum, sonra değer yazılır. Yerlerini karıştırırsan TypeScript seni uyarır.',
      },
      {
        prompt: 'Sözleşmedeki adı secretKey ama sen uygulamada secret_key yazdın. Ne olur?',
        options: [
          'Sözleşme nesnesi daha en başta oluşturulamaz',
          'Anahtarın içi sıfırlarla doldurulur',
          'İlk çağrı ağda reddedilir',
          'Hiçbir şey olmaz, önemli olan yalnızca sıradır',
        ],
        explain:
          'Adlar harfi harfine aynı olmalıdır. İyi tarafı, hatayı kullanıcının önünde değil hemen kendin görürsün.',
      },
      {
        learn: [
          {
            heading: 'Sözleşme için sen, anahtarınsın',
            body: ['Sözleşme kimseyi adıyla tanımaz. Aynı anahtarla gelen kişiyi aynı kişi sayar.'],
            tasks: [
              {
                todo: 'Ana olarak bir bilet al.',
                why: 'tickets listesine, Ana’nın anahtarından hesaplanan bir hash eklendi.',
              },
              {
                todo: 'Ben olarak içeri girmeyi dene.',
                why: 'Ben’in anahtarı farklı olduğu için hash’i de farklı çıktı. Bu hash listede yok, yani bileti yok.',
              },
              {
                todo: 'Ana olarak içeri gir.',
                why: 'İçeri girebildi, çünkü bileti alırken kullandığı anahtar hâlâ aynı.',
              },
            ],
          },
        ],
        prompt:
          'Biri, her çağrıda yeni ve rastgele bir anahtar üreten bir witness yazdı. Bilette ne sorun çıkar?',
        options: [
          'Kapıda anahtar değişmiş olacağı için bilet bulunamaz',
          'Bilet daha pahalıya satılır',
          'Anahtarı herkes görür',
          'Sorun çıkmaz, rastgele anahtar her zaman daha güvenlidir',
        ],
        explain:
          'Anahtarı yalnızca bir kez üret ve gizli durumda sakla. Sonraki çağrılarda hep o sakladığın anahtarı döndür.',
      },
      {
        learn: [
          {
            heading: 'İyi bir anahtar nasıl üretilir?',
            body: [
              'Bir anahtarı kimse tahmin edememeli. Doğum günü, isim ya da o anki saat gibi şeyler ise kolayca tahmin edilir.',
              'Tarayıcıda, tahmin edilemeyen rastgele sayılar üreten bir araç hazır gelir: crypto.getRandomValues. Ona boş bir bayt dizisi verirsin, o da rastgele baytlarla doldurur.',
            ],
            art: String.raw`
 new Uint8Array(4)
   [ 0,   0,   0,   0 ]
           |
   getRandomValues
           v
   [ «201», «17», «94», «230» ]

 anahtarda bunlardan 32 tane var`,
          },
          {
            heading: 'Tek satırda 32 rastgele sayı',
            body: [
              'Bu satırın iki parçası var. new Uint8Array(32), 32 yeri olan boş bir dizi oluşturur. Sözleşmedeki Bytes<32> de tam olarak bu kadarını bekler. getRandomValues ise bu diziyi doldurur.',
              'Bunu yalnızca ilk ziyarette, bir kez çağırırsın. Sonrasında uygulama anahtarı saklar ve hep aynı anahtarı verir.',
            ],
          },
        ],
        prompt: 'Anahtarı bir kez üretecek satırı yaz: 32 rastgele bayt',
        explain:
          'crypto tarayıcıda hazır gelir. Math.random() ise tahmin edilebilir sayılar üretir, onu anahtar için asla kullanma.',
      },
      {
        prompt: 'witness’ın döndürdüğü değeri kim değiştirebilir?',
        options: [
          'Uygulamayı kendi cihazında çalıştıran herkes',
          'Yalnızca geliştirici, yani sen',
          'Yalnızca ağ',
          'Hiç kimse, çünkü derleyici onu kilitler',
        ],
        explain:
          'Bu yüzden devre, gelen her değeri kontrol etmek zorundadır. Laboratuvarda cihaza yalan söyletip bunu kendin deneyebilirsin.',
      },
    ],
  },
  403: {
    title: 'Ağa çıkmadan test et',
    summary:
      'Derlenmiş sözleşme kendi bilgisayarında da çalışır. Bu yüzden bir test milisaniyeler içinde biter.',
    steps: [
      {
        learn: [
          {
            heading: 'Deneyip görmek varken neden test yazalım?',
            body: [
              'Sözleşmeyi ağa yükleyip düğmelere tek tek basabilirsin. Ama her deneme için kanıt, ücret ve biraz da sabır gerekir. Kodda bir şey değiştirdiğinde de her şeye baştan başlarsın.',
              'Daha önemlisi, ağa yüklenmiş bir sözleşmeyi öylece düzeltemezsin. Hatayı orada bulduysan iş işten geçmiş olabilir.',
              'Test, bu denemeleri senin yerine milisaniyeler içinde ve istediğin kadar yapar. Ne olması gerektiğini bir kez yazarsın, sonrasını bilgisayar kontrol eder.',
            ],
          },
        ],
        heading: 'Bilgisayarının belleğinde bir tiyatro',
        body: [
          'Midnight’ın runtime’ı, yani sözleşmeyi çalıştıran program, devrelerini ağ olmadan kendi bilgisayarında çalıştırabilir. Bir gösteri açar, buy devresini çağırır ve ledger’a bakarsın.',
          'En faydalı testler, yasak olan şeyi deneyen testlerdir. Sözleşme onu reddediyorsa görevini yapıyor demektir.',
        ],
        art: String.raw`
 tek koltuk

 Ana  buy     oldu       sold 1
 Ben  buy     «Sold out»   sold 1

 4 test, bir saniyeden kısa`,
      },
      {
        learn: [
          {
            heading: 'Önce elle test et',
            body: [
              'Test dediğimiz şey aslında basit: Bir düğmeye bas, sonuca bak. Bu tiyatroda iki koltuk var.',
            ],
            tasks: [
              {
                todo: 'İki koltuğu da sat: birini Ana’ya, birini Ben’e.',
                why: 'sold 2 oldu. Yazacağın test de tam olarak bu sayıya bakacak.',
              },
              {
                todo: 'Şimdi izin verilmemesi gereken bir şeyi dene: Cem olarak bilet al.',
                why: 'Beklediğimiz mesajla reddedildi. Az önce elinle yaptığın şey, başarılı bir testti.',
              },
            ],
          },
        ],
        prompt: 'Böyle bir testi çalıştırmak için neye ihtiyacın var?',
        options: [
          'Derlenmiş sözleşmeye ve runtime’a',
          'İçinde tNIGHT olan bir cüzdana',
          'Bir proof server’a',
          'Preprod’da bir hesaba',
        ],
        explain:
          'Bu sitedeki laboratuvar da aynı yöntemle çalışıyor. Tek farkı, tarayıcının içinde olması.',
      },
      {
        learn: [
          {
            heading: 'Bir test nasıl yazılır?',
            body: ["Bir cümle gibi oku. it('sells a ticket') “bilet satıyor” demektir."],
            notes: [
              'Testin adı. Test başarısız olunca bu adı görürsün, o yüzden ne olması gerektiğini yaz.',
              'Testin içinde beklenmesi gereken bir iş olduğunu söyler.',
              'Bu iş bitene kadar bekler, sonra devam eder.',
              'Bizim yazdığımız yardımcı fonksiyon: hangi devre, kimin anahtarıyla çağrılacak?',
            ],
          },
          {
            heading: 'Şimdi ne beklediğini söyle',
            body: [
              'İlk satır bir bilet alıyor. Ama yalnızca bir iş yapan test hiçbir şeyi kontrol etmiş olmaz. Yanlış çıkabilecek bir iddiaya da ihtiyacı var.',
              'Bu iddiayı expect ile yazarsın. Parantezin içine gerçekte olan değeri, toBe’nin içine olması gereken değeri koyarsın. İkisi farklıysa test başarısız olur ve sana iki değeri de gösterir.',
            ],
          },
        ],
        prompt: 'Bir bilet satıldı. Ledger’daki sayının da 1 olduğunu kontrol et',
        explain:
          'Sondaki n önemli. sold bir bigint olduğu için 1 ile değil 1n ile karşılaştırılır.',
      },
      {
        learn: [
          {
            heading: 'Reddedilmesini beklemek',
            body: [
              'Bir devre çağrıyı reddettiğinde hata verir. Bu testte istediğimiz de tam olarak bu.',
            ],
            notes: [
              'Hangi işlemi izlediğimiz: devre çağrısının tamamı.',
              'Çağrının reddedilmesi gerekir. Kabul edilirse test başarısız olur.',
              'Üstelik tam olarak bu mesajla reddedilmesi gerekir.',
            ],
          },
        ],
        prompt:
          'Ben’in bileti yok. enter devresinin onu “No ticket” mesajıyla reddettiğini kontrol et',
        explain:
          'Beklediğin mesajı her zaman yaz. Yazmazsan, çağrı bambaşka bir sebeple hata verdiğinde de test başarılı görünür.',
      },
      {
        prompt: 'expect(...).rejects’in önüne await yazmayı unuttun. Bunun tehlikesi nedir?',
        options: [
          'Test, kontrol daha yapılmadan bitebilir',
          'Sözleşme iki bilet satabilir',
          'Runtime gerçek bir işlem gönderebilir',
          'Hata mesajı başka bir dile çevrilebilir',
        ],
        explain:
          'Devre çağrısının sonucu hemen gelmez, beklemek gerekir. Beklemeyen bir test başarılı görünür ama aslında hiçbir şeyi kontrol etmemiş olabilir.',
      },
      {
        learn: [
          {
            heading: 'Testleri çalıştır',
            body: ['Projede test adında hazır bir komut var. Onu npm ile çalıştırırsın.'],
            explain:
              'Kodda yaptığın her değişiklikten sonra bu komutu çalıştır. Yaklaşık bir saniye sürer ve ücretsizdir.',
          },
        ],
        prompt: 'Bütün testler başarılı. Henüz neyi denememiş oldun?',
        options: [
          'Kanıtları, ücretleri ve cüzdanı',
          'İkinci bir biletin reddedildiğini',
          'Sayacın arttığını',
          'Bileti olmayanın içeri giremediğini',
        ],
        explain:
          'Bunları denemek için bir ağa ihtiyacın var. Önce kendi bilgisayarındaki ağda, sonra Preprod’da dene.',
      },
    ],
  },
  404: {
    title: 'Cüzdanla tanış',
    summary:
      'Sayfan ister, cüzdan ve sahibi karar verir. Anahtarlar cüzdandan hiçbir zaman çıkmaz.',
    steps: [
      {
        learn: [
          {
            heading: 'Kullanıcıdan anahtarını neden istemiyoruz?',
            body: [
              'Sayfanın, işlemleri imzalayacak ve ücreti ödeyecek birine ihtiyacı var. En kolay yol, kullanıcının kurtarma kelimelerini yazacağı bir kutu koymak gibi görünür. Dolandırıcıların yaptığı da tam olarak budur.',
              'Bu yüzden iş ikiye bölünür. Anahtarlar, kullanıcının kendi seçtiği programda, yani cüzdanda kalır. Sayfan yalnızca istekte bulunur, kararı kullanıcı verir.',
              'Bu, geliştirici olarak senin için de rahatlatıcıdır: Sayfan hiç görmediği bir anahtarı çaldıramaz.',
            ],
          },
        ],
        heading: 'Sayfan anahtarları hiç görmez',
        body: [
          'Lace gibi bir cüzdan, tarayıcıda kendini window.midnight içine ekler. Sayfan onu orada bulur ve belirli bir ağa bağlanmak için izin ister.',
          'Kullanıcı kabul eder ya da reddeder. Kabul ederse sayfan artık cüzdandan adres, kanıt ve işlem isteyebilir. Gerisini cüzdan yapar.',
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
            heading: 'Hangi cüzdanların kurulu olduğuna bak',
            body: [
              'Kurulu her cüzdan window.midnight içine bir kayıt ekler. Bu satır, uygulamanın çalışabileceği cüzdanları bulur.',
            ],
            notes: [
              'Hiç cüzdan yoksa window.midnight da yoktur. O zaman onun yerine boş bir nesne kullanılır.',
              'Bütün kayıtları bir listeye çevirir. Kayıtların adı önemli değildir.',
              'Yalnızca cüzdan arayüzünün 4. sürümünü kullananları bırakır.',
            ],
          },
          {
            heading: 'Cüzdan yoksa sayfa bozulmasın',
            body: [
              'Ziyaretçilerin çoğunun henüz cüzdanı yoktur. Object.values’a kurulu cüzdanları ver, hiç yoksa boş bir nesne ver.',
            ],
            explain: 'Liste boş çıkarsa sayfanda cüzdanın nasıl kurulacağını anlatabilirsin.',
          },
        ],
        prompt: 'Lace, window.midnight içinde hangi adla bulunur?',
        options: [
          'Rastgele bir adla. Bu ad her sayfa açılışında değişir',
          'Her zaman “lace” adıyla',
          'Kullanıcının adresiyle',
          'Ağın adıyla',
        ],
        explain:
          'Bu yüzden ada göre arama. Bütün kayıtlara bak ve rdns ile apiVersion alanlarını kontrol et. Lace’in rdns alanında io.lace.wallet yazar.',
      },
      {
        learn: [
          {
            heading: 'Cüzdandan izin iste',
            body: [
              'Burada iki tarafı da sen oynuyorsun: Hem izin isteyen sayfa hem de karar veren kullanıcısın. Bu yalnızca bir canlandırma, gerçek cüzdanın açılmayacak.',
            ],
            tasks: [
              {
                todo: 'Bağlanma isteği gönder, sonra reddet.',
                why: 'Kullanıcının reddetme hakkı var. Sayfan bu durumda bozulmamalı, yeniden denemesi için düğmeyi göstermeli.',
              },
              {
                todo: 'Yeniden istek gönder, bu kez kabul et.',
                why: 'Sayfan artık cüzdana istek gönderebilir. Ama hâlâ hiçbir anahtarı görmedi.',
              },
            ],
          },
        ],
        prompt: 'Cüzdandan NETWORK ağına bağlanmasını iste ve cevabı api adıyla sakla',
        explain:
          'Bu satır çalışınca cüzdan bir onay penceresi açar. Kullanıcının tıklaması zaman alabileceği için await ile beklersin.',
      },
      {
        learn: [
          {
            heading: 'Bağlandı ama doğru ağa mı?',
            body: [
              'Kullanıcı, cüzdanı başka bir ağa ayarlıyken de kabul edebilir. Bu yüzden uygulama iki şeyi kontrol eder.',
            ],
            notes: [
              'Bağlantı gerçekten kuruldu mu?',
              '“Ya da” demektir. İki sorundan biri bile varsa durulur.',
              'Cüzdanın bağlı olduğu ağ. NETWORK ise uygulamanın kullandığı ağ.',
            ],
          },
        ],
        prompt:
          'Uygulaman Preprod’da çalışıyor ama kullanıcının cüzdanı Preview’a ayarlı. Sayfan ne yapmalı?',
        options: [
          'Kullanıcıdan cüzdanını Preprod’a geçirmesini istemeli',
          'Devam etmeli, çünkü adresler aynıdır',
          'Cüzdanın ağını kendisi değiştirmeli',
          'İşlemi iki ağa birden göndermeli',
        ],
        explain: 'Bunlar birbirinden ayrı ağlardır. Birine yüklenen sözleşme diğerinde yoktur.',
      },
      {
        prompt: 'Kullanıcının iki cüzdanı kurulu. Uygulaman hangisini kullanmalı?',
        options: [
          'Kullanıcının seçtiği cüzdanı',
          'Listede ilk sırada olanı',
          'İçinde daha çok NIGHT olanı',
          'İkisini aynı anda',
        ],
        explain:
          'Cüzdan standardı seçimi kullanıcıya bırakmanı ister. Yoksa sahte bir cüzdan listenin başına geçip kendini seçtirebilir.',
      },
      {
        prompt: 'Cüzdan, sayfana hangi bilgiyi asla vermez?',
        options: [
          'Kurtarma kelimelerini',
          'Token almak için bir adresi',
          'Bağlı olduğu ağı',
          'Kullandığı indexer’ın adresini',
        ],
        explain:
          'Bir sayfa senden kurtarma kelimelerini istiyorsa hemen kapat. Dürüst hiçbir sayfanın onlara ihtiyacı yoktur.',
      },
    ],
  },
  405: {
    title: 'Uygulamanın altı yardımcısı',
    summary:
      'Midnight.js altı yardımcıya (provider) ihtiyaç duyar. Tarayıcıda bunların üçünü cüzdan üstlenir.',
    steps: [
      {
        learn: [
          {
            heading: 'Tek bir düğmenin arkasında neler oluyor?',
            body: [
              'Ziyaretçi için her şey tek bir düğmeden ibaret: “Bilet al”. Oysa arkada gizli anahtarın bulunması, ledger’ın okunması, kanıtın üretilmesi, ücretin ödenmesi ve işlemin gönderilmesi gerekir.',
              'Bir şey ters gittiğinde sen yalnızca “çalışmıyor” dersin. Hangi işi hangi parçanın yaptığını biliyorsan hatayı bir dakikada bulursun. Bilmiyorsan bütün akşam ararsın.',
              'Bu yüzden bu ders aslında bir harita. Bir şey ilk kez takıldığında bu haritaya sahip olduğuna sevineceksin.',
            ],
          },
        ],
        heading: 'Hangi işi kim yapıyor?',
        body: [
          'Kullanıcı düğmeye bastıktan sonra değişiklik ledger’a ulaşana kadar yapılması gereken altı iş var. Midnight.js, bu işlerin her birini üstlenen parçaya provider (sağlayıcı) der.',
          'Kullanıcı bağlandığında bu altı parçayı bir kez hazırlarsın. Ondan sonra sözleşmeyi çağırmak tek satırlık bir iş olur.',
        ],
        art: String.raw`
 SAYFAN
   private state  sırları saklar
   public data    zinciri okur
   zk config      anahtarı indirir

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
              'Bu adlarla her Midnight uygulamasında karşılaşırsın. Ezberlemene gerek yok. Bir şey çalışmadığında hangisine bakacağını bilmen yeterli.',
            ],
            notes: [
              'Gizli bilgileri bu cihazda saklar.',
              'Ledger’da ne yazdığını indexer’dan öğrenir.',
              'Devrenin anahtarlarını sitenden indirir.',
              'Kanıtı üretir.',
              'İşleme ücreti ekler.',
              'Hazır olan işlemi ağa gönderir.',
            ],
          },
        ],
        prompt: 'Biri tarayıcıda bilet alıyor. Bu işi sayfan mı yapar, cüzdan mı?',
        labels: ['Sayfan', 'Cüzdan'],
        items: [
          'Ücreti DUST ile öder',
          'Biletin gizli anahtarını saklar',
          'İşlemi gönderir',
          'Devrenin anahtarlarını getirir',
          'Kaç koltuk kaldığını öğrenir',
        ],
        explain:
          'Ücretle ve ağa göndermeyle ilgili işler cüzdanda, senin sözleşmenle ilgili işler sayfandadır.',
      },
      {
        learn: [
          {
            heading: 'Bilet almanın bütün adımları',
            body: ['Yine ziyaretçi ol. Bu kez bilet alma işini baştan sona izle.'],
            tasks: [
              {
                todo: 'Cüzdanı bağla.',
                why: 'Altı yardımcı işte bu anda, yalnızca bir kez hazırlanır.',
              },
              {
                todo: 'Bilet al ve olan her adımı izle.',
                why: 'Adımların sırasını aklında tut, sonraki soru bununla ilgili.',
              },
            ],
          },
        ],
        prompt: 'Kullanıcı “Bilet al” düğmesine bastı. Bundan sonra neler, hangi sırayla olur?',
        lines: [
          'Devre, kullanıcının cihazında çalışır',
          'Kanıt üretilir',
          'Cüzdan ücreti ekler',
          'İşlem ağa gönderilir',
          'Indexer, işlemin kesinleştiğini bildirir',
        ],
        explain:
          'Sözleşmedeki kontrollerden biri tutmazsa bu daha ilk adımda anlaşılır. O zaman ne kanıt üretilir ne de ücret ödenir.',
      },
      {
        prompt: 'Kullanıcı, tarayıcısında sitenin verilerini sildi. Neyi kaybetti?',
        options: [
          'Biletini kanıtlayan gizli anahtarı',
          'Biletin ledger’daki kaydını',
          'Cüzdanındaki NIGHT’ı',
          'Sözleşmeyi',
        ],
        explain:
          'Gizli durum yalnızca o cihazda bulunur, başka kopyası yoktur. Kullanıcılarını bunu kaybetmeden önce uyar.',
      },
      {
        learn: [
          {
            heading: 'Parolayı en başta kontrol et',
            body: [
              'Bu parola, biletin gizli anahtarını cihazda korur. validatePassword, parola zayıfsa hata verip durur. Onu her şeyden önce çağır.',
            ],
            explain: 'Böylece hata çıkarsa henüz kaybedilecek bir şey olmaz.',
          },
        ],
        prompt:
          'Gizli durum bir parolayla şifreleniyor. Parolanın yeterince uzun olup olmadığını ne zaman kontrol etmelisin?',
        options: [
          'İlk işlem gönderilmeden önce',
          'İlk işlem gönderildikten sonra',
          'Sayfa kapatılırken',
          'Hiçbir zaman, bunu ağ kontrol eder',
        ],
        explain:
          'Gizli anahtar, işlem gönderildikten sonra kaydedilir. Parola o anda reddedilirse işlem çoktan gitmiş, anahtar ise kaydedilememiş olur.',
      },
      {
        prompt: 'Sayfan, bir indexer’a proje kimliğiyle bağlanıyor. Bu kimliği kimler okuyabilir?',
        options: [
          'Sayfayı açan herkes',
          'Yalnızca sen',
          'Yalnızca cüzdanı olan kişiler',
          'Hiç kimse, çünkü şifrelidir',
        ],
        explain:
          'Bir web sayfasının içindeki her şeyi ziyaretçiler görebilir. Bu yüzden yalnızca bu sayfa için açılmış bir kimlik kullan ve gizli kalması gereken hiçbir şeyi sayfaya koyma.',
      },
    ],
  },
  406: {
    title: 'Gösteriyi satışa aç',
    summary:
      'Sözleşmeyi ağa bir kişi yükler. Diğer herkes, sözleşmenin adresini kullanarak ona bağlanır.',
    steps: [
      {
        learn: [
          {
            heading: 'Herkes aynı yerde buluşmalı',
            body: [
              'Her ziyaretçi kendi sözleşmesini yükleseydi herkesin kendine ait, koltukları boş bir tiyatrosu olurdu. Kimse bir başkasının biletini kontrol edemezdi.',
              'Demek ki herkesin paylaştığı tek bir sözleşme olmalı ve herkes onu bulabilmeli. Sözleşmenin adresi bu işe yarar.',
              'Buradan iki rol çıkıyor: gösteriyi açan bir kişi ve ona bağlanan birçok kişi. İkisinin kodu da sende. Yeni başlayanlar en çok bu iki rolü karıştırdığında hata yapar.',
            ],
          },
        ],
        heading: 'Tiyatro bir kez yükler, misafirler bağlanır',
        body: [
          'deployContract, ağa yeni bir sözleşme yükler ve sana adresini verir. Bunu yalnızca tiyatro, yalnızca bir kez yapar.',
          'Misafirler bu adresi findDeployedContract’a vererek sözleşmeye bağlanır. Bilet almak için kimsenin sözleşme yüklemesi gerekmez.',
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
            heading: 'Yüklemek için neler gerekli?',
            body: [
              'deployContract, önceki derste hazırladığın altı yardımcıyı ve birkaç bilgiyi ister.',
            ],
            notes: [
              'Derleyicinin ürettiği sözleşme. witness fonksiyonların da buna bağlıdır.',
              'Gizli anahtarın hangi adla saklanacağı. Bir çekmecenin etiketi gibi düşün.',
              'Çekmeceye ilk konacak şey: yeni üretilmiş bir anahtar.',
            ],
          },
          {
            heading: 'Geriye tek bir bilgi kaldı',
            body: [
              'constructor’ı hatırla: Sözleşme yüklenirken bir kez çalışıyor ve koltuk sayısını istiyordu. Compact’te bu sayıyla ne yapılacağını yazmıştın. Burada ise sayının kaç olacağını söylüyorsun.',
              'Tek bir değer olsa bile args içine liste olarak yazılır, çünkü başka sözleşmelerin constructor’ı birden çok değer isteyebilir.',
            ],
          },
        ],
        prompt: 'Sözleşmenin constructor’ı koltuk sayısını istiyor. seats değerini ona ilet',
        explain:
          'args bir listedir. Değerleri, sözleşmedeki constructor’ın beklediği sırayla yazarsın.',
      },
      {
        learn: [
          {
            heading: 'Adresi geri döndür',
            body: [
              'Misafirlerin gösteriyi bulması için adres gerekir. Adres, show.deployTxData.public içinde contractAddress adıyla durur. Onu döndür.',
            ],
            explain:
              'public, herkesin bilebileceği bilgileri içerir. Adresi sitende rahatça paylaşabilirsin.',
          },
        ],
        prompt: 'Tiyatro, yükleme işlemini onayladıktan hemen sonra sekmeyi kapattı. Ne olabilir?',
        options: [
          'Sözleşme ağa yüklenir ama onun bakımını yapmaya yarayan anahtar kaydedilmemiş olur',
          'Sözleşme silinir',
          'Her koltuk iki kez satılır',
          'Cüzdan, ödenen ücreti geri alır',
        ],
        explain:
          'Sayfa bu anahtarı ancak işlem kesinleşince kaydeder. Bu yüzden beklerken “Lütfen bu sayfayı kapatma” yazısını göster.',
      },
      {
        prompt: 'Bir misafirin gösteriye bağlanabilmesi için ne gerekir?',
        options: [
          'Sözleşmenin adresi',
          'Tiyatronun gizli anahtarı',
          'Ledger’ın bir kopyası',
          'Tiyatronun izni',
        ],
        explain:
          'Uygulamaların çoğunda adres zaten sayfanın içinde yazılıdır, misafirin bir şey yapması gerekmez.',
      },
      {
        learn: [
          {
            heading: 'İlk ziyaret ile ikinci ziyaret farklıdır',
            body: [
              'Anahtar yalnızca bir kez üretilmelidir. Sayfan her ziyarette yeni bir anahtar üretseydi, geri gelen misafiri sözleşme tanıyamazdı.',
            ],
            art: String.raw`
 İLK ZİYARET
   anahtar yok --> «yeni üret»

 İKİNCİ ZİYARET
   anahtar var --> «dokunma»

 anahtar değişirse bilet kaybolur`,
          },
        ],
        prompt: 'Bu satır neden önce saved’in null olup olmadığına bakıyor?',
        options: [
          'Yeni anahtar eskisinin yerine geçer ve misafirin bileti kaybolurdu',
          'İki anahtar için iki ayrı ücret ödenirdi',
          'Ağ, kişi başına yalnızca bir anahtara izin verir',
          'Sayfanın daha hızlı açılması için',
        ],
        explain:
          'initialPrivateState ile verdiğin değer, kayıtlı olanın üzerine yazılır. Bu yüzden onu yalnızca ilk ziyarette ver.',
      },
      {
        prompt: 'Adres doğru ama findDeployedContract yine de reddediyor. En olası sebep nedir?',
        options: [
          'Elindeki derlenmiş dosyalar, sözleşmenin başka bir sürümüne ait',
          'Biletler tükenmiş',
          'Misafirin NIGHT’ı yok',
          'Tiyatro o anda çevrimdışı',
        ],
        explain:
          'Bu fonksiyon, elindeki anahtarları ağdakilerle karşılaştırır. Böylece kimse yanlışlıkla başka bir sözleşmeyi çağırmaz.',
      },
    ],
  },
  407: {
    title: 'Bilet al, içeri gir, bilgi oku',
    summary:
      'Bir devreyi çağırmak kanıt ve ücret gerektirir. Ledger’ı okumak ise ikisini de gerektirmez.',
    steps: [
      {
        learn: [
          {
            heading: 'Bakmak ücretsiz, değiştirmek değil',
            body: [
              'Kullanıcılar çoğu zaman yalnızca bakmak ister: “Boş koltuk kaldı mı?” Bunun için cüzdan bağlayıp ücret ödemeleri gerekseydi çoğu sayfadan çıkıp giderdi.',
              'Bir şeyi değiştirmek ise farklıdır. Satılan bir bilet herkesi ilgilendirir. Bu yüzden kanıt, ücret ve ağın onayı gerekir.',
              'Bu iki yolu birbirinden ayırırsan sayfan hızlı hissettirir ve cüzdan penceresi yalnızca gerçekten gerektiğinde açılır.',
            ],
          },
        ],
        heading: 'Sözleşmeyle iletişim kurmanın iki yolu',
        body: [
          'Sözleşmedeki her devre, callTx içinde bir fonksiyon olarak karşına çıkar. Tek bir çağrı devreyi çalıştırır, kanıtı üretir, cüzdandan onay ister ve işlem kesinleşene kadar bekler.',
          'Yalnızca okumak istiyorsan indexer’a sorarsın. Bu ücretsizdir ve cüzdan gerektirmez.',
        ],
        art: String.raw`
 DEĞİŞTİR show.callTx.buy()
          kanıt, ücret, «beklersin»

 OKU      queryContractState(...)
          ücretsiz, «hemen gelir»`,
      },
      {
        learn: [
          {
            heading: 'Devreler fonksiyona dönüşüyor',
            body: [
              'Aşağıdaki kod enterShow fonksiyonundan. Birazdan buyTicket’ı buna benzer şekilde sen yazacaksın.',
            ],
            notes: [
              'Çağırabileceğin bütün devreler. Adları sözleşmedekiyle aynıdır.',
              'Kanıtın üretilmesini, cüzdanın onayını ve ağın cevabını bekler.',
              'İşlemin numarası. Bununla işlemi bir gezginde (explorer) arayabilirsin.',
            ],
          },
        ],
        prompt: 'buy devresini çağır ve sonucu tx adıyla sakla',
        explain:
          'Bu biraz zaman alabilir. Sayfada bir şeylerin olduğunu göster, yoksa kullanıcılar düğmeye yeniden basar.',
      },
      {
        prompt:
          'Biletler tükendi ama biri yine de “Bilet al” düğmesine bastı. Bu ona neye mal olur?',
        options: [
          'Hiçbir şeye. Kontrol, kanıt üretilmeden önce çağrıyı durdurur',
          'Ücreti öder ama bilet alamaz',
          'Ücretin yarısını öder',
          'Bir koltuk daha satılmış sayılır',
        ],
        explain:
          'Karşına sözleşmenin kendi mesajı çıkar: “Sold out”. Sayfanda bunu kullanıcının anlayacağı bir cümleye çevir.',
      },
      {
        learn: [
          {
            heading: 'Bilgiyi indexer’dan al',
            body: [
              'Okumak için yalnızca sözleşmenin adresi gerekir. Cüzdana da ücrete de gerek yoktur.',
            ],
            notes: [
              'Sözleşmenin şu anki durumunu getirir.',
              'Bu adreste sözleşme yok demektir. Ya adres yanlış yazılmıştır ya da yanlış ağdasındır.',
            ],
          },
          {
            heading: 'Ledger’da iki sayı var',
            body: [
              'Kaç koltuk kaldığı ledger’da yazmıyor. Orada toplam koltuk sayısı ve satılan koltuk sayısı var. Kalanı sen hesaplayacaksın.',
              'Bu bilerek böyle yapıldı: Hesaplanabilen bir bilgiyi ayrıca saklamaya gerek yok. Üçüncü bir sayı tutsaydık, bir gün diğer ikisiyle uyuşmayabilirdi.',
            ],
          },
        ],
        prompt: 'show, herkese açık ledger’ı tutuyor. Kaç koltuk kaldığını hesaplayıp döndür',
        explain:
          'İki değer de bigint olduğu için sonuç da bigint olur. Üstelik bu bilgi için kimsenin cüzdan bağlaması gerekmedi.',
      },
      {
        learn: [
          {
            heading: 'Bir koltuk, iki alıcı',
            body: ['Tiyatroda iki koltuk vardı ve birini Cem çoktan aldı.'],
            tasks: [
              {
                todo: 'Ana ve Ben aynı anda bilet almaya çalışsın.',
                why: 'İkisinin sayfasında da “1 koltuk kaldı” yazıyordu ve iki kanıt da hazırlandığı anda doğruydu. Ağ, önce geleni kabul etti.',
              },
            ],
          },
        ],
        prompt:
          'Sayfanda “1 koltuk kaldı” yazıyor ve iki kişi aynı anda “Bilet al” düğmesine bastı. Ne olur?',
        options: [
          'Biri bileti alır, diğerinin işlemi reddedilir',
          'İkisi de bilet alır',
          'İkisi de bilet alamaz',
          'Sözleşme bir koltuk daha ekler',
        ],
        explain:
          'Sayfada okuduğun bilgi bir saniye sonra eskimiş olabilir. Son kararı sayfan değil, sözleşme verir.',
      },
      {
        prompt: 'Bir çağrının sonucunu neden olduğu gibi kayıtlara (log) yazmamalısın?',
        options: [
          'Çünkü içinde kullanıcının gizli bilgileri de vardır',
          'Çünkü konsola sığmayacak kadar uzundur',
          'Çünkü ağ kayıt tutulmasına izin vermez',
          'Çünkü her kayıt için DUST harcanır',
        ],
        explain:
          'tx.public kısmını yazabilirsin, onu zaten herkes görüyor. tx.private kısmında ise gizli bilgiler var, onu hiçbir yere yazma.',
      },
    ],
  },
  408: {
    title: 'Ücreti başkası ödesin',
    summary:
      'Bir sponsor, işlemin ücretini DUST ile öder. Ama işlemde ne yapılacağına yine kullanıcı karar verir.',
    steps: [
      {
        learn: [
          {
            heading: 'En zor adım ilk adımdır',
            body: [
              'Arkadaşlarını uygulamana davet ettiğini düşün. Daha ilk tıklamadan önce cüzdan kurmaları, NIGHT bulmaları ve DUST birikmesini beklemeleri gerekiyor. Sence kaçı sonuna kadar dayanır?',
              'Bu yüzden onların ücretini senin ödeyebilmen güzel olurdu. Ama hemen bir soru doğuyor: Ücreti sen ödersen onların ne yapacağına da sen mi karar verirsin?',
              'Midnight’ta bu ikisi birbirinden ayrıdır. Bu derste bunun nasıl olduğunu ve ücreti ödeyenin nelere dikkat etmesi gerektiğini göreceksin.',
            ],
          },
        ],
        heading: 'Yeni gelenlerin DUST’ı yoktur',
        body: [
          'Biri cüzdanını yeni kurdu, sayfanı açtı ve bilet almak istiyor. Ama DUST’ı olmadığı için hiçbir işlem yapamıyor.',
          'Bu durumda ücreti tiyatro ödeyebilir. Kanıtı misafir hazırlar ve işlemi mühürler, tiyatro yalnızca DUST ekler.',
        ],
        art: String.raw`
 MİSAFİR 0 DUST      TİYATRO

 kanıtı hazırlar
 işlemi mühürler
          --------> «DUST» ekler
                    gönderir

 anahtar burada      onu görmez`,
      },
      {
        learn: [
          {
            heading: 'Tiyatronun DUST deposu',
            body: [
              'Başkalarının ücretini ödemek için DUST gerekir, DUST’ı da NIGHT üretir. Deponun nasıl dolup boşaldığını dene.',
            ],
            tasks: [
              {
                todo: 'Depo dolana kadar günleri ilerlet.',
                why: 'Elinde ne kadar NIGHT olursa olsun depo yaklaşık bir haftada dolar. NIGHT’ın çoksa dolma süresi değişmez, deponun kendisi büyür.',
              },
              {
                todo: 'Bir misafirin işlem ücretini öde.',
                why: 'Misafirin hiçbir şeye ihtiyacı olmadı. Tiyatronun NIGHT’ı yerinde duruyor, yalnızca DUST’ı azaldı.',
              },
            ],
          },
          {
            heading: 'Misafir işlemi neden önce mühürlüyor?',
            body: [
              'İşlemini başkasına vermek riskli görünebilir. Mühür bu riski ortadan kaldırır: Tiyatro işleme ücret ekleyebilir ama içindekini değiştiremez.',
            ],
            art: String.raw`
 +---------------------+
 |  1 bilet al         |
 |  kanıt  hazır       |
 |  «MİSAFİR MÜHÜRLEDİ»  |
 +---------------------+
   + ücret 1 DUST   tiyatro

 içini değiştir --> reddedilir`,
          },
        ],
        prompt: 'Ücretini tiyatronun ödediği bir alışverişte adımları sıraya koy',
        lines: [
          'Misafir kanıtı üretir',
          'Misafir işlemi imzalar ve mühürler',
          'Tiyatro, ücret için DUST ekler',
          'Tiyatro işlemi ağa gönderir',
        ],
        explain:
          'Misafir önce mühürler, sonra teslim eder. Tersi olsaydı tiyatro işlemin içeriğini değiştirebilirdi.',
      },
      {
        prompt: 'Tiyatro, mühürlenmiş işlemde neyi değiştirebilir?',
        options: [
          'Hiçbir şeyi, yalnızca ücret ekleyebilir',
          'Biletin kime ait olduğunu',
          'Bilet sayısını',
          'Misafirin gizli anahtarını',
        ],
        explain: 'Biri içeriği sonradan değiştirirse mühür bozulur ve ağ işlemi reddeder.',
      },
      {
        learn: [
          {
            heading: 'Sözleşme ücreti kimin ödediğine bakmaz',
            body: [
              'Buradaki bütün ücretleri tiyatronun ödediğini düşün. Ledger’da, ücreti ödeyenle ilgili bir iz var mı diye bak.',
            ],
            tasks: [
              {
                todo: 'Ana olarak bir bilet al.',
                why: 'tickets listesinde Ana’nın anahtarından hesaplanmış bir kayıt var. Ücreti kimin ödediği ise hiçbir yerde yazmıyor.',
              },
              {
                todo: 'Ana olarak içeri gir.',
                why: 'Kapıyı Ana’nın anahtarı açtı. Ücreti kimin ödediğinin bir önemi olmadı.',
              },
            ],
          },
        ],
        prompt:
          'Ücreti tiyatro ödüyor. O halde sözleşme, biletin kime ait olduğunu nereden biliyor?',
        options: [
          'Misafirin, bildiğini kanıtladığı gizli anahtardan',
          'Ücreti ödeyen kişiden',
          'İşlemlerin geliş sırasından',
          'Misafirin IP adresinden',
        ],
        explain:
          'Midnight’ta bir işlemin ücretini ödemek başka, o işlemi yapmaya yetkili olmak başkadır.',
      },
      {
        prompt:
          'Compact’te ownPublicKey() adında bir fonksiyon var. Çağıranın kim olduğunu neden bununla kanıtlayamazsın?',
        options: [
          'Çünkü ne döndüreceğine çağıranın kendi cihazı karar verir',
          'Çünkü yalnızca Mainnet’te çalışır',
          'Çünkü fazladan DUST harcar',
          'Çünkü herkes için aynı değeri döndürür',
        ],
        explain:
          'ownPublicKey() de bir witness gibidir, cihaz istediği cevabı verebilir. Çağırana token göndermek için kullanabilirsin ama yetki kontrolü için asla kullanma.',
      },
      {
        learn: [
          {
            heading: 'Aynı anda birden çok ücret ödemek',
            body: [
              'NIGHT, cüzdanda parçalar halinde durur ve her parçanın kendi DUST’ı vardır. Bir ücret ödediğinde bu parçalardan biri, sonraki bloğa kadar kullanılamaz.',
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
          'Tiyatronun NIGHT’ı cüzdanda tek parça halinde duruyor. Beş misafir aynı anda ücretlerinin ödenmesini istedi. Ne olur?',
        options: [
          'Teker teker ödenir, çünkü her ücret DUST’ı bir sonraki bloğa kadar kilitler',
          'Beşi tek bir işlemde birleştirilir',
          'Misafirler ücretlerini kendileri öder',
          'Tiyatro NIGHT’ını kaybeder',
        ],
        explain:
          'NIGHT’ı birkaç parçaya bölersen aynı anda birden çok ücret ödeyebilirsin, çünkü her parçanın kendi DUST’ı vardır.',
      },
    ],
  },
  409: {
    title: 'Yayınladıktan sonra',
    summary:
      'Sözleşmenin bakımını kimin yapabileceğine karar ver ve kullandığın sürümlerin birbiriyle uyumlu kalmasını sağla.',
    steps: [
      {
        learn: [
          {
            heading: 'Yayınlamak işin sonu değil',
            body: [
              'Sıradan bir siteyi istediğin zaman düzeltirsin. Başkalarının güvendiği bir sözleşmede ise durum farklıdır: Her şeyi değiştirebiliyorsan insanlar kurallara değil, sana güvenmek zorunda kalır.',
              'Öte yandan hiç kimse hiçbir şeyi değiştiremezse sözleşme bir gün çalışmaz hale gelebilir, çünkü üzerinde durduğu ağ gelişmeye devam eder.',
              'Bu yüzden yayından sonra değil, önce vermen gereken bir karar var: Bakımı kim yapabilecek ve kullanıcılar bunu nereden öğrenecek?',
            ],
          },
        ],
        heading: 'Yedek anahtar kimde duruyor?',
        body: [
          'Midnight’ın kanıt sistemi gelişmeye devam ediyor. Bir gün, bir devrenin ağdaki anahtarının yenisiyle değiştirilmesi gerekebilir.',
          'Bu değişikliği yapabilen tarafa bakım yetkilisi (maintenance authority) denir. Bu bir kişi olabilir, birlikte karar veren birkaç kişi olabilir ya da hiç kimse olmayabilir.',
        ],
        art: String.raw`
 «BAKIM YETKİLİSİ»

 neler yapar?
   devreye anahtar ekler
   devrenin anahtarını siler
   yetkiyi devreder

 tek kişi     hızlı ama riskli
 birkaç kişi  birlikte imzalar
 hiç kimse    bir daha değişmez`,
      },
      {
        learn: [
          {
            heading: 'Ağda her devre için bir anahtar durur',
            body: [
              'Sözleşmeyi yüklediğinde, buy ve enter devreleri için birer verifier anahtarı da ağa gitti. Ağ, gelen kanıtları bu anahtarlarla kontrol ediyor.',
              'Bakım yapmak, bu anahtar listesini değiştirmek demektir. Koltuk sayısı, biletler ve kullanıcıların gizli bilgileri bu listede yer almaz.',
            ],
            art: String.raw`
 AĞDA

 anahtar  buy    «key»   bakım
          enter  «key»   yetkilisi
                        değiştirir

 ledger   sold      2   yalnızca
          tickets ...   devreler
                        değiştirir`,
          },
        ],
        prompt: 'Bakım yetkilisi bunu doğrudan yapabilir mi?',
        labels: ['Yapabilir', 'Yapamaz'],
        items: [
          'Bir devreyi kapatmak',
          'Bir misafirin gizli anahtarını okumak',
          'Yetkisini başkasına devretmek',
          'sold’a elle yeni bir sayı yazmak',
        ],
        explain:
          'Bakım yetkilisi verileri değil, devrelerin anahtarlarını yönetir. Ama yeni bir devre ekleyebildiği için yeni kurallar da getirebilir. Bu yüzden kime bu yetkiyi verdiğine dikkat et.',
      },
      {
        prompt:
          'Sözleşmeni Midnight.js ile yükledin ve bakım hakkında hiçbir şey belirtmedin. Bakım yetkisi kimde olur?',
        options: [
          'Tarayıcında ya da sunucunda saklanan yeni bir anahtarda',
          'Midnight Foundation’da',
          'Hiç kimsede',
          'İlk bileti alan kişide',
        ],
        explain: 'O anahtarın yedeğini al. Kaybedersen sözleşmenin bakımını bir daha yapamazsın.',
      },
      {
        prompt:
          'Kullanıcılarına, kuralları hiç kimsenin, senin bile değiştiremeyeceği sözünü veriyorsun. Bunun için ne yaparsın?',
        options: [
          'Bakım yetkisinden vazgeçerim',
          'Anahtarı gizli tutarım',
          'Kaynak kodu silerim',
          'Bunu siteme yazarım',
        ],
        explain:
          'Bu kararın geri dönüşü yoktur. Kanıt sistemi ileride değişirse yeni bir sözleşme yükleyip ona taşınman gerekir.',
      },
      {
        learn: [
          {
            heading: 'Belirli bir derleyici sürümünü kur',
            body: [
              'compact update komutu en yeni derleyiciyi kurar. Ama en yeni sürüm, kullandığın ağ için fazla yeni olabilir. Bu yüzden komutun sonuna ihtiyacın olan sürümü yaz: 0.37.0.',
            ],
            explain: 'Hangi sürümü yazacağını destek tablosundan öğren, ezbere yazma.',
          },
        ],
        prompt:
          'Yeni bir derleyici sürümü çıktı. Kullandığın ağa uygun olup olmadığını nereden öğrenirsin?',
        options: [
          'Midnight dokümanlarındaki destek tablosundan',
          'En yeni eğitim videosundan',
          'Doğrudan Mainnet’te deneyerek',
          'Cüzdanın ayarlarından',
        ],
        explain:
          'En yeni sürüm her zaman doğru sürüm değildir. Derleyici, runtime ve Midnight.js sürümleri birbiriyle uyumlu olmalıdır.',
      },
      {
        learn: [
          {
            heading: 'Son bir kontrol turu',
            body: [
              'Bir sonraki ağa geçmeden önce, olmaması gereken şeyleri bir kez daha dene. Şu anda Ana’nın bileti var ve çoktan içeri girdi.',
            ],
            tasks: [
              {
                todo: 'Ana olarak ikinci kez girmeyi dene.',
                why: 'Reddedildi, çünkü bir bilet yalnızca bir kez kullanılabilir.',
              },
              {
                todo: 'Ana olarak ikinci bir bilet almayı dene.',
                why: 'Bu da reddedildi. Kurallar çalışıyor, artık bir sonraki ağa geçebilirsin.',
              },
            ],
          },
        ],
        prompt: 'Mainnet’e giden güvenli yol hangisi? Adımları sırala',
        lines: [
          'Ağ olmadan, bilgisayarın belleğinde çalışan testler',
          'Kendi bilgisayarında kurduğun bir ağ',
          'Test token’ları kullanılan Preprod',
          'Gerçek ağ, yani Mainnet',
        ],
        explain:
          'Her adımda başka türden hatalar ortaya çıkar. Bir hatayı ne kadar erken bulursan düzeltmesi o kadar ucuz olur.',
      },
    ],
  },
};
