import type { LessonText } from '../translate';

export const lessons12to23: Record<number, LessonText> = {
  12: {
    title: 'Bir Kanıt Neyi Gösterir?',
    summary:
      'Doğrulayan kişi, söylenenin doğru olduğunu öğrenir ama neden doğru olduğunu öğrenmez.',
    steps: [
      {
        learn: [
          {
            heading: 'Bana göstermeden beni ikna et',
            body: [
              'Bir şeyi genellikle göstererek kanıtlarsın: kimliğini, hesap dökümünü, şifreni. Karşındaki de böylece bilmesi gerekenden fazlasını öğrenir.',
              'Sıfır bilgi kanıtı bu ikisini ayırır. Karşındaki, söylediğinin doğru olduğundan emin olur ama arkasındaki sırrı yine de bilmez.',
              'Bu imkânsız gibi gelir, o yüzden hemen inanma. Bu derste kendin deneyebileceğin bir mağara var. Midnight’ın tamamı bu fikre dayanır.',
            ],
          },
        ],
        heading: 'Herkese açık iddia, gizli tanık',
        body: [
          'İddia (statement), doğru olduğunu göstermek istediğin cümledir ve herkese açıktır. Tanık (witness) ise bu cümleyi doğru yapan gizli bilgidir.',
          'Doğrulayan yalnızca kanıtı kontrol eder, tanığı hiçbir zaman görmez.',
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
            heading: 'Bir iddia, arkasında bir sır',
            body: [
              'İddia şu: “Ana’nın bakiyesi n’den büyük.” Bunu kanıtlayan bakiye ise Ana’nın cihazında gizli kalıyor.',
            ],
            tasks: [
              {
                todo: 'n yerine 20 yazıp sor.',
                why: 'Bakiyenin 20’den büyük olduğundan eminsin ama tam olarak kaç olduğunu hâlâ bilmiyorsun.',
              },
            ],
          },
        ],
        prompt:
          'Üyelere özel bir atölyeye kaydoluyorsun ve üyeliğini kanıtlıyorsun. Buradaki tanık (witness) hangisidir?',
        options: [
          'Gizli üyelik belgen ve içindeki bilgiler',
          'Atölyenin adı',
          'Belge verebilen kurumların listesi',
          'Doğrulayanın verdiği cevap',
        ],
        explain: 'Tanık, kuralın sağlandığını göstermek için kullanılan gizli bilgidir.',
      },
      {
        heading: 'İki yolu olan mağara',
        body: [
          'Bir mağarada iki yol, kilitli bir kapıyla birbirine bağlanıyor. Anahtarı olan kişi, hangi çıkışı söylersen söyle oradan çıkabilir.',
          'Anahtarı olmayan ise şansına güvenmek zorundadır. Üst üste on kez doğru çıkıştan çıkma ihtimali 1.024’te 1’dir.',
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
            heading: 'Mağarada kendin dene',
            body: [
              'İçerideki iki yolu, şifreli bir kapı birbirine bağlıyor. Sen bir yoldan giriyorsun, sonra sana hangi taraftan çıkman gerektiği söyleniyor.',
            ],
            tasks: [
              {
                todo: 'Bu kez şifreyi biliyorsun. Beş turu da geç.',
                why: 'Şifreyi bilmeyen biri bunu 32 denemede yalnızca bir kez başarabilirdi. Üstelik sen şifreyi kimseye söylemedin.',
              },
              {
                todo: 'Şimdi şifreyi bilmeden oyna, yakalanana kadar devam et.',
                why: 'Şans bir iki tur yardım edebilir. Ama tur sayısı arttıkça yakalanmamak neredeyse imkânsızlaşır.',
              },
            ],
          },
        ],
        prompt: 'Bu cümle hangi özelliği anlatıyor?',
        labels: ['Tamlık', 'Sağlamlık', 'Sıfır bilgi'],
        items: [
          'İddia doğruysa, dürüst biri bunu sana kanıtlayabilir',
          'İddia yanlışsa, kanıtın kabul edilmesi neredeyse imkânsızdır',
          'Gizli bilgi hakkında fazladan hiçbir şey öğrenmezsin',
        ],
        explain:
          'Bu üç özelliğin İngilizce adları sırasıyla completeness, soundness ve zero knowledge’dır.',
      },
      {
        prompt:
          'Şartları sağlamayan biri, geçerli bir kanıtla içeri girmeyi başardı. Neyi kontrol edersin?',
        options: [
          'Sistemin sağlamlığını ve kuralda bir koşulun unutulup unutulmadığını',
          'Yalnızca kanıt dosyasının boyutunu',
          'Yaka kartının rengini',
          'Tanığın yayınlanıp yayınlanmadığını',
        ],
        explain:
          'Kanıt, yalnızca yazdığın kurala uyulduğunu gösterir. Kuralda bir eksik varsa sağlam bir sistem o eksik kuralı da sorunsuz kanıtlar.',
      },
    ],
  },
  13: {
    title: 'Kanıt Sistemi Seçmek',
    summary:
      'Kanıtın boyutunu, hazırlama ve kontrol süresini, gereken kurulumu karşılaştır. Bunu gerçek cihazlarda yap.',
    steps: [
      {
        learn: [
          {
            heading: '“Peki en iyisi hangisi?”',
            body: [
              'Er ya da geç Groth16, PLONK ya da STARK gibi isimlerle karşılaşacaksın. Yanında da çoğu zaman birinin diğerlerinden üstün olduğu iddiası olacak.',
              'O zaman şunu sor: Ne için en iyisi? Biri çok küçük kanıtlar üretir ama özel bir tören gerektirir. Diğeri tören gerektirmez ama kanıtları büyüktür. Bilgisayarda hızlı çalışan bir sistem telefonda hiç çalışmayabilir.',
              'Burada matematik yapmayacaksın. Biri sana bir kanıt sistemini övdüğünde hangi soruları sorman gerektiğini öğreneceksin.',
            ],
          },
        ],
        heading: 'Her durumda en iyisi olan bir sistem yok',
        body: [
          'Her kanıt sistemi bir konuda iyidir, başka bir konuda geride kalır. Önemli olan, senin devrenin kullanıcılarının cihazlarında nasıl çalıştığıdır.',
        ],
        art: String.raw`
              kurulum       kanıt
 Groth16      devre başına  kısa
 PLONK        bir kez       kısa
 Bulletproofs gerekmez      orta
 STARK        gerekmez      büyük`,
      },
      {
        learn: [
          {
            heading: 'Kurulum (setup) ne demek?',
            body: [
              'Bazı kanıt sistemleri, ilk kanıttan önce herkesin kullanacağı ortak sayılar ister. Bu sayılar bir törende (ceremony) üretilir. Üretirken kullanılan sırrı bilen biri sahte kanıtlar hazırlayabilir.',
            ],
            notes: [
              'Böyle bir tören gerektirir. Groth16 her devre için ayrı bir tören ister. PLONK’ta ise tek bir tören birçok devre için kullanılabilir.',
              'Gizli bir tören gerektirmez. STARK ve Bulletproofs böyledir.',
            ],
          },
        ],
        prompt: 'Bu sistemin kurulumu hangi türdendir?',
        labels: ['Şeffaf', 'Yapılandırılmış'],
        items: ['Groth16', 'STARK ailesi', 'İlk PLONK', 'Bulletproofs'],
        explain:
          'Groth16 her devre için yeniden kurulum gerektirir. İlk PLONK sürümünde ise aynı kurulum başka devreler için de kullanılabilir.',
      },
      {
        prompt:
          'Kanıt, dizüstü bilgisayarda iki saniyede hazırlanıyor ama telefonda bellek yetmiyor. Neyi ölçmelisin?',
        options: [
          'Kanıt hazırlanırken kullanılan en yüksek belleği ve geçen süreyi',
          'Kanıtın ne kadar hızlı kontrol edildiğini',
          'Uygulamanın logosunu',
          'Blok gezginindeki işlem sayısını',
        ],
        explain:
          'Kullanıcılar kanıtı hazırlayamıyorsa onun çok hızlı kontrol edilebilmesinin bir faydası olmaz.',
      },
      {
        prompt:
          'Bir kurulum birçok devre için yeniden kullanılabiliyor. Bu, ona güvenmek gerekmediği anlamına gelir mi?',
        options: [
          'Hayır, yine de kurulum töreninin doğru yapıldığına güvenmek gerekebilir',
          'Evet, yeniden kullanılabiliyorsa güvenmek gerekmez',
          'Evet, kanıtlar kısaysa',
          'Yalnızca STARK’larda bu anlama gelir',
        ],
        explain:
          'Törene katılanlardan en az birinin kendi sırrını gerçekten yok etmiş olması gerekir. Tek bir dürüst katılımcı bile yeterlidir.',
        art: String.raw`
 tören

 (1) sırrını sakladı
 (2) sırrını sakladı
 (3) sırrını «yok etti»
 (4) sırrını sakladı

 tek bir dürüst kişi yeter`,
      },
    ],
  },
  14: {
    title: 'Herkes Yine de Neyi Öğrenebilir?',
    summary: 'Kanıt gizli bilgiyi saklar. Ama etrafta kalan ipuçlarını düşünmek senin işin.',
    steps: [
      {
        learn: [
          {
            heading: 'Kanıt kusursuz ama yine de herkes biliyor',
            body: [
              'Maskeli bir baloya kusursuz bir kostümle gittiğini düşün. Ama kapıya kendi arabanla geliyorsun. Kimse yüzünü görmedi, yine de herkes kim olduğunu biliyor.',
              'Gizli uygulamalarda da durum aynıdır. Kanıt, içindeki bilgiyi gizler. Ama işlemin saati, tutarı ya da o anda artan bir sayaç seni yine de ele verebilir.',
              'Bu açıkları senin yerine kapatan bir araç yok. Onları kendin bulman gerekir. Bu ders, onları fark etmeni sağlayacak.',
            ],
          },
        ],
        heading: 'Bir yerde gizli, başka yerde açık',
        body: [
          'Kanıt, belgendeki bilgileri gizleyebilir. Ama işlemin saati, adresin, ödediğin ücret ya da sosyal medyadaki bir teşekkür mesajı yine de kim olduğunu ele verebilir.',
        ],
        art: String.raw`
 zincirde     üye: ########
 saat         14:02:11
 web sitesi   "«teşekkürler @sam!»"
              14:02’de atıldı
 ----------------------------
 oysa kanıt kusursuzdu`,
      },
      {
        learn: [
          {
            heading: 'Gizli sanılan bir oylama',
            body: [
              'Bu oylamada kimin neye oy verdiği hiçbir yere yazılmıyor. Oy verirken ledger’ı dikkatle izle.',
            ],
            tasks: [
              {
                todo: 'Ana olarak “evet” oyu ver.',
                why: 'Ana oy verdiği anda “evet” sayacı arttı. O anda izleyen herkes Ana’nın ne oy verdiğini öğrendi.',
              },
              {
                todo: 'Ben olarak “hayır” oyu ver.',
                why: 'Aynı bilgi yine ortaya çıktı. Kanıtta bir sorun yoktu, sorun oylamanın tasarımındaydı.',
              },
            ],
          },
        ],
        prompt: 'Gizlilik tasarlarken her bilgiyi doğru yere yerleştir',
        labels: ['Doğrulayan görmeli', 'Herkes görebilir', 'Kullanıcıda kalmalı'],
        items: [
          'Kişinin üye olduğunu gösteren kanıt',
          'İşlemin yapıldığı saat',
          'Üyelik belgesinin kendisi',
          'Atölyenin kaç kişilik olduğu',
        ],
        explain: 'Bilgileri nerede saklayacağına karar vermeden önce böyle bir tablo hazırla.',
      },
      {
        prompt:
          'Kayıt işlemi gizli ama sitedeki bir analiz aracı kullanıcı kimliklerini kaydediyor. Ne yapmalısın?',
        options: [
          'Aracın hangi bilgileri toplayıp nereye gönderdiğini incelemeliyim',
          'Hiçbir şey, kanıt bunu da gizler',
          'Kanıtı büyütmeliyim',
          'Blokzinciri kapatmalıyım',
        ],
        explain:
          'Kanıt yalnızca kendi içindeki bilgileri gizler. Sitenin başka araçlara gönderdiği bilgileri gizleyemez.',
      },
      {
        learn: [
          {
            heading: 'Birlikte okunan iki liste',
            body: [
              'Tek başına zararsız görünen iki liste yan yana gelince bir sırrı ortaya çıkarabilir.',
            ],
            art: String.raw`
 zincir              kapı kamerası
 18:02  ########     18:02  «Sam»
 18:07  ########     18:07  «Mia»
 18:31  ########     18:31  «Joe»`,
          },
        ],
        prompt: 'Bir işlemin saati, gizliliğe nasıl zarar verebilir?',
        options: [
          'Başka bir yerde görülen bir şeyle eşleştirilebilir',
          'Gizli anahtarı ortaya çıkarır',
          'Kanıtı geçersiz hale getirir',
          'Hiçbir şekilde zarar veremez',
        ],
        explain:
          'Tek başına bir şey anlatmayan iki bilgi, bir araya gelince bir kişiyi gösterebilir.',
      },
    ],
  },
  15: {
    title: 'Kanıtı Uygulamana Göre Seç',
    summary: 'Yanlış bilgiyle yapılan doğru bir hesap, yine yanlış bir sonuç verir.',
    steps: [
      {
        learn: [
          {
            heading: 'Kanıtlandı, peki doğru mu?',
            body: [
              '“Matematiksel olarak kanıtlandı” sözü tartışmayı bitirmiş gibi gelir. Oysa kanıt yalnızca bir hesabın belirli sayılarla doğru yapıldığını söyler. O sayıların nereden geldiği ayrı bir konudur.',
              'Biri yaşını yanlış yazarsa elinde yanlış bir yaş hakkında kusursuz bir kanıt olur.',
              'Bu yüzden kanıt kullanan bir uygulama yapmadan önce iki şeyi sor: Tam olarak neyi bilmem gerekiyor? Bunu bir kanıt gösterebilir mi?',
            ],
          },
        ],
        heading: 'Eksik bilgi, geçerli kanıt',
        body: [
          'Kanıt, verilen kayıtların toplamının doğru hesaplandığını gösterebilir. Ama baştan listeye alınmamış bir kaydı fark edemez.',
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
            heading: 'Kanıtın bilemeyeceği şey',
            body: [
              'Kanıt, hesabın doğru yapıldığını gösterir. Hesapta kullanılan sayının gerçek olup olmadığını ise bilemez.',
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
        prompt: 'Bunu kanıt gösterebilir mi, yoksa başka bir delil mi gerekir?',
        labels: ['Kanıt gösterebilir', 'Başka delil gerekir'],
        items: [
          'Toplamın doğru hesaplandığı',
          'Hiçbir kaydın listeden çıkarılmadığı',
          'Oyun, oy hakkı olan birinden geldiği',
          'Kimsenin oy vermeye zorlanmadığı',
        ],
        explain:
          'Her zaman şunu sor: Bu kanıt hazırlanırken hangi bilgiler kullanıldı ve onlar nereden geldi?',
      },
      {
        learn: [
          {
            heading: 'Girme hakkı var ama kaç kez?',
            body: [
              'Ben üye listesinde ve bunu kanıtlayabiliyor. Ama yalnızca üyeliği kanıtlatmak, Ben’in ikinci kez girmesini engellemez.',
            ],
            tasks: [
              {
                todo: 'Ben olarak içeri gir.',
                why: 'Üye olduğunu kanıtladı, kim olduğu ise görünmedi.',
              },
              {
                todo: 'Ben olarak bir kez daha girmeyi dene.',
                why: 'Onu ikinci bir kural durdurdu: Her üye yalnızca bir kez girebilir. Üyelik kanıtı tek başına bunu sağlamazdı.',
              },
            ],
          },
        ],
        prompt:
          'Bir oylamada seçmenler oy hakları olduğunu kanıtlayabiliyor. Başka neye ihtiyaç var?',
        options: [
          'Kimsenin iki kez oy verememesini sağlayan bir kurala',
          'Oy verenlerin adlarının yayınlanmasına',
          'Daha büyük bir kanıta',
          'Fiyatı olan bir token’a',
        ],
        explain:
          '“Oy hakkı var mı?” ile “Daha önce oy verdi mi?” iki ayrı sorudur ve ikisi için de ayrı bir kural gerekir.',
      },
      {
        prompt:
          'Bir grup işlemin doğru yapıldığı kanıtlandı. Bu, işlemlerdeki bilgilerin gizli olduğu anlamına da gelir mi?',
        options: [
          'Gelmeyebilir, çünkü bunlar iki ayrı özelliktir',
          'Evet, her zaman',
          'Evet, kanıt hızlı hazırlanıyorsa',
          'Yalnızca cuma günleri',
        ],
        explain:
          'Bir sistem hesabın doğruluğunu kanıtlayıp bilgileri yine de herkese açık bırakabilir. Gizlilik ayrıca tasarlanmalıdır.',
      },
    ],
  },
  16: {
    title: 'Gerçek Projeler Bize Ne Öğretiyor?',
    summary:
      'Bugün çalışan projeler kanıtları gizlilik, kimlik, ölçekleme ve geçmişi küçültmek için kullanıyor.',
    steps: [
      {
        learn: [
          {
            heading: 'Bunları gerçekten kullanan var mı?',
            body: [
              'Dört ders boyunca teori gördün, bu soruyu sormak hakkın. Cevap evet, üstelik çok farklı işler için: gizli ödemeler, kimlik doğrulama, daha az yere daha çok işlem sığdırma.',
              'Kendin bir şey yapmadan önce başkalarına bakmak faydalıdır. Neyin işe yaradığını görürsün. “Sıfır bilgi kanıtı kullanıyor” cümlesinin, neyin gizli olduğunu henüz söylemediğini de fark edersin.',
              'Bundan sonra Midnight’ı diğerlerinden ayıran şeyi anlatmak da senin için kolaylaşacak.',
            ],
          },
        ],
        heading: 'Aynı araç, farklı amaçlar',
        body: [
          'Bu projelerin hepsi sıfır bilgi kanıtlarından yararlanıyor ama her biri farklı bir şeyi kanıtlıyor.',
        ],
        art: String.raw`
 Zcash        gizli ödemeler
 Privado ID   kimlik belgeleri
 ZKsync       ölçekleme
 Starknet     ölçekleme
 Mina         iç içe kanıtlar`,
      },
      {
        learn: [
          {
            heading: 'Beş projeyi kısaca tanı',
            body: [
              'Ayrıntıları ezberlemen gerekmez. Her projenin kanıtları ne için kullandığını bilmen yeterli.',
            ],
            notes: [
              'Gönderenin, alıcının ve tutarın gizli kalabildiği ödemeler.',
              'Belgeni göstermeden, kendinle ilgili bir bilginin doğru olduğunu kanıtlarsın.',
              'Çok sayıda işlemi tek bir kanıtta toplar, böylece zincirde daha az yer kaplar.',
              'Her yeni kanıt bir önceki kanıtı da kapsar, o da ondan öncekini. Böylece zincir küçük kalır.',
            ],
          },
        ],
        prompt: 'Bu proje, kanıtları en çok ne için kullanıyor?',
        labels: ['Ödeme', 'Kimlik', 'Ölçekleme', 'İç içe kanıt'],
        items: ['Zcash', 'Privado ID', 'Starknet', 'Mina'],
        explain: 'Bir projeyi, kullandığı havalı kelimelerle değil, çözdüğü sorunla hatırla.',
      },
      {
        prompt:
          'Büyük bir işlem grubunun doğruluğunu ucuza kontrol etmek istiyorsun. Hangi örneğe bakarsın?',
        options: ['ZKsync ya da Starknet', 'Privado ID', 'Tornado Cash', 'Kâğıt bir fiş'],
        explain:
          'Bu projelerde tek bir kanıtı kontrol etmek, bütün işlem grubunun doğru olduğunu görmek için yeterlidir.',
      },
      {
        prompt:
          'Küçük bir kanıt, zincirin bütün geçmişinin doğru olduğunu gösteriyor. Bu durumda bütün verilere sahip misin?',
        options: [
          'Hayır, verilerin nerede saklandığını ayrıca öğrenmem gerekir',
          'Evet, hepsi kanıtın içindedir',
          'Evet, kanıtlar bütün verileri saklar',
          'Yalnızca kanıtlar iç içeyse',
        ],
        explain: 'Geçmişin doğru olduğunu kanıtlamak başka, o geçmişi saklamak başkadır.',
        art: String.raw`
 [tx][tx][tx][tx][tx][tx]
            |
            v
        «[kanıt]»

 hızlıca kontrol edilir
 ama verinin kopyası değildir`,
      },
    ],
  },
  17: {
    title: 'Neyin Açıklanacağına Karar Vermek',
    summary:
      'Her bilgi için ayrı ayrı karar ver: Herkese açık mı, gizli mi? Tek bir benzersiz ayrıntı bile kimliği ele verebilir.',
    steps: [
      {
        learn: [
          {
            heading: 'Her şeyi gizle mi, her şeyi göster mi?',
            body: [
              'Her şey gizli olursa kurallara uyulup uyulmadığını kimse kontrol edemez. Her şey açık olursa da kimse uygulamanı kişisel bir iş için kullanmak istemez. İşe yarayan uygulamalar bu ikisinin arasındadır.',
              'Midnight’ta her bilgi için ayrı ayrı karar verebilirsin. Bu bir özgürlüktür ama aynı zamanda bir sorumluluktur, çünkü bu kararı senin yerine kimse vermez.',
              'Bu derste bunu bir örnek üzerinde deneyeceksin. Compact’in, bir bilgiyi yanlışlıkla yayınlamanı nasıl engellediğini de göreceksin.',
            ],
          },
        ],
        heading: 'Herkesin neyi göreceğini sen seçersin',
        body: [
          'Midnight uygulamalarında bir kuralın sağlandığını herkes kontrol edebilir, ayrıntılar ise gizli kalabilir. Hangi bilginin nerede duracağına sen karar verirsin.',
        ],
        art: String.raw`
 HERKES GÖRÜR
 atölye      Cmt 14:00
 kalan yer   20 yerden 6’sı
 üye mi?     «kanıtlandı»

 GİZLİ KALIR
 ad          ##############
 seri no     ##############`,
      },
      {
        learn: [
          {
            heading: 'Herkese ne gider, sende ne kalır?',
            body: [
              'Bu sözleşmeyi tasarlayan kişi şuna karar vermiş: Teklif sende kalacak, zincire yalnızca mühürlü zarf gidecek. Çağrıdan sonra iki kutuyu karşılaştır.',
            ],
            tasks: [
              {
                todo: 'Ana olarak 40’lık bir teklif mühürle.',
                why: 'Soldaki kutuyu herkes görüyor, sağdaki ise yalnızca sende. Tasarımcı olarak bu sınırı nereye çizeceğine sen karar verirsin.',
              },
            ],
          },
        ],
        prompt: 'Bir atölye kaydında hangi bilgi herkese açık, hangisi gizli olmalı?',
        labels: ['Herkese açık', 'Gizli'],
        items: [
          'Atölyenin başlama saati',
          'Kalan yer sayısı',
          'Katılımcının adı',
          'Üyelik belgesinin seri numarası',
          'Kaç kişinin ücretinin sponsorlarca ödendiği',
        ],
        explain: 'Belirli bir kişiyi gösterebilecek her bilgi gizli kalmalı.',
      },
      {
        prompt: 'Bu tasarımlardan hangisi mantıklı?',
        options: [
          'Yer sayısını yayınlamak, belgelerin seri numarasını gizli tutmak',
          'Herkes kontrol edebilsin diye seri numaralarını yayınlamak',
          'Başvuranların listesini yayınlamak',
          'Atölyenin başlama saatini gizlemek',
        ],
        explain:
          'Her belgenin seri numarası farklıdır. Bu yüzden numara, belgenin kime ait olduğunu ele verebilir.',
      },
      {
        prompt: 'Kanıtın hangi kuralı kontrol edeceğine kim karar verir?',
        options: [
          'Uygulamanın kurallarını belirleyen ve kodlayan kişiler',
          'Ağ, kendiliğinden karar verir',
          'Kullanıcının cüzdanı',
          'Zinciri okuyan herhangi biri',
        ],
        explain:
          'Ağ yalnızca kanıtın geçerli olup olmadığını kontrol eder. Kuralın kendisini sen yazarsın.',
      },
      {
        learn: [
          {
            heading: 'Bu kez bilerek yayınla',
            body: [
              'Bu sözleşmenin amacı bir mesajı herkese göstermek. Koddaki disclose kelimesi, “bunu bilerek açıklıyorum” demektir.',
            ],
            tasks: [
              {
                todo: 'Bir mesaj yazıp kaydet.',
                why: 'Mesajın ledger’da kelimesi kelimesine görünüyor. disclose yazılmasaydı bu sözleşme derlenmezdi bile.',
              },
            ],
          },
        ],
        prompt: 'Mesajı bilerek herkese açık yapan kelimeyi tamamla',
        explain:
          'disclose(), gizli olabilecek bir değeri bilerek açıkladığını gösterir. Yazmazsan derleyici hata verir, böylece bir bilgiyi yanlışlıkla yayınlamazsın.',
      },
    ],
  },
  18: {
    title: 'Hesaplar ve Harcanmamış Çıktılar',
    summary: 'Aynı bakiyeyi kaydetmenin iki farklı yolu var.',
    steps: [
      {
        learn: [
          {
            heading: 'Paran aslında nasıl tutuluyor?',
            body: [
              'Cüzdanın sana tek bir sayı gösterir. Arkasında gerçekten tek bir sayı olabilir ya da cüzdanın senin için topladığı birkaç parça olabilir. Dışarıdan bakınca bu fark anlaşılmaz.',
              'Ama ilk başta tuhaf gelen şeyleri açıklar: Neden “para üstü” var? Yeterli paran olduğu halde bir ödeme neden bekliyor? Neden bazı işlemler aynı anda yapılabiliyor, bazıları yapılamıyor?',
              'Midnight bu iki yöntemi de kullanır. Bu yüzden aralarındaki farkı bilmek işine yarayacak.',
            ],
          },
        ],
        heading: 'Tek bir sayı ya da birçok parça',
        body: [
          'Bir kulübün 10 kredisi var ve 4’ünü gönderiyor. Hesap modelinde yalnızca bir sayı değişir: 10 yerine 6 yazılır.',
          'Çıktı (UTXO) modelinde kulübün elinde 7’lik ve 3’lük iki parça vardır. 7’lik parçayı bütünüyle harcar ve para üstü olarak 3’lük yeni bir parça alır.',
        ],
        art: String.raw`
 HESAP      10  --->  6

 ÇIKTILAR  [7]  --->  [4] giden
                      [«3»] para üstü
           [3]  --->  [3] duruyor`,
      },
      {
        prompt: 'Çıktı modelinde kulüp 4 kredi gönderdi. Şimdi elinde ne var?',
        options: [
          'Toplam 6 kredi, iki tane 3’lük parça halinde',
          'Toplam 3 kredi, tek parça halinde',
          'Toplam 7 kredi, tek parça halinde',
          'Hâlâ 10 kredi',
        ],
        explain:
          'Parçalardan biri para üstü olarak geri geldi. Diğeri zaten elindeydi ve hiç harcanmadı.',
      },
      {
        learn: [
          {
            heading: 'Parça harca, yeni parça al',
            body: [
              'Bu modelde tek bir bakiyen yoktur, elinde parçalar vardır. Ödeme yaparken eski parçalar tükenir, yerlerine yenileri oluşur.',
            ],
            tasks: [
              {
                todo: '60’lık ödemeyi yetmeyen parçalarla dene.',
                why: 'Reddedildi. Seçtiğin parçalar ödemenin yanında işlem ücretini de karşılamalı.',
              },
              {
                todo: 'Şimdi yeterli parçalarla öde.',
                why: 'Harcadığın parçalar yok oldu. Para üstün ise sana ait yeni bir parça olarak geldi.',
              },
            ],
          },
        ],
        prompt:
          'Kulüp 6 kredi göndermek için 9’luk bir parça harcıyor. Ücret olmadığına göre para üstü ne kadar?',
        options: ['3 kredi', '6 kredi', '9 kredi', '0'],
        explain: 'Parça bütünüyle harcanır, 9 − 6 = 3 kredi para üstü olarak geri gelir.',
      },
      {
        prompt: 'İki işlemden yalnızca biri başarılı olabiliyor. Bunun sebebi ne olabilir?',
        options: [
          'İkisi de aynı parçayı harcamak ya da aynı ortak bilgiyi değiştirmek istiyordur',
          'İkisi de aynı gün gönderilmiştir',
          'Ücretleri birbirinden farklıdır',
          'Farklı cüzdanlardan gönderilmişlerdir',
        ],
        explain:
          'Herkesin kendi parçasını harcaması çakışmaları azaltır ama tamamen ortadan kaldırmaz.',
      },
      {
        prompt: 'Bu soru neyle ilgili?',
        labels: ['Bilgi nasıl saklanıyor?', 'Kim neyi görüyor?'],
        items: [
          'Hesap modeli mi, UTXO modeli mi?',
          'Gönderilen tutar görünüyor mu?',
          'Bir parçanın nereden nereye gittiği izlenebiliyor mu?',
          'Herkes aynı sayacı mı kullanıyor?',
        ],
        explain:
          'UTXO modeli kullanmak tek başına gizlilik sağlamaz. Bir UTXO herkese açık da olabilir, gizli (shielded) de.',
      },
    ],
  },
  19: {
    title: 'Kachina: Ortak Durum ve Gizli Durum',
    summary:
      'Gizli bilgini göstermeden herkese açık bir değişiklik yapabilirsin. Yeter ki değişiklik, ortak durumun kurallarına uysun.',
    steps: [
      {
        learn: [
          {
            heading: 'Göremedikleri bir şeyi nasıl kontrol ediyorlar?',
            body: [
              'Genelde ağdaki herkes sözleşmeyi aynı verilerle çalıştırır ve sonuçları karşılaştırır. Gizli verilerde bu mümkün değildir, çünkü o veriler başka kimsede yoktur.',
              'Bu yüzden iş ikiye bölünür. Gizli kısım senin cihazında çalışır. Ağa ise yalnızca yapmak istediğin değişiklik ve bunun kurallara uyduğunu gösteren bir kanıt gider.',
              'Midnight’ın özü bu iş bölümüdür. İleride sözleşme yazarken her değer için kendine soracaksın: Bu hangi tarafta duruyor?',
            ],
          },
        ],
        heading: 'Bir sözleşmenin iki tarafı',
        body: [
          'Kachina, Midnight sözleşmelerinin dayandığı modeldir. Sözleşme senin cihazında gizli bilgini kullanır ve ortak durumda yapılacak bir değişiklik önerir. Bu değişikliğin kurala uygun olduğunu herkes kontrol edebilir.',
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
            heading: 'İki kanıt aynı sayıyı değiştirmek istiyor',
            body: [
              'Bu sözleşme ziyaretçileri sayıyor: Mevcut sayıyı okuyor, bir fazlasını yazıyor. Ana ve Ben kendi kanıtlarını doğru şekilde hazırladı.',
            ],
            tasks: [
              {
                todo: 'İki işlemi de aynı anda gönder.',
                why: 'Ben’in kanıtı ulaştığında ortaktaki sayı çoktan değişmişti. Kanıt hazırlandığında doğruydu ama artık eskimişti.',
              },
            ],
          },
        ],
        prompt: 'İki kişinin de kanıtı geçerli ama tek bir yer kaldı. Ne olur?',
        options: [
          'İşlemi önce kabul edilen yeri alır, diğeri “yer yok” diye reddedilir',
          'İkisi de yer alır',
          'İkisi de yer alamaz',
          'Yer ikisi arasında paylaştırılır',
        ],
        explain: 'Her işlem, ağa ulaştığı andaki duruma göre kontrol edilir.',
      },
      {
        prompt: 'Yer kalmadığı için kaydolamayan kişi hâlâ üye midir?',
        options: [
          'Evet, üye olmak ile boş yer bulmak ayrı şeylerdir',
          'Hayır, kanıtı yok edilmiştir',
          'Hayır, üyeliği de sona ermiştir',
          'Yalnızca yeniden ödeme yaparsa',
        ],
        explain: 'Belgesinde hiçbir sorun yok, yalnızca salon dolu.',
      },
      {
        prompt: 'Önerilen bir değişiklik, kurallara hangi anda uygun olmalıdır?',
        options: [
          'Ağ onu kabul ederken, ortak durumun o anki haline göre',
          'Yalnızca hazırlandığı anda',
          'Yalnızca kullanıcı giriş yaptığında',
          'Kanıtı varsa hiçbir zaman uygun olması gerekmez',
        ],
        explain:
          'Sen işlemi hazırladıktan sonra ortak durum değişmiş olabilir. Bu yüzden son kontrol, kabul edilirken yapılır.',
      },
      {
        learn: [
          {
            heading: 'Bir çağrının iki tarafına da bak',
            body: ['Her çağrının herkese açık bir tarafı, bir de gizli tarafı vardır.'],
            tasks: [
              {
                todo: 'Ana olarak bir sayıyı kilitle.',
                why: 'Sayı ve anahtarın parmak izi ortak tarafta duruyor. Gizli anahtar ise yalnızca Ana’nın cihazında.',
              },
            ],
          },
        ],
        prompt: 'Bu bilgi nerede durmalı?',
        labels: ['Ortak durumda', 'Gizli durumda'],
        items: [
          'Dolan yerlerin sayısı',
          'Üyelik belgen',
          'Kayıtların açık olup olmadığı',
          'Doğum tarihin',
        ],
        explain:
          'Yer sayısını herkesin bilmesi gerekir. Doğum tarihini ise kimsenin bilmesine gerek yok.',
      },
    ],
  },
  20: {
    title: 'Gizli ve Herkese Açık İşlemler',
    summary: 'Gizli (shielded) işlemler belirli bilgileri korur. Seni tamamen görünmez yapmaz.',
    steps: [
      {
        learn: [
          {
            heading: 'Göremediğin bir şeyin üstünü nasıl çizersin?',
            body: [
              'Ödemeler herkese açıksa bir coin’in harcanıp harcanmadığını görmek kolaydır. Gizliyse bir sorun çıkar: Birinin aynı gizli coin’i iki kez harcadığını ağ nasıl fark edecek?',
              'Çözüm iki ayrı işarettir. Biri “burada bir şey var” der, diğeri “bir şey kullanıldı” der. Hangi iki işaretin birbirine ait olduğunu ise kimse anlayamaz.',
              'Aynı yöntemi oylama, kupon ve bilet gibi işler için kendi sözleşmelerinde de kullanacaksın.',
            ],
          },
        ],
        heading: 'Önce taahhüt, harcanınca nullifier',
        body: [
          'Taahhüt (commitment), gizli bir değerin yerine zincire yazılan mühürlü bir zarf gibidir. O değer kullanıldığında zincire bir nullifier yazılır. Nullifier “biri kullanıldı” der ama hangisinin kullanıldığını göstermez.',
        ],
        art: String.raw`
 HERKESE AÇIK (UNSHIELDED)
 çıktı #12 --> harcandı  Mert’e 40

 GİZLİ (SHIELDED)
 taahhüt      9f3c...
 taahhüt      02ab...
 taahhüt      e771...
 nullifier    «51d0...» hangisi?`,
      },
      {
        learn: [
          {
            heading: 'Üzerinde isim yazmayan bir koçan',
            body: [
              'Ana ve Ben üye listesinde. İçeri giren her üyenin koçanı used listesine ekleniyor, böylece kimse ikinci kez giremiyor.',
            ],
            tasks: [
              {
                todo: 'Ben olarak içeri gir.',
                why: 'used listesine bir koçan eklendi. İşte nullifier budur. Ona bakarak girenin Ana mı Ben mi olduğunu kimse anlayamaz.',
              },
              {
                todo: 'Ben olarak bir kez daha dene.',
                why: 'Aynı gizli anahtardan hep aynı koçan çıkar. Koçan listede olduğu için reddedildi.',
              },
            ],
          },
        ],
        prompt: 'Bu cümle hangisini anlatıyor?',
        labels: ['Taahhüt', 'Nullifier'],
        items: [
          'Gizli bir değerin yerine zincirde durur',
          'Bir şeyin kullanıldığını gösterir',
          'Aynı token’ın iki kez harcanmasını engeller',
        ],
        explain: 'Taahhüt değeri gizler, nullifier ise onun ikinci kez kullanılmasını engeller.',
      },
      {
        prompt:
          'Bir topluluk, hazinesinden yapılan ödemeleri herkesin inceleyebilmesini istiyor. Hangisi uygundur?',
        options: [
          'Herkese açık (unshielded) işlemler',
          'Yalnızca gizli (shielded) işlemler',
          'Hiç kayıt tutmamak',
          'Kimseyle paylaşılmayan bir tablo',
        ],
        explain:
          'Burada istenen şey zaten ödemelerin görünmesi. Gizlilik her durumda doğru seçim değildir.',
      },
      {
        prompt: 'Gizli (shielded) bir ödeme yaptın. Yine de hakkında bir şey öğrenilebilir mi?',
        options: [
          'Evet, herkese açık alanlar ve zincir dışındaki kayıtlar ipucu verebilir',
          'Hayır, her şey gizlidir',
          'Yalnızca gizli anahtarım öğrenilebilir',
          'Yalnızca test ağlarında öğrenilebilir',
        ],
        explain:
          'Shielded bir işlem tutarı ve sahibini gizler. İşlemin ne zaman yapıldığı gibi bilgiler ise görünmeye devam eder.',
      },
    ],
  },
  21: {
    title: 'Düğmeye Bastıktan Sonra: Bir İşlemin Yolu',
    summary: 'Bir işlemin gönderilmesi, bloğa girmesi ve başarılı olması üç ayrı şeydir.',
    steps: [
      {
        learn: [
          {
            heading: '“Gönderildi” demek “tamamlandı” demek değil',
            body: [
              'Bir düğmeye basıyorsun, ekranda bir tekerlek dönmeye başlıyor. O sırada neler oluyor? İşlemin gerçekten başarılı olduğundan ne zaman emin olabilirsin?',
              'Uygulamalardaki birçok hata erken sevinmekten kaynaklanır: İşlem yalnızca gönderilmiştir ama sayfada “başarılı” yazar.',
              'Aradaki aşamaları bilirsen bu tür mesajları doğru yorumlarsın. İleride kendi kullanıcılarına da daha doğru mesajlar yazarsın.',
            ],
          },
        ],
        heading: 'Bir işlem hangi aşamalardan geçer?',
        body: [
          'Bir işlem bloğa girmiş olabilir ama istediğin şeyi yine de yapamamış olabilir.',
          'Midnight bir işlemi iki kısma ayırır. Ücret gibi kesin gerçekleşecek etkiler bir kısımda, başarısız olabilecek asıl işlem diğer kısımdadır.',
        ],
        art: String.raw`
 hazırla --> kanıtla --> gönder
                         |
                         v
                     bloğa girdi
                       /    \
                kesin     belirsiz
                ücret     «boş yer?»`,
      },
      {
        learn: [
          {
            heading: 'Bir bilet alımını baştan sona izle',
            body: [
              'Bir bilet sitesinin ziyaretçisisin, cüzdandaki düğmelere de sen basıyorsun. Bu, gerçek bir uygulamada olanların küçük bir modeli.',
            ],
            tasks: [
              {
                todo: 'Cüzdanı bağla.',
                why: 'Sayfa artık cüzdana istek gönderebilir. Ama senin yerine hiçbir şeyi imzalayamaz.',
              },
              {
                todo: 'Bilet al ve işlem kesinleşene kadar ilerle.',
                why: 'Beş aşamadan geçtin. Sonuncusu tamamlanmadan “bilet alındı” demek yanlış olurdu.',
              },
            ],
          },
        ],
        prompt: 'Bir işlemin aşamalarını sıraya koy',
        lines: [
          'İşlemi hazırla',
          'Kanıtı hazırla',
          'İşlemi bir düğüme gönder',
          'İşlem bir bloğa eklenir',
          'İşlemin başarılı olup olmadığını kontrol et',
        ],
        explain: 'En son sonuca bakarsın ama asıl önemli olan da odur.',
      },
      {
        prompt:
          'İşlemin bir bloğa girdi ama cüzdanın hâlâ “bekliyor” diyor. Bunun sebebi ne olabilir?',
        options: [
          'Indexer geride kalmıştır ya da cüzdan daha fazla onay bekliyordur',
          'İşlem sahtedir',
          'Ücret iade edilmiştir',
          'Kanıtın süresi dolmuştur',
        ],
        explain: 'Cüzdanın gösterdiği bilgi, zincirin biraz gerisinde kalabilir.',
      },
      {
        prompt: 'İşlem ücreti alındı. Uygulama hemen “Yerin ayrıldı” yazabilir mi?',
        options: [
          'Hayır, önce asıl işlemin başarılı olup olmadığına bakmalı',
          'Evet, ücret alındıysa işlem tamamdır',
          'Evet, sayfa yenilendikten sonra',
          'Yalnızca cüzdanda DUST kaldıysa',
        ],
        explain:
          'Ücretin alınması, işlemin başarılı olduğu anlamına gelmez. İkisine ayrı ayrı bakılır.',
      },
      {
        prompt: 'Kanıtını, başka birinin çalıştırdığı bir servis hazırlıyor. Bu neyi değiştirir?',
        options: [
          'O servis gizli bilgilerimi görebilir, bu yüzden ona güvenmem gerekir',
          'Hiçbir şeyi değiştirmez',
          'Kanıt herkese açık hale gelir',
          'İşlem ücreti ortadan kalkar',
        ],
        explain:
          'Kanıtı kendi cihazında hazırlarsan bilgilerin sende kalır. Uzaktaki bir servise hazırlatırsan ona güvenmiş olursun.',
      },
    ],
  },
  22: {
    title: 'NIGHT ve DUST',
    summary: 'NIGHT zamanla DUST üretir, işlem ücretleri de DUST ile ödenir.',
    steps: [
      {
        learn: [
          {
            heading: 'Neden tek token yerine iki tane var?',
            body: [
              'Çoğu zincirde işlem ücretini, alınıp satılan token’ın kendisiyle ödersin. Fiyatı yükselirse her tıklaman pahalanır. Üstelik her ödemede elindeki token biraz daha azalır.',
              'Gizlilik açısından da bir sorun vardır: Ücret ödemelerini gören biri, sana kadar uzanan bir iz görür.',
              'Midnight bu ikisini ayırır. Bir token sende kalır ve yalnızca ücret ödemeye yarayan diğerini üretir. Bunun nasıl çalıştığını birazdan kendin deneyeceksin.',
            ],
          },
        ],
        heading: 'Kendi kendine dolan bir pil',
        body: [
          'NIGHT, Midnight’ın herkese açık token’ıdır. Onu elinde tuttukça DUST üretir. Üretilen DUST’ın bir üst sınırı vardır.',
          'DUST gizlidir (shielded) ve başkasına gönderilemez. Yalnızca işlem ücretlerini ödemeye yarar ve ödedikçe azalır.',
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
            heading: 'Pili doldurup boşalt',
            body: [
              'Önce ne kadar NIGHT’ın olacağını seç, sonra günleri ilerlet. Buradaki 1 DUST’lık ücret yalnızca bir örnek, gerçek ücretler değişebilir.',
            ],
            tasks: [
              {
                todo: 'DUST deposu dolana kadar bekle.',
                why: 'Her NIGHT için en fazla 5 DUST birikir ve bu yaklaşık yedi gün sürer. Depo dolunca birikme durur.',
              },
              {
                todo: 'Bir işlem ücreti öde.',
                why: 'NIGHT’ın hiç azalmadı. Yalnızca DUST harcandı ve o da zamanla yeniden dolacak.',
              },
              {
                todo: 'Bütün NIGHT’ını gönder ve birkaç gün bekle.',
                why: 'Onu üreten NIGHT gidince DUST da biriktiği hızla azalmaya başladı.',
              },
            ],
          },
        ],
        prompt: 'İşlem ücreti ödediğinde hangisi azalır?',
        options: ['DUST', 'NIGHT', 'İkisini de', 'Hiçbiri'],
        explain: 'NIGHT sende kalır ve yeni DUST üretmeye devam eder.',
      },
      {
        prompt: 'Elindeki NIGHT’ı iki katına çıkardın. DUST deposu daha kısa sürede mi dolar?',
        options: [
          'Hayır, dolması yine yaklaşık bir hafta sürer',
          'Evet, iki kat hızlı',
          'Evet, anında dolar',
          'Depo artık hiç dolmaz',
        ],
        explain:
          'DUST iki kat hızlı birikir ama deponun üst sınırı da iki katına çıkar. Bu yüzden dolma süresi değişmez.',
      },
      {
        prompt: 'Bu cümle hangisi için doğru?',
        labels: ['NIGHT', 'DUST'],
        items: [
          'Herkese açıktır (unshielded)',
          'Başkasına gönderilemez',
          'Diğerini üretir',
          'Zamanla azalıp yok olabilir',
        ],
        explain: 'DUST, onu üreten NIGHT harcandığında azalmaya başlar.',
      },
      {
        prompt:
          'Bir sponsor, öğrencilerin kayıt ücretini ödemek istiyor. Neyi önceden belirlemesi gerekir?',
        options: [
          'Hangi ücretleri, hangi sınıra kadar ödeyeceğini',
          'Öğrencilerin gizli anahtarlarını',
          'Öğrencilerden ne kadar NIGHT alacağını',
          'Hiçbir şeyi',
        ],
        explain:
          'Öğrencinin NIGHT’a ihtiyacı yoktur ama sponsorun DUST’ı da sınırsız değildir. Sınır koymazsa DUST’ı kısa sürede bitebilir.',
      },
    ],
  },
  23: {
    title: 'Zswap: Ya Hepsi Ya Hiçbiri',
    summary: 'Bir takasta ya iki taraf da alacağını alır ya da hiçbir şey olmaz.',
    steps: [
      {
        learn: [
          {
            heading: 'Önce kim verecek?',
            body: [
              'Birbirini tanımayan iki kişi takas yapmak istiyor. Elindekini ilk veren, karşısındakinin sözünü tutacağını ummak zorundadır. Bu yüzden çoğu zaman araya, iki tarafın malını da tutan ve bunun için ücret alan biri girer.',
              'İki aktarım tam aynı anda gerçekleşse ya da hiç gerçekleşmese daha güzel olurdu. O zaman kimse ilk adımı atmak zorunda kalmazdı.',
              'Midnight’ta bunu Zswap sağlar, üstelik ayrıntıları gizli de tutabilir. Bu, ana derslerin sonuncusu ve önceki derslerde öğrendiğin birçok şey burada bir araya geliyor.',
            ],
          },
        ],
        heading: 'Yarım kalan takas olmaz',
        body: [
          'Radyo ekibi 3 ekipman kredisi veriyor, karşılığında 2 atölye kredisi istiyor. Takasın atomik olması, iki aktarımın birlikte gerçekleşmesi ya da ikisinin de gerçekleşmemesi demektir.',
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
            heading: 'İki teklifi birbirine uydur',
            body: [
              'Ana 10 MOON veriyor, karşılığında 4 SUN istiyor. Ben’in teklifini ise sen hazırlayacaksın.',
            ],
            tasks: [
              {
                todo: 'İki teklifi olduğu gibi birleştir.',
                why: 'Verilenle istenen birbirini tutmadığı için işlem kabul edilmedi. Böylece kimse karşılığını almadan bir şey vermiş olmadı.',
              },
              {
                todo: 'Ben’in teklifini değiştir ve iki tarafı eşitle.',
                why: 'Bu kez iki aktarım da aynı anda gerçekleşti.',
              },
            ],
          },
        ],
        prompt: 'Bir takasta yalnızca bir tarafın aktarımı hazır. Ne olmalı?',
        options: [
          'Hiçbir aktarım gerçekleşmemeli',
          'Hazır olan aktarım gerçekleşmeli',
          'Eksik olan aktarım tahmin edilmeli',
          'Ücret iki katına çıkmalı',
        ],
        explain: 'Atomik takas tam olarak bu demektir: ya hepsi ya hiçbiri.',
      },
      {
        prompt: 'Bu cümle atomik olmayı mı, gizliliği mi anlatıyor?',
        labels: ['Atomik olma', 'Gizlilik'],
        items: [
          'İki aktarım aynı anda gerçekleşir',
          'Dışarıdakiler takasın şartlarını göremez',
          'Kimse karşılığını alamadan vermiş olmaz',
        ],
        explain: 'Bunlar birbirinden bağımsızdır. Bir takas atomik olup gizli olmayabilir.',
      },
      {
        prompt:
          'Bir aracı, zincir dışında iki teklifi buluşturdu. Takas zincirde gizli kalırsa aracının gördükleri de silinir mi?',
        options: [
          'Hayır, aracı takasın şartlarını çoktan gördü',
          'Evet, takas gerçekleştiği anda',
          'Evet, bir hafta sonra',
          'Yalnızca iki taraf da isterse',
        ],
        explain:
          'Zincirdeki gizlilik, aracının kendi kayıtlarını etkilemez. O bilgileri nasıl sakladığını ayrıca sormalısın.',
      },
      {
        prompt:
          '3 ekipman kredisi, 2 atölye kredisiyle takas ediliyor. Bu işlemde neyin denk olması gerekir?',
        options: [
          'Her kredi türünün kendi içinde verilen ve alınan miktarının',
          'Toplam kredi sayısının',
          'Kredilerin dolar karşılığının',
          'İki taraftaki cüzdan sayısının',
        ],
        explain:
          '3 ekipman verilir, 3 ekipman alınır. 2 atölye verilir, 2 atölye alınır. İki türün sayısının birbirine eşit olması gerekmez.',
        art: String.raw`
              ekip   artforce
 ekipman       -3      +3   = 0
 atölye        +2      -2   = 0`,
      },
    ],
  },
};
