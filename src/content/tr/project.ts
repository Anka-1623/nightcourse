import type { LessonText } from '../translate';

export const project: Record<number, LessonText> = {
  301: {
    title: 'İsimsiz bir oylama',
    summary: 'Gizli bir oylama planladın: kim neyi kanıtlar, ne açık kalır, ücreti kim öder.',
    steps: [
      {
        heading: 'Kulübün bir oylamaya ihtiyacı var',
        body: [
          'Satranç kulübünün kırk üyesi iki kaptan adayından birini seçecek: Ana ya da Bo. Sayımı herkes denetleyebilmeli, kimin kimi seçtiğini ise kimse öğrenmemeli.',
          'Nasıl işleyeceğine sen karar veriyorsun.',
        ],
        art: String.raw`
 40 üye            sayım

 ######  --+
 ######  --+-->    Ana  «??»
 ######  --+       Bo   «??»
 ...`,
      },
      {
        prompt: 'Herkes neyi görmeli?',
        labels: ['Açık', 'Gizli'],
        items: [
          'Şu ana kadarki oy sayısı',
          'Kimin kimi seçtiği',
          'Oylamanın biteceği gün',
          'Üyenin oy verirken kullandığı sır',
        ],
        explain: 'Sayım ve kurallar açık. Kişi ile oy arasındaki bağ değil.',
      },
      {
        prompt: 'Oy veren neyi kanıtlamalı?',
        options: [
          'Üye listesinde olduğunu ve henüz oy vermediğini',
          'Adını ve seçimini',
          'Biraz NIGHT’ı olduğunu',
          'Kazanana oy verdiğini',
        ],
        explain: 'Kuralların istediği kadarını, fazlasını değil.',
      },
      {
        prompt: 'İsim yazmadan ikinci oyu nasıl engellersin?',
        options: [
          'Üyenin sırrından ve bu oylamadan üretilen tek kullanımlık bir işaretle',
          'Oy verenlerin listesini tutarak',
          'Telefon başına bir oy vererek',
          'Rica ederek',
        ],
        explain:
          'Buna nullifier denir. İkinci deneme aynı işareti üretir, sözleşme de onu geri çevirir.',
      },
      {
        prompt:
          'Her oy, açık iki sayaçtan birini artırıyor: Ana’nınki ya da Bo’nunki. Dışarıdan bakan ne görür?',
        options: [
          'Her oyun hangi adaya gittiğini, ama kimin oyu olduğunu değil',
          'Oylama bitene kadar hiçbir şeyi',
          'Ana’ya oy verenlerin adını',
          'Yalnızca birinin uygulamayı açtığını',
        ],
        explain: 'Bu bile fazlaysa kulüp önce mühürlü oy toplar, sayımı en sonda yapar.',
      },
      {
        prompt: 'Bazı üyelerin ne NIGHT’ı ne DUST’ı var. Yine de nasıl oy verirler?',
        options: [
          'Ücretlerini kulüp üstlenir',
          'Bir arkadaşları DUST gönderir',
          'Veremezler',
          'Oylamadan sonra öderler',
        ],
        explain: 'DUST başkasına gönderilemez. Sponsor ise oyu değiştiremeden ücreti ödeyebilir.',
      },
      {
        prompt: 'Oylamayı sıraya koy',
        lines: [
          'Kulüp üye listesini ve bitiş gününü belirler',
          'Üye kendi cihazında bir kaptan seçer',
          'Cihaz kanıtı üretir',
          'Ağ kanıtı denetler ve oyu sayar',
          'Sonucu herkes okur',
        ],
        explain: 'Seçim ve sır cihazdan hiç çıkmaz. Yalnızca kanıt çıkar.',
      },
    ],
  },
  302: {
    title: 'Bir arkadaşın ilk günü',
    summary:
      'Hiç cüzdanı olmayan birini ilk işlemine kadar götürdün. Şimdi gerçek bir arkadaşınla dene.',
    steps: [
      {
        heading: 'Deniz’in yardımına ihtiyacı var',
        body: [
          'Arkadaşın Deniz bu akşam bir Midnight uygulaması denemek istiyor, daha önce hiç cüzdanı olmadı.',
          'Yolu biliyorsun. Mesajlar geldikçe cevapla.',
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
        prompt: '“Cüzdanım hangi ağda olsun?”',
        options: [
          'Preprod. Token’lar bedava, hata yapmak bir şeye mal olmaz',
          'Mainnet, çünkü gerçek olan o',
          'testnet-02, eski rehberlerdeki gibi',
          'Fark etmez',
        ],
        explain: 'Uygulama da aynı ağda olmalı, ona da bak.',
      },
      {
        prompt: '“Tamam, şimdi ne yapıyorum?”',
        lines: [
          'Cüzdanı kur, kelimeleri kâğıda yaz',
          'Cüzdanı Preprod’a geçir',
          'Açık (unshielded) adresini kopyala',
          'Faucet’ten tNIGHT iste',
          'Generate tDUST’ı seç',
          'Uygulamayı aç ve cüzdanı bağla',
        ],
        explain: 'Altı adım var, gizli tutulacak şey yalnızca ilkinde.',
      },
      {
        prompt: '“Midnight Help diye biri cüzdanımı sitelerinde doğrulamamı istiyor. Normal mi?”',
        options: [
          'Hayır. Cüzdan doğrulaması diye bir şey yok. Hesabı engelle',
          'Evet, herkes bir kez yapar',
          'Site düzgün görünüyorsa olur',
          'Evet, ama kelimelerin yarısını yaz',
        ],
        explain: 'Bu siteler kurtarma kelimelerini ister. Sayfanın kalanı süstür.',
      },
      {
        prompt: '“Bir dakika önce Generate tDUST’a bastım, uygulama yetmiyor diyor.”',
        options: [
          'Biraz bekle. Depo daha yeni dolmaya başladı',
          'Biraz DUST satın al',
          'Yeni bir cüzdan kur',
          'tNIGHT’ını uygulamaya gönder',
        ],
        explain:
          'DUST zamanla birikir. Tam dolması bir hafta kadar sürer, ilk ücret için çok daha azı yeter.',
      },
      {
        prompt: '“Oldu! Ekran görüntüsü paylaşacağım.” Görüntüde ne olabilir?',
        labels: ['Olabilir', 'Kapat'],
        items: ['Uygulamanın adı', 'Kurtarma kelimeleri', 'Preprod yazısı', 'Görüntüleme anahtarı'],
        explain: 'Görüntüleme anahtarı iptal edilemez. Resmi bir kez yayılırsa geri dönüşü olmaz.',
      },
      {
        prompt: '“Peki başkaları yaptığımın ne kadarını görüyor?”',
        options: [
          'Sözleşmenin çağrıldığını, zamanını ve uygulamanın açtıklarını',
          'Hiçbir şeyi',
          'Yazdığın her şeyi',
          'Adını ve bakiyeni',
        ],
        explain: 'Gerisi Deniz’in kendi cihazında kaldı.',
      },
    ],
  },
  303: {
    title: 'İsimsiz bilet sat',
    summary: 'Eksiksiz bir sözleşme. Önemli satırlarını sen yazdın.',
    steps: [
      {
        heading: 'Bunu sen yazıyorsun',
        body: [
          'Küçük bir tiyatro Midnight’ta bilet satıyor. Kişi başı bir bilet, koltuk sayısından fazlası yok, ledger’da isim de yok.',
          'Sözleşmeyi parça parça yazacaksın. Sonunda tamamını yanında götürebilirsin.',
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
          'Koltuk sayısı herkese açık ve yüklemeden sonra değişemez. capacity adıyla, Uint<32> olarak tanımla',
        explain: 'Alıcılar, tiyatronun sonradan koltuk eklemeyeceğini görebilir.',
      },
      {
        prompt: 'Tiyatro, sözleşmeyi yüklerken koltuk sayısını veriyor. Onu kaydet',
        explain: 'sealed bir alana yalnızca burada yazılabilir.',
      },
      {
        prompt: 'Sıra buy()’da. sold, capacity’ye ulaştıysa satışı durdur',
        explain: 'Son koltuğa iki kişi birden gelirse ağ yalnızca birini geçirir.',
      },
      {
        prompt: 'Kişi başı bir bilet, iki satır: id zaten tickets içindeyse reddet, sonra onu ekle',
        explain: 'id üretilirken açıldı, bu yüzden bir daha disclose() yazman gerekmez.',
      },
      {
        prompt:
          'Kapıda, üç satır: id tickets içinde olmalı, used içinde olmamalı, sonra used’a eklenmeli',
        explain: 'İki denetim ve bir not. Kapıdaki görevlinin bütün işi bu.',
      },
      {
        prompt: 'Ledger’da isim yok. Dışarıdan bakan yine de neyi bağlayabilir?',
        options: [
          'Satılan biletle kapıdan giren bileti',
          'Biletle alıcının adını',
          'Biletle alıcının gizli anahtarını',
          'Hiçbir şeyi',
        ],
        explain:
          'İki çağrı da aynı id’yi gösterir. “Listede olduğunu kanıtla” dersindeki gibi bir Merkle ağacı bu bağı da gizlerdi.',
      },
    ],
  },
  304: {
    title: 'Biletleri internete taşı',
    summary: 'Sözleşmenin artık bir uygulaması var, ikisini bağlayan satırları sen yazdın.',
    steps: [
      {
        heading: 'Sözleşmeden uygulamaya',
        body: [
          '“İsimsiz bilet sat” projesindeki sözleşme hazır. Şimdi sıra insanların gördüğü kısımda: gösteri aç, katıl, bilet al, gir, koltuk say.',
          'Hepsi TypeScript ile yazılmış tek dosya. En çok hata yapılan satırları sen yazıyorsun.',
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
        prompt: 'openShow: gösteri ağda. Misafirler bulabilsin diye adresini döndür',
        explain:
          'deployTxData.public, bu işlem hakkında herkesin bilebileceği şeyleri tutar. Adres de onlardan biri.',
      },
      {
        prompt:
          'joinShow: bu cihazda önceden kalan bir sır var mı diye store’a bak, adını saved koy',
        explain: 'İlk ziyarette null gelir.',
      },
      {
        prompt: 'saved null geldi. joinShow ne yapar?',
        options: [
          'Yeni bir sır üretip saklar',
          'Hata verip durur',
          'Bilet alır',
          'Sırrı tiyatrodan ister',
        ],
        explain: 'Bir sır varsa ona dokunmaz. Böylece insanların elindeki biletler korunur.',
      },
      {
        prompt: 'enterShow: kapıdaki devreyi çağır, sonucu tx olarak sakla',
        explain: 'Fonksiyonun adı doğrudan sözleşmeden geliyor.',
      },
      {
        prompt: 'seatsLeft: bu adreste sözleşme yoksa read null olur. O zaman null döndür',
        explain:
          'Biri adresi yanlış yazacaktır. “Gösteri bulunamadı” demek, bozulan bir sayfadan iyidir.',
      },
      {
        prompt: 'Biri bileti dizüstünde aldı, kapıda telefonuyla duruyor. Girebilir mi?',
        options: [
          'Hayır, sır dizüstünde',
          'Evet, cüzdan aynı',
          'Evet, bilet zincirde',
          'Ancak yeni bir biletle',
        ],
        explain:
          'Zincir bileti tanıyor, ama onu yalnızca dizüstü kanıtlayabilir. Sırrı taşımanın bir yolunu düşün.',
      },
    ],
  },
};
