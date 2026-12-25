import type { LessonText } from '../translate';

export const lessons1to11: Record<number, LessonText> = {
  1: {
    title: 'Kâğıt Paradan Bitcoin’e',
    summary:
      'Bitcoin tek bir kayıt tutucunun yerine, herkesin denetleyebildiği ortak bir geçmiş koyar.',
    steps: [
      {
        heading: 'Nakit anında el değiştirir',
        body: [
          '20 dolarlık bir banknot uzattığında elinden çıkar. Hiçbir bankanın onaylaması gerekmez.',
          'Uzaktaki birine ödeme yapmak içinse kayıt gerekir. Bankalar kimin ne kadar borcu olduğunu bir defterde tutar.',
        ],
        art: String.raw`
 SEN                    MARKET
 +---------+          +---------+
 |   $20   | -------> |  «$20»    |
 +---------+          +---------+
   gitti               ödendi`,
      },
      {
        prompt: 'Bitcoin’den önce uzaktan ödeme için ne gerekiyordu?',
        options: [
          'Gönderenin parası olması ve kayıtları bir kurumun tutması',
          'Hiçbir şey. Dijital para üretmek bedavaydı',
          'Banknotların elden taşınması',
          'Bir madenci',
        ],
        explain: 'Değeri bankalar taşıyordu, ama tutarı yine birinin karşılaması gerekiyordu.',
      },
      {
        heading: 'Çifte harcama sorunu',
        body: [
          'Dijital bir talimat kopyalanabilir. Aynı parayı kullanan iki ödeme imzalayabilirsin.',
          'Geçerli bir imza, ödemeyi onayladığını kanıtlar. Paranın daha önce harcanıp harcanmadığını söylemez.',
        ],
        art: String.raw`
               +--> market
               |    imzalı, geçerli
 TEK ÇIKTI ----+
               |
               +--> kira
                    imzalı, geçerli

      «yalnızca biri sayılır»`,
      },
      {
        prompt: 'Aynı parayla iki ödeme imzaladın. Ne olur?',
        options: [
          'Düğümler, izledikleri geçmişte yalnızca birini kabul eder',
          'İkisi de geçer',
          'Bankan birini iptal eder',
          'İkisi de her zaman reddedilir',
        ],
        explain:
          'İki imza da geçerli olabilir, ama kabul edilen geçmişte bir çıktı bir kez harcanır.',
      },
      {
        prompt: 'Bitcoin, tek bir bankanın kayıtları yerine ne kullanır?',
        options: [
          'Katılımcıların bağımsız olarak denetlediği ortak bir geçmiş',
          'Madencilerin tuttuğu gizli bir liste',
          'Gönderenin cüzdan bakiyesi',
          'Bir devlet veritabanı',
        ],
        explain: 'Tam düğümler blokları ve işlemleri kendileri doğrular.',
      },
      {
        learn: [
          {
            heading: 'Bütün parçalarla öde',
            body: [
              'Bitcoin senin için tek bir bakiye tutmaz. Farklı büyüklükte parçaların vardır ve bir parça hep bütün olarak harcanır.',
            ],
            tasks: [
              {
                todo: '50 ve 10’luk parçalarla 60 ödemeyi dene.',
                why: 'Dükkâna 60 var, ama ücrete bir şey kalmadı.',
              },
              {
                todo: 'Yetecek parçaları seç.',
                why: 'Artanı sana yeni bir parça olarak döner. Para üstün bu.',
              },
            ],
          },
        ],
        prompt:
          '100.000 sat’lık bir çıktı harcıyorsun: 60.000 markete, 1.000 ücrete. Para üstün ne kadar?',
        options: ['39.000 sat', '40.000 sat', '41.000 sat', '100.000 sat'],
        explain: 'Çıktının tamamı kullanılır. Yeni çıktılardan artan ne varsa ücrettir.',
        art: String.raw`
 GİREN            ÇIKAN
              +-> market    60.000
 100.000 -----+-> para üstü «??????»
              +-> ücret      1.000`,
      },
      {
        prompt: 'Ödemeyi deftere kadar izle',
        lines: [
          'Ödemeyi hazırla',
          'İmzala ve ağa yayınla',
          'Düğümler denetler ve iletir',
          'Bir madenci onu bloğa ekler',
          'Onayları say',
        ],
        explain: 'Üstüne eklenen her blok, geri alınma ihtimalini azaltır.',
      },
    ],
  },
  2: {
    title: 'Bir Blokzincir Nasıl Anlaşır',
    summary: 'Doğrulama kurallara bakar. Zincir seçimi, geçerli geçmişler arasından birini seçer.',
    steps: [
      {
        heading: 'Patronsuz anlaşmak',
        body: [
          'Bağımsız bilgisayarlar farklı mesajları farklı zamanlarda duyar, bazıları da yalan söyleyebilir. Buna Bizans Generalleri Problemi denir.',
          'Uzlaşı (consensus), buna rağmen tek bir kayıtta anlaşma yoludur.',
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
        prompt: 'Bizans Generalleri Problemi neyle ilgilidir?',
        options: [
          'Bazı katılımcılar aksasa veya yanıltsa bile anlaşabilmekle',
          'Ordular arasındaki mesajları şifrelemekle',
          'En zengin katılımcıyı seçmekle',
          'Blokları büyütmekle',
        ],
        explain: 'Dürüst katılımcılar, çelişen bilgilere rağmen ortak hareket edebilmeli.',
      },
      {
        prompt: 'Bu hangi iş?',
        labels: ['Doğrulama', 'Zincir seçimi'],
        items: [
          'Bu girdi hâlâ harcanmamış mı?',
          'İki geçerli blok çıktı. Hangisini izliyoruz?',
          'İmza doğru mu?',
          'Hangi geçmişte daha çok iş var?',
        ],
        explain: 'Önce kurallara bak, sonra geçenler arasından birini seç.',
      },
      {
        heading: 'Bloğu kim önerebilir?',
        body: ['Her tasarımın cevabı farklı. Ama hepsinde düğümler bloğu yine denetler.'],
        art: String.raw`
 PROOF OF WORK      «işlem gücü»
 madenciler düşük hash arar

 PROOF OF STAKE     «stake»
 uygunluğu stake miktarı belirler

 PROOF OF AUTHORITY «onay»
 belirli bir işletmeci grubu`,
      },
      {
        learn: [
          {
            heading: 'Aynı anda iki blok',
            body: [
              'A bir blok buldu, herkes onu izliyor. Şimdi dünyanın öbür ucunda biri daha blok buluyor.',
            ],
            tasks: [
              {
                todo: 'B bir blok bulsun.',
                why: 'İkisi de geçerli. Ağ bir an ikiye bölündü, bu normaldir.',
              },
              {
                todo: 'Sonrakini de B bulsun.',
                why: 'Daha çok iş var, herkes geçiyor. A’nın bloğu yanlış değil, yalnızca artık sayılmıyor.',
              },
            ],
          },
        ],
        prompt: 'Bitcoin, geçerli geçmişler arasında nasıl seçim yapar?',
        options: [
          'Birikmiş iş ispatı en fazla olanı seçer',
          'En çok işlem içereni seçer',
          'Kullanıcıların çoğunun beğendiğini seçer',
          'En eskisini seçer',
        ],
        explain: 'Düğümler kuralları uygular, sonra birikmiş işi karşılaştırır.',
      },
      {
        prompt: 'Cardano blok üretecek kişiyi nasıl belirler?',
        options: [
          'Stake ağırlıklı seçimle',
          'En hızlı bilgisayara bakarak',
          'Bir şirket atar',
          'İlk gelen alır',
        ],
        explain: 'Stake, uygunluğu etkiler. Blok yine doğrulamadan geçmek zorunda.',
      },
      {
        prompt: 'Proof of authority’de blokları kim üretir?',
        options: [
          'Ağın onayladığı işletmeciler',
          'Ekran kartı olan herkes',
          'En çok token’ı olan',
          'Rastgele kullanıcılar',
        ],
        explain: 'O yüzden bu işletmecileri kimin atayıp çıkarabildiğine bak.',
      },
      {
        prompt: 'Neden daha fazla onay beklenir?',
        options: [
          'Üstüne blok bindikçe geri alınma riski düşer',
          'Ücret iade edilir',
          'İmza geçerli hale gelir',
          'Ödeme büyür',
        ],
        explain: 'Eski geçmişi yeniden yazmak, ondan sonraki bütün işi baştan yapmak demektir.',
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
    title: 'Kripto Nasıl Gelişti',
    summary: 'Önce ödeme, sonra program, sonra ölçek, sonra daha az açık veriyle doğrulama.',
    steps: [
      {
        heading: 'Dört fikir, bir bakkal',
        body: [
          'Nesilleri, fikirleri sıralamanın bir yolu olarak düşün. Projeler iç içe geçer.',
          'İhtiyaçları büyüdükçe aynı bakkal hepsiyle tanışır.',
        ],
        art: String.raw`
 1  BITCOIN     ödeme al
 |
 2  ETHEREUM    program çalıştır
 |
 3  CARDANO     uzlaşıyı yenile
 |
 4  «MIDNIGHT»    yayınlama, kanıtla`,
      },
      {
        prompt: 'Bitcoin’in temel sorusu neydi?',
        options: [
          'İki kişi, kaydı tek bir şirket tutmadan birbirine ödeme yapabilir mi?',
          'Fotoğrafları sonsuza dek saklayabilir miyiz?',
          'Sözleşmeler borç verebilir mi?',
          'Her ödemeyi gizleyebilir miyiz?',
        ],
        explain: 'Katılımcılar ortak kaydı kendileri denetleyebilir.',
      },
      {
        prompt: 'Bir sözleşme dağıtım aracı için para topluyor. Tek başına neyi doğrulayamaz?',
        options: [
          'Bakkalın aracı gerçekten aldığını',
          'Ne kadar katkı yapıldığını',
          'Sürenin dolup dolmadığını',
          'Hedefe ulaşılıp ulaşılmadığını',
        ],
        explain: 'Gerçek dünyadaki olaylar için dışarıdan kanıt gerekir.',
      },
      {
        prompt: 'Proof of stake neyi değiştirir?',
        options: [
          'Blok üreticilerinin nasıl seçildiğini',
          'Düğümlerin blokları denetleyip denetlemediğini',
          'Ücret olup olmadığını',
          'Bakkalın sahibini',
        ],
        explain: 'Düğümler önerilen her bloğu yine doğrular.',
      },
      {
        heading: 'Kuralı kanıtla, ayrıntıyı sakla',
        body: [
          'Bakkal yaşa göre indirim yapıyor. Sıfır bilgi kanıtı, güvenilir bir belgenin kuralı sağladığını gösterebilir.',
          'Doğum tarihinin tamamı hiçbir zaman herkese açık olmaz.',
        ],
        art: String.raw`
 doğum tarihi ##########
 ad           ##########
 adres        ##########
 ----------------------------
 18 üstü mü?  «EVET»`,
      },
      {
        learn: [
          {
            heading: 'İndirimle al',
            body: ['Dükkân 18 yaşından büyüklere indirim yapıyor. Neyi göreceğini sen seçiyorsun.'],
            tasks: [
              {
                todo: 'Her şey açıkken gir.',
                why: 'Oluyor, ama adının ve adresinin indirimle hiçbir ilgisi yok.',
              },
              {
                todo: 'Şimdi olabildiğince az şey göstererek al.',
                why: 'Kanıt yetti. Gerisi sende kaldı.',
              },
            ],
          },
        ],
        prompt: 'Bakkalın indirim için neyi öğrenmesi yeter?',
        options: [
          'Müşterinin şartı sağladığını',
          'Tam doğum tarihini',
          'Kimliğin fotokopisini',
          'Müşterinin adresini',
        ],
        explain: 'Karar vermek için uygunluk sonucu yeterli.',
      },
      {
        prompt: 'Bir ağı hızlı ve ucuz yapmaya proof of stake tek başına yeter mi?',
        options: [
          'Hayır. Kapasite, talep ve diğer kurallar da önemli',
          'Evet, her zaman',
          'Yalnızca hafta sonları',
          'Evet, tek doğrulayıcı varsa',
        ],
        explain: 'Üreticiyi seçmek, tasarımın yalnızca bir parçası.',
      },
    ],
  },
  4: {
    title: 'Güven, Doğrulama ve Blokzincir Geçmişi',
    summary: '“Trustless”, kendin denetleyebilirsin demek. Hiçbir şey bozulmaz demek değil.',
    steps: [
      {
        heading: 'On sunucu tek bir kişinin olabilir',
        body: [
          'Blokları, doğrulamayı ve uygulamaları farklı kişiler yürütebilir. Makineleri saymak, onları kimin yönettiğini söylemez.',
        ],
        art: String.raw`
 [s][s][s][s][s]
 [s][s][s][s][s]
        |
        v
  «tek işletmeci»`,
      },
      {
        heading: 'Geçmiş hash’lerle bağlıdır',
        body: [
          'Her blok bir öncekine işaret eder. Eski bir kaydı değiştirirsen sonraki bütün bağlantılar tutmaz olur.',
        ],
        art: String.raw`
 [ #1 ]<---[ #2 ]<---[ #3 ]
   a7f       c02       9be

 #1 değişti

 [«#1*»]  X  [ #2 ]<---[ #3 ]
   e41       a7f bekliyor`,
      },
      {
        learn: [
          {
            heading: 'Geçmişi yeniden yaz',
            body: ['Bu, üç bloklu bir zincirin sendeki kopyası. Geçmişi değiştirmeyi dene.'],
            tasks: [
              {
                todo: '1. bloğu değiştir.',
                why: 'Sonraki blok hâlâ eski hash’i söylüyor. Kopukluk hemen görünüyor.',
              },
              {
                todo: 'Ondan sonraki her bağı onar.',
                why: 'Kopyan yine sağlam, ama son hash herkesinkinden farklı. Gerçek zincirde her onarım bir de iş gücüne ya da stake’e mal olurdu.',
              },
            ],
          },
        ],
        prompt: 'Bir blok protokol kuralını çiğniyor. Onu ne durdurur?',
        options: [
          'Doğrulama onu reddeder',
          'Uzlaşı onu oylayıp kabul eder',
          'Cüzdan onu gizler',
          'Sonraki bir blok onu düzeltir',
        ],
        explain: 'Kural ihlali, geçmiş seçme aşamasına hiç gelemez.',
      },
      {
        prompt: 'İki geçerli geçmiş yarışıyor. Neye göre karar verilir?',
        options: [
          'Uzlaşı ve zincir seçimine göre',
          'İlk açılan cüzdana göre',
          'Şifrelemeye göre',
          'İndeksleyiciye göre',
        ],
        explain: 'İkisi de kurallara uyuyor, bu yüzden birini seçmenin bir yolu gerek.',
      },
      {
        prompt: 'Cüzdanının tek sağlayıcısı çöktü ama zincir çalışıyor. Paranı neden göremiyorsun?',
        options: [
          'Sağlayıcı ayrı bir bağımlılık',
          'Zincir parayı sildi',
          'Anahtarının süresi doldu',
          'Uzlaşı bozuldu',
        ],
        explain: 'Blok üretmek ile cüzdana hizmet vermek farklı işler.',
      },
      {
        prompt: '“Trustless” neyi vaat eder?',
        labels: ['Vaat eder', 'Vaat etmez'],
        items: [
          'Kaydı kendin denetleyebilirsin',
          'Uygulamalar hiç çökmez',
          'Yazılımda hata olmaz',
          'Tek bir işletmecinin sözüne güvenmen gerekmez',
        ],
        explain: 'Doğrulama yine de sağlam yazılıma ve doğru varsayımlara dayanır.',
      },
    ],
  },
  5: {
    title: 'Tokenomik ve teşvikler',
    summary: 'Kıt olan ne, kim öder, kim kazanır, kuralları kim değiştirir? Bunları sor.',
    steps: [
      {
        heading: 'Her token için dört soru',
        body: [
          'Ücretler sınırlı alanı paylaştırır. Ödüller ağı çalıştıranlara gider. Yönetişim, ikisini kimin değiştirebileceğine karar verir.',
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
            heading: 'Yenisi girer, eskisi çıkar',
            body: [
              'Toplam yalnızca iki yolla değişir. Ya yeni birim çıkarılır ya da var olan yok edilir. Başka hiçbir şey sayılmaz.',
            ],
            notes: [
              'Yeni birim üretmek, örneğin ödül olarak. Toplam artar.',
              'Birim yok etmek, örneğin ücretin bir kısmını. Toplam azalır.',
              'Birimleri bir süre kenara koymak. Hâlâ vardırlar.',
            ],
            art: String.raw`
   1.000   başlangıç
 +   200   çıkarılan
 -    50   yakılan
 ---------
   «1.150»   toplam`,
          },
        ],
        prompt: 'Bir ağda 10.000 birim var, 100 basılıyor, 30 yakılıyor. Toplam arz?',
        options: ['10.070', '10.130', '9.970', '10.100'],
        explain: 'Basmak ekler, yakmak çıkarır.',
        art: String.raw`
   10.000   başlangıç
 +    100   basılan ödül
 -     30   yakılan ücret
 ---------
   «??????»`,
      },
      {
        prompt: 'Biri 200 birimi bir ay kilitliyor. Toplam arz ne olur?',
        options: ['Aynı kalır', '200 azalır', '200 artar', 'Sıfırlanır'],
        explain: 'Kilitli birimler hâlâ var, ileride yeniden kullanılabilir.',
      },
      {
        prompt: 'Oylama kabul edildi. Değişiklik hemen olur mu?',
        options: [
          'Kuralların oyları kendiliğinden uygulayıp uygulamadığına bağlı',
          'Her zaman',
          'Asla',
          'Yalnızca fiyat yükselirse',
        ],
        explain: 'Bazı sistemlerde ayrı bir onay veya işlem gerekir.',
      },
      {
        learn: [
          {
            heading: 'Fiyat başka bir konu',
            body: [
              'Uydurma bir coin almak için 100’ün var. Değere baktığın kadar coin sayısına da bak.',
            ],
            tasks: [
              {
                todo: 'Al, sonra 100’ün altına düşene kadar birkaç gün bekle.',
                why: 'Değer oynayıp durdu, coin sayısı hiç değişmedi. Fiyat ile arz ayrı şeylerdir.',
              },
            ],
          },
        ],
        prompt: 'Toplam arzı değiştirir mi?',
        labels: ['Evet', 'Hayır'],
        items: [
          'Ücretleri yakmak',
          'Token kilitlemek',
          'Ödül basmak',
          'Hazineden mevcut birimlerle hibe vermek',
        ],
        explain: 'Taşımak veya kilitlemek dolaşımı değiştirir, toplamı değil.',
      },
    ],
  },
  6: {
    title: 'Hash, anahtar, imza ve şifreleme',
    summary: 'Hash değişikliği yakalar, imza onayı gösterir, şifreleme kimin okuyacağını belirler.',
    steps: [
      {
        heading: 'Üç araç, üç iş',
        body: ['Çoğu zaman birlikte çalışırlar, ama her biri başka bir soruyu cevaplar.'],
        art: String.raw`
 HASH        değişti mi?
 "hello"  -> 2cf24d...

 İMZA        kim onayladı?
 gizli imzalar, açık denetler

 ŞİFRELEME   kim okuyabilir?
 "hello"  -> «#########»`,
      },
      {
        learn: [
          {
            heading: 'Her şeyin parmak izi',
            body: ['Bu SHA-256, Bitcoin’in kullandığı hash. Yaz ve izle.'],
            tasks: [
              { todo: 'Bir harfi değiştir.', why: 'Bambaşka bir parmak izi.' },
              {
                todo: 'Yeniden Hello yaz.',
                why: 'Baştakiyle aynı. Anahtar yok, sır yok: herkes bu sonucu alır.',
              },
              {
                todo: '30 harf ya da daha uzun bir cümle yaz.',
                why: 'Hâlâ 64 karakter. Uzunluğu anlaşılmaz, metne geri dönüş de yoktur.',
              },
            ],
          },
        ],
        prompt: 'Hangi araç uyar?',
        labels: ['Hash', 'İmza', 'Şifreleme'],
        items: [
          'Dosyanın değiştirilmediğini kontrol et',
          'Bir sözleşmeyi onayladığını göster',
          'Gizli bir kopya gönder',
          'İki indirmeyi karşılaştır',
        ],
        explain: 'Değişiklik, onay, okunabilirlik.',
      },
      {
        learn: [
          {
            heading: 'İmzala, sonra kurcala',
            body: [
              'Tarayıcın sana bir anahtar çifti üretti. Gizli olan imzalar, açık olan denetler.',
            ],
            tasks: [
              { todo: 'Mesajı imzala.', why: 'Açık anahtarın kimdeyse denetleyebilir.' },
              { todo: 'Mesajın bir karakterini değiştir.', why: 'Denetim başarısız.' },
              {
                todo: 'Yeni metni imzala.',
                why: 'Yine uyuyor. İmza tek bir metne ve tek bir anahtara aittir.',
              },
            ],
          },
        ],
        prompt: 'İmzalı bir dosyada tek bir karakter değişti. İmzaya ne olur?',
        options: ['Doğrulanmaz', 'Yine doğrulanır', 'Kendini yeniden imzalar', 'Dosyayı şifreler'],
        explain: 'İmza, tam olarak imzalanan baytları kapsar.',
      },
      {
        prompt: 'Bir ortağına gizli kopya göndereceksin. Ne kullanırsın?',
        options: [
          'O alıcıya özel şifreleme',
          'Herkese açık bir hash',
          'Tek başına imza',
          'Bir nonce',
        ],
        explain: 'İmzalı içeriği yine de herkes okuyabilir.',
      },
      {
        learn: [
          {
            heading: 'Hesaplamak yerine tahmin etmek',
            body: [
              'Hash’ten geri dönüş yoktur. Ama olası metin azsa hepsini tek tek deneyebilirsin.',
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
        prompt: 'Dört haneli bir PIN’in hash’ini yayınladın. Güvenli mi?',
        options: [
          'Hayır. Herkes bütün tahminleri hash’leyebilir',
          'Evet, hash geri çevrilemez',
          'Evet, blokzincirdeyse',
          'Evet, çünkü PIN’ler gizlidir',
        ],
        explain: 'Tahmini kolay girdiler, hepsi denenerek bulunabilir.',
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
    title: 'Blokzincir veriyi nasıl düzenler',
    summary: 'Merkle kanıtı bir kaydın kökün altında olduğunu gösterir, fazlasını değil.',
    steps: [
      {
        heading: 'Çok kayıt, tek kök',
        body: [
          'Her kaydı hash’le, sonra çiftleri birlikte hash’le. Tek değer kalana kadar sürdür.',
          'B’nin içeride olduğunu göstermek için yalnızca A’nın hash’i, C–D’nin hash’i ve güvendiğin bir kök gerekir.',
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
            heading: 'Ağacı salla',
            body: [
              'Altta dört kayıt, üstte tek hash. Aşağıda bir şeyi değiştir ve nereye kadar çıktığına bak.',
            ],
            tasks: [
              {
                todo: 'Ana’nın kaydını değiştir.',
                why: 'Üç hash değişti: yaprak, üstündeki ve kök. Sağ yarı olduğu gibi kaldı.',
              },
              {
                todo: 'Şimdi Cem’inkini ya da Eda’nınkini değiştir.',
                why: 'Bu kez öteki yarı, bir de yine kök. Yani hepsini gözetmeye tek hash yetiyor.',
              },
            ],
          },
        ],
        prompt: 'Geçerli bir Merkle kanıtı neyi gösterir?',
        options: [
          'Kaydın o kökün altında bulunduğunu',
          'Bloktaki her kaydın geçerli olduğunu',
          'Bloğun kesinleştiğini',
          'Kaydı kimin yazdığını',
        ],
        explain: 'O bloğun kabul edilen geçmişte olup olmadığı ayrı bir kontroldür.',
      },
      {
        heading: '10 birimi izlemenin iki yolu',
        body: [
          '1 birim ücretle 6 birim gönder. UTXO bir çıktının tamamını harcar ve yenilerini üretir. Hesap modeli bakiyeyi değiştirir.',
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
        prompt: '12 birimlik bir çıktın var, 7 gönderip 1 ücret ödüyorsun. Para üstün?',
        options: ['4 birim', '5 birim', '6 birim', '12 birim'],
        explain: '12 − 7 − 1 = 4.',
      },
      {
        prompt: 'İki düğüm farklı bekleyen işlemler gösteriyor. Neden?',
        options: [
          'Her düğüm kendi mempool’unu tutar',
          'Biri hack’lendi',
          'Zincir kalıcı olarak bölündü',
          'Bekleyen, kesinleşmiş demektir',
        ],
        explain: 'İşlemler farklı zamanlarda ulaşır, iletim kuralları da değişebilir.',
      },
      {
        prompt: 'Geçmiş mi, durum mu?',
        labels: ['Geçmiş', 'Durum'],
        items: [
          'Ayşe eşyayı cuma günü Mert’e gönderdi',
          'Eşya şu an Mert’te',
          'Üç koltuk kaldı',
          'Öğlen bir koltuk ayrıldı',
        ],
        explain: 'Geçmiş, nasıl değiştiğidir. Durum, şu an doğru olandır.',
      },
    ],
  },
  8: {
    title: 'Düğümler, eşler ve uygulama servisleri',
    summary: 'Uygulamanın gösterdiği şey, veriyi nereden aldığına bağlı.',
    steps: [
      {
        heading: 'Zincirden ekranına',
        body: [
          'Düğümler blokları denetler ve iletir. İndeksleyici (indexer) bu veriyi uygulamalar hızlı arama yapabilsin diye yeniden düzenler. Geride kalabilir.',
        ],
        art: String.raw`
 eşler <--> DÜĞÜM <--> eşler
              |
              v
         İNDEKSLEYİCİ  «gecikebilir»
              |
              v
          UYGULAMA`,
      },
      {
        prompt: 'Rolü eşleştir',
        labels: ['Tam düğüm', 'Hafif istemci', 'Arşiv düğümü'],
        items: [
          'Her kuralı kendisi denetler',
          'Yalnızca seçili kanıtları denetler',
          'Fazladan geçmiş durumları saklar',
        ],
        explain: 'Farklı miktarda veri saklar ve doğrularlar.',
      },
      {
        learn: [
          {
            heading: 'Ne kadarını saklar?',
            body: ['Hepsi ağa katılır, ama yükleri farklıdır.'],
            notes: [
              'Her şeyi indirir, her kuralı denetler.',
              'O da her şeyi denetler, sonra eski ham veriyi atar.',
              'Hiçbir şeyi atmaz, eski durumları bile.',
              'Başkalarına sorar, yalnızca kanıtı denetler. Telefona sığar.',
            ],
          },
        ],
        prompt: 'Hangi düğüm bütün geçmişi denetler ama eski ham veriyi atar?',
        options: ['Budanmış (pruned) tam düğüm', 'Hafif istemci', 'Arşiv düğümü', 'Cüzdan'],
        explain: 'Budama, doğrulamadan sonra yer açar. Düğüm yine de doğrular.',
      },
      {
        prompt: 'Kaydın blokta var, ama site göstermiyor. En olası neden?',
        options: [
          'İndeksleyici geride kaldı',
          'Blok sahte',
          'İmzanın süresi doldu',
          'Kayıt hiç gönderilmedi',
        ],
        explain: 'Önce indeksleme gecikmesine veya kopmuş bir bağlantıya bak.',
      },
      {
        prompt: 'Hafif istemci bir kaydın içeride olduğuna güvenmek için neye ihtiyaç duyar?',
        options: [
          'Dahil olma kanıtına ve kabul etmek için nedeni olan bir blok taahhüdüne',
          'Uygulamadan bir ekran görüntüsüne',
          'Arşivin tamamına',
          'Üreticinin gizli anahtarına',
        ],
        explain: 'Hem kanıt, hem de izlemek için gerekçesi olan bir geçmiş gerekir.',
      },
    ],
  },
  9: {
    title: 'Durumu değiştirme kuralı olarak akıllı sözleşmeler',
    summary: 'Sözleşme koşullara bakar, sonra ya durumu değiştirir ya da reddeder.',
    steps: [
      {
        heading: 'İste, denetle, değiştir',
        body: [
          'Bir atölye sözleşmesi kapasiteyi ve dolan yerleri tutar. Her istek o anki duruma göre denetlenir.',
        ],
        art: String.raw`
 yer iste
      |
      v
 +-----------------+
 | açık mı? uygun? |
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
            heading: 'Ziyaretçi ol',
            body: [
              'İki koltuklu gerçek bir sözleşme. Her basış bir istektir ve sözleşme bir şeyi değiştirmeden önce denetler.',
            ],
            tasks: [
              { todo: 'Ana ve Ben olarak satın al.', why: 'İstek, denetim, değişiklik. İki kez.' },
              { todo: 'Cem olarak satın al.', why: 'İstek, denetim ve dur. Hiçbir şey değişmedi.' },
            ],
          },
        ],
        prompt: 'Bir rezervasyonu izle',
        lines: [
          'Biri yer ister',
          'Sözleşme kurallarına bakar',
          'Durum değişir',
          'Uygulama rezervasyonu gösterir',
        ],
        explain: 'Ekran en sonda gelir. Yalnızca durumu yansıtır.',
      },
      {
        learn: [
          {
            heading: 'Son koltuk',
            body: ['İki koltuktan birini Cem aldı. Ana da Ben de “1 kaldı” görüyor.'],
            tasks: [
              {
                todo: 'İkisi aynı anda satın alsın.',
                why: 'Sayfa doğruyu gösteriyordu, ama bir an önceki doğruyu.',
              },
            ],
          },
        ],
        prompt: 'Tek yer kaldı ve sayfan hâlâ onu gösteriyor. İçeride misin?',
        options: [
          'İşlemin o anki duruma göre kabul edilene kadar hayır',
          'Evet, sayfa öyle diyor',
          'Evet, ilk sen tıkladıysan',
          'Evet, sayfayı yenilersen',
        ],
        explain: 'Başka biri durumu çoktan değiştirmiş olabilir.',
      },
      {
        prompt: 'Kapasite sınırı nerede uygulanmalı?',
        options: [
          'Rezervasyonu kabul eden kurallarda',
          'Yalnızca web sitesinde',
          'Onay e-postasında',
          'Cüzdanda',
        ],
        explain: 'Web sitesinin etrafından dolaşılabilir. Sözleşmenin dolaşılamaz.',
      },
      {
        prompt: 'Sözleşmenin yağmur yağıp yağmadığını bilmesi gerek. Bu bilgi nereden gelir?',
        options: [
          'Uygulamanın değerlendirebileceği veya güvenebileceği dış bir kaynaktan',
          'Sözleşme zaten bilir',
          'Blok hash’inden',
          'Gas ücretinden',
        ],
        explain: 'Sözleşmeler yalnızca kendilerine verilen veriyi görür.',
      },
      {
        prompt: 'Midnight’ta gözlemciler bir uygunluk kanıtından ne öğrenebilir?',
        options: [
          'Uygulamanın ne yayınladığına bağlı olarak kontrolün sonucunu',
          'Belgedeki her alanı',
          'Başvuranın gizli anahtarını',
          'Uygulama ne yayınlarsa yayınlasın hiçbir şey',
        ],
        explain: 'Kanıt alanları gizler. Neyin herkese açılacağına yine uygulama karar verir.',
      },
    ],
  },
  10: {
    title: 'Güvenli sözleşme tasarlamak ve incelemek',
    summary: 'Her zaman doğru kalması gerekeni yaz, sonra uçları dene.',
    steps: [
      {
        heading: 'Değişmezlerle başla',
        body: [
          'Değişmez (invariant), ne olursa olsun geçerli kalması gereken kuraldır.',
          'Bir program koduna harfiyen uyup yine de bir değişmezi çiğneyebilir.',
        ],
        art: String.raw`
 HER ZAMAN DOĞRU

 [x] onaylı <= kapasite
 [x] uygunluk denetlendi
 [x] yalnızca yönetici açar
 [ ] «neyi unuttuk?»`,
      },
      {
        learn: [
          {
            heading: 'Bilerek zorla',
            body: [
              'İnceleme kötü niyetle başlar. Bu sözleşme kişi başı bir bilet satıyor. Yapmaman gerekeni yap.',
            ],
            tasks: [
              {
                todo: 'Ana olarak iki bilet al.',
                why: 'İkincisi reddedildi: kişi başı bir bilet.',
              },
              {
                todo: 'Ben olarak biletsiz gir.',
                why: 'Reddedildi. Kim neye basarsa bassın hep doğru kalması gerekene değişmez (invariant) denir.',
              },
            ],
          },
        ],
        prompt: 'Atölye için hangisi bir değişmezdir?',
        options: [
          'Onaylı rezervasyonlar kapasiteyi asla aşmaz',
          'Web sitesi mavidir',
          'Çoğu kişi zamanında gelir',
          'Bugün ücret düşük',
        ],
        explain: 'Olası her işlemden sonra geçerli kalmalı.',
      },
      {
        prompt: 'Dış çağrılarda savunmacı sıra',
        lines: ['Koşulları denetle', 'Kendi durumunu güncelle', 'Dış sözleşmeyi çağır'],
        explain: 'Denetim, etki, etkileşim (checks, effects, interactions).',
      },
      {
        prompt: 'Başka bir sözleşmeyi çağırmadan önce neden durumu güncellersin?',
        options: [
          'Durumun eskiyken seni geri çağırabilir',
          'Okuması daha ucuz olur',
          'İşlemi gizler',
          'Önemi yok',
        ],
        explain: 'Buna reentrancy denir: iş bitmeden kontrol geri döner.',
        art: String.raw`
  SEN              DİĞERİ
   |---- öde ------->|
   |                 |
   |<--- bana öde ---|
   |    «bir daha!»    |
   |                 |
  bakiye henüz güncellenmedi`,
      },
      {
        learn: [
          {
            heading: 'Yabancıyı da dene',
            body: [
              'Bunu Ana kilitledi. İyi bir test iki şeye bakar: doğru kişi girer, başka kimse giremez.',
            ],
            tasks: [
              { todo: 'Ben olarak açmayı dene.', why: 'Bu olsaydı test bir açık bulmuş olurdu.' },
              {
                todo: 'Ana olarak aç.',
                why: 'Bu yarısı da önemli. Hiç açılmayan kapı da bozuktur.',
              },
            ],
          },
        ],
        prompt: 'Kaydı yalnızca yöneticilerin yeniden açabildiğini nasıl sınarsın?',
        options: [
          'Sıradan bir kullanıcının isteğini gönderir, reddedildiğini ve hiçbir şeyin değişmediğini görürsün',
          'Bir yöneticiden denemesini istersin',
          'Web sitesini okursun',
          'Kaydı açıp beklersin',
        ],
        explain: 'Hem reddi hem de değişmeyen durumu sına.',
      },
    ],
  },
  11: {
    title: 'Standartlar, izinler ve hazır kalıplar',
    summary: 'Standartlar uygulamaları konuşturur. Kalıplar yine karşına çıkacak sorunları çözer.',
    steps: [
      {
        heading: 'Üç token biçimi',
        body: [
          'Standart, uygulamaların bir şeyi nasıl isteyeceğini belirler. Böylece her cüzdan token’ını anlar.',
        ],
        art: String.raw`
 ERC-20    (o)(o)(o)(o)
           hepsi aynı

 ERC-721   [#1] [#2] [#3]
           her biri tek

 ERC-1155  (o)(o) + [#1]
           «ikisi, tek sözleşmede»`,
      },
      {
        prompt: 'Standardı seç',
        labels: ['ERC-20', 'ERC-721', 'ERC-1155'],
        items: [
          'Ödül puanları',
          'Numaralı atölye biletleri',
          'Genel giriş ve numaralı biletler bir arada',
        ],
        explain: 'Birbirinin yerine geçen, benzersiz ya da karışık.',
      },
      {
        prompt: 'Genel biletler ve numaralı biletler tek sözleşmede olsun. Hangisi?',
        options: ['ERC-1155', 'ERC-20', 'ERC-721', 'Hiçbiri yapamaz'],
        explain: 'Birden çok token türünü tek yerde yönetir.',
      },
      {
        learn: [
          {
            heading: 'Mühür kimde?',
            body: ['Bu sözleşmede yeni token’ı yalnızca sahibi üretebilir. Sahibi Ana.'],
            tasks: [
              {
                todo: 'Ben olarak token üret.',
                why: 'Reddedildi. Güzel, ama ilerisini düşün: Ana’nın tek anahtarı çalınırsa her şey açılır.',
              },
              {
                todo: 'Ana olarak üret.',
                why: 'Her şey için tek anahtar basit ama risklidir. Büyük projelerde bu yüzden birkaç rol vardır.',
              },
            ],
          },
        ],
        prompt: 'Neden tek yönetici anahtarı yerine ekibe ayrı roller verilir?',
        options: [
          'İlgisiz yetkiler almadan bir sorunu düzeltebilirler',
          'Daha profesyonel görünür',
          'Token’ları benzersiz yapar',
          'Test ihtiyacını kaldırır',
        ],
        explain: 'Sınırlı roller, bir hatanın zararını da sınırlar.',
      },
      {
        learn: [
          {
            heading: 'Hepsine gönder mi, gelsinler mi?',
            body: ['Yüz kişiye tek seferde ödeme, en zayıf alıcısı kadar sağlamdır.'],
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
        prompt: 'Ödemelerde herkese göndermek yerine neden herkes kendi payını çeker?',
        options: [
          'Başarısız bir ödeme diğerlerini durdurmaz',
          'Tutarları gizler',
          'Bütün ücretleri kaldırır',
          'Sözleşme gerektirmez',
        ],
        explain: 'Çekme (pull) kalıbı hataları birbirinden ayırır.',
        art: String.raw`
 GÖNDER A tamam B HATA C ...takıldı

 ÇEK    A çeker   tamam
        B çeker   HATA
        C çeker   «tamam»`,
      },
    ],
  },
};
