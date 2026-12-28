import type { LessonText } from '../translate';

export const lessons1to11: Record<number, LessonText> = {
  1: {
    title: 'Kâğıt Paradan Bitcoin’e',
    summary:
      'Bitcoin’de kayıtları tek bir kurum tutmaz. Bunun yerine herkesin kontrol edebildiği ortak bir geçmiş vardır.',
    steps: [
      {
        learn: [
          {
            heading: 'Bitcoin hangi sorunu çözmek istedi?',
            body: [
              'Kartla ödeme yaptığında para bir yerden bir yere uçmaz. Banka, defterindeki iki sayıyı değiştirir. Bir banka hesabın varsa ve banka dürüst davranıyorsa bu düzen iyi çalışır.',
              'Ortada böyle bir kurum olmadan dijital paranın nasıl çalışacağını ise uzun süre kimse bulamadı. Bir dosya kopyalanabilir. O halde aynı parayı iki kez harcamanı ne engelleyecek?',
              'Midnight dahil sonraki her şey bu sorunun cevabı üzerine kuruldu. Bu yüzden buradan başlıyoruz.',
            ],
          },
        ],
        heading: 'Nakit ödeme o anda biter',
        body: [
          'Markette 20 dolarlık bir banknot uzattığında para senden çıkar, ödeme biter. Bunu hiçbir bankanın onaylaması gerekmez.',
          'Uzaktaki birine ödeme yaparken ise banknotu elden veremezsin. Bu durumda kayıt gerekir: Bankalar kimin ne kadar parası olduğunu bir defterde tutar.',
        ],
        art: String.raw`
 SEN                    MARKET
 +---------+          +---------+
 |   $20   | -------> |  «$20»    |
 +---------+          +---------+
   gitti               ödendi`,
      },
      {
        prompt: 'Bitcoin’den önce, uzaktaki birine para göndermek için ne gerekiyordu?',
        options: [
          'Gönderenin yeterli parası olması ve kayıtları tutan bir kurum',
          'Hiçbir şey, çünkü dijital para ücretsiz üretilebiliyordu',
          'Banknotların bir yerden bir yere taşınması',
          'Bir madencinin yardımı',
        ],
        explain:
          'Bankalar parayı bir hesaptan diğerine kayıt üzerinde aktarıyordu. Gönderenin hesabında yeterli para olması ise yine şarttı.',
      },
      {
        heading: 'Aynı parayı iki kez harcama sorunu',
        body: [
          'Dijital bilgi kolayca kopyalanır. Bu yüzden biri, aynı parayı kullanan iki ayrı ödeme hazırlayıp ikisini de imzalayabilir.',
          'Geçerli bir imza, ödemeyi senin onayladığını kanıtlar. Ama o paranın daha önce harcanıp harcanmadığını göstermez.',
        ],
        art: String.raw`
               +--> market
               |    imzalı, geçerli
 AYNI PARA ----+
               |
               +--> kira
                    imzalı, geçerli

      «yalnızca biri geçerli»`,
      },
      {
        prompt: 'Aynı parayı kullanan iki ödeme imzaladın. Ne olur?',
        options: [
          'Düğümler, takip ettikleri geçmişte yalnızca birini kabul eder',
          'İki ödeme de gerçekleşir',
          'Bankan ödemelerden birini iptal eder',
          'İki ödeme de her zaman reddedilir',
        ],
        explain:
          'İki imza da geçerli olabilir. Ama kabul edilen geçmişte aynı para yalnızca bir kez harcanabilir.',
      },
      {
        prompt: 'Bitcoin, tek bir bankanın tuttuğu kayıtların yerine ne koyar?',
        options: [
          'Katılanların her birinin kendi başına kontrol ettiği ortak bir geçmişi',
          'Madencilerin tuttuğu gizli bir listeyi',
          'Gönderenin cüzdanında yazan bakiyeyi',
          'Bir devlet veritabanını',
        ],
        explain:
          'Tam düğümler (full node) blokları ve işlemleri başkasına güvenmeden kendileri kontrol eder.',
      },
      {
        learn: [
          {
            heading: 'Elindeki parçalarla ödeme yap',
            body: [
              'Bitcoin senin için tek bir bakiye tutmaz. Elinde farklı büyüklükte parçalar vardır ve bir parçayı, tıpkı bir banknot gibi, ancak bütün olarak harcayabilirsin.',
            ],
            tasks: [
              {
                todo: '50’lik ve 10’luk parçayla 60 ödemeyi dene.',
                why: '60, dükkâna tam yetiyor ama işlem ücreti için bir şey kalmıyor.',
              },
              {
                todo: 'Hem ödemeye hem ücrete yetecek parçaları seç.',
                why: 'Artan miktar sana yeni bir parça olarak geri döndü. Bu senin para üstün.',
              },
            ],
          },
        ],
        prompt:
          '100.000 sat’lık bir parça harcıyorsun. 60.000 sat markete, 1.000 sat ücrete gidiyor. Para üstün ne kadar?',
        options: ['39.000 sat', '40.000 sat', '41.000 sat', '100.000 sat'],
        explain:
          'Parçanın tamamı harcanır. Markete ve sana giden miktarlar çıkarıldığında kalan kısım ücret olur.',
        art: String.raw`
 GİREN            ÇIKAN
              +-> market    60.000
 100.000 -----+-> para üstü «??????»
              +-> ücret      1.000`,
      },
      {
        prompt: 'Bir ödemenin adımlarını sıraya koy',
        lines: [
          'Ödemeyi hazırla',
          'İmzala ve ağa gönder',
          'Düğümler ödemeyi kontrol edip birbirine iletir',
          'Bir madenci ödemeyi bir bloğa ekler',
          'Üstüne yeni bloklar eklendikçe onay sayısı artar',
        ],
        explain: 'Üstüne eklenen her blokla ödemenin geri alınma ihtimali biraz daha azalır.',
      },
    ],
  },
  2: {
    title: 'Bir Blokzincirde Nasıl Anlaşılır?',
    summary:
      'Önce kurallara uyulup uyulmadığı kontrol edilir. Birden fazla geçerli geçmiş varsa aralarından biri seçilir.',
    steps: [
      {
        learn: [
          {
            heading: 'Yöneten kimse yoksa kim haklı?',
            body: [
              'Önceki derste bankayı ortadan kaldırdık, yerine binlerce bilgisayar koyduk. Bu da yeni bir soru doğuruyor: Ya bu bilgisayarlar birbiriyle anlaşamazsa?',
              'Mesajlar gecikir, aynı anda iki blok ortaya çıkar, bazı katılımcılar hile yapar. Ortada sorabileceğin bir yönetici de yoktur.',
              'Bu yüzden ağın, herkesi kendiliğinden aynı sonuca götüren kurallara ihtiyacı vardır. İki tür kural göreceksin: Neye izin verildiğini söyleyen kurallar ve izin verilen birkaç seçenek arasından birini seçen kurallar.',
            ],
          },
        ],
        heading: 'Yöneten biri olmadan anlaşmak',
        body: [
          'Birbirinden bağımsız bilgisayarlar farklı mesajları farklı zamanlarda alır, bazıları yalan da söyleyebilir. Bu duruma Bizans Generalleri Problemi denir.',
          'Buna rağmen herkesin aynı kayıtta anlaşmasını sağlayan yönteme uzlaşı (consensus) denir.',
        ],
        art: String.raw`
        (A) -- saldır --> (B)
         | \               |
         |   \             |
      saldır  «çekil?»     saldır
         |         \       |
         v           \     v
        (C) <- saldır --- (D)`,
      },
      {
        prompt: 'Bizans Generalleri Problemi neyi anlatır?',
        options: [
          'Bazı katılımcılar bozulsa ya da yalan söylese bile nasıl anlaşılacağını',
          'Orduların mesajlarını nasıl şifreleyeceğini',
          'En zengin katılımcının nasıl seçileceğini',
          'Blokların nasıl büyütüleceğini',
        ],
        explain:
          'Dürüst katılımcılar, birbiriyle çelişen mesajlar alsalar bile aynı karara varabilmelidir.',
      },
      {
        prompt: 'Bu soru hangi aşamada sorulur?',
        labels: ['Kurallara uyuyor mu?', 'Hangi zincir?'],
        items: [
          'Bu para daha önce harcandı mı?',
          'İki geçerli blok geldi, hangisini takip edeceğiz?',
          'İmza doğru mu?',
          'Hangi geçmiş için daha çok iş yapılmış?',
        ],
        explain:
          'Önce kurallara uymayanlar elenir. Sonra kalan geçerli geçmişler arasından biri seçilir.',
      },
      {
        heading: 'Yeni bloğu kim önerebilir?',
        body: [
          'Bu sorunun cevabı ağdan ağa değişir. Ama hepsinde ortak olan bir şey var: Düğümler, önerilen bloğu yine de kendileri kontrol eder.',
        ],
        art: String.raw`
 PROOF OF WORK      «işlem gücü»
 madenciler düşük hash arar

 PROOF OF STAKE     «stake»
 çok stake, daha çok şans

 PROOF OF AUTHORITY «onay»
 belirli bir işletmeci grubu`,
      },
      {
        learn: [
          {
            heading: 'Aynı anda iki blok bulunursa',
            body: [
              'A bir blok buldu ve herkes onu takip ediyor. Tam o sırada dünyanın öbür ucunda B de bir blok buluyor.',
            ],
            tasks: [
              {
                todo: 'B’nin de bir blok bulmasını sağla.',
                why: 'İki blok da geçerli. Ağ kısa bir süreliğine ikiye bölündü. Bu olağan bir durumdur.',
              },
              {
                todo: 'Sıradaki bloğu da B bulsun.',
                why: 'B’nin tarafında artık daha çok iş birikti, bu yüzden herkes o tarafa geçti. A’nın bloğu hatalı değildi, yalnızca artık sayılmıyor.',
              },
            ],
          },
        ],
        prompt: 'Bitcoin, birden fazla geçerli geçmiş olduğunda hangisini seçer?',
        options: [
          'Toplamda en çok iş (proof of work) yapılmış olanı',
          'İçinde en çok işlem olanı',
          'Kullanıcıların çoğunun tercih ettiğini',
          'En eski olanı',
        ],
        explain:
          'Düğümler önce kuralları kontrol eder, sonra her geçmişte birikmiş toplam işi karşılaştırır.',
      },
      {
        prompt: 'Cardano’da blok üretecek kişi nasıl seçilir?',
        options: [
          'Stake miktarına göre. Stake’i çok olanın seçilme ihtimali artar',
          'Bilgisayarının hızına göre',
          'Bir şirket tarafından atanarak',
          'Kim önce gelirse o seçilir',
        ],
        explain:
          'Stake, seçilme ihtimalini etkiler. Ama üretilen bloğun yine de kurallara uyması gerekir.',
      },
      {
        prompt: 'Proof of authority kullanan bir ağda blokları kim üretir?',
        options: [
          'Ağın onayladığı belirli işletmeciler',
          'Ekran kartı olan herkes',
          'En çok token’a sahip olan kişi',
          'Rastgele seçilen kullanıcılar',
        ],
        explain:
          'Böyle bir ağda sorman gereken soru şudur: Bu işletmecileri kim seçiyor, kim çıkarabiliyor?',
      },
      {
        prompt: 'Neden birden fazla onay beklemek daha güvenlidir?',
        options: [
          'Üstüne blok eklendikçe ödemenin geri alınması zorlaşır',
          'Ödenen ücret iade edilir',
          'İmza ancak o zaman geçerli olur',
          'Gönderilen tutar artar',
        ],
        explain:
          'Eski bir bloğu değiştirmek isteyen, ondan sonraki bütün blokların işini de baştan yapmak zorundadır.',
        art: String.raw`
 [ blok ]   3 onay
     |
 [ blok ]
     |
 [«senin işlemin»]
     |
 [ blok ]`,
      },
    ],
  },
  3: {
    title: 'Kripto Nasıl Gelişti?',
    summary:
      'Önce ödemeler geldi, sonra programlar, sonra daha verimli ağlar. Şimdi sıra, bilgileri herkese açmadan doğrulamakta.',
    steps: [
      {
        learn: [
          {
            heading: 'Neden bu kadar çok blokzincir var?',
            body: [
              'Bitcoin ödeme sorununu çözdü. Peki iş neden orada bitmedi? Çünkü insanlar daha fazlasını istedi: programlar, daha çok kapasite, daha az enerji, daha çok gizlilik.',
              'Her yeni fikir, öncekilerin cevapsız bıraktığı bir soruya cevap verir. O soruyu bilirsen isimleri ezberlemen gerekmez.',
              'Bu yolun sonunda günlük hayattan bildiğin bir soru var: Bir dükkân yalnızca yaşımın yetip yetmediğini bilmek istiyorsa neden kimliğimin tamamını görüyor?',
            ],
          },
        ],
        heading: 'Dört fikir, bir bakkal',
        body: [
          'Kripto projeleri bazen “nesillere” ayrılır. Bunu kesin bir sınıflandırma gibi değil, fikirleri sıralamanın bir yolu gibi düşün. Projeler birbiriyle iç içe geçer.',
          'Bir bakkal düşünelim. İhtiyaçları arttıkça bu dört fikirle sırayla tanışıyor.',
        ],
        art: String.raw`
 1  BITCOIN     ödeme al
 |
 2  ETHEREUM    program da çalıştır
 |
 3  CARDANO     daha az enerji harca
 |
 4  «MIDNIGHT»    göstermeden kanıtla`,
      },
      {
        prompt: 'Bitcoin hangi soruya cevap arıyordu?',
        options: [
          'Kayıtları tek bir şirket tutmadan iki kişi birbirine ödeme yapabilir mi?',
          'Fotoğraflar sonsuza kadar saklanabilir mi?',
          'Sözleşmeler borç para verebilir mi?',
          'Bütün ödemeler gizlenebilir mi?',
        ],
        explain: 'Bitcoin’de ortak kaydı, katılan herkes kendisi kontrol edebilir.',
      },
      {
        prompt:
          'Bir sözleşme, bakkalın dağıtım aracı alması için para topluyor. Sözleşme neyi tek başına bilemez?',
        options: [
          'Bakkalın aracı gerçekten satın alıp almadığını',
          'Ne kadar para toplandığını',
          'Sürenin dolup dolmadığını',
          'Hedefe ulaşılıp ulaşılmadığını',
        ],
        explain:
          'Sözleşme yalnızca zincirde olanları görür. Gerçek dünyada olan bir şey için dışarıdan bilgi gerekir.',
      },
      {
        prompt: 'Proof of stake neyi değiştirir?',
        options: [
          'Blokları kimin üreteceğinin nasıl belirlendiğini',
          'Düğümlerin blokları kontrol edip etmediğini',
          'İşlem ücreti olup olmadığını',
          'Bakkalın kime ait olduğunu',
        ],
        explain: 'Üretici farklı bir yolla seçilir ama düğümler gelen her bloğu yine kontrol eder.',
      },
      {
        heading: 'Şartı kanıtla, ayrıntıyı kendine sakla',
        body: [
          'Bakkal, 18 yaşından büyüklere indirim yapıyor. Sıfır bilgi kanıtıyla (zero-knowledge proof), güvenilir bir belgeye dayanarak bu şartı sağladığını gösterebilirsin.',
          'Bunun için doğum tarihini kimseye göstermen gerekmez.',
        ],
        art: String.raw`
 doğum tarihi ##########
 ad           ##########
 adres        ##########
 ----------------------------
 18’den büyük mü?  «EVET»`,
      },
      {
        learn: [
          {
            heading: 'İndirimden yararlan',
            body: [
              'Dükkân 18 yaşından büyüklere indirim yapıyor. Dükkânın hangi bilgileri göreceğine sen karar veriyorsun.',
            ],
            tasks: [
              {
                todo: 'Bütün bilgilerini göstererek gir.',
                why: 'İndirimi aldın. Ama bunun için adını ve adresini göstermen hiç gerekmiyordu.',
              },
              {
                todo: 'Şimdi indirimi olabildiğince az bilgi göstererek al.',
                why: 'Kanıt tek başına yetti. Diğer bütün bilgiler sende kaldı.',
              },
            ],
          },
        ],
        prompt: 'Bakkalın indirim yapmak için neyi öğrenmesi yeterli?',
        options: [
          'Müşterinin yaş şartını sağladığını',
          'Müşterinin tam doğum tarihini',
          'Müşterinin kimlik fotokopisini',
          'Müşterinin adresini',
        ],
        explain: 'İndirim kararı için “şartı sağlıyor” ya da “sağlamıyor” bilgisi yeter.',
      },
      {
        prompt: 'Bir ağın hızlı ve ucuz olması için proof of stake kullanması yeter mi?',
        options: [
          'Hayır, ağın kapasitesi, talep ve diğer kurallar da belirleyicidir',
          'Evet, her zaman yeter',
          'Yalnızca hafta sonları',
          'Yalnızca tek bir doğrulayıcı varsa',
        ],
        explain:
          'Blok üreticisinin nasıl seçildiği, bir ağın tasarımındaki parçalardan yalnızca biridir.',
      },
    ],
  },
  4: {
    title: 'Güven, Doğrulama ve Blokzincir Geçmişi',
    summary:
      '“Trustless”, kimseye güvenmek zorunda kalmadan kendin kontrol edebilirsin demektir. Hiçbir şey bozulmaz demek değildir.',
    steps: [
      {
        learn: [
          {
            heading: '“Trustless” sözüne biraz dikkat',
            body: [
              'Blokzincirler için sık sık “kimseye güvenmen gerekmez” denir. Bunu kelimesi kelimesine alırsan yanlış yerde dikkatsiz davranırsın.',
              'Kayıtları kendin kontrol edebildiğin doğrudur. Ama yine de cüzdanına, cüzdanının bilgi aldığı sunucuya ve yazılımı yazan insanlara güvenirsin.',
              'Bu dersten sonra bu iddialı kelimeyi parçalarına ayırabileceksin: Burada neyi gerçekten kendim kontrol edebilirim, kime hâlâ güvenmem gerekir?',
            ],
          },
        ],
        heading: 'On sunucunun sahibi tek kişi olabilir',
        body: [
          'Bir ağda blok üretmeyi, doğrulamayı ve uygulamaları farklı kişiler yürütebilir. Ama kaç sunucu olduğunu saymak, o sunucuların kimin elinde olduğunu göstermez.',
        ],
        art: String.raw`
 [s][s][s][s][s]
 [s][s][s][s][s]
        |
        v
  «tek işletmeci»`,
      },
      {
        heading: 'Bloklar birbirine hash ile bağlıdır',
        body: [
          'Her blokta bir önceki bloğun hash’i, yani parmak izi yazar. Eski bir kaydı değiştirirsen parmak izi değişir ve sonraki bloktaki bilgiyle uyuşmaz.',
        ],
        art: String.raw`
 [ #1 ]<---[ #2 ]<---[ #3 ]
   a7f       c02       9be

 #1 değişti

 [«#1*»]  X  [ #2 ]<---[ #3 ]
   e41       a7f arıyor`,
      },
      {
        learn: [
          {
            heading: 'Geçmişi değiştirmeyi dene',
            body: [
              'Burada, üç bloklu bir zincirin sana ait bir kopyası var. Geçmişteki bir kaydı değiştirmeyi dene.',
            ],
            tasks: [
              {
                todo: '1. bloğun içeriğini değiştir.',
                why: 'Sonraki blokta hâlâ eski hash yazıyor. Zincirin koptuğu yer hemen görülüyor.',
              },
              {
                todo: 'Sonraki blokların bağlantılarını tek tek onar.',
                why: 'Kopyan kendi içinde yeniden tutarlı ama son hash artık herkesinkinden farklı. Gerçek bir zincirde bu onarımların her biri için ayrıca çok fazla işlem gücü ya da stake gerekirdi.',
              },
            ],
          },
        ],
        prompt: 'Bir blok, ağın kurallarından birine uymuyor. Kabul edilmesini ne engeller?',
        options: [
          'Düğümler kuralları kontrol ederken onu reddeder',
          'Uzlaşı sırasında oylanır ve kabul edilir',
          'Cüzdanlar onu kullanıcıdan gizler',
          'Sonraki bloklardan biri hatayı düzeltir',
        ],
        explain:
          'Kurallara uymayan bir blok daha en başta elenir. “Hangi geçmişi seçelim?” sorusuna hiç sıra gelmez.',
      },
      {
        prompt: 'Kurallara uyan iki geçmiş var. Hangisinin geçerli sayılacağını ne belirler?',
        options: [
          'Uzlaşı ve zincir seçme kuralı',
          'İlk açılan cüzdan',
          'Kullanılan şifreleme',
          'Indexer',
        ],
        explain:
          'İkisi de kurallara uyduğu için kontrol etmek tek başına yetmez. Herkesin aynı geçmişi seçmesini sağlayan bir yöntem gerekir.',
      },
      {
        prompt:
          'Cüzdanının bilgi aldığı tek sunucu çöktü ama blokzincir çalışıyor. Paranı neden göremiyorsun?',
        options: [
          'Çünkü cüzdan, zincire o sunucu üzerinden ulaşıyordu',
          'Çünkü zincir paranı sildi',
          'Çünkü anahtarının süresi doldu',
          'Çünkü ağdaki uzlaşı bozuldu',
        ],
        explain:
          'Blok üretmek ile cüzdanlara bilgi sağlamak ayrı işlerdir. Paran hâlâ zincirde duruyor.',
      },
      {
        prompt: '“Trustless” denince hangisi vaat edilmiş olur?',
        labels: ['Vaat eder', 'Vaat etmez'],
        items: [
          'Kaydı kendin kontrol edebilirsin',
          'Uygulamalar hiç çökmez',
          'Yazılımda hata olmaz',
          'Tek bir işletmecinin sözüne güvenmek zorunda kalmazsın',
        ],
        explain:
          'Kendin kontrol edebilsen bile yazılımın doğru yazılmış olması ve baştaki varsayımların tutması gerekir.',
      },
    ],
  },
  5: {
    title: 'Tokenomik ve Teşvikler',
    summary:
      'Bir token’ı anlamak için dört soru sor: Kıt olan ne? Kim ödüyor? Kim kazanıyor? Kuralları kim değiştirebiliyor?',
    steps: [
      {
        learn: [
          {
            heading: 'Bir ağı kim, neden ayakta tutar?',
            body: [
              'Bilgisayarlar elektrik harcar, insanlar zaman harcar. Yöneticisi olmayan bir ağ kimseyi işe alıp maaş da veremez. O halde birbirini tanımayan insanlar onu neden ayakta tutuyor?',
              'Çünkü kurallar bunu yapmaya değer hale getiriyor. Token bu işe yarar: Yardım edenlere ödeme yapılmasını ve sınırlı yerin bir bedeli olmasını sağlar.',
              'Burada hangi token’ın alınacağını konuşmuyoruz. Amaç, arkasındaki kuralları okuyabilmen. Böylece iyi kurulmuş bir sistemi boş bir vaatten ayırt edebilirsin.',
            ],
          },
        ],
        heading: 'Her token için sorulacak dört soru',
        body: [
          'Bloklarda yer sınırlıdır, ücretler bu yerin kime verileceğini belirler. Ödüller, ağı çalıştıranlara gider. Yönetişim (governance) ise bu kuralları kimin değiştirebileceğini söyler.',
        ],
        art: String.raw`
 kıt olan ne?         blok alanı
 kim öder?            kullanıcı
 kim kazanır?         üreticiler
 «kim değiştirir?»      yönetişim`,
      },
      {
        learn: [
          {
            heading: 'Üretilen birimler, yok edilen birimler',
            body: [
              'Toplam miktar yalnızca iki şekilde değişir: Ya yeni birim üretilir ya da var olan birimler yok edilir. Bunların dışındaki hiçbir şey toplamı değiştirmez.',
            ],
            notes: [
              'Yeni birim üretmek, örneğin ödül vermek için. Toplam artar.',
              'Birimleri kalıcı olarak yok etmek (yakmak), örneğin ücretin bir kısmını. Toplam azalır.',
              'Birimleri bir süreliğine kullanıma kapatmak (kilitlemek). Yok olmazlar, toplam değişmez.',
            ],
            art: String.raw`
   1.000   başlangıç
 +   200   üretilen
 -    50   yakılan
 ---------
   «1.150»   toplam`,
          },
        ],
        prompt:
          'Bir ağda 10.000 birim var. 100 yeni birim üretiliyor, 30 birim yakılıyor. Toplam arz kaç olur?',
        options: ['10.070', '10.130', '9.970', '10.100'],
        explain: 'Üretilen birimler toplama eklenir, yakılanlar toplamdan çıkar.',
        art: String.raw`
   10.000   başlangıç
 +    100   üretilen ödül
 -     30   yakılan ücret
 ---------
   «??????»`,
      },
      {
        prompt: 'Biri 200 birimi bir aylığına kilitliyor. Toplam arz nasıl değişir?',
        options: ['Değişmez', '200 azalır', '200 artar', 'Sıfırlanır'],
        explain: 'Kilitli birimler yok olmaz. Kilit açılınca yeniden kullanılabilirler.',
      },
      {
        prompt: 'Bir öneri oylamada kabul edildi. Değişiklik hemen yürürlüğe girer mi?',
        options: [
          'Oylama sonucunun kendiliğinden uygulanıp uygulanmadığına bağlı',
          'Evet, her zaman',
          'Hayır, hiçbir zaman',
          'Yalnızca fiyat yükselirse',
        ],
        explain: 'Bazı ağlarda sonucun uygulanması için ayrıca bir onay ya da işlem gerekir.',
      },
      {
        learn: [
          {
            heading: 'Fiyat ile arz aynı şey değildir',
            body: [
              'Hayali bir coin almak için 100 liran var. Denerken yalnızca paranın değerine değil, elindeki coin sayısına da bak.',
            ],
            tasks: [
              {
                todo: 'Coin al, sonra değeri 100’ün altına düşene kadar birkaç gün bekle.',
                why: 'Coin’lerinin değeri sürekli değişti ama sayısı hiç değişmedi. Fiyatın değişmesi, miktarın değiştiği anlamına gelmez.',
              },
            ],
          },
        ],
        prompt: 'Bu, toplam arzı değiştirir mi?',
        labels: ['Değiştirir', 'Değiştirmez'],
        items: [
          'Ücretlerin yakılması',
          'Token’ların kilitlenmesi',
          'Ödül için yeni birim üretilmesi',
          'Hazinedeki mevcut birimlerin hibe olarak verilmesi',
        ],
        explain:
          'Birimleri taşımak ya da kilitlemek, dolaşımdaki miktarı değiştirir ama toplam miktarı değiştirmez.',
      },
    ],
  },
  6: {
    title: 'Hash, Anahtar, İmza ve Şifreleme',
    summary:
      'Hash bir şeyin değiştiğini, imza kimin onayladığını gösterir. Şifreleme ise kimin okuyabileceğini belirler.',
    steps: [
      {
        learn: [
          {
            heading: 'Hep karıştırılan üç kelime',
            body: [
              '“Şifreli, demek ki güvenli.” “Hash’lenmiş, demek ki gizli.” Böyle cümleleri her yerde görürsün ve birçoğu yanlıştır.',
              'Hash, imza ve şifreleme üç ayrı iş için kullanılan üç ayrı araçtır. Yanlış aracı seçersen her şey korunuyormuş gibi görünür ama aslında korunmaz.',
              'Sonraki dersler bu üçünü yeniden anlatmadan kullanacak. Bu yüzden burada, her birinin neyi yapabildiğini ve neyi yapamadığını iyice anlayana kadar dene.',
            ],
          },
        ],
        heading: 'Üç araç, üç ayrı iş',
        body: [
          'Bu araçlar çoğu zaman birlikte kullanılır ama her biri başka bir soruya cevap verir.',
        ],
        art: String.raw`
 HASH        değişti mi?
 "hello"  -> 2cf24d...

 İMZA        kim onayladı?
 gizli anahtar imzalar

 ŞİFRELEME   kim okuyabilir?
 "hello"  -> «#########»`,
      },
      {
        learn: [
          {
            heading: 'Her metnin bir parmak izi var',
            body: [
              'Burada gördüğün, Bitcoin’in de kullandığı SHA-256 adlı hash. Kutuya bir şey yaz ve sonucun nasıl değiştiğini izle.',
            ],
            tasks: [
              {
                todo: 'Metindeki tek bir harfi değiştir.',
                why: 'Tek harf değişti ama parmak izinin tamamı farklı çıktı.',
              },
              {
                todo: 'Yeniden Hello yaz.',
                why: 'Sonuç baştakiyle aynı. Hash hesaplamak için anahtar gerekmez, aynı metni yazan herkes aynı sonucu bulur.',
              },
              {
                todo: 'En az 30 harflik bir cümle yaz.',
                why: 'Sonuç yine 64 karakter. Hash’e bakarak metnin ne kadar uzun olduğunu anlayamazsın, metnin kendisini de geri elde edemezsin.',
              },
            ],
          },
        ],
        prompt: 'Bu iş için hangi araç kullanılır?',
        labels: ['Hash', 'İmza', 'Şifreleme'],
        items: [
          'Bir dosyanın değiştirilip değiştirilmediğini anlamak',
          'Bir sözleşmeyi senin onayladığını göstermek',
          'Yalnızca alıcının okuyabileceği bir kopya göndermek',
          'İndirilen iki dosyanın aynı olup olmadığına bakmak',
        ],
        explain:
          'Kısaca: Hash “değişti mi?”, imza “kim onayladı?”, şifreleme “kim okuyabilir?” sorusunu cevaplar.',
      },
      {
        learn: [
          {
            heading: 'Önce imzala, sonra değiştirmeyi dene',
            body: [
              'Tarayıcın senin için iki anahtar üretti. Gizli anahtarla imzalarsın, herkese açık anahtarla da imza kontrol edilir.',
            ],
            tasks: [
              {
                todo: 'Mesajı imzala.',
                why: 'Herkese açık anahtarını bilen herkes bu imzayı kontrol edebilir.',
              },
              {
                todo: 'Mesajda bir karakteri değiştir.',
                why: 'İmza artık bu mesaja uymuyor, kontrol başarısız oldu.',
              },
              {
                todo: 'Değişen metni yeniden imzala.',
                why: 'Şimdi yeniden uyuyor. Bir imza yalnızca tek bir metin ve tek bir anahtar için geçerlidir.',
              },
            ],
          },
        ],
        prompt: 'İmzalanmış bir dosyada tek bir karakter değişti. Dosyanın imzasına ne olur?',
        options: [
          'Artık geçerli olmaz',
          'Geçerli kalır',
          'İmza kendini yeniler',
          'Dosya şifrelenir',
        ],
        explain:
          'İmza, dosyanın imzalandığı andaki haline aittir. Tek bir karakter bile değişse artık uymaz.',
      },
      {
        prompt:
          'İş ortağına, başka kimsenin okuyamayacağı bir belge göndereceksin. Ne kullanırsın?',
        options: ['O kişiye özel şifreleme', 'Herkese açık bir hash', 'Yalnızca imza', 'Bir nonce'],
        explain:
          'İmza, belgeyi kimin onayladığını gösterir ama içeriği gizlemez. İmzalı bir belgeyi herkes okuyabilir.',
      },
      {
        learn: [
          {
            heading: 'Tek tek deneyerek bulmak',
            body: [
              'Bir hash’ten metni geri hesaplayamazsın. Ama metin yalnızca birkaç olasılıktan biriyse hepsini tek tek deneyip doğru olanı bulabilirsin.',
            ],
            art: String.raw`
 PIN’inin hash’i      «c1f3...»

 hash(0000)   9af1...
 hash(0001)   888d...
 hash(0002)   04e7...
   ...
 hash(4821)   «c1f3...»   buldum

 10.000 deneme: bir saniyeden az`,
          },
        ],
        prompt: 'Dört haneli PIN’inin hash’ini herkese açık yayınladın. PIN’in güvende mi?',
        options: [
          'Hayır, herkes bütün PIN’lerin hash’ini hesaplayıp karşılaştırabilir',
          'Evet, çünkü bir hash’ten geri dönülemez',
          'Evet, blokzincirde yayınladıysam',
          'Evet, çünkü PIN’imi benden başkası bilmiyor',
        ],
        explain:
          'Olasılık sayısı azsa hash onu korumaz. Dört haneli PIN’lerin hepsini denemek bir bilgisayar için çok kısa sürer.',
        art: String.raw`
 0000 -> 9af1...   hayır
 0001 -> 888b...   hayır
 0002 -> 70b4...   hayır
  ...
 «4821 -> d1e0...   buldum»`,
      },
    ],
  },
  7: {
    title: 'Blokzincirde Veri Nasıl Düzenlenir?',
    summary:
      'Merkle kanıtı, bir kaydın bir listenin içinde olduğunu gösterir. Bundan fazlasını göstermez.',
    steps: [
      {
        learn: [
          {
            heading: 'Bir telefon koca bir listeyi nasıl kontrol eder?',
            body: [
              'Blokzincir sürekli büyür. Tek bir ödemeye bakmak için kimse bütün zinciri indirmek istemez. Ama yalnızca birine sorarsan yine onun sözüne güvenmek zorunda kalırsın.',
              'Gereken şey küçük bir kanıttır: Bir kaydın o büyük listede gerçekten bulunduğunu gösteren birkaç satır. Merkle ağacı bunu sağlar.',
              'Bu çizimi aklında tut. Midnight’ta, kim olduğunu söylemeden bir listede olduğunu kanıtlarken yeniden karşına çıkacak.',
            ],
          },
        ],
        heading: 'Birçok kayıt, tek bir hash',
        body: [
          'Önce her kaydın hash’i alınır. Sonra hash’ler ikişer ikişer birleştirilip yeniden hash’lenir. En sonda tek bir değer kalır, buna kök denir.',
          'B’nin listede olduğunu göstermek için bütün listeye gerek yoktur. A’nın hash’i, C ve D’nin ortak hash’i ve güvendiğin bir kök yeter.',
        ],
        art: String.raw`
             KÖK
           /    \
        H(AB)   «H(CD)»
        /   \    /   \
      «H(A)» H(B) H(C) H(D)
       |    |    |    |
       A    B    C    D`,
      },
      {
        learn: [
          {
            heading: 'Bir kaydı değiştir, köke bak',
            body: [
              'Altta dört kayıt, en üstte tek bir hash var. Aşağıdaki bir kaydı değiştir ve bunun nereye kadar etki ettiğini izle.',
            ],
            tasks: [
              {
                todo: 'Ana’nın kaydını değiştir.',
                why: 'Üç hash değişti: Ana’nın kaydının hash’i, onun üstündeki ve en üstteki kök. Ağacın sağ yarısı aynı kaldı.',
              },
              {
                todo: 'Şimdi Cem’in ya da Eda’nın kaydını değiştir.',
                why: 'Bu kez sağ yarı ve yine kök değişti. Yani yalnızca köke bakarak herhangi bir kaydın değiştiğini anlayabilirsin.',
              },
            ],
          },
        ],
        prompt: 'Geçerli bir Merkle kanıtı sana neyi gösterir?',
        options: [
          'Bir kaydın, o kökü olan listede bulunduğunu',
          'Bloktaki bütün kayıtların geçerli olduğunu',
          'Bloğun kesinleştiğini',
          'Kaydı kimin eklediğini',
        ],
        explain:
          'Kökün gerçekten kabul edilmiş bir bloğa ait olup olmadığını ise ayrıca kontrol etmen gerekir.',
      },
      {
        heading: 'Aynı ödemeyi kaydetmenin iki yolu',
        body: [
          '10 birimin var, 6’sını gönderiyor ve 1 ücret ödüyorsun. UTXO modelinde 10’luk parça bütünüyle harcanır ve yerine yeni parçalar oluşur. Hesap modelinde ise yalnızca bakiyeler değişir.',
        ],
        art: String.raw`
 UTXO
 [10] --> [6] alıcı
      --> [«3»] para üstü
          (1) ücret

 HESAP
 gönderen   10 - 7 = «3»
 alıcı      +6`,
      },
      {
        prompt:
          'UTXO modelinde 12 birimlik bir parçan var. 7 birim gönderip 1 birim ücret ödüyorsun. Para üstün ne kadar olur?',
        options: ['4 birim', '5 birim', '6 birim', '12 birim'],
        explain: '12 − 7 − 1 = 4.',
      },
      {
        prompt: 'İki düğümde, henüz bloğa girmemiş farklı işlemler görünüyor. Bunun sebebi nedir?',
        options: [
          'Her düğüm, bekleyen işlemleri kendi listesinde (mempool) tutar',
          'Düğümlerden biri hack’lenmiştir',
          'Zincir kalıcı olarak ikiye bölünmüştür',
          'Bekleyen işlemler zaten kesinleşmiştir',
        ],
        explain:
          'İşlemler düğümlere farklı zamanlarda ulaşır. Ayrıca her düğümün hangi işlemleri kabul edeceğine dair kuralları farklı olabilir.',
      },
      {
        prompt: 'Bu cümle geçmişi mi anlatıyor, şu anki durumu mu?',
        labels: ['Geçmiş', 'Şu anki durum'],
        items: [
          'Ayşe eşyayı cuma günü Mert’e gönderdi',
          'Eşya şu an Mert’te',
          'Üç boş koltuk var',
          'Öğlen bir koltuk satıldı',
        ],
        explain:
          'Geçmiş, bugüne nasıl gelindiğini anlatır. Durum ise şu anda neyin geçerli olduğunu söyler.',
      },
    ],
  },
  8: {
    title: 'Düğümler, Eşler ve Uygulama Servisleri',
    summary: 'Bir uygulamanın sana ne gösterdiği, bilgiyi nereden aldığına bağlıdır.',
    steps: [
      {
        learn: [
          {
            heading: 'Uygulama neden farklı bir şey gösteriyor?',
            body: [
              'Ödemeyi yaptın ama uygulama “ödeme yok” diyor. Sayfayı yeniliyorsun, birden ortaya çıkıyor. Arada ne oldu?',
              'Uygulaman blokzincire kendisi bakmaz. Bir servise sorar, o da başka bir servise sorar. Bunlardan biri yavaşlarsa ya da çökerse zincirde her şey yolunda olduğu halde sen eski bilgiyi görürsün.',
              'Bilginin hangi duraklardan geçtiğini bilirsen paniğe kapılmaz, sorunu nerede arayacağını da bilirsin.',
            ],
          },
        ],
        heading: 'Bilgi zincirden ekranına nasıl gelir?',
        body: [
          'Düğümler blokları kontrol eder ve birbirine iletir. Indexer ise bu bilgileri, uygulamaların hızlıca arama yapabileceği şekilde yeniden düzenler. Bazen zincirin biraz gerisinde kalabilir.',
        ],
        art: String.raw`
 eşler <--> DÜĞÜM <--> eşler
              |
              v
           INDEXER   «gecikebilir»
              |
              v
          UYGULAMA`,
      },
      {
        prompt: 'Bunu hangisi yapar?',
        labels: ['Tam düğüm', 'Hafif istemci', 'Arşiv düğümü'],
        items: [
          'Bütün kuralları kendisi kontrol eder',
          'Yalnızca kendisine gereken kanıtları kontrol eder',
          'Eski durumların kayıtlarını da saklar',
        ],
        explain:
          'Aralarındaki fark, ne kadar veri sakladıkları ve ne kadarını kendilerinin kontrol ettiğidir.',
      },
      {
        learn: [
          {
            heading: 'Hangisi ne kadar veri saklar?',
            body: [
              'Bunların hepsi ağın bir parçasıdır ama sakladıkları veri miktarı çok farklıdır.',
            ],
            notes: [
              'Bütün blokları indirir ve her kuralı kontrol eder.',
              'O da her şeyi kontrol eder ama sonra yer açmak için eski ham verileri siler.',
              'Hiçbir şeyi silmez, eski durumları bile saklar.',
              'Veriyi başkalarından ister ve yalnızca kanıtını kontrol eder. Telefonda bile çalışabilir.',
            ],
          },
        ],
        prompt: 'Hangi düğüm bütün geçmişi kontrol eder ama sonra eski ham verileri siler?',
        options: ['Budanmış (pruned) tam düğüm', 'Hafif istemci', 'Arşiv düğümü', 'Cüzdan'],
        explain:
          'Budanmış düğüm, eski verileri ancak kontrol ettikten sonra siler. Yani doğrulamadan ödün vermez.',
      },
      {
        prompt: 'Kaydın bir blokta yer alıyor ama web sitesinde görünmüyor. En olası sebep nedir?',
        options: [
          'Indexer zincirin gerisinde kalmıştır',
          'O blok sahtedir',
          'İmzanın süresi dolmuştur',
          'Kayıt aslında hiç gönderilmemiştir',
        ],
        explain:
          'Böyle bir durumda önce indexer’ın gecikip gecikmediğine ya da bağlantının kopup kopmadığına bak.',
      },
      {
        prompt:
          'Hafif istemci, bir kaydın gerçekten zincirde olduğundan emin olmak için neye ihtiyaç duyar?',
        options: [
          'Kaydın blokta olduğunu gösteren bir kanıta ve güvenebileceği bir blok bilgisine',
          'Uygulamanın ekran görüntüsüne',
          'Bütün arşivin bir kopyasına',
          'Bloğu üretenin gizli anahtarına',
        ],
        explain:
          'Kanıt tek başına yetmez. O kanıtın dayandığı bloğun, kabul edilen geçmişin bir parçası olduğundan da emin olması gerekir.',
      },
    ],
  },
  9: {
    title: 'Akıllı Sözleşme: Durumu Değiştirmenin Kuralları',
    summary:
      'Akıllı sözleşme önce koşulları kontrol eder. Koşullar sağlanıyorsa durumu değiştirir, sağlanmıyorsa isteği reddeder.',
    steps: [
      {
        learn: [
          {
            heading: 'Kendi kendini uygulayan bir anlaşma',
            body: [
              'Sıradan bir anlaşma bir kâğıt parçasıdır. Biri ona uymazsa avukata gitmen gerekir. Akıllı sözleşme ise herkesin okuyabildiği bir programdır ve içinde ne yazıyorsa onu yapar.',
              'Kulağa sihir gibi gelebilir ama aslında çok basittir: Kurallara bakar, sonra ya bir şeyi değiştirir ya da değiştirmez.',
              'Kendi sözleşmelerini yazmadan önceki en önemli ders bu. Compact’te yazacağın her şey bu düzene uyar.',
            ],
          },
        ],
        heading: 'İstek gelir, kontrol edilir, sonra uygulanır',
        body: [
          'Bir atölyenin sözleşmesi, toplam yer sayısını ve kaç yerin dolduğunu tutar. Gelen her isteği o andaki duruma göre kontrol eder.',
        ],
        art: String.raw`
 yer iste
      |
      v
 +-----------------+
 | kayıt açık mı?  |
 | yer > 0?        |
 +-----------------+
   |            |
  evet        hayır
   v            v
 «yer - 1»      reddedildi`,
      },
      {
        learn: [
          {
            heading: 'Kendin bilet almayı dene',
            body: [
              'Bu, iki koltuklu gerçek bir sözleşme. Bastığın her düğme bir istek gönderir ve sözleşme bir şeyi değiştirmeden önce kurallarına bakar.',
            ],
            tasks: [
              {
                todo: 'Önce Ana, sonra Ben olarak bilet al.',
                why: 'İki kez aynı şey oldu: İstek geldi, kontrol edildi, durum değişti.',
              },
              {
                todo: 'Şimdi Cem olarak bilet almayı dene.',
                why: 'İstek geldi, kontrol edildi ve reddedildi. Hiçbir şey değişmedi.',
              },
            ],
          },
        ],
        prompt: 'Bir yer ayırtma isteğinin adımlarını sırala',
        lines: [
          'Biri yer ayırtmak ister',
          'Sözleşme kurallarını kontrol eder',
          'Sözleşmedeki durum değişir',
          'Uygulama rezervasyonu gösterir',
        ],
        explain: 'Ekran en son değişir, çünkü yalnızca sözleşmedeki durumu gösterir.',
      },
      {
        learn: [
          {
            heading: 'Son koltuğu iki kişi istiyor',
            body: [
              'İki koltuktan birini Cem aldı. Ana da Ben de sayfada “1 koltuk kaldı” yazısını görüyor.',
            ],
            tasks: [
              {
                todo: 'İkisi de aynı anda bilet almaya çalışsın.',
                why: 'Sayfadaki bilgi yanlış değildi ama bir an öncesine aitti. O arada koltuk satıldı.',
              },
            ],
          },
        ],
        prompt: 'Sayfada son bir yer görünüyor ve sen düğmeye bastın. Yerin kesinleşti mi?',
        options: [
          'Hayır, işlemin sözleşmenin o anki durumuna göre kabul edilmesi gerekir',
          'Evet, sayfada yer olduğu yazıyor',
          'Evet, ilk tıklayan bensem',
          'Evet, sayfayı yenilersem',
        ],
        explain: 'Sen düğmeye basarken başka biri son yeri almış olabilir.',
      },
      {
        prompt: 'Yer sayısının aşılmaması için sınır nerede kontrol edilmeli?',
        options: [
          'Rezervasyonu kabul eden sözleşmenin kurallarında',
          'Yalnızca web sitesinde',
          'Onay e-postasında',
          'Kullanıcının cüzdanında',
        ],
        explain:
          'Biri web sitesini hiç kullanmadan sözleşmeyi doğrudan çağırabilir. Sözleşmedeki kuraldan ise kaçamaz.',
      },
      {
        prompt:
          'Bir sözleşmenin, yağmur yağıp yağmadığını bilmesi gerekiyor. Bu bilgiyi nereden alabilir?',
        options: [
          'Uygulamanın güvenmeyi seçtiği dış bir kaynaktan',
          'Hiçbir yerden, sözleşme zaten bilir',
          'Son bloğun hash’inden',
          'Ödenen işlem ücretinden',
        ],
        explain: 'Sözleşme dış dünyayı göremez, yalnızca kendisine verilen bilgiyi kullanır.',
      },
      {
        prompt:
          'Midnight’ta biri, şartları sağladığını kanıtladı. Dışarıdan bakanlar bundan ne öğrenebilir?',
        options: [
          'Uygulama neyi herkese açıyorsa onu, örneğin kontrolün sonucunu',
          'Belgedeki bütün bilgileri',
          'Kişinin gizli anahtarını',
          'Uygulama ne yayınlarsa yayınlasın hiçbir şeyi',
        ],
        explain:
          'Kanıt, belgedeki bilgileri gizler. Ama neyin herkese açık olacağına uygulamayı yazan karar verir.',
      },
    ],
  },
  10: {
    title: 'Güvenli Sözleşme Tasarlamak ve İncelemek',
    summary: 'Önce hiçbir zaman bozulmaması gereken kuralları yaz. Sonra onları bozmaya çalış.',
    steps: [
      {
        learn: [
          {
            heading: 'Program tam olarak yazıldığı gibi çalıştı',
            body: [
              'Sözleşmelerden yapılan büyük hırsızlıkların birçoğunda hiçbir şey kırılmadı. Saldırganlar zaten var olan düğmelere bastı, yalnızca kimsenin düşünmediği bir sırayla.',
              'Üstelik bir sözleşmeyi web sitesi gibi kapatıp düzeltemezsin. Bu yüzden bunları önceden düşünmen gerekir.',
              'Bunun bir yöntemi var: Önce hiçbir zaman olmaması gerekenleri yaz, sonra onları kendin gerçekleştirmeye çalış.',
            ],
          },
        ],
        heading: 'Hiç bozulmaması gereken kurallardan başla',
        body: [
          'Ne olursa olsun hep doğru kalması gereken kurala değişmez (invariant) denir.',
          'Bir program tam olarak yazıldığı gibi çalışıp yine de böyle bir kuralı bozabilir. Çünkü o kuralı koda yazmayı unutmuş olabilirsin.',
        ],
        art: String.raw`
 HER ZAMAN DOĞRU

 [x] kayıt sayısı <= yer sayısı
 [x] herkes şartları sağlıyor
 [x] yalnızca yönetici açar
 [ ] «neyi unuttuk?»`,
      },
      {
        learn: [
          {
            heading: 'Kuralları bilerek zorla',
            body: [
              'Bir sözleşmeyi incelerken kötü niyetli biri gibi düşünmelisin. Bu sözleşme kişi başına bir bilet satıyor. İzin verilmeyen şeyleri dene.',
            ],
            tasks: [
              {
                todo: 'Ana olarak iki bilet almayı dene.',
                why: 'İkinci bilet reddedildi, çünkü her kişi yalnızca bir bilet alabilir.',
              },
              {
                todo: 'Ben olarak bilet almadan girmeyi dene.',
                why: 'Bu da reddedildi. Kim hangi düğmeye basarsa bassın doğru kalan bu kurallara değişmez (invariant) denir.',
              },
            ],
          },
        ],
        prompt: 'Bir atölyenin sözleşmesinde hangisi değişmez (invariant) bir kuraldır?',
        options: [
          'Onaylanan rezervasyon sayısı, yer sayısını hiçbir zaman aşmaz',
          'Web sitesinin rengi mavidir',
          'Katılımcıların çoğu zamanında gelir',
          'Bugün işlem ücreti düşüktür',
        ],
        explain: 'Böyle bir kural, yapılabilecek her işlemden sonra hâlâ doğru olmalıdır.',
      },
      {
        prompt: 'Başka bir sözleşmeyi çağırırken güvenli sıra hangisidir?',
        lines: ['Koşulları kontrol et', 'Kendi durumunu güncelle', 'Diğer sözleşmeyi çağır'],
        explain:
          'Bu sıra İngilizcede “checks, effects, interactions” diye bilinir: önce kontroller, sonra kendi değişikliklerin, en son dış çağrılar.',
      },
      {
        prompt: 'Başka bir sözleşmeyi çağırmadan önce neden kendi durumunu güncellemelisin?',
        options: [
          'Çünkü o sözleşme, durumun daha güncellenmeden seni yeniden çağırabilir',
          'Çünkü okuması daha ucuz olur',
          'Çünkü işlem böylece gizlenir',
          'Aslında sıranın bir önemi yoktur',
        ],
        explain:
          'Bu saldırıya yeniden giriş (reentrancy) denir. Sen işini bitirmeden karşı taraf sözleşmeni bir daha çağırır.',
        art: String.raw`
  SEN              DİĞERİ
   |---- öde ------->|
   |                 |
   |<--- bana öde ---|
   |    «bir daha!»    |
   |                 |
  bakiyeyi daha güncellemedin`,
      },
      {
        learn: [
          {
            heading: 'Yetkisi olmayan birini de dene',
            body: [
              'Bu kasayı Ana kilitledi. İyi bir test iki şeyi kontrol eder: Doğru kişi açabiliyor mu ve başka herkes reddediliyor mu?',
            ],
            tasks: [
              {
                todo: 'Ben olarak kasayı açmayı dene.',
                why: 'Reddedildi. Açılsaydı test, sözleşmede bir güvenlik açığı bulmuş olurdu.',
              },
              {
                todo: 'Şimdi Ana olarak aç.',
                why: 'Bunu denemek de önemli. Sahibine bile açılmayan bir kilit de bozuktur.',
              },
            ],
          },
        ],
        prompt: 'Kayıtları yalnızca yöneticilerin yeniden açabildiğini nasıl test edersin?',
        options: [
          'Sıradan bir kullanıcı olarak denerim. Reddedildiğini ve hiçbir şeyin değişmediğini kontrol ederim',
          'Bir yöneticiden denemesini isterim',
          'Web sitesinde yazanları okurum',
          'Kayıtları açar ve beklerim',
        ],
        explain:
          'Yalnızca reddedildiğini görmek yetmez. Durumun da değişmediğinden emin olmalısın.',
      },
    ],
  },
  11: {
    title: 'Standartlar, İzinler ve Hazır Çözümler',
    summary:
      'Standartlar, uygulamaların birbirini anlamasını sağlar. Hazır çözümler de sık karşılaşılan sorunları baştan çözmeni önler.',
    steps: [
      {
        learn: [
          {
            heading: 'Tekerleği yeniden icat etme',
            body: [
              'Her markanın prizi farklı olsaydı her cihaz için yeni bir kablo gerekirdi. Herkes token’ını kafasına göre yazsaydı durum yine böyle olurdu: Hiçbir cüzdan senin token’ını tanımazdı.',
              'Bu yüzden insanlar birkaç ortak biçimde anlaştı. Sürekli karşılaşılan sorunlar için de aynısı yapıldı. Örneğin kimin neye yetkisi olacağı ya da çok sayıda kişiye nasıl ödeme yapılacağı gibi.',
              'İsimleri ezberlemene gerek yok. Tanıdık bir sorunu gördüğünde, onun hazır bir çözümü olduğunu hatırlaman yeter.',
            ],
          },
        ],
        heading: 'Üç token türü',
        body: [
          'Bir standart, uygulamaların bir token’la nasıl konuşacağını belirler. Böylece standarda uyan her cüzdan senin token’ını da tanır.',
        ],
        art: String.raw`
 ERC-20    (o)(o)(o)(o)
           hepsi aynı

 ERC-721   [#1] [#2] [#3]
           her biri farklı

 ERC-1155  (o)(o) + [#1]
           «ikisi, tek sözleşmede»`,
      },
      {
        prompt: 'Bunun için hangi standart uygundur?',
        labels: ['ERC-20', 'ERC-721', 'ERC-1155'],
        items: [
          'Birbirinin aynısı olan ödül puanları',
          'Her birinin numarası olan atölye biletleri',
          'Numarasız ve numaralı biletler aynı sözleşmede',
        ],
        explain:
          'ERC-20 birbirinin aynısı olan, ERC-721 her biri tek olan token’lar içindir. ERC-1155 ikisini bir arada yönetir.',
      },
      {
        prompt:
          'Tek bir sözleşmede hem numarasız hem numaralı bilet satmak istiyorsun. Hangi standardı seçersin?',
        options: ['ERC-1155', 'ERC-20', 'ERC-721', 'Hiçbiri bunu yapamaz'],
        explain: 'ERC-1155, birden fazla token türünü aynı sözleşmede yönetebilir.',
      },
      {
        learn: [
          {
            heading: 'Token üretme yetkisi kimde?',
            body: [
              'Bu sözleşmede yeni token’ları yalnızca sözleşmenin sahibi üretebilir. Sahibi de Ana.',
            ],
            tasks: [
              {
                todo: 'Ben olarak token üretmeyi dene.',
                why: 'Reddedildi, olması gereken de bu. Ama şunu düşün: Ana’nın tek anahtarı çalınırsa hırsız her şeyi yapabilir.',
              },
              {
                todo: 'Şimdi Ana olarak üret.',
                why: 'Her iş için tek anahtar kullanmak kolay ama risklidir. Bu yüzden büyük projelerde yetkiler birkaç role bölünür.',
              },
            ],
          },
        ],
        prompt:
          'Ekipteki herkese aynı yönetici anahtarını vermek yerine neden ayrı roller tanımlanır?',
        options: [
          'Herkes kendi işini yapabilir ama işiyle ilgisi olmayan yetkileri almaz',
          'Dışarıdan daha profesyonel görünür',
          'Token’ların her biri benzersiz olur',
          'Test yazmaya gerek kalmaz',
        ],
        explain:
          'Bir anahtar çalınsa ya da biri hata yapsa bile zarar, o rolün yetkisiyle sınırlı kalır.',
      },
      {
        learn: [
          {
            heading: 'Herkese gönder ya da kendileri alsın',
            body: [
              'Yüz kişiye tek işlemde ödeme yaptığını düşün. Bir kişinin ödemesi bile başarısız olursa hepsi durur.',
            ],
            art: String.raw`
 HEPSİNE GÖNDER
   1 tamam  2 tamam  3 «hata»
   herkes bekler

 KENDİLERİ ALSIN
   1 tamam  2 tamam  3 «hata»
   4 tamam
   yalnızca 3 yeniden dener`,
          },
        ],
        prompt: 'Ödemeyi herkese göndermek yerine neden herkesin kendi payını çekmesi istenir?',
        options: [
          'Birinin ödemesi başarısız olursa diğerleri bundan etkilenmez',
          'Ödenen tutarlar gizlenir',
          'Hiç işlem ücreti ödenmez',
          'Sözleşme yazmaya gerek kalmaz',
        ],
        explain:
          'Buna çekme yöntemi (pull pattern) denir. Herkes kendi payını ayrı bir işlemle alır, bu yüzden bir hata yalnızca o kişiyi etkiler.',
        art: String.raw`
 GÖNDER  A tamam B HATA C bekliyor

 ÇEK     A çeker   tamam
         B çeker   HATA
         C çeker   «tamam»`,
      },
    ],
  },
};
