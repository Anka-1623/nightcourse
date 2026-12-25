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
