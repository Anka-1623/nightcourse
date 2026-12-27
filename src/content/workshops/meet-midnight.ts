import { defineTheme } from './types';

/**
 * Midnight for people who have never heard of it, and everything that the host needs to say about it.
 * The facts come from the lessons and from docs.midnight.network, last compared on 28 December 2026.
 */
export default defineTheme({
  id: 'meet-midnight',
  name: { en: 'Meet Midnight', tr: 'Midnight’la tanış' },
  about: {
    en: 'What Midnight is, who runs it and what it’s for. At the end every team designs an app, and the room picks the best one.',
    tr: 'Midnight nedir, kim çalıştırır, ne işe yarar? Sonunda her takım bir uygulama tasarlar, en iyisini salon seçer.',
  },
  stages: [
    {
      kind: 'seats',
      minutes: 5,
      title: { en: 'The draw', tr: 'Kura' },
      body: [
        {
          en: 'Your team’s number is also your table. Sit down with everyone who has the same sign.',
          tr: 'Takım numaran aynı zamanda masan. Aynı işareti taşıyanlarla otur.',
        },
      ],
      say: [
        {
          en: 'Nobody chooses their team tonight. When your number is called, stand up and look who else does.',
          tr: 'Bu akşam kimse takımını seçmiyor. Numaran çağrılınca ayağa kalk ve başka kimler kalkıyor bak.',
        },
        {
          en: 'You’ll have to talk to each other. Every screen will show something that the others don’t.',
          tr: 'Birbirinizle konuşmanız gerekecek. Her ekranda, ötekilerde olmayan bir şey çıkacak.',
        },
        {
          en: 'When everybody sits: tell each other your name and why you came. One minute.',
          tr: 'Herkes oturunca: birbirinize adınızı ve neden geldiğinizi söyleyin. Bir dakika.',
        },
      ],
      asked: [
        {
          q: { en: 'Can I change my team?', tr: 'Takımımı değiştirebilir miyim?' },
          a: {
            en: 'Better not, new people are half the fun. If someone needs a certain seat, you can move them under “people” at the bottom.',
            tr: 'Mümkünse kalsın, yeni insanlar işin yarısı. Birinin belli bir yerde oturması gerekiyorsa en alttaki kişi listesinden taşıyabilirsin.',
          },
        },
      ],
    },
    {
      kind: 'vote',
      minutes: 5,
      title: { en: 'Gut feeling', tr: 'İlk his' },
      body: [
        {
          en: 'Nobody has explained anything yet. Go with your gut.',
          tr: 'Henüz kimse bir şey anlatmadı. İçinden geleni seç.',
        },
      ],
      votes: [
        {
          ask: {
            en: 'Your bank puts your balance and all your payments on a public website. Fine with you?',
            tr: 'Bankan, bakiyeni ve bütün ödemelerini herkese açık bir sitede yayımlıyor. Senin için sorun olur mu?',
          },
          options: [
            { en: 'No way', tr: 'Asla kabul etmem' },
            { en: 'I don’t mind', tr: 'Bence sorun yok' },
          ],
          why: {
            en: 'There’s no wrong answer here. Remember yours, we’ll need it in a minute.',
            tr: 'Bunun yanlış cevabı yok. Kendi cevabını aklında tut, birazdan lazım olacak.',
          },
          say: {
            en: 'Ask one person from each side why. Short answers.',
            tr: 'Her iki taraftan birer kişiye nedenini sor. Cevaplar kısa olsun.',
          },
        },
        {
          ask: {
            en: 'On most blockchains, what can someone see who knows your address?',
            tr: 'Çoğu blokzincirde, adresini bilen biri ne görür?',
          },
          options: [
            { en: 'Nothing, it’s encrypted', tr: 'Hiçbir şey, hepsi şifreli' },
            { en: 'Only what I have right now', tr: 'Yalnızca şu an ne kadar param olduğunu' },
            {
              en: 'What I have and every payment I ever made',
              tr: 'Ne kadar param olduğunu ve bugüne kadarki bütün ödemelerimi',
            },
          ],
          answer: 2,
          why: {
            en: 'Most blockchains are open books. An address has no name on it, but once somebody knows it’s yours, they can read everything.',
            tr: 'Çoğu blokzincir açık bir defterdir. Adresin üstünde adın yazmaz, ama biri onun senin olduğunu öğrenince hepsini okur.',
          },
          say: {
            en: 'So that’s the website from the first question. It exists, and people pay their friends on it.',
            tr: 'Yani ilk sorudaki site gerçekten var. İnsanlar arkadaşlarına oradan ödeme yapıyor.',
          },
        },
        {
          ask: {
            en: 'Can you prove that you’re over 18 without showing your birthday?',
            tr: 'Doğum tarihini göstermeden 18 yaşından büyük olduğunu kanıtlayabilir misin?',
          },
          options: [
            { en: 'Yes', tr: 'Evet' },
            { en: 'No, that can’t work', tr: 'Hayır, bu olmaz' },
          ],
          answer: 0,
          why: {
            en: 'It’s called a zero-knowledge proof. It convinces the other side and tells them nothing else.',
            tr: 'Adı sıfır bilgi kanıtı. Karşı tarafı ikna eder, başka hiçbir şey söylemez.',
          },
          say: {
            en: 'If you doubt it: good. In ten minutes you’ll do it yourselves.',
            tr: 'Şüphelendiysen güzel. On dakika sonra bunu kendin yapacaksın.',
          },
        },
      ],
      say: [
        {
          en: 'Everyone answers alone. I’ll reveal it when most of you have voted.',
          tr: 'Herkes tek başına cevaplıyor. Çoğunluk oy verince sonucu açacağım.',
        },
      ],
      asked: [
        {
          q: {
            en: 'But there’s no name on the address, is there?',
            tr: 'Ama adreste isim yazmıyor ki?',
          },
          a: {
            en: 'Right. But you give it to people: to a shop, a friend, an exchange. From then on they can look up the rest.',
            tr: 'Doğru. Ama onu insanlara veriyorsun: bir dükkâna, bir arkadaşa, bir borsaya. O andan sonra gerisine bakabilirler.',
          },
        },
      ],
    },
    {
      kind: 'talk',
      minutes: 7,
      title: { en: 'What is Midnight?', tr: 'Midnight nedir?' },
      body: [
        {
          en: 'If something isn’t clear, press the button. It only shows the host a number, not who it was.',
          tr: 'Anlaşılmayan bir yer olursa düğmeye bas. Anlatan kişi yalnızca sayıyı görür, kimin bastığını görmez.',
        },
      ],
      say: [
        {
          en: 'Four slides, and then it’s your turn again. If you’re lost, press the button on your screen.',
          tr: 'Dört slayt, sonra sıra yine sizde. Bir yerde koparsanız ekranınızdaki düğmeye basın.',
        },
      ],
      slides: [
        {
          title: { en: 'A notebook everyone can read', tr: 'Herkesin okuduğu defter' },
          body: [
            {
              en: 'A blockchain is a notebook that many computers keep together. Nobody can secretly change a line.',
              tr: 'Blokzincir, birçok bilgisayarın birlikte tuttuğu bir defterdir. Kimse bir satırı gizlice değiştiremez.',
            },
            {
              en: 'That works because everyone checks everything. And that’s also the problem.',
              tr: 'Bu, herkes her şeyi denetlediği için işler. Sorun da tam olarak bu.',
            },
          ],
          art: {
            en: `
 THE NOTEBOOK
   Ana > pharmacy   45
   Ana > landlord  900
   Ben > Ana       120

 no one can change it
 «everyone can read it»`,
            tr: `
 DEFTER
   Ana > eczane      45
   Ana > ev sahibi  900
   Ben > Ana        120

 kimse değiştiremez
 «herkes okuyabilir»`,
          },
          say: [
            {
              en: 'Imagine a notebook on the table, and everyone here has a copy. If I change my copy, yours still says what really happened.',
              tr: 'Masada bir defter düşünün, herkeste bir kopyası var. Ben kendi kopyamı değiştirsem de sizinkinde gerçek yazıyor.',
            },
            {
              en: 'That’s why you don’t need a bank that you trust. But look at the pharmacy: do you want everyone to read that line?',
              tr: 'Bu yüzden güvendiğin bir bankaya ihtiyacın yok. Ama eczane satırına bakın: herkesin bunu okumasını ister misiniz?',
            },
          ],
        },
        {
          title: { en: 'Check the rule, not the person', tr: 'Kişiyi değil, kuralı denetle' },
          body: [
            {
              en: 'Midnight is a blockchain where your data can stay with you. What goes on the chain is a proof that you followed the rules.',
              tr: 'Midnight, verinin sende kalabildiği bir blokzincir. Zincire giden şey, kurala uyduğunun kanıtı.',
            },
            {
              en: 'It doesn’t hide everything. For every app, somebody decides what’s open and what isn’t.',
              tr: 'Her şeyi gizlemez. Her uygulamada neyin açık, neyin gizli olacağına biri karar verir.',
            },
          ],
          art: {
            en: `
 WITH YOU          ON THE CHAIN

 birthday  --+
 name        |     «over 18: yes»
 address     +-->  proof: valid
                   ########

 checked by everyone,
 read by no one`,
            tr: `
 SENDE             ZİNCİRDE

 doğum tarihi -+
 ad            |   «18+: evet»
 adres         +-> kanıt: geçerli
                   ########

 herkes denetler,
 kimse okuyamaz`,
          },
          say: [
            {
              en: 'Think of the door of a club. Today you show your ID, and the person at the door reads your name, your birthday and where you live.',
              tr: 'Bir konser kapısını düşünün. Bugün kimliğini gösteriyorsun, kapıdaki kişi adını, doğum tarihini ve bazı ülkelerde adresini de okuyor.',
            },
            {
              en: 'On Midnight the door gets one word: yes. And it can be sure that the yes is true.',
              tr: 'Midnight’ta kapıya tek kelime gidiyor: evet. Kapıdaki, bu evetin doğru olduğundan emin olabiliyor.',
            },
            {
              en: 'The word for it is selective disclosure: you decide what you show.',
              tr: 'Bunun adı seçerek açıklamak (selective disclosure): neyi göstereceğine sen karar verirsin.',
            },
          ],
        },
        {
          title: { en: 'NIGHT and DUST', tr: 'NIGHT ve DUST' },
          body: [
            {
              en: 'NIGHT is the token. You hold it, and everyone can see it. When it’s registered, it makes DUST.',
              tr: 'NIGHT token’dır. Onu elinde tutarsın, herkes görebilir. Kaydettiğinde DUST üretir.',
            },
            {
              en: 'DUST pays the fees. You can’t send it or sell it, and it grows back.',
              tr: 'DUST ücretleri öder. Gönderemezsin, satamazsın, harcadıkça yeniden dolar.',
            },
          ],
          art: {
            en: `
  NIGHT              DUST
 +-------+      +--------------+
 |       | ---> | ########.... |]
 +-------+      +--------------+
  you keep it      «pays fees»

  full after about a week`,
            tr: `
  NIGHT              DUST
 +-------+      +--------------+
 |       | ---> | ########.... |]
 +-------+      +--------------+
  sende kalır     «ücreti öder»

  yaklaşık bir haftada dolar`,
          },
          say: [
            {
              en: 'Think of a solar panel and a battery. NIGHT is the panel, DUST is the charge. Using an app costs charge, not the panel.',
              tr: 'Güneş paneli ile pili düşünün. NIGHT panel, DUST pildeki şarj. Uygulama kullanmak şarj harcar, paneli değil.',
            },
            {
              en: 'An app can also pay the fee for its users. Then they need neither of the two.',
              tr: 'Bir uygulama, kullanıcılarının ücretini kendisi de ödeyebilir. O zaman ikisine de ihtiyaçları kalmaz.',
            },
            {
              en: 'We don’t talk about prices tonight, and nobody here gives advice on what to buy.',
              tr: 'Bu akşam fiyat konuşmuyoruz, burada kimse ne alacağınız konusunda tavsiye vermiyor.',
            },
          ],
        },
        {
          title: { en: 'Who runs it?', tr: 'Kim çalıştırıyor?' },
          body: [
            {
              en: 'Midnight is a partner chain of Cardano. On its main network, a chosen group of operators makes the blocks today.',
              tr: 'Midnight, Cardano’nun ortak zinciri (partner chain). Ana ağında blokları bugün seçilmiş bir işletmeci grubu üretiyor.',
            },
            {
              en: 'Everyone may run a node that checks all of it. Cardano’s stake pools are planned to join in later.',
              tr: 'Hepsini denetleyen bir düğümü isteyen herkes çalıştırabilir. Cardano’nun havuzlarının ileride katılması planlanıyor.',
            },
          ],
          art: {
            en: `
 «makes blocks today»
   chosen operators

 «planned»
   + Cardano stake pools

 «checks everything»
   anyone with a full node`,
            tr: `
 «bugün blok üretenler»
   seçilmiş işletmeciler

 «planlanan»
   + Cardano havuzları

 «her şeyi denetleyebilen»
   tam düğüm çalıştıran herkes`,
          },
          say: [
            {
              en: 'Say it openly: today a chosen group makes the blocks. They can’t read your private data, because they only check proofs.',
              tr: 'Bunu açıkça söyleyin: bugün blokları seçilmiş bir grup üretiyor. Gizli verini okuyamazlar, çünkü yalnızca kanıtları denetliyorlar.',
            },
            {
              en: 'There’s one main network with real value, and two public ones for practice: Preview and Preprod. Whoever wants to try something starts there, for free.',
              tr: 'Gerçek değer taşıyan bir ana ağ, bir de alıştırma için iki açık ağ var: Preview ve Preprod. Denemek isteyen oradan, ücretsiz başlar.',
            },
          ],
        },
      ],
      asked: [
        {
          q: {
            en: 'Isn’t privacy for people who hide something?',
            tr: 'Gizlilik, saklayacak şeyi olanlar için değil mi?',
          },
          a: {
            en: 'You close the door when you see a doctor. Midnight also lets an app show what a rule or a law asks for, and only that.',
            tr: 'Doktora gittiğinde kapıyı kapatıyorsun. Midnight’ta bir uygulama, kuralın ya da yasanın istediğini gösterebilir, yalnızca onu.',
          },
        },
        {
          q: { en: 'Why another blockchain?', tr: 'Neden bir blokzincir daha?' },
          a: {
            en: 'On most chains the data has to be public so that everyone can check it. On Midnight they check a proof, so the data doesn’t have to be there.',
            tr: 'Çoğu zincirde herkes denetleyebilsin diye verinin açık olması gerekir. Midnight’ta kanıt denetlenir, verinin orada olması gerekmez.',
          },
        },
        {
          q: { en: 'Should I buy NIGHT?', tr: 'NIGHT almalı mıyım?' },
          a: {
            en: 'That isn’t what tonight is about, and I don’t give advice on it. To learn and to build you need none: the test networks are free.',
            tr: 'Bu akşamın konusu bu değil, bu konuda tavsiye de vermiyorum. Öğrenmek ve geliştirmek için gerekmez: test ağları ücretsiz.',
          },
        },
        {
          q: { en: 'What does DUST cost?', tr: 'DUST’ın fiyatı ne?' },
          a: {
            en: 'It has none, because it can’t be sold or sent. It only pays fees.',
            tr: 'Fiyatı yok, çünkü satılamaz ve gönderilemez. Yalnızca ücret öder.',
          },
        },
      ],
    },
    {
      kind: 'try',
      minutes: 5,
      title: { en: 'At the door', tr: 'Kapıda' },
      body: [
        {
          en: 'You’re at the door of a concert for adults. Get in, and show as little as you can.',
          tr: '18 yaş üstü bir konserin kapısındasın. Mümkün olan en az şeyi göstererek içeri gir.',
        },
      ],
      page: [508, 1, 0],
      say: [
        {
          en: 'Everyone does this alone. First show everything, like today. Then see how little is enough.',
          tr: 'Bunu herkes tek başına yapıyor. Önce bugünkü gibi her şeyi göster. Sonra ne kadar azının yettiğine bak.',
        },
        {
          en: 'Afterwards ask: what did the door know about you the first time? What can go wrong with that?',
          tr: 'Bitince sor: ilk seferinde kapıdaki hakkında ne öğrendi? Bununla ne ters gidebilir?',
        },
      ],
      after: {
        en: 'You got in, and all the door has is a yes.',
        tr: 'İçeridesin, kapıda ise yalnızca bir evet kaldı.',
      },
      extra: { ask: '508:2' },
    },
    {
      kind: 'sort',
      minutes: 5,
      title: { en: 'Who can see it?', tr: 'Bunu kim görür?' },
      body: [
        {
          en: 'You use an app on Midnight that hides what you enter. What can a stranger still see?',
          tr: 'Midnight’ta, yazdıklarını gizleyen bir uygulama kullanıyorsun. Bir yabancı yine de neleri görür?',
        },
      ],
      piles: [
        { en: 'Everyone sees it', tr: 'Herkes görür' },
        { en: 'It stays with you', tr: 'Sende kalır' },
      ],
      cards: [
        {
          text: { en: 'That the app was used', tr: 'Uygulamanın kullanıldığı' },
          pile: 0,
          why: {
            en: 'Every call is on the chain, and an explorer shows it.',
            tr: 'Her çağrı zincirde durur, bir gezgin sitesi (explorer) onu gösterir.',
          },
        },
        {
          text: { en: 'The birthday you entered', tr: 'Girdiğin doğum tarihi' },
          pile: 1,
          why: {
            en: 'It was only used to make the proof.',
            tr: 'Yalnızca kanıtı üretmek için kullanıldı.',
          },
        },
        {
          text: { en: 'The rules of the app', tr: 'Uygulamanın kuralları' },
          pile: 0,
          why: {
            en: 'The contract is public. That’s why you can trust it.',
            tr: 'Sözleşme herkese açıktır. Ona bu yüzden güvenebilirsin.',
          },
        },
        {
          text: { en: 'The time you used it', tr: 'Ne zaman kullandığın' },
          pile: 0,
          why: {
            en: 'Every block has a time. If someone saw you at that moment, they can put two and two together.',
            tr: 'Her bloğun bir saati var. O anda seni gören biri, iki bilgiyi birleştirebilir.',
          },
        },
        {
          text: { en: 'Your recovery phrase', tr: 'Kurtarma kelimelerin' },
          pile: 1,
          why: {
            en: 'It never leaves your wallet, and nobody has a good reason to ask for it.',
            tr: 'Cüzdanından hiç çıkmaz. Onu istemek için kimsenin geçerli bir nedeni yok.',
          },
        },
        {
          text: {
            en: 'How much NIGHT your open address holds',
            tr: 'Açık adresinde ne kadar NIGHT olduğu',
          },
          pile: 0,
          why: {
            en: 'NIGHT is public, or “unshielded”. Private tokens use another address.',
            tr: 'NIGHT herkese açıktır (unshielded). Gizli token’lar başka bir adres kullanır.',
          },
        },
        {
          text: {
            en: 'What a private token transfer was worth',
            tr: 'Gizli bir token transferinin tutarı',
          },
          pile: 1,
          why: {
            en: 'The chain keeps a commitment and encrypted details. Only the wallets can open them.',
            tr: 'Zincirde bir taahhüt (commitment) ve şifreli ayrıntılar kalır. Onları yalnızca cüzdanlar açar.',
          },
        },
      ],
      say: [
        {
          en: 'Seven cards. Decide quickly, and read what appears after each one.',
          tr: 'Yedi kart var. Hızlı karar ver ve her birinden sonra çıkanı oku.',
        },
        {
          en: 'Afterwards ask: which one surprised you? For most people it’s the time.',
          tr: 'Bitince sor: hangisi sizi şaşırttı? Çoğu kişi için bu, saattir.',
        },
      ],
      after: {
        en: 'Privacy isn’t a switch. Somebody decides about every single line.',
        tr: 'Gizlilik bir düğme değil. Her satır için birinin karar vermesi gerekir.',
      },
      extra: { ask: '206:4' },
    },
    {
      kind: 'try',
      minutes: 5,
      title: { en: 'Charge the battery', tr: 'Pili doldur' },
      body: [
        {
          en: 'A month in a minute: see where the fees come from.',
          tr: 'Bir dakikada bir ay: ücretlerin nereden geldiğini gör.',
        },
      ],
      page: [22, 1, 0],
      say: [
        {
          en: 'Let time go by and watch what happens to NIGHT and to DUST.',
          tr: 'Zamanı ilerlet, NIGHT’a ve DUST’a ne olduğuna bak.',
        },
        {
          en: 'Afterwards ask: what did you spend when you paid the fee? The DUST. The NIGHT is still there.',
          tr: 'Bitince sor: ücreti öderken neyi harcadın? DUST’ı. NIGHT hâlâ yerinde.',
        },
      ],
      after: {
        en: 'You paid a fee, and your NIGHT is still all there.',
        tr: 'Ücret ödedin, NIGHT’ın olduğu gibi duruyor.',
      },
      extra: { ask: '203:4' },
    },
    {
      kind: 'order',
      minutes: 6,
      title: { en: 'You are the network', tr: 'Ağ sizsiniz' },
      body: [
        {
          en: 'Someone taps “Enter” in an app. Eight things happen, and they’re spread over your screens.',
          tr: 'Biri uygulamada “Gir” düğmesine basıyor. Sekiz şey oluyor ve bunlar ekranlarınıza dağıldı.',
        },
        {
          en: 'Read them out and play them in the right order. A wrong card locks your screen for a moment.',
          tr: 'Sesli okuyun ve doğru sırayla oynayın. Yanlış kart, ekranını kısa süre kilitler.',
        },
      ],
      cards: [
        {
          text: {
            en: 'The app runs the rules on your own device',
            tr: 'Uygulama, kuralları senin cihazında çalıştırır',
          },
          why: {
            en: 'Your data is needed here, so it stays here.',
            tr: 'Verin burada lazım, o yüzden burada kalır.',
          },
        },
        {
          text: { en: 'A proof server makes the proof', tr: 'Proof server kanıtı üretir' },
          why: {
            en: 'It sees your private data. That’s why it should run on your own computer.',
            tr: 'Gizli verini görür. Bu yüzden kendi bilgisayarında çalışmalı.',
          },
        },
        {
          text: {
            en: 'The wallet asks you and adds the fee',
            tr: 'Cüzdan sana sorar ve ücreti ekler',
          },
          why: { en: 'The fee is paid in DUST.', tr: 'Ücret DUST ile ödenir.' },
        },
        {
          text: { en: 'The transaction is sent to a node', tr: 'İşlem bir düğüme gönderilir' },
          why: {
            en: 'It carries the proof, not your data.',
            tr: 'İçinde kanıt var, verin yok.',
          },
        },
        {
          text: { en: 'The network checks the proof', tr: 'Ağ, kanıtı denetler' },
          why: {
            en: 'That takes milliseconds, and nobody learns your data.',
            tr: 'Milisaniyeler sürer ve kimse verini öğrenmez.',
          },
        },
        {
          text: { en: 'An operator puts it into a block', tr: 'Bir işletmeci onu bloğa koyar' },
          why: { en: 'The operators take turns.', tr: 'İşletmeciler sırayla blok üretir.' },
        },
        {
          text: { en: 'The block becomes final', tr: 'Blok kesinleşir' },
          why: { en: 'From now on nobody can undo it.', tr: 'Bundan sonra kimse geri alamaz.' },
        },
        {
          text: { en: 'The app says “You’re in”', tr: 'Uygulama “İçeridesin” der' },
          why: {
            en: 'Not a second earlier. Until it’s final, that would only be a promise.',
            tr: 'Bir saniye bile önce değil. Kesinleşene kadar bu yalnızca bir söz olurdu.',
          },
        },
      ],
      say: [
        {
          en: 'You’ve seen the front of it. Now you play everything behind it. Read your cards out loud, nobody has all of them.',
          tr: 'Şimdiye kadar ön yüzü gördünüz. Şimdi arkasındaki her şeyi siz oynuyorsunuz. Kartlarınızı sesli okuyun, hiç kimsede hepsi yok.',
        },
        {
          en: 'Afterwards ask: at which step does your data leave your device? At none of them, as long as the proof server is yours.',
          tr: 'Bitince sor: verin hangi adımda cihazından çıktı? Proof server senin olduğu sürece hiçbirinde.',
        },
      ],
      after: {
        en: 'Eight steps. With your own proof server, your data didn’t leave your device in any of them.',
        tr: 'Sekiz adım. Proof server seninse verin hiçbirinde cihazından çıkmadı.',
      },
      hints: [
        {
          en: 'What has to be there before a proof can be made? And who has to agree before anything is sent?',
          tr: 'Kanıt üretilmeden önce ne olmalı? Bir şey gönderilmeden önce kimin onayı gerekir?',
        },
        {
          en: 'First three on your side: rules, proof, wallet. Then the network: send, check, block, final.',
          tr: 'Önce senin tarafında üç adım: kurallar, kanıt, cüzdan. Sonra ağ: gönder, denetle, blok, kesinleş.',
        },
      ],
      extra: { ask: '21:3' },
      asked: [
        {
          q: {
            en: 'What if the proof server isn’t on my computer?',
            tr: 'Proof server benim bilgisayarımda değilse?',
          },
          a: {
            en: 'Then whoever runs it can read what you wanted to hide. Midnight’s documentation recommends running it yourself.',
            tr: 'O zaman onu çalıştıran kişi, gizlemek istediğini okuyabilir. Midnight belgeleri onu kendin çalıştırmanı önerir.',
          },
        },
      ],
    },
    {
      kind: 'vote',
      minutes: 7,
      title: { en: 'True or false?', tr: 'Doğru mu, yanlış mı?' },
      body: [
        {
          en: 'Six sentences you’ll hear some day. The points go to your team.',
          tr: 'Bir gün mutlaka duyacağın altı cümle. Puanlar takımına yazılıyor.',
        },
      ],
      votes: [
        {
          ask: { en: '“Midnight hides everything.”', tr: '“Midnight her şeyi gizler.”' },
          options: [
            { en: 'True', tr: 'Doğru' },
            { en: 'False', tr: 'Yanlış' },
          ],
          answer: 1,
          why: {
            en: 'NIGHT is public, the rules are public, and every app decides what else it shows.',
            tr: 'NIGHT açıktır, kurallar açıktır, başka neyi göstereceğine her uygulama kendi karar verir.',
          },
          say: {
            en: 'Remember the cards from before: the time and the app itself were visible.',
            tr: 'Az önceki kartları hatırlayın: saat ve uygulamanın kendisi görünüyordu.',
          },
        },
        {
          ask: {
            en: '“This site gives away free NIGHT for the main network. Just connect your wallet.”',
            tr: '“Bu site ana ağ için bedava NIGHT dağıtıyor. Cüzdanını bağlaman yeter.”',
          },
          options: [
            { en: 'True', tr: 'Doğru' },
            { en: 'False', tr: 'Yanlış' },
          ],
          answer: 1,
          why: {
            en: 'Only the test networks have a faucet, because their tokens are worth nothing. On the main network, close the page.',
            tr: 'Yalnızca test ağlarında faucet var, çünkü oradaki token’ların değeri yok. Ana ağ içinse sayfayı kapat.',
          },
          say: {
            en: 'If you remember only one thing tonight, let it be this one and the next one.',
            tr: 'Bu akşamdan tek bir şey aklınızda kalacaksa bu ve bir sonraki kalsın.',
          },
        },
        {
          ask: {
            en: '“I’m from support. To fix your wallet I need your 24 words.”',
            tr: '“Ben destek ekibindenim. Cüzdanını düzeltmem için 24 kelimen gerekiyor.”',
          },
          options: [
            { en: 'Never true', tr: 'Asla doğru olamaz' },
            { en: 'Could be true', tr: 'Doğru olabilir' },
          ],
          answer: 0,
          why: {
            en: 'Whoever has the words has the wallet. No support team, admin or website needs them.',
            tr: 'Kelimeler kimdeyse cüzdan onundur. Hiçbir destek ekibinin, yöneticinin ya da sitenin onlara ihtiyacı yok.',
          },
          say: {
            en: 'They’ll be friendly and in a hurry. Real help happens in the open channel, not in a private message.',
            tr: 'Kibar ve aceleci olacaklar. Gerçek yardım özel mesajda değil, herkese açık kanalda olur.',
          },
        },
        {
          ask: {
            en: '“I’m out of DUST. Can you send me some of yours?”',
            tr: '“DUST’ım bitti. Seninkinden biraz gönderir misin?”',
          },
          options: [
            { en: 'Sure, that works', tr: 'Olur, gönderebilirim' },
            { en: 'That’s impossible', tr: 'Bu mümkün değil' },
          ],
          answer: 1,
          why: {
            en: 'DUST can’t be sent. But you can let your NIGHT make DUST at a friend’s address.',
            tr: 'DUST gönderilemez. Ama NIGHT’ının bir arkadaşının adresinde DUST üretmesini sağlayabilirsin.',
          },
          say: {
            en: 'That’s on purpose: what pays the fees isn’t something to trade with.',
            tr: 'Bu bilerek böyle: ücreti ödeyen şey, alınıp satılan bir şey değil.',
          },
        },
        {
          ask: {
            en: '“Anyone can run a node that checks Midnight, without asking.”',
            tr: '“Midnight’ı denetleyen bir düğümü isteyen herkes, izin almadan çalıştırabilir.”',
          },
          options: [
            { en: 'True', tr: 'Doğru' },
            { en: 'False', tr: 'Yanlış' },
          ],
          answer: 0,
          why: {
            en: 'A full node that follows and checks the chain is open to all. Only making blocks is for a chosen group today.',
            tr: 'Zinciri izleyip denetleyen tam düğüm herkese açık. Bugün yalnızca blok üretmek seçilmiş bir gruba ait.',
          },
          say: {
            en: 'So you don’t have to believe the operators. You can check.',
            tr: 'Yani işletmecilere inanmak zorunda değilsiniz. Denetleyebilirsiniz.',
          },
        },
        {
          ask: {
            en: '“You can write an app for Midnight without being a cryptographer.”',
            tr: '“Kriptografi uzmanı olmadan Midnight için uygulama yazabilirsin.”',
          },
          options: [
            { en: 'True', tr: 'Doğru' },
            { en: 'False', tr: 'Yanlış' },
          ],
          answer: 0,
          why: {
            en: 'The language is called Compact and looks like TypeScript. The compiler builds the proof part for you.',
            tr: 'Dilin adı Compact, TypeScript’e benzer. Kanıtla ilgili kısmı derleyici senin yerine kurar.',
          },
          say: {
            en: 'What you do need is a good idea of what should stay private. And that’s what comes next.',
            tr: 'Asıl gereken, neyin gizli kalacağını iyi düşünmek. Sırada tam olarak bu var.',
          },
        },
      ],
      say: [
        {
          en: 'Hands on your screens. I read the sentence, you vote, and then we look.',
          tr: 'Eller ekranda. Ben cümleyi okuyorum, siz oy veriyorsunuz, sonra birlikte bakıyoruz.',
        },
      ],
    },
    {
      kind: 'design',
      minutes: 8,
      title: { en: 'Design your own app', tr: 'Kendi uygulamanızı tasarlayın' },
      body: [
        {
          en: 'Pick an idea together. Then decide about every fact: does it stay private, is it proved, or can everyone see it?',
          tr: 'Birlikte bir fikir seçin. Sonra her bilgi için karar verin: gizli mi kalsın, kanıtlansın mı, herkes mi görsün?',
        },
        {
          en: 'In a moment you present it to the room. You don’t need slides, the big screen shows it for you.',
          tr: 'Birazdan salona anlatacaksınız. Slayt gerekmez, büyük ekran tasarımınızı kendisi gösterir.',
        },
      ],
      ideas: [
        {
          name: { en: 'Concert door', tr: 'Konser kapısı' },
          about: {
            en: 'Only adults with a ticket get in.',
            tr: 'Yalnızca bileti olan yetişkinler girer.',
          },
          facts: [
            {
              name: { en: 'Your birthday', tr: 'Doğum tarihin' },
              best: 0,
              why: {
                en: 'The door doesn’t need the date, only the answer.',
                tr: 'Kapıya tarih gerekmez, yalnızca cevap gerekir.',
              },
            },
            {
              name: { en: 'You’re over 18', tr: '18 yaşından büyük olduğun' },
              best: 1,
              why: {
                en: 'That’s the rule, so it has to be proved.',
                tr: 'Kural bu, o yüzden kanıtlanmalı.',
              },
            },
            {
              name: { en: 'Your name', tr: 'Adın' },
              best: 0,
              why: {
                en: 'With your name on the chain, everyone knows where you were that night.',
                tr: 'Adın zincirde olursa o gece nerede olduğunu herkes bilir.',
              },
            },
            {
              name: { en: 'How many tickets are left', tr: 'Kaç bilet kaldığı' },
              best: 2,
              why: {
                en: 'It’s about nobody in particular, and it helps everyone.',
                tr: 'Kimseyle ilgili değil, herkesin işine yarar.',
              },
            },
          ],
        },
        {
          name: { en: 'Club election', tr: 'Kulüp seçimi' },
          about: { en: 'Every member votes once.', tr: 'Her üye bir kez oy verir.' },
          facts: [
            {
              name: { en: 'Whom you voted for', tr: 'Kime oy verdiğin' },
              best: 0,
              why: {
                en: 'A vote that everyone can see isn’t a free vote.',
                tr: 'Herkesin gördüğü oy, özgür bir oy değildir.',
              },
            },
            {
              name: { en: 'You’re a member', tr: 'Üye olduğun' },
              best: 1,
              why: {
                en: 'It has to be true, but nobody needs to know which member you are.',
                tr: 'Doğru olması gerekir, ama hangi üye olduğunu kimsenin bilmesi gerekmez.',
              },
            },
            {
              name: { en: 'You haven’t voted before', tr: 'Daha önce oy vermediğin' },
              best: 1,
              why: { en: 'Otherwise somebody votes ten times.', tr: 'Yoksa biri on kez oy verir.' },
            },
            {
              name: { en: 'The result', tr: 'Sonuç' },
              best: 2,
              why: { en: 'Everyone should be able to check it.', tr: 'Herkes denetleyebilmeli.' },
            },
          ],
        },
        {
          name: { en: 'Scholarship', tr: 'Burs başvurusu' },
          about: {
            en: 'Families below an income limit can apply.',
            tr: 'Geliri bir sınırın altında olan aileler başvurabilir.',
          },
          facts: [
            {
              name: { en: 'What your family earns', tr: 'Ailenin geliri' },
              best: 0,
              why: {
                en: 'The exact number is nobody’s business.',
                tr: 'Tam rakam kimseyi ilgilendirmez.',
              },
            },
            {
              name: { en: 'It’s below the limit', tr: 'Gelirin sınırın altında olduğu' },
              best: 1,
              why: { en: 'That’s all the rule asks.', tr: 'Kuralın sorduğu yalnızca bu.' },
            },
            {
              name: { en: 'Your student number', tr: 'Öğrenci numaran' },
              best: 0,
              why: {
                en: 'A number that only you have is as good as a name.',
                tr: 'Yalnızca sende olan bir numara, isim kadar ele verir.',
              },
            },
            {
              name: { en: 'How many places are left', tr: 'Kaç yer kaldığı' },
              best: 2,
              why: { en: 'It’s fair if everyone can see it.', tr: 'Herkesin görmesi adil olur.' },
            },
          ],
        },
        {
          name: { en: 'Secret auction', tr: 'Gizli müzayede' },
          about: {
            en: 'Everyone bids once, and nobody sees the other bids before the end.',
            tr: 'Herkes bir kez teklif verir, bitene kadar kimse ötekilerin teklifini görmez.',
          },
          facts: [
            {
              name: { en: 'Your bid while it’s running', tr: 'Müzayede sürerken teklifin' },
              best: 0,
              why: {
                en: 'If it’s visible, the next one simply bids one more.',
                tr: 'Görünürse sıradaki kişi bir fazlasını verir, olur biter.',
              },
            },
            {
              name: { en: 'You can afford your bid', tr: 'Teklifini ödeyebilecek olman' },
              best: 1,
              why: {
                en: 'Otherwise somebody wins and can’t pay.',
                tr: 'Yoksa biri kazanır ama ödeyemez.',
              },
            },
            {
              name: { en: 'How much you have in total', tr: 'Toplam ne kadar paran olduğu' },
              best: 0,
              why: {
                en: 'Whoever knows it can push the price up.',
                tr: 'Bunu bilen biri fiyatı bilerek yükseltebilir.',
              },
            },
            {
              name: { en: 'The winning bid at the end', tr: 'Sonunda kazanan teklif' },
              best: 2,
              why: {
                en: 'Then everyone can see that it was fair.',
                tr: 'Böylece herkes adil olduğunu görür.',
              },
            },
          ],
        },
        {
          name: { en: 'Renting a flat', tr: 'Kiralık ev' },
          about: {
            en: 'The landlord wants to know if the tenant can pay.',
            tr: 'Ev sahibi, kiracının ödeyebileceğinden emin olmak istiyor.',
          },
          facts: [
            {
              name: { en: 'Your salary', tr: 'Maaşın' },
              best: 0,
              why: {
                en: 'The landlord needs an answer, not your payslip.',
                tr: 'Ev sahibine cevap lazım, maaş bordron değil.',
              },
            },
            {
              name: { en: 'You earn three times the rent', tr: 'Kiranın üç katını kazandığın' },
              best: 1,
              why: { en: 'That’s the question, so prove it.', tr: 'Soru bu, o hâlde kanıtla.' },
            },
            {
              name: { en: 'Where you live now', tr: 'Şu an nerede oturduğun' },
              best: 0,
              why: { en: 'It has nothing to do with paying.', tr: 'Ödemeyle hiçbir ilgisi yok.' },
            },
            {
              name: { en: 'The rent of the flat', tr: 'Evin kirası' },
              best: 2,
              why: {
                en: 'Everyone who looks for a flat wants to know.',
                tr: 'Ev arayan herkes bilmek ister.',
              },
            },
          ],
        },
      ],
      say: [
        {
          en: 'This is what designers of a Midnight app really do: line by line, who needs to know this?',
          tr: 'Midnight’ta uygulama tasarlayanlar gerçekten bunu yapar: satır satır, bunu kimin bilmesi gerekiyor?',
        },
        {
          en: 'Everyone at the table can change it, so talk before you tap. And agree on who will present.',
          tr: 'Masadaki herkes değiştirebilir, o yüzden dokunmadan önce konuşun. Kimin anlatacağını da kararlaştırın.',
        },
        {
          en: 'These are ideas to think with. Don’t tell people that these apps exist.',
          tr: 'Bunlar üzerinde düşünmek için fikirler. Bu uygulamaların var olduğunu söyleme.',
        },
      ],
      after: {
        en: 'Your design is ready. Now practise it: what is it for, what does everyone see, what stays private?',
        tr: 'Tasarımınız hazır. Şimdi prova yapın: ne işe yarıyor, herkes neyi görüyor, ne gizli kalıyor?',
      },
      asked: [
        {
          q: {
            en: 'What’s the difference between private and proved?',
            tr: 'Gizli ile kanıtlanan arasındaki fark ne?',
          },
          a: {
            en: 'Private: nobody hears about it. Proved: everyone knows that it’s true, but not the data behind it.',
            tr: 'Gizli: kimsenin haberi olmaz. Kanıtlanan: herkes doğru olduğunu bilir, ama arkasındaki veriyi bilmez.',
          },
        },
        {
          q: { en: 'Is there only one right answer?', tr: 'Tek doğru cevap mı var?' },
          a: {
            en: 'No. The big screen will say what it noticed, but a team with a good reason can disagree. That’s worth hearing.',
            tr: 'Hayır. Büyük ekran gözüne çarpanı söyler, ama iyi bir nedeni olan takım karşı çıkabilir. Bunu dinlemeye değer.',
          },
        },
      ],
    },
    {
      kind: 'show',
      minutes: 12,
      title: { en: 'The stage is yours', tr: 'Sahne sizin' },
      body: [
        {
          en: 'Every team has 45 seconds. At the end everyone votes for one team, but not for their own.',
          tr: 'Her takımın 45 saniyesi var. Sonunda herkes bir takıma oy verir, ama kendi takımına değil.',
        },
      ],
      say: [
        {
          en: 'Ask each team one question: what would happen if you showed one thing more?',
          tr: 'Her takıma tek bir soru sor: bir şeyi daha açık etseydiniz ne olurdu?',
        },
        {
          en: 'Clap after every team. With many teams, keep to the 45 seconds or let a few come forward.',
          tr: 'Her takımdan sonra alkışlatın. Takım çoksa 45 saniyeye sadık kalın ya da yalnızca birkaçını sahneye alın.',
        },
        {
          en: 'You can change your vote until I reveal the result.',
          tr: 'Sonucu açana kadar oyunuzu değiştirebilirsiniz.',
        },
      ],
      after: { en: 'Your vote is in.', tr: 'Oyun kaydedildi.' },
    },
    {
      kind: 'talk',
      minutes: 4,
      title: { en: 'And tomorrow?', tr: 'Peki yarın?' },
      body: [
        {
          en: 'Three doors into the community. Pick the one that sounds like you.',
          tr: 'Topluluğa açılan üç kapı. Sana uyanı seç.',
        },
      ],
      say: [
        {
          en: 'You know now what Midnight is, and you’ve designed something for it. Here’s where it goes on.',
          tr: 'Artık Midnight’ın ne olduğunu biliyorsunuz, onun için bir şey de tasarladınız. Devamı şöyle.',
        },
      ],
      slides: [
        {
          title: { en: 'Three doors', tr: 'Üç kapı' },
          body: [
            {
              en: 'Curious? Go on with the lessons here, five minutes a day. Builder? Start with Compact in the lab.',
              tr: 'Meraklı mısın? Derslere buradan devam et, günde beş dakika yeter. Geliştirici misin? Laboratuvarda Compact ile başla.',
            },
            {
              en: 'Like people? Join Midnight’s Discord. Read the rules first, then say hello and ask.',
              tr: 'İnsanları mı seviyorsun? Midnight’ın Discord’una katıl. Önce kuralları oku, sonra selam ver ve sor.',
            },
          ],
          art: {
            en: `
 «learn»   nightcourse.vercel.app
          lessons, lab, questions

 «build»   docs.midnight.network
          Compact, test networks

 «meet»    discord.gg/midnightnetwork
          ask in #support`,
            tr: `
 «öğren»   nightcourse.vercel.app
          dersler, laboratuvar

 «geliştir» docs.midnight.network
          Compact, test ağları

 «tanış»   discord.gg/midnightnetwork
          soru için #support`,
          },
          say: [
            {
              en: 'Take a photo of this slide.',
              tr: 'Bu slaydın fotoğrafını çekin.',
            },
            {
              en: 'Tell them about your local group, if there is one, and when you’ll meet again.',
              tr: 'Yerel bir topluluğunuz varsa onu ve bir sonraki buluşmayı söyleyin.',
            },
          ],
        },
        {
          title: { en: 'Three rules to take home', tr: 'Eve götüreceğin üç kural' },
          body: [
            {
              en: 'Your recovery phrase belongs to nobody but you. Practise on a test network. Look at the address before you confirm.',
              tr: 'Kurtarma kelimelerin senden başka kimseye ait değil. Alıştırmayı test ağında yap. Onaylamadan önce adrese bak.',
            },
          ],
          art: {
            en: `
 1  «never share your words»

 2  «practise for free»
    Preview, Preprod

 3  «read the address»
    mn_addr1...          real
    mn_addr_preprod1...  practice`,
            tr: `
 1  «kelimelerini kimseye verme»

 2  «ücretsiz alıştır»
    Preview, Preprod

 3  «adresi oku»
    mn_addr1...          gerçek
    mn_addr_preprod1...  alıştırma`,
          },
          say: [
            {
              en: 'If somebody writes to you tonight and offers help with your wallet: it isn’t me, and it isn’t Midnight.',
              tr: 'Bu gece biri yazıp cüzdanın için yardım teklif ederse: o ben değilim, Midnight da değil.',
            },
          ],
        },
      ],
      asked: [
        {
          q: { en: 'How do I become an ambassador?', tr: 'Nasıl elçi (ambassador) olurum?' },
          a: {
            en: 'Midnight’s community program is called Nightforce. The conditions change, so look at its page on midnight.network and don’t promise anything.',
            tr: 'Midnight’ın topluluk programının adı Nightforce. Koşullar değişiyor, o yüzden midnight.network’teki sayfasına bakın ve kimseye söz vermeyin.',
          },
        },
        {
          q: { en: 'Is this an official event?', tr: 'Bu resmî bir etkinlik mi?' },
          a: {
            en: 'No. It’s made by people from the community, and so is this site.',
            tr: 'Hayır. Topluluktan insanlar yapıyor, bu site de öyle.',
          },
        },
      ],
    },
    {
      kind: 'together',
      minutes: 4,
      title: { en: 'Light the moon', tr: 'Ayı yakın' },
      body: [
        {
          en: 'No teams any more. Every right answer lights a piece of the moon, and it takes the whole room.',
          tr: 'Artık takım yok. Her doğru cevap ayın bir parçasını yakar, tamamı için bütün salon gerekir.',
        },
      ],
      ask: ['508:1', '201:2', '203:3', '204:4', '22:1', '207:3', '508:4', '205:1'],
      say: [
        {
          en: 'Everyone gets one question from tonight. If yours is done, look who around you needs help.',
          tr: 'Herkese bu akşamdan bir soru düşüyor. Seninki bittiyse çevrende yardıma ihtiyacı olana bak.',
        },
        {
          en: 'When the moon is full, take a photo together. After that comes the final ranking.',
          tr: 'Ay dolunca birlikte bir fotoğraf çekin. Sonra kazananlar açıklanacak.',
        },
      ],
      after: {
        en: 'Your piece is lit. Help someone who’s still looking.',
        tr: 'Senin parçan yandı. Hâlâ arayan birine yardım et.',
      },
    },
  ],
});
