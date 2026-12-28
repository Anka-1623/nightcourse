import type { LabText } from '../lab-text';
import type { LabId } from '../labs';

export const LAB_TEXT_TR: Record<LabId, LabText> = {
  message: {
    title: 'Mesaj panosu',
    intro:
      'Herkesin okuyabildiği tek satırlık bir pano. Sözleşmeyi çağıran herkes üzerindeki yazıyı değiştirebilir.',
    tasks: [
      {
        todo: 'Ana olarak bir mesaj yaz.',
        why: 'Sözleşmede disclose(newMessage) yazdığı için mesajın zincirde herkese açık duruyor.',
      },
      {
        todo: 'Şimdi Ben olarak başka bir mesaj yaz.',
        why: 'Ana’nın mesajı silindi, çünkü bu sözleşmede çağıranın kim olduğuna bakan bir satır yok. Bunu istiyorsan kontrolü senin yazman gerekir.',
      },
    ],
  },
  commitment: {
    title: 'Kapalı teklif',
    intro:
      'Ana bir açık artırmaya, teklif ettiği tutarı göstermeden katılıyor. Tutarı gizleyen salt (tuz) herkesin kendi cihazında kalıyor.',
    tasks: [
      {
        todo: 'Ana olarak 40’lık bir teklif mühürle.',
        why: 'Zincirde yalnızca teklif ile salt’ın birlikte hesaplanan hash’i var. 40 sayısı Ana’nın cihazından hiç çıkmadı.',
      },
      {
        todo: 'Ana teklifinden pişman oldu. Farklı bir tutarı kanıtlamayı dene.',
        why: 'Farklı sayıdan farklı bir hash çıktığı için reddedildi. Teklif mühürlendikten sonra değiştirilemez.',
      },
      {
        todo: 'Ben, tutarın 40 olduğunu tahmin etti. Bunu Ben olarak kanıtlamayı dene.',
        why: 'Sayı doğru olduğu halde kabul edilmedi, çünkü Ana’nın salt’ı Ben’de yok.',
      },
      {
        todo: 'Ana olarak gerçek teklifi kanıtla.',
        why: 'Ana, mühürlediği teklifi bildiğini kanıtladı. Üstelik tutarı hâlâ kimse görmüyor.',
      },
    ],
  },
  vote: {
    title: 'Oyları ele veren oylama',
    intro: 'Bu sözleşme derleniyor ve oyları doğru sayıyor. Yine de iki sorunu var. Onları bul.',
    tasks: [
      {
        todo: 'Ana olarak “evet” oyu ver.',
        why: 'Ana’nın seçimi hiçbir yerde yazmıyor. Ama o oy verdiği anda yes sayacı arttı, bunu izleyen herkes ne oy verdiğini anlar.',
      },
      {
        todo: 'Ben olarak “hayır” oyu ver.',
        why: 'İlk sorun bu: Her seçenek için ayrı bir sayaç olduğundan her oyun ne olduğu görülüyor.',
      },
      {
        todo: 'Aynı kişiyle iki kez oy ver.',
        why: 'İkinci sorun da bu: Bir kişinin oy verdiği hiçbir yere kaydedilmiyor. Bunun için nullifier kullanılır, “Üye kapısı” sözleşmesinde deneyebilirsin.',
      },
    ],
  },
  lock: {
    title: 'Kilit',
    intro:
      'Bir değeri kim yazarsa kilit onun olur. Değeri yalnızca aynı kişi silebilir, üstelik kimsenin adı kaydedilmez.',
    tasks: [
      {
        todo: 'Ana olarak bir değer yaz.',
        why: 'authority alanında, Ana’nın gizli anahtarı ile round’dan hesaplanan hash duruyor. Anahtarın kendisi Ana’nın cihazında kaldı.',
      },
      {
        todo: 'Ben olarak silmeyi dene.',
        why: 'Ben’in anahtarından farklı bir hash çıktı. Kontrol daha Ben’in cihazında başarısız olduğu için ağa hiçbir şey gönderilmedi.',
      },
      {
        todo: 'Ana olarak sil.',
        why: 'Ana, bu hash’in kendi anahtarından çıktığını anahtarı göstermeden kanıtladı. round da bir arttı.',
      },
      {
        todo: 'Ana olarak yeniden bir değer yaz ve authority’yi bir öncekiyle karşılaştır.',
        why: 'Kişi de anahtar da aynı ama round değiştiği için hash farklı. Dışarıdan bakan biri ikisinin aynı kişiye ait olduğunu anlayamaz.',
      },
    ],
  },
  members: {
    title: 'Üye kapısı',
    intro:
      'Ana bir kulübün yöneticisi. Üyeler, kim olduklarını söylemeden üye listesinde olduklarını kanıtlıyor.',
    tasks: [
      {
        todo: 'Ana olarak Ben’i listeye ekle.',
        why: 'Ağaca Ben’e ait bir hash eklendi. Yeni bir üye eklendiğini herkes görebilir.',
      },
      {
        todo: 'Ben olarak birini eklemeyi dene.',
        why: 'Reddedildi. Üye eklemeyi yalnızca sözleşmeyi yükleyen kişi yapabilir.',
      },
      {
        todo: 'Listede olmayan Cem olarak girmeyi dene.',
        why: 'Cem ağaçta olmadığı için uygulama uydurma bir yol gönderdi. Bu yol, sözleşmenin tanıdığı bir köke ulaşmadığı için reddedildi.',
      },
      {
        todo: 'Ben olarak içeri gir.',
        why: 'Ağ yalnızca bir kök ve bir nullifier gördü. Ben’in listede hangi sırada olduğunu gösteren yol ise kendi cihazında kaldı.',
      },
      {
        todo: 'Ben olarak bir kez daha girmeyi dene.',
        why: 'Aynı gizli anahtardan hep aynı nullifier çıkar. O da daha önce kullanıldığı için reddedildi.',
      },
    ],
  },
  scores: {
    title: 'Puan tablosu',
    intro: 'Her oyuncu için bir satır tutan bir Map. Sence bu tablodaki puanlara güvenilir mi?',
    tasks: [
      {
        todo: 'Ana olarak, Ana için bir puan kaydet.',
        why: 'Map’in iki sütunu da herkese açık. Yani hem oyuncunun kim olduğunu hem de puanını herkes görür.',
      },
      {
        todo: 'Henüz puanı olmayan birinin puanını sor.',
        why: 'assert satırı bunu fark etti ve anlaşılır bir mesaj verdi. O satır olmasaydı lookup, anlaşılması zor bir hatayla dururdu.',
      },
      {
        todo: 'Hile yap: Ben olarak Ana’nın puanını değiştir.',
        why: 'Kabul edildi ama edilmemeliydi. Çünkü sözleşme, yazılan oyuncunun gerçekten sen olup olmadığına bakmıyor. Güvenli bir sözleşmede oyuncu, kilitte olduğu gibi gizli anahtardan hesaplanır.',
      },
    ],
  },
  split: {
    title: 'Güvenilmez hesap makinesi',
    intro:
      'Bölme işlemini cihaz yapıyor, devre sonucu kontrol ediyor. Cihaz yalan söylerse ne olduğuna bak.',
    tasks: [
      {
        todo: '17’yi 5 kişiye böl.',
        why: 'Zincire yalnızca kişi başına düşen miktar yazıldı. Toplam ve kişi sayısı cihazda kaldı.',
      },
      {
        todo: 'Cihazı yalan söyleyecek şekilde ayarla ve yeniden dene.',
        why: 'Cihaz herkese daha az pay verip gerisini “kalan” diye gösterdi. Sözleşme sonucu kendisi kontrol ettiği için bu yalan işe yaramadı.',
      },
      {
        todo: 'Bir şeyi 0 kişiye bölmeyi dene.',
        why: 'Kalanın kişi sayısından küçük olması gerekir ama hiçbir sayı 0’dan küçük olamaz. Yani aynı kontrol bunu da engelledi.',
      },
    ],
  },
  deadline: {
    title: 'Gişe kapanıyor',
    intro:
      'Bilet satışı 20:00’ye kadar sürüyor, sonra kapılar açılıyor. clock, bloğun saatini gösterir. Bu saati çağrıyı yapan kişi belirleyemez.',
    tasks: [
      {
        todo: 'Saat 18’de bilet al.',
        why: 'Satış 20:00’ye kadar açık olduğu için bilet alındı ve sold bir arttı.',
      },
      {
        todo: 'Kapılar açılmadan girmeyi dene.',
        why: 'enter aynı saate diğer taraftan bakıyor: Ancak 20:00 olunca izin veriyor.',
      },
      {
        todo: 'Tam 20’de bilet al.',
        why: 'blockTimeLt “bu saatten önce mi?” diye sorar. Saat tam 20:00 olduğunda cevap artık hayırdır.',
      },
      {
        todo: 'Kapılar açıldıktan sonra gir.',
        why: 'Kapıyı açmak için kimsenin bir düğmeye basması gerekmedi. Kural, ağın saatine bakarak kendiliğinden değişti.',
      },
    ],
  },
  auction: {
    title: 'Kapalı zarf açık artırma',
    intro:
      'Artırmayı Ana yönetiyor. Teklifler önce mühürleniyor, sonra açılıyor. next devresi artırmayı bir sonraki aşamaya geçirir.',
    tasks: [
      {
        todo: 'Ben ve Cem olarak farklı tutarlarla teklif ver.',
        why: 'bids içinde iki mühür var ama tutarlar görünmüyor. Kime ne kadar teklif verdirdiğini aklında tut, birazdan lazım olacak.',
      },
      {
        todo: 'Hemen bir teklifi açmayı dene.',
        why: 'reveal yalnızca REVEALING aşamasında çalışır. Öyle olmasaydı açılan teklifi gören biri daha yüksek bir teklif verebilirdi.',
      },
      {
        todo: 'Ana dışında biri olarak sonraki aşamaya geçmeyi dene.',
        why: 'Hangi aşamada olunduğunu herkes görür ama aşamayı yalnızca artırmayı yöneten kişi değiştirebilir.',
      },
      {
        todo: 'Ana olarak sonraki aşamaya geç.',
        why: 'Aşama BIDDING’den REVEALING’e geçti. Artık kimse yeni teklif veremez.',
      },
      {
        todo: 'Bir teklifi yanlış tutarla aç.',
        why: 'Yazdığın tutar mühürle uyuşmadığı için reddedildi. Böylece kimse diğer teklifleri gördükten sonra kendininkini değiştiremez.',
      },
      {
        todo: 'İki teklifi de doğru tutarla aç.',
        why: 'highest en yüksek teklifi, leader kazananı gösteriyor. Açılan teklifler de bids listesinden çıkarıldı.',
      },
    ],
  },
  'tip-jar': {
    title: 'Bahşiş kavanozu',
    intro:
      'Kavanoza herkes NIGHT koyabilir ama yalnızca Ana alabilir. Tutarlar STAR cinsinden yazılıyor: 1 milyon STAR, 1 NIGHT eder.',
    tasks: [
      {
        todo: 'Ben olarak 30 bahşiş bırak.',
        why: 'Sözleşme 30 STAR istedi ve aldı. Gerçek ağda bu miktarı Ben’in cüzdanı eklerdi, öncesinde de Ben’den onay isterdi.',
      },
      {
        todo: 'Ben olarak kavanozdan para almayı dene.',
        why: 'Reddedildi. Parayı kimin koyduğu önemli değil, sözleşme yalnızca Ana’nın anahtarını kabul ediyor.',
      },
      {
        todo: 'Ana olarak, içindekinden fazlasını almayı dene.',
        why: 'unshieldedBalanceGte kontrolü, kavanozda o kadar para olmadığını ağa hiçbir şey gönderilmeden fark etti.',
      },
      {
        todo: 'Şimdi kavanozdaki kadarını al.',
        why: 'Kavanozdaki bakiye azaldı. Bu token’lar herkese açık (unshielded) olduğu için tutarı da kime gittiğini de herkes görür.',
      },
    ],
  },
  notice: {
    title: 'İlan panosu',
    intro:
      'Buradaki sahip kontrolü bir modülden geliyor. Modül, başka sözleşmelerde de kullanabileceğin hazır bir parçadır.',
    tasks: [
      {
        todo: 'Ana olarak panoya bir ilan yaz.',
        why: 'Sözleşmeyi Ana yüklediği için ilan kabul edildi. Yüklenirken constructor içindeki Ownable_claim, Ana’yı sahip olarak kaydetmişti.',
      },
      {
        todo: 'Ben olarak ilanı değiştirmeyi dene.',
        why: 'Reddedildi. Bütün kontrolü tek bir satır yaptı: Ownable_assertOwner().',
      },
    ],
  },
  coupon: {
    title: 'Kuponu kır',
    intro:
      'Tek bir kupon var ve gizli kodu 1 ile 9 arasında. Ledger’da kodun yalnızca hash’i duruyor. Kodu bilmeden kuponu kullanabilir misin?',
    tasks: [
      {
        todo: 'Kodu bul: Sonuç codeHash ile aynı çıkana kadar hashCode’u farklı sayılarla çağır.',
        why: 'En fazla dokuz deneme yeterli. hashCode kendi cihazında çalıştığı için denediğini kimse fark etmez.',
      },
      {
        todo: 'Bulduğun kodla kuponu kullan.',
        why: 'Denenebilecek değer sayısı azsa hash gizli bilgiyi koruyamaz. Koda bir salt (tuz) eklenseydi bu yöntem işe yaramazdı.',
      },
      {
        todo: 'Aynı kuponu bir kez daha kullan.',
        why: 'used 2 oldu. Sözleşme kuponun daha önce kullanılıp kullanılmadığına bakmadığı için aynı kupon sonsuza kadar kullanılabilir.',
      },
    ],
  },
  show: {
    title: 'Bilet gişesi',
    intro:
      'Projede yazdığın sözleşme. Tiyatroda iki koltuk var ama gösteriyi üç kişi izlemek istiyor.',
    tasks: [
      {
        todo: 'Ana olarak bilet al.',
        why: 'Ledger’a bir bilet numarası eklendi ve sayaç bir arttı. Bileti kimin aldığı ise yazmıyor.',
      },
      {
        todo: 'Aynı kişi olarak ikinci bir bilet almayı dene.',
        why: 'Aynı gizli anahtardan hep aynı bilet numarası çıkar. Bu numara listede olduğu için ikinci bilet reddedildi.',
      },
      {
        todo: 'Bileti olmayan biri olarak girmeyi dene.',
        why: 'Kontrol daha cihazda başarısız oldu. Ağa hiçbir şey gönderilmediği için ücret de ödenmedi.',
      },
      {
        todo: 'Bütün biletleri sat, sonra bir tane daha almayı dene.',
        why: 'Bütün koltuklar satıldı. capacity sealed olduğu için koltuk sayısını tiyatro bile artıramaz.',
      },
      {
        todo: 'Bir biletle içeri gir, sonra aynı biletle yeniden dene.',
        why: 'Numara used içine yazıldığı için ikinci giriş reddedildi. Dikkat et: Aynı numara tickets içinde de var. Yani hangi biletin kullanıldığını herkes eşleştirebilir.',
      },
    ],
  },
};
