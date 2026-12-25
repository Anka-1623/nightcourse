import type { LabText } from '../lab-text';
import type { LabId } from '../labs';

export const LAB_TEXT_TR: Record<LabId, LabText> = {
  message: {
    title: 'Mesaj panosu',
    intro: 'Herkese açık tek satırlık bir yazı. Sözleşmeyi çağıran herkes değiştirebilir.',
    tasks: [
      {
        todo: 'Ana olarak bir mesaj yaz.',
        why: 'Sözleşmede disclose(newMessage) yazıyor, bu yüzden metin herkesin görebileceği şekilde zincirde.',
      },
      {
        todo: 'Şimdi Ben olarak üstüne yaz.',
        why: 'Bu sözleşmenin hiçbir satırı kimin çağırdığını sormuyor. Bu önemliyse kontrolü senin yazman gerekir.',
      },
    ],
  },
  commitment: {
    title: 'Kapalı teklif',
    intro:
      'Ana bir açık artırmaya tutarı göstermeden katılıyor. Tuz herkesin kendi cihazında kalıyor.',
    tasks: [
      {
        todo: 'Ana olarak 40’lık bir teklif mühürle.',
        why: 'Zincirde teklif ile tuzun hash’i duruyor. 40 sayısı cihazdan hiç çıkmadı.',
      },
      {
        todo: 'Ana pişman oldu. Başka bir teklifi kanıtlamayı dene.',
        why: 'Başka sayı başka hash verir. Teklif, mühürlendiği anda kesinleşti.',
      },
      {
        todo: 'Ben 40 olduğunu tahmin etti. Ben olarak kanıtlamayı dene.',
        why: 'Sayı doğru olsa da olmuyor, çünkü Ana’nın tuzu Ben’de yok.',
      },
      {
        todo: 'Ana olarak gerçek teklifi kanıtla.',
        why: 'Kanıt “mühürlediğim teklif bu” diyor. Tutar şimdi bile gizli.',
      },
    ],
  },
  vote: {
    title: 'Sızdıran oylama',
    intro: 'Derleniyor ve doğru sayıyor. Yine de iki sorunu var. Onları bul.',
    tasks: [
      {
        todo: 'Ana olarak evet oyu ver.',
        why: 'Seçim bir değer olarak gönderilmiyor, ama tam o çağrıda yes sayacı arttı. Ana’nın oyunu buradan herkes okuyabilir.',
      },
      {
        todo: 'Ben olarak hayır oyu ver.',
        why: 'İki ayrı sayaç var, bu yüzden her oy tarafını belli ediyor.',
      },
      {
        todo: 'Aynı kişiyle iki kez oy ver.',
        why: 'Oyun kullanıldığını işaretleyen bir şey yok. Bunu nullifier yapar, “Üye kapısı”nda deneyebilirsin.',
      },
    ],
  },
  lock: {
    title: 'Kilit',
    intro: 'Değeri kim yazarsa o kilitler. Yalnızca aynı kişi silebilir ve hiçbir isim saklanmaz.',
    tasks: [
      {
        todo: 'Ana olarak bir değer yaz.',
        why: 'authority, Ana’nın gizli anahtarı ile round’un hash’i. Anahtarın kendisi cihazda kaldı.',
      },
      {
        todo: 'Ben olarak silmeyi dene.',
        why: 'Ben’in anahtarı başka bir hash veriyor. Kontrol Ben’in kendi cihazında takıldı, yani hiçbir şey gönderilmedi.',
      },
      {
        todo: 'Ana olarak sil.',
        why: 'Ana, hash’in bildiği bir anahtara ait olduğunu anahtarı göstermeden kanıtladı. round da arttı.',
      },
      {
        todo: 'Ana olarak yeniden bir değer yaz ve authority’yi ilkiyle karşılaştır.',
        why: 'Aynı kişi, aynı anahtar. Ama yeni round yeni bir hash veriyor, ikisini kimse birbirine bağlayamaz.',
      },
    ],
  },
  members: {
    title: 'Üye kapısı',
    intro:
      'Ana bir kulüp yönetiyor. Üyeler, kim olduklarını söylemeden listede olduklarını kanıtlıyor.',
    tasks: [
      {
        todo: 'Ana olarak Ben’i listeye ekle.',
        why: 'Ağaçta artık Ben’e ait bir hash var. Bir üyenin eklendiğini bu noktada herkes görür.',
      },
      {
        todo: 'Ben olarak birini eklemeyi dene.',
        why: 'Yalnızca sözleşmeyi ağa koyan anahtar üye ekleyebilir.',
      },
      {
        todo: 'Listede olmayan Cem olarak girmeyi dene.',
        why: 'Cem’in ağaçta yeri yok, uygulama ancak uydurma bir yol gönderebildi. O yol, sözleşmenin tanıdığı bir köke çıkmıyor.',
      },
      {
        todo: 'Ben olarak içeri gir.',
        why: 'Ağ bir kök ve bir nullifier gördü. Ben’in listedeki yerini gösterecek olan yol cihazda kaldı.',
      },
      {
        todo: 'Ben olarak bir daha gir.',
        why: 'Aynı sır aynı nullifier’ı verir, o da kullanılmış.',
      },
    ],
  },
  scores: {
    title: 'Skor tablosu',
    intro: 'Her oyuncuya bir satır düşen bir Map. Bu tabloya güvenilir mi?',
    tasks: [
      {
        todo: 'Ana olarak Ana’ya bir skor kaydet.',
        why: 'Map’in iki sütunu da açık: oyuncuyu da skoru da herkes görür.',
      },
      {
        todo: 'Skoru olmayan birinin skorunu sor.',
        why: 'assert yakaladı. O satır olmasa lookup, kimsenin anlamayacağı bir hatayla dururdu.',
      },
      {
        todo: 'Hile yap: Ben olarak Ana’nın skorunu değiştir.',
        why: 'Oldu, ama olmamalıydı. Burada oyuncu yalnızca bir girdi. Güvenli hali, oyuncuyu kilitteki gibi gizli anahtardan üretir.',
      },
    ],
  },
  split: {
    title: 'Güvenilmez hesap makinesi',
    intro: 'Bölmeyi cihaz yapar, devre kontrol eder. Cihaz yalan söylerse ne olur, gör.',
    tasks: [
      {
        todo: '17’yi 5 kişiye böl.',
        why: 'Zincire yalnızca kişi başı pay yazıldı. Toplam ve kişi sayısı cihazda kaldı.',
      },
      {
        todo: 'Cihazı yalan söyleyecek şekilde ayarla ve yeniden dene.',
        why: 'Az dağıtıp gerisine kalan diyor. Sözleşmenin cihaza güvenmesi gerekmiyor, çünkü kontrol ediyor.',
      },
      {
        todo: 'Bir şeyi 0 kişiye bölmeyi dene.',
        why: 'Hiçbir kalan 0’dan küçük olamaz, yani aynı kontrol bunu da yakalıyor.',
      },
    ],
  },
  deadline: {
    title: 'Gişe kapanıyor',
    intro:
      'Bilet 20:00’ye kadar satılır, sonra kapılar açılır. clock, bloğun saatidir, senin gönderdiğin bir şey değil.',
    tasks: [
      { todo: 'Saat 18’de bilet al.', why: '18:00, son saatten önce. sold arttı.' },
      {
        todo: 'Çok erken girmeyi dene.',
        why: 'Aynı son saat, ters yönden okunuyor: enter onun geçmesini bekler.',
      },
      { todo: 'Tam 20’de bilet al.', why: 'blockTimeLt “önce” demektir. Tam 20:00’de artık geç.' },
      { todo: 'Kapılar açılınca gir.', why: 'Kimse bir düğmeye basmadı. Bunu ağın saati yaptı.' },
    ],
  },
  auction: {
    title: 'Kapalı zarf açık artırma',
    intro:
      'Ev sahibi Ana. Teklifler önce mühürlenir, sonra açılır. next, artırmayı bir aşama ilerletir.',
    tasks: [
      {
        todo: 'Ben ve Cem olarak farklı tutarlarla teklif ver.',
        why: 'bids içinde iki mühür var, tutar yok. Kimin ne verdiğini aklında tut.',
      },
      {
        todo: 'Hemen bir teklifi açmayı dene.',
        why: 'reveal yalnızca REVEALING aşamasında çalışır. Yoksa diğerleri hâlâ karşılık verebilirdi.',
      },
      {
        todo: 'Ev sahibi olmayan biri olarak ilerletmeyi dene.',
        why: 'Aşama ledger’da duruyor, ama onu yalnızca ev sahibi değiştirebilir.',
      },
      { todo: 'Ana olarak ilerlet.', why: 'BIDDING, REVEALING oldu. bid artık tamamen kapalı.' },
      {
        todo: 'Bir teklifi yanlış tutarla aç.',
        why: 'Mühür uymuyor. Kimse diğerlerini gördükten sonra teklifini değiştiremez.',
      },
      {
        todo: 'İki teklifi de doğru tutarla aç.',
        why: 'highest ve leader kazananı gösteriyor. Açılan her teklif map’ten çıktı.',
      },
    ],
  },
  'tip-jar': {
    title: 'Bahşiş kavanozu',
    intro:
      'Herkes NIGHT koyabilir, yalnızca Ana alabilir. Tutarlar STAR cinsinden: bir milyonu 1 NIGHT eder.',
    tasks: [
      {
        todo: 'Ben olarak 30 bahşiş bırak.',
        why: 'Sözleşme 30 istedi ve aldı. Gerçek ağda coinleri Ben’in cüzdanı eklerdi, önce de sorardı.',
      },
      {
        todo: 'Ben olarak bir şey almayı dene.',
        why: 'Koyanın artık hakkı yok. Yalnızca anahtar belirler.',
      },
      {
        todo: 'Ana olarak içindekinden fazlasını al.',
        why: 'unshieldedBalanceGte bunu hiçbir şey gönderilmeden fark etti.',
      },
      {
        todo: 'Şimdi içindekini al.',
        why: 'Bakiye düştü. Tutar ve alıcı herkese açık, çünkü bu token’lar korumasız.',
      },
    ],
  },
  notice: {
    title: 'İlan panosu',
    intro:
      'Sahiplik denetimi bir modülden geliyor. Modül, başka sözleşmelerde de kullanılabilen bir parçadır.',
    tasks: [
      {
        todo: 'Ana olarak bir şey yaz.',
        why: 'Sözleşmeyi Ana kurdu, Ownable_claim de constructor içinde Ana’nın anahtarını not etti.',
      },
      {
        todo: 'Ben olarak yazmayı dene.',
        why: 'Bütün denetimi tek bir satır yaptı: Ownable_assertOwner().',
      },
    ],
  },
  coupon: {
    title: 'Kuponu kır',
    intro:
      'Tek kupon, 1 ile 9 arasında gizli bir kod. Ledger’da yalnızca hash’i var. Kodu bilmeden girebilir misin?',
    tasks: [
      {
        todo: 'Kodu bul: cevap codeHash’e benzeyene kadar hashCode’u çağır.',
        why: 'En fazla dokuz deneme. hashCode kendi cihazında çalışır, kimsenin ruhu duymaz.',
      },
      {
        todo: 'Kuponu kullan.',
        why: 'Olası değer azsa hash hiçbir şeyi gizlemez. Tuz işe yarardı.',
      },
      {
        todo: 'Bir daha kullan.',
        why: 'used artık 2. Kuponun harcanıp harcanmadığına kimse bakmıyor, yani sonsuza kadar geçerli.',
      },
    ],
  },
  show: {
    title: 'Bilet gişesi',
    intro: 'Projedeki sözleşme. İki koltuk var, gösteriyi üç kişi izlemek istiyor.',
    tasks: [
      {
        todo: 'Ana olarak bilet al.',
        why: 'Zincire bir bilet numarası eklendi ve sayaç arttı. Kimin aldığı yazmıyor.',
      },
      {
        todo: 'Aynı kişiyle ikinci bir bilet al.',
        why: 'Aynı gizli anahtar hep aynı numarayı üretir, o da listede zaten var.',
      },
      {
        todo: 'Biletsiz girmeyi dene.',
        why: 'Kontrol cihazda takıldı. Hiçbir şey gönderilmediği için ücreti de yok.',
      },
      {
        todo: 'Bütün biletleri sat, sonra bir tane daha almayı dene.',
        why: 'capacity mühürlü, koltuk sayısını tiyatro bile artıramaz.',
      },
      {
        todo: 'Aynı biletle iki kez gir.',
        why: 'Numara artık used içinde. Dikkatli bak: tickets’taki numarayla aynı, yani alışverişle girişi herkes eşleştirebilir.',
      },
    ],
  },
};
