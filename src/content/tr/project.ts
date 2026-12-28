import type { LessonText } from '../translate';

export const project: Record<number, LessonText> = {
  301: {
    title: 'Kimin oy verdiği görünmeyen bir oylama',
    summary:
      'Gizli bir oylama planladın: Kimin neyi kanıtlayacağına, neyin herkese açık olacağına ve ücreti kimin ödeyeceğine karar verdin.',
    steps: [
      {
        learn: [
          {
            heading: 'Bu kez kararları sen veriyorsun',
            body: [
              'Şimdiye kadar parçaları tek tek öğrendin: kanıt, nullifier, herkese açık ve gizli bilgiler. Gerçek hayatta ise kimse sana hangisinin gerektiğini söylemez. Biri gelir ve yalnızca “Oylama yapmak istiyoruz” der.',
              'El kaldırarak oy vermek dürüsttür ama gizli değildir. Sandık gizlidir ama sayanlara güvenmen gerekir. Bu oylama ise hem gizli hem de herkes tarafından kontrol edilebilir olmalı.',
              'Bu projede kod yazmayacaksın. Kodun ilk satırından önce sorulması gereken soruları soracaksın.',
            ],
          },
        ],
        heading: 'Kulüp bir oylama yapacak',
        body: [
          'Kırk üyeli bir satranç kulübü yeni kaptanını seçecek. İki aday var: Ana ve Bo. Oyların doğru sayıldığını herkes kontrol edebilmeli ama kimin kime oy verdiğini kimse öğrenememeli.',
          'Bu oylamanın nasıl işleyeceğine sen karar vereceksin.',
        ],
        art: String.raw`
 40 üye            sayım

 ######  --+
 ######  --+-->    Ana  «??»
 ######  --+       Bo   «??»
 ...`,
      },
      {
        prompt: 'Hangisi herkese açık olmalı, hangisi gizli kalmalı?',
        labels: ['Herkese açık', 'Gizli'],
        items: [
          'Şimdiye kadar verilen oyların sayısı',
          'Kimin kime oy verdiği',
          'Oylamanın biteceği gün',
          'Üyenin oy verirken kullandığı gizli anahtar',
        ],
        explain:
          'Oy sayısı ve kurallar herkese açık olmalı ki herkes kontrol edebilsin. Bir oyun kime ait olduğu ise gizli kalmalı.',
      },
      {
        prompt: 'Oy veren kişi neyi kanıtlamalı?',
        options: [
          'Üye olduğunu ve daha önce oy vermediğini',
          'Adını ve kime oy verdiğini',
          'Elinde biraz NIGHT olduğunu',
          'Kazanana oy verdiğini',
        ],
        explain:
          'Yalnızca kuralların gerektirdiği kadarını kanıtlatırsın, daha fazlasını sormazsın.',
      },
      {
        prompt: 'İsimleri yazmadan, birinin ikinci kez oy vermesini nasıl engellersin?',
        options: [
          'Üyenin gizli anahtarından ve bu oylamadan hesaplanan tek kullanımlık bir işaretle',
          'Oy veren herkesin adını bir listeye yazarak',
          'Her telefona bir oy hakkı vererek',
          'İkinci kez oy vermemelerini rica ederek',
        ],
        explain:
          'Bu işarete nullifier denir. Aynı kişi yeniden oy vermeye kalkarsa aynı işaret çıkar ve sözleşme onu reddeder.',
      },
      {
        prompt:
          'Her oy, herkese açık iki sayaçtan birini artırıyor: Ana’nınkini ya da Bo’nunkini. Dışarıdan bakan biri ne görebilir?',
        options: [
          'Her oyun hangi adaya gittiğini, ama kime ait olduğunu göremez',
          'Oylama bitene kadar hiçbir şey göremez',
          'Ana’ya oy verenlerin adlarını',
          'Yalnızca birinin uygulamayı açtığını',
        ],
        explain:
          'Bu kadarının görünmesini bile istemiyorsan, önce mühürlü oyları toplar, sayımı oylama bittikten sonra yaparsın.',
      },
      {
        prompt: 'Bazı üyelerin ne NIGHT’ı ne de DUST’ı var. Buna rağmen nasıl oy verebilirler?',
        options: [
          'İşlem ücretlerini onların yerine kulüp öder',
          'Bir arkadaşları onlara DUST gönderir',
          'Oy veremezler',
          'Ücreti oylama bittikten sonra öderler',
        ],
        explain:
          'DUST başka birine gönderilemez. Ama bir sponsor, oyu değiştiremeden işlemin ücretini ödeyebilir.',
      },
      {
        prompt: 'Oylamanın adımlarını sıraya koy',
        lines: [
          'Kulüp, üye listesini ve oylamanın biteceği günü belirler',
          'Üye, kendi cihazında adayını seçer',
          'Üyenin cihazı kanıtı hazırlar',
          'Ağ kanıtı kontrol eder ve oyu sayar',
          'Sonucu herkes görebilir',
        ],
        explain: 'Seçim ve gizli anahtar üyenin cihazından hiç çıkmaz. Ağa yalnızca kanıt gider.',
      },
    ],
  },
  302: {
    title: 'Bir arkadaşın ilk günü',
    summary:
      'Hiç cüzdanı olmayan birine, ilk işlemini yapana kadar yol gösterdin. Şimdi aynısını gerçek bir arkadaşınla dene.',
    steps: [
      {
        learn: [
          {
            heading: 'Anlatabiliyorsan öğrenmişsindir',
            body: [
              'Cüzdan kurdun, tNIGHT aldın, bir uygulama kullandın. Artık bunlar sana kolay geliyor. İlk kez yapan biri içinse her adım bir bilmecedir ve bazı adımlarda tuzaklar vardır.',
              'Bu yüzden bu projede karşı tarafa geçiyorsun. Arkadaşın soruyor, sen cevaplıyorsun. Yanlış bir cevap onun parasına mal olabilir.',
              'İstersen sonrasında gerçek bir arkadaşınla da dene. Neyi tam anlamadığını görmenin en iyi yolu budur.',
            ],
          },
        ],
        heading: 'Deniz’in yardımına ihtiyacı var',
        body: [
          'Arkadaşın Deniz bu akşam ilk kez bir Midnight uygulaması denemek istiyor. Daha önce hiç cüzdan kullanmadı.',
          'Sen bu yolu artık biliyorsun. Deniz mesaj attıkça ona cevap ver.',
        ],
        art: String.raw`
 +------------------------------+
 | Deniz                 20:04  |
 |                              |
 | Bir Midnight uygulaması      |
 | deneyeceğim.                 |
 | «Nereden başlıyorum?»          |
 +------------------------------+`,
      },
      {
        prompt: 'Deniz soruyor: “Cüzdanımı hangi ağa ayarlayayım?”',
        options: [
          'Preprod’a. Oradaki token’lar ücretsiz, hata yapsan da bir şey kaybetmezsin',
          'Mainnet’e, çünkü gerçek ağ o',
          'testnet-02’ye, eski rehberlerde öyle yazıyor',
          'Fark etmez, istediğini seç',
        ],
        explain:
          'Denemek istediği uygulamanın da aynı ağda çalışması gerekir. Bunu da kontrol etmesini söyle.',
      },
      {
        prompt: 'Deniz soruyor: “Tamam, şimdi sırayla ne yapmalıyım?”',
        lines: [
          'Cüzdanı kur ve kurtarma kelimelerini kâğıda yaz',
          'Cüzdanı Preprod ağına geçir',
          'Herkese açık (unshielded) adresini kopyala',
          'Faucet’ten bu adrese tNIGHT iste',
          'Cüzdanda Generate tDUST’ı seç',
          'Uygulamayı aç ve cüzdanını bağla',
        ],
        explain:
          'Altı adımın yalnızca ilkinde gizli tutması gereken bir şey var: kurtarma kelimeleri.',
      },
      {
        prompt:
          'Deniz soruyor: “Midnight Help diye biri yazdı, cüzdanımı sitelerinde doğrulamam gerekiyormuş. Bu normal mi?”',
        options: [
          'Hayır, cüzdan doğrulaması diye bir şey yoktur. O hesabı engelle',
          'Evet, herkes bunu bir kez yapar',
          'Site düzgün görünüyorsa sorun olmaz',
          'Evet, ama kelimelerin yalnızca yarısını yaz',
        ],
        explain:
          'Bu sitelerin tek amacı kurtarma kelimelerini ele geçirmektir. Sayfanın geri kalanı seni inandırmak için hazırlanmıştır.',
      },
      {
        prompt:
          'Deniz yazıyor: “Bir dakika önce Generate tDUST’a bastım ama uygulama yeterli DUST’ım olmadığını söylüyor.”',
        options: [
          'Biraz bekle, DUST yeni yeni birikmeye başladı',
          'Biraz DUST satın al',
          'Yeni bir cüzdan kur',
          'tNIGHT’ını uygulamaya gönder',
        ],
        explain:
          'DUST zamanla birikir. Tam dolması yaklaşık bir hafta sürer ama ilk işlemin ücreti için çok daha azı yeterlidir.',
      },
      {
        prompt:
          'Deniz yazıyor: “Oldu! Ekran görüntüsünü paylaşacağım.” Görüntüde hangileri görünebilir?',
        labels: ['Görünebilir', 'Mutlaka kapat'],
        items: ['Uygulamanın adı', 'Kurtarma kelimeleri', 'Preprod yazısı', 'Görüntüleme anahtarı'],
        explain:
          'Görüntüleme anahtarı (viewing key) sonradan iptal edilemez. Fotoğrafı bir kez paylaşılırsa bunu geri almanın yolu yoktur.',
      },
      {
        prompt: 'Deniz soruyor: “Peki yaptıklarımın ne kadarını başkaları görebiliyor?”',
        options: [
          'Hangi sözleşmenin ne zaman çağrıldığını ve uygulamanın herkese açtığı bilgileri',
          'Hiçbir şeyi',
          'Yazdığın her şeyi',
          'Adını ve bakiyeni',
        ],
        explain: 'Bunların dışındaki her şey Deniz’in kendi cihazında kaldı.',
      },
    ],
  },
  303: {
    title: 'İsim kaydetmeyen bir bilet satışı',
    summary: 'Eksiksiz bir bilet sözleşmesi hazırladın. En önemli satırlarını kendin yazdın.',
    steps: [
      {
        learn: [
          {
            heading: 'Alıştırmalardan gerçek bir sözleşmeye',
            body: [
              'Şimdiye kadar tek tek satırları tamamladın ve her dersin tek bir konusu vardı. Gerçek bir sözleşmede hepsi bir aradadır: sabit bir koltuk sayısı, bir sayaç, bir liste ve kapıda bir kontrol.',
              'Parçaların hepsini tanıyorsun. Yeni olan, bütünü düşünmek: Bir sonraki satır neye güveniyor? Bir kontrol eksik kalırsa ne olur?',
              'Her adım için bir öneri: Yazmadan önce kendine “Bu satır olmasaydı biri neyi kötüye kullanabilirdi?” diye sor.',
            ],
          },
        ],
        heading: 'Bu sözleşmeyi sen yazacaksın',
        body: [
          'Küçük bir tiyatro, biletlerini Midnight’ta satmak istiyor. Üç kuralı var: Kişi başına bir bilet, koltuk sayısından fazla satış yok ve ledger’da kimsenin adı yazmayacak.',
          'Sözleşmeyi parça parça yazacaksın. Sonunda tamamını kopyalayıp kendi projende kullanabilirsin.',
        ],
        art: String.raw`
 «LEDGER»
   capacity   kaç koltuk var
   sold       kaçı satıldı
   tickets    kimde bilet var
   used       kim içeri girdi

 «DEVRELER»
   buy        bilet al
   enter      bir kez kullan`,
      },
      {
        prompt:
          'Koltuk sayısı herkese açık olsun ve sonradan değiştirilemesin. Onu capacity adıyla, Uint<32> türünde tanımla',
        explain:
          'sealed sayesinde alıcılar, tiyatronun sonradan koltuk ekleyemeyeceğinden emin olabilir.',
      },
      {
        prompt:
          'Tiyatro, sözleşmeyi yüklerken koltuk sayısını seats olarak veriyor. Bu değeri capacity alanına yaz',
        explain:
          'capacity sealed olduğu için ona yalnızca burada, constructor’da değer verebilirsin.',
      },
      {
        learn: [
          {
            heading: 'Bu satır olmasaydı ne olurdu?',
            body: [
              'Koltuk sayısını kaydettin ama henüz ona bakan bir satır yok. Kontrol yazmazsan buy() 100 koltuklu bir tiyatroda 101. bileti de satar.',
              'sold bir Counter olduğu için karşılaştırmayı kendisi yapabilir: lessThan, sayacın verilen sayıdan hâlâ küçük olup olmadığını sorar.',
            ],
          },
        ],
        prompt: 'Şimdi buy() devresi: Bütün koltuklar satıldıysa satışı durdur',
        explain: 'Son koltuğu iki kişi aynı anda almaya kalkarsa ağ yalnızca birini kabul eder.',
      },
      {
        prompt:
          'Kişi başına bir bilet için iki satır yaz: id zaten tickets içindeyse durdur, değilse id’yi ekle',
        explain:
          'id hesaplanırken disclose() zaten kullanılmıştı. Bu yüzden burada yeniden yazman gerekmez.',
      },
      {
        learn: [
          {
            heading: 'Kapıda üç iş var',
            body: [
              'Bu kişinin bileti var mı? Bu bilet daha önce kullanıldı mı? İkisi de yolundaysa biletin artık kullanıldığını kaydet.',
              'İlkini unutursan herkes içeri girer. İkincisini ya da üçüncüsünü unutursan tek bir bilet koca bir arkadaş grubuna yeter.',
            ],
          },
        ],
        prompt:
          'Kapı için üç satır yaz: id tickets içinde olmalı, used içinde olmamalı, sonra used’a eklenmeli',
        explain: 'İki kontrol, bir kayıt. Kapıdaki bir görevli de tam olarak bunu yapardı.',
      },
      {
        prompt:
          'Ledger’da isim yazmıyor. Dışarıdan bakan biri yine de hangi iki şeyi eşleştirebilir?',
        options: [
          'Satın alınan bilet ile kapıda kullanılan bileti',
          'Bilet ile alıcının adını',
          'Bilet ile alıcının gizli anahtarını',
          'Hiçbir şeyi',
        ],
        explain:
          'Hem alırken hem girerken aynı id görünüyor, bu yüzden ikisi eşleştirilebilir. “Listede olduğunu kanıtla” dersindeki gibi bir Merkle ağacı kullansaydın bu bağlantı da gizlenirdi.',
      },
    ],
  },
  304: {
    title: 'Bilet satışını internete taşı',
    summary:
      'Sözleşmenin artık bir uygulaması var. İkisini birbirine bağlayan satırları da sen yazdın.',
    steps: [
      {
        learn: [
          {
            heading: 'İki yarı burada birleşiyor',
            body: [
              'Sözleşme tamam ama onu şimdilik yalnızca laboratuvarda kullanabiliyorsun. Misafirlerin için bir uygulama gerekiyor. Uygulama ile sözleşmenin arasında da her şeyin bağlı olduğu birkaç satır var.',
              'Bu satırlar kısa ve zararsız görünür. Ama adres kaybolursa kimse gösteriyi bulamaz. Anahtarın üzerine yazılırsa parası ödenmiş bir bilet kaybolur.',
              'Bu yüzden her satırdan önce ekranın karşısındaki kişiyi düşün: Şu anda neye ihtiyacı var ve başına ne gelmemeli?',
            ],
          },
        ],
        heading: 'Sözleşmeden uygulamaya',
        body: [
          '“İsim kaydetmeyen bir bilet satışı” projesindeki sözleşme hazır. Şimdi insanların kullanacağı kısmı ekleyeceksin: gösteriyi açmak, gösteriye bağlanmak, bilet almak, içeri girmek ve kalan koltukları görmek.',
          'Hepsi TypeScript ile yazılmış tek bir dosyada. En sık hata yapılan satırları sen yazacaksın.',
        ],
        art: String.raw`
 «tickets.ts»

   openShow     tiyatro, bir kez
   joinShow     her misafir
   buyTicket    kanıt ve ücret
   enterShow    kanıt ve ücret
   seatsLeft    yalnızca okur`,
      },
      {
        prompt:
          'openShow: Gösteri ağa yüklendi. Misafirler bulabilsin diye sözleşmenin adresini döndür',
        explain:
          'deployTxData.public, yükleme işlemiyle ilgili herkese açık bilgileri içerir. Adres de bunlardan biridir.',
      },
      {
        prompt:
          'joinShow: Bu cihazda daha önceden kaydedilmiş bir anahtar var mı diye store’a bak ve sonucu saved adıyla sakla',
        explain: 'Misafir ilk kez geliyorsa sonuç null olur.',
      },
      {
        prompt: 'saved değeri null çıktı. joinShow bu durumda ne yapar?',
        options: [
          'Yeni bir gizli anahtar üretip kaydeder',
          'Hata verip durur',
          'Misafir için bilet alır',
          'Anahtarı tiyatrodan ister',
        ],
        explain:
          'Kayıtlı bir anahtar varsa ona hiç dokunmaz. Böylece misafirin daha önce aldığı bilet kaybolmaz.',
      },
      {
        prompt: 'enterShow: Kapıdaki devreyi (enter) çağır ve sonucu tx adıyla sakla',
        explain: 'Fonksiyonun adı, sözleşmedeki devrenin adıyla aynıdır.',
      },
      {
        prompt: 'seatsLeft: Bu adreste bir sözleşme yoksa read null olur. Bu durumda null döndür',
        explain:
          'Mutlaka biri adresi yanlış yazacaktır. “Gösteri bulunamadı” yazısını görmek, bozulan bir sayfayla karşılaşmaktan iyidir.',
      },
      {
        prompt:
          'Biri bileti dizüstü bilgisayarında aldı ama kapıya telefonuyla geldi. İçeri girebilir mi?',
        options: [
          'Hayır, çünkü gizli anahtar dizüstü bilgisayarda kaldı',
          'Evet, çünkü aynı cüzdanı kullanıyor',
          'Evet, çünkü bilet ledger’da kayıtlı',
          'Ancak yeni bir bilet alırsa',
        ],
        explain:
          'Bilet ledger’da duruyor ama onun kendisine ait olduğunu yalnızca dizüstü bilgisayardaki anahtar kanıtlayabilir. Uygulamana, anahtarı başka bir cihaza taşımanın bir yolunu eklemeyi düşün.',
      },
    ],
  },
};
