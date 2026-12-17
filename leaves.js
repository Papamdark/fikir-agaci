/* ============================================================================
   FİKİR AĞACI · YAPRAK KAYDI
   Yeni yaprak eklemek için: bu diziye yeni bir kayıt ekle (en sona, sıra bozulmasın;
   yorumlar yaprakları sıra numarasıyla etiketler) ve assets/glass/ içine cam heykel
   görselini (1024x1024, düz koyu arka plan) koy. Ağaç kendiliğinden büyür.

   Alanlar:
     id        : bağlantı kimliği (papamdark.github.io/#yaprak-<id>)
     img       : cam heykel görseli
     glassTr/En: heykelin adı
     dateIso   : ağaçtaki büyüme sırası için kayıt tarihi
     tint      : sahnenin hâlesi için [r,g,b]
     size      : afiş ölçeği (lg / md / sm); dil özelinde tr.size / en.size ile ezilebilir
     steps     : Köken & Not kaydı (k: başlık, q: Celil'in sorusu, b: metin,
                 orig: birincil kaynak, linkUrl/linkLabel: dış bağlantı)
   ============================================================================ */
window.FA_LEAVES = [
  {
    id: "1",
    img: "assets/glass/01-gul.jpg",
    scene: "assets/scenes/01-lebowski.jpg?v=5",
    video: "assets/videos/01-lebowski-tr.mp4?v=6",
    videoEn: "assets/videos/01-lebowski-en.mp4?v=1",
    fit: "cover",
    focal: "50% 42%",
    titleStyle: "editorial",
    kickerTr: "GÜLİSTAN · SADİ ŞİRAZÎ",
    kickerEn: "GULISTAN · SAADI SHIRAZI",
    accent: "#e63946",
    bgDeep: "#0e0809",
    border: "rgba(230, 57, 70, 0.42)",
    glow: "rgba(230, 57, 70, 0.36)",
    soft: "rgba(230, 57, 70, 0.15)",
    particleMode: "none",
    glassTr: "Cam Gül", glassEn: "Glass Rose",
    dateIso: "2026-09-06T21:12",
    dateTr: "6 Eylül 2026 · 21:12", dateEn: "September 6, 2026 · 21:12",
    pillTr: "Köken & Notlar · Instagram → Gülistan",
    pillEn: "Origin & Notes · Instagram → Gulistan",
    tint: [168, 84, 255],
    size: "lg",
    tr: {
      p: ["Yanlış üslup,", "doğru sözün", "celladıdır."],
      src: "Sadi Şirazî Atfı · Gülistan, 8. Bab (Hikmet 80)",
      steps: [
        { k: "01 · NEREDE KARŞIMA ÇIKTI?",
          q: "“Instagram’da bir gönderinin altında yorum olarak gördüm, çok hoşuma gitti ve ben de orijinini aramaya karar verdim.”" },
        { k: "02 · KÖKENİ & BİRİNCİL KAYNAK",
          b: "İnternette doğrudan <em>Sadi Şirazî</em>’ye mal edilse de Farsça yazmalarda birebir bu cümleyle geçmiyor; zamanla Türkçede bu hâlini almış bir söz. Kökünü kurcaladığımda asıl fikrin Sadi’nin 1258 tarihli <em>Gülistan</em> eserinin 8. Babında (<em>Âdâb-ı Sohbet</em>, Hikmet 80) geçtiğini buldum:",
          orig: "حکایت بر مزاج مستمع گوی / اگر خواهی که دارد با تو میلی - «Sözünü dinleyenin mizacına göre söyle; onun sana kulak vermesini istiyorsan.»" },
        { k: "03 · NOT",
          b: "Bir sözün doğru olması üsluba bağlı değil ama karşı tarafa geçebilmesi çoğu zaman üsluba bağlı. Söyleyen nasıl söylediğinden, dinleyen de üsluba takılmadan özü duyabilmekten sorumlu." }
      ]
    },
    en: {
      p: ["The wrong tone is", "the executioner of", "a true word."],
      src: "Attributed to Saadi Shirazi · Gulistan, Ch. 8 (Maxim 80)",
      steps: [
        { k: "01 · WHERE I FOUND IT",
          q: "“I saw it in the comments under an Instagram post, really liked it, and decided to look up where it originally came from.”" },
        { k: "02 · WHERE IT COMES FROM",
          b: "Online, people usually credit this line to <em>Saadi Shirazi</em>, though it doesn't appear word for word in his original Persian texts. Still, when I dug into it, I found the real thought behind it in Chapter 8 of Saadi’s 1258 book <em>Gulistan</em>:",
          orig: "حکایت بر مزاج مستمع گوی / اگر خواهی که دارد با تو میلی - “Speak in a way that fits the listener's nature, if you want them to listen to you.”" },
        { k: "03 · NOTE",
          b: "Whether something is true doesn't depend on tone, but whether it can reach the other person often does. The speaker is responsible for how they say it, and the listener is responsible for hearing the essence without getting stuck on the tone." }
      ]
    }
  },
  {
    id: "2",
    img: "assets/glass/02-kelebek.jpg",
    scene: "assets/scenes/02-kelebek.jpg?v=2",
    video: "assets/videos/02-kelebek-loop.mp4",
    fit: "cover",
    focal: "55% 48%",
    titleStyle: "sculptural",
    kickerTr: "MÁRİO QUİNTANA · PORTEKİZCE SÖZ",
    kickerEn: "MÁRIO QUINTANA · PORTUGUESE SAYING",
    accent: "#f2a654",
    bgDeep: "#0e0a06",
    border: "rgba(242, 166, 84, 0.40)",
    glow: "rgba(242, 166, 84, 0.36)",
    soft: "rgba(242, 166, 84, 0.16)",
    particleMode: "none",
    glassTr: "Cam Kelebek", glassEn: "Glass Butterfly",
    dateIso: "2026-10-04T01:24",
    dateTr: "3–4 Ekim 2026 · 01:24", dateEn: "October 3–4, 2026 · 01:24",
    pillTr: "Köken & Notlar · Portekizce Söz",
    pillEn: "Origin & Notes · Portuguese Saying",
    tint: [120, 110, 255],
    size: "sm",
    tr: {
      p: ["Güzel bir bahçen olsun; kelebekler gelir.", "Kelebekler gelmese bile,", "güzel bir bahçen olmuş olur."],
      src: "Mário Quintana Atfı · Portekizce Söz",
      steps: [
        { k: "01 · NEREDE KARŞIMA ÇIKTI?",
          q: "“Sosyal medyada karşılaştığım bu alıntıyı çok sevdim; orijinalinin Portekizce olduğunu öğrenince kökünü araştırıp kendi cümlemle kaydetmeye karar verdim.”" },
        { k: "02 · KÖKENİ & ORİJİNAL METİN",
          b: "İlk olarak sosyal medyada <em>‘Zamanını kelebekleri kovalamakla geçirirsen onlar senden kaçar...’</em> hâliyle karşıma çıktı. Araştırınca Brezilya Portekizcesinde şair <em>Mário Quintana</em>’ya atfedilen yaygın bir söz olduğunu gördüm:",
          orig: "«Cuide do seu jardim que as borboletas vêm até você; e se elas não vierem, você ainda terá um belo jardim.»" },
        { k: "03 · NOT",
          b: "Alkışa ya da bir karşılığa bağlanmadan insanın kendi alanını ve iç dünyasını kurması, kimse gelmese bile başlı başına yeten bir kazanç." }
      ]
    },
    en: {
      p: ["Have a beautiful garden; the butterflies will come.", "And even if they don't,", "you'll still have a beautiful garden."],
      src: "Attributed to Mário Quintana · Portuguese Saying",
      steps: [
        { k: "01 · WHERE I FOUND IT",
          q: "“I ran into this quote on social media and loved it. Once I found out the original was in Portuguese, I wanted to look up its root and save it in my own words.”" },
        { k: "02 · WHERE IT COMES FROM",
          b: "I first saw the longer version on social media (<em>‘If you spend your time chasing butterflies, they fly away...’</em>). Looking into it, I found that it comes from a Brazilian Portuguese saying commonly credited to the poet <em>Mário Quintana</em>:",
          orig: "«Cuide do seu jardim que as borboletas vêm até você; e se elas não vierem, você ainda terá um belo jardim.»" },
        { k: "03 · NOTE",
          b: "Building your own space and inner world is worth it on its own, without waiting for applause or anyone showing up in return." }
      ]
    }
  },
  {
    id: "3",
    img: "assets/glass/03-dalga.jpg",
    scene: "assets/scenes/03-ataturk.webp",
    video: null,
    fit: "portrait-right",
    scrim: "strong",
    focal: "50% 18%",
    titleStyle: "monumental",
    kickerTr: "MİZEN BOUSHİ · LAOZİ",
    kickerEn: "MIZEN BOUSHI · LAOZI",
    accent: "#e03c3c",
    bgDeep: "#100607",
    border: "rgba(255, 255, 255, 0.24)",
    glow: "rgba(200, 42, 48, 0.32)",
    soft: "rgba(200, 42, 48, 0.14)",
    particleMode: "sunmotes",
    glassTr: "Cam Dalga", glassEn: "Glass Wave",
    dateIso: "2026-09-06T20:53",
    dateTr: "6 Eylül 2026 · 20:53", dateEn: "September 6, 2026 · 20:53",
    pillTr: "Köken & Notlar · Kaizen → Mizen Boushi → Laozi",
    pillEn: "Origin & Notes · Kaizen → Mizen Boushi → Laozi",
    tint: [96, 120, 255],
    size: "lg",
    tr: {
      p: ["Bir sorunu,", "daha oluşmadan", "çözmek."],
      src: "Mizen Boushi (未然防止) · Huangdi Neijing (治未病) · Dao De Jing 64",
      steps: [
        { k: "01 · NASIL YAŞADIM?",
          q: "“Kaizen felsefesini yıllardır duyuyordum, kendi hayatımda da uyguluyordum; mesela motosiklet kullanırken hep kafamda rota oluştururum, gideceğim yere en hızlı şekilde değil en güvenli ve risksiz şekilde nasıl ulaşacağımı hesaplardım. O yüzden sürekli ara sokaklara vs. girer yolumu uzatırdım; maksat kaza olmadan kazayı önlemekti, çünkü mantığıma göre ne kadar fazla aksiyon varsa trafikte risk o kadar fazla artıyor.”" },
        { k: "02 · KÖKENİ (MÜHENDİSLİKTEN ESKİ METİNLERE)",
          b: "Başta bunun <em>Kaizen</em> (sürekli iyileştirme) olduğunu sanıyordum ama asıl karşılığı Toyota mühendisi Tatsuhiko Yoshimura’nın 2002’de sistemleştirdiği <em>Mizen Boushi</em> (未然防止, hatayı daha oluşmadan önlemek) kavramıymış. Biraz daha derine inince MÖ 2–4. yüzyıl metinleri olan <em>Huangdi Neijing</em> ve <em>Laozi, Dao De Jing (64. Bölüm)</em> satırlarına çıktım:",
          orig: "聖人不治已病，治未病 (Huangdi Neijing: «Bilge, oluşmuş hastalığı değil, henüz oluşmamış hastalığı tedavi eder; hastalık çıktıktan sonra ilaç vermek susadıktan sonra kuyu kazmaya benzer.») · 為之於未有，治之於未亂 (Laozi 64: «Henüz var olmadan ilgilen; henüz karışıklık çıkmadan düzenle.»)" },
        { k: "03 · NOT",
          b: "Henüz olmayanı görebilmek, Laozi’nin ‘未有 / henüz var olmayan’ fikriyle aynı yere çıkıyor. Sorun patladığında sadece sonucu görüyoruz; asıl mesele o sonucun filizlendiği ilk anı fark edebilmek." }
      ]
    },
    en: {
      p: ["Solving a problem", "before it even", "happens."],
      src: "Mizen Boushi (未然防止) · Huangdi Neijing (治未病) · Dao De Jing 64",
      steps: [
        { k: "01 · HOW I LIVED IT",
          q: "“I’d heard about Kaizen for years and was already applying it in my own life. For example, whenever I rode my motorcycle, I always mapped out a route in my head. I wasn't calculating how to get somewhere the fastest way, just the safest and lowest-risk way. So I’d always take side streets and make the trip longer. The whole point was to stop a crash before a crash could even happen, because in my logic, the more action there is in traffic, the more the risk goes up.”" },
        { k: "02 · WHERE IT COMES FROM",
          b: "At first I thought this fell under <em>Kaizen</em> (continuous improvement), but it actually matches Toyota engineer Tatsuhiko Yoshimura’s 2002 approach called <em>Mizen Boushi</em> (未然防止, preventing a problem before it happens). Looking past the engineering side took me back to older Chinese texts, the <em>Huangdi Neijing</em> and <em>Laozi’s Dao De Jing (Ch. 64)</em>:",
          orig: "聖人不治已病，治未病 (Huangdi Neijing: “A wise person treats an illness before it forms, not after. Giving medicine after sickness starts is like digging a well after you are already thirsty.”) · 為之於未有，治之於未亂 (Laozi 64: “Take care of things before they exist; put them in order before chaos starts.”)" },
        { k: "03 · NOTE",
          b: "Seeing what isn't there yet connects straight to Laozi’s idea of ‘未有 / not yet formed.’ When a problem blows up, we only see the result. What matters is catching the small beginning where that result starts." }
      ]
    }
  },
  {
    id: "4",
    img: "assets/glass/04-cicek.jpg",
    scene: "assets/scenes/04-barnyard.jpg?v=2",
    video: "assets/videos/04-barnyard-stars.mp4",
    fit: "cover",
    focal: "54% 38%",
    titleStyle: "cinema-italic",
    kickerTr: "ADVENTURE TIME · S3 B25",
    kickerEn: "ADVENTURE TIME · S3 E25",
    accent: "#98b8d8",
    bgDeep: "#070b10",
    border: "rgba(255, 255, 255, 0.24)",
    glow: "rgba(120, 152, 186, 0.34)",
    soft: "rgba(120, 152, 186, 0.14)",
    particleMode: "mist",
    glassTr: "Cam Çiçek", glassEn: "Glass Flower",
    dateIso: "2026-10-13T12:00",
    dateTr: "13 Ekim 2026", dateEn: "October 13, 2026",
    pillTr: "Köken & Notlar · Adventure Time (S3B25)",
    pillEn: "Origin & Notes · Adventure Time (S3E25)",
    tint: [214, 92, 255],
    size: "md",
    tr: {
      p: ["You're a beautiful flower", "and I love to", "watch you grow."],
      src: "Adventure Time · Joshua’nın Jake’e Sözü (3. Sezon, 25. Bölüm)",
      steps: [
        { k: "01 · NEDEN KAYDETTİM?",
          q: "“Böyle güzel cümleler duymayı çok seviyorum; şu an kullanacak bir ortam ve lüzum yok lakin yeri ve zamanı geldiğinde kullanmaya can atıyorum.”" },
        { k: "02 · SAHNE & KAYNAK",
          b: "<em>Adventure Time</em> 3. Sezon 25. Bölüm (<em>Dad’s Dungeon</em>). Finn ve Jake’in babası Joshua, zindan boyunca onları ağır sınavlardan geçirdikten sonra son hologram mesajını beklenmedik bir sıcaklıkla bu cümleyle bitiriyor.",
          orig: "«You're a beautiful flower, and I love to watch you grow.» · Joshua (Dad's Dungeon)" },
        { k: "03 · NOT",
          b: "Türkçeye çevirmeden, duyduğum ilk andaki hâliyle buraya olduğu gibi bıraktığım cümle." }
      ]
    },
    en: {
      p: ["You're a beautiful flower", "and I love to", "watch you grow."],
      src: "Adventure Time · Joshua to Jake (Season 3, Episode 25)",
      steps: [
        { k: "01 · WHY I SAVED IT",
          q: "“I really love hearing nice lines like this. Right now there’s no place or reason to say it, but I can’t wait to use it when the right time comes.”" },
        { k: "02 · SCENE & SOURCE",
          b: "From <em>Adventure Time</em> Season 3, Episode 25 (<em>Dad’s Dungeon</em>). After putting Finn and Jake through tough tests all across the dungeon, their dad Joshua ends his final hologram message with this unexpectedly warm line.",
          orig: "«You're a beautiful flower, and I love to watch you grow.» · Joshua (Dad's Dungeon)" },
        { k: "03 · NOTE",
          b: "I kept this one in English, just the way it hit me when I first heard it." }
      ]
    }
  },
  {
    id: "5",
    img: "assets/glass/05-pusula.jpg",
    scene: "assets/scenes/05-uykusuz.jpg",
    video: null,
    fit: "cartoon-right",
    focal: "50% 50%",
    titleStyle: "modern-bold",
    kickerTr: "ROTA · 10:42",
    kickerEn: "ROTA · 10:42",
    accent: "#4cc5e0",
    bgDeep: "#051116",
    border: "rgba(76, 197, 224, 0.42)",
    glow: "rgba(76, 197, 224, 0.36)",
    soft: "rgba(76, 197, 224, 0.16)",
    particleMode: "none",
    glassTr: "Cam Pusula", glassEn: "Glass Compass",
    dateIso: "2026-09-10T08:45",
    dateTr: "10 Eylül 2026 · 08:45", dateEn: "September 10, 2026 · 08:45",
    pillTr: "Köken & Notlar · Rota YouTube (10:42)",
    pillEn: "Origin & Notes · Rota YouTube (10:42)",
    tint: [136, 104, 255],
    size: "sm",
    tr: {
      p: ["Artık hepimizin her şeye erişimi", "bir an, bir fikir, bir dakikalık", "zihniyet değişimi kadar uzakta."],
      src: "Rota · YouTube (10:42)",
      visualNote: "(Her nota uygun bir görsel bulmak çok zor, bunun konuyla çok alakalı bir şeymiş gibi olduğunu varsayın hehehe)",
      steps: [
        { k: "01 · NEREDE KARŞIMA ÇIKTI?",
          q: "“Rota’nın videosunu izlerken 10:42’de söylediği bu düşünce beni çok etkiledi.”" },
        { k: "02 · KAYNAK & ZAMAN DAMGASI",
          b: "Videoyu tam <em>10:42</em>’de durdurup konuşmanın içinden olduğu gibi çıkardım ve saniyesiyle kaydettim.",
          linkUrl: "https://www.youtube.com/watch?v=0htz6KZUBLg&t=642s",
          linkLabel: "YouTube Kaynağını Aç (10:42) ↗" },
        { k: "03 · NOT",
          b: "Bir ihtimalin fiziksel uzaklığıyla zihindeki uzaklığı aynı şey değil. Dışarıda hiçbir şey değişmese bile tek bir bakış açısı değiştiğinde insanın kendine mümkün gördüğü hayatlar değişiyor." }
      ]
    },
    en: {
      p: ["Right now, our access to everything is", "just one moment, one idea, one minute", "of mindset shift away."],
      src: "Rota · YouTube (10:42)",
      visualNote: "(Finding a fitting visual for every note is really hard, just pretend this is super relevant to the topic hehehe)",
      steps: [
        { k: "01 · WHERE I FOUND IT",
          q: "“While watching Rota’s video, what he said at 10:42 really stuck with me.”" },
        { k: "02 · SOURCE & TIMESTAMP",
          b: "I paused the video right at <em>10:42</em>, wrote the sentence down straight from what he was saying, and saved it here with the timestamp.",
          linkUrl: "https://www.youtube.com/watch?v=0htz6KZUBLg&t=642s",
          linkLabel: "Open YouTube Video (10:42) ↗" },
        { k: "03 · NOTE",
          b: "How far something is physically isn't the same as how far it feels in your head. Even when nothing changes outside, a single shift in how you look at things changes the lives you think are possible for you." }
      ]
    }
  },
  {
    id: "6",
    img: "assets/glass/06-tulum.jpg",
    scene: "assets/scenes/06-topuria.jpg?v=3",
    video: null,
    fit: "cover",
    focal: "50% 42%",
    titleStyle: "octagon",
    scrim: "strong",
    kickerTr: "STRATEJİ · İBN KUTEYBE",
    kickerEn: "STRATEGY · IBN QUTAYBA",
    accent: "#e50914",
    bgDeep: "#08080a",
    border: "rgba(255, 255, 255, 0.24)",
    glow: "rgba(255, 255, 255, 0.22)",
    soft: "rgba(255, 255, 255, 0.08)",
    particleMode: "embers",
    glassTr: "Cam Tulum", glassEn: "Glass Waterskin",
    dateIso: "2026-10-21T12:00",
    dateTr: "21 Ekim 2026", dateEn: "October 21, 2026",
    pillTr: "Köken & Notlar · Görsel Paylaşım → İbn Kuteybe",
    pillEn: "Origin & Notes · Shared Post → Ibn Qutayba",
    tint: [176, 96, 240],
    size: "sm",
    tr: {
      p: ["Bir şey kesinleşmeden önce", "ilan etmek,", "o şeyin zayıflamasına neden olur."],
      src: "İbn Kuteybe ed-Dîneverî · ‘Uyûnü’l-Ahbâr, Kitâbü’s-Sultân",
      steps: [
        { k: "01 · NEREDE KARŞIMA ÇIKTI?",
          q: "“‘İyi Bir Dua’ etiketli bir görsel paylaşımda gördüm; sözün ağırlığı hoşuma gidince Arapça aslını ve nereden geldiğini araştırdım.”" },
        { k: "02 · KÖKENİ & BİRİNCİL KAYNAK",
          b: "Arapça aslının, 9. yüzyıl bilgini <em>İbn Kuteybe ed-Dîneverî</em>’nin (ö. 889) <em>‘Uyûnü’l-Ahbâr</em> eserinde, <em>Kitâbü’s-Sultân</em> içindeki sır saklama bölümünde “derlerdi ki” kaydıyla geçen eski bir Arap strateji sözü olduğunu buldum. Bazı derlemelerde (örneğin Râgıb el-İsfahânî, <em>ez-Zerîa</em>) <em>vehy</em> yerine <em>vehn</em> (zayıflık) kelimesiyle geçiyor:",
          orig: "وكان يقال: مِنْ وَهْيِ الأمرِ إعلانُهُ قبلَ إحكامِه - «Bir işin gevşemesi, sağlamlaştırılmadan önce ilan edilmesindendir.»" },
        { k: "03 · KELİME ANLAMI",
          b: "<em>Vehy</em>, deri su tulumunun dikişlerinin gevşeyip su sızdırması demek. <em>İhkâm</em> ise dikişleri sıkılaştırıp sağlamlaştırmak. Sözün arkasındaki görüntü, dikişleri henüz sıkılaştırılmamış bir su tulumu." }
      ]
    },
    en: {
      size: "md",
      p: ["Announcing something", "before it is certain", "makes it weaker."],
      src: "Ibn Qutayba al-Dinawari · ʿUyūn al-Akhbār",
      steps: [
        { k: "01 · WHERE I FOUND IT",
          q: "“I saw this on an image post tagged ‘A Good Prayer.’ I liked the weight of the sentence, so I looked up its Arabic original and where it came from.”" },
        { k: "02 · WHERE IT COMES FROM",
          b: "I traced the Arabic original to 9th-century scholar <em>Ibn Qutayba al-Dinawari</em> (d. 889). In his book <em>ʿUyūn al-Akhbār</em>, inside the chapter on keeping secrets, it’s recorded as an old Arab saying with the note “people used to say.” In a few other collections (such as al-Raghib al-Isfahani’s <em>al-Dharīʿa</em>), the word <em>wahn</em> (weakness) is used instead of <em>wahy</em>:",
          orig: "وكان يقال: مِنْ وَهْيِ الأمرِ إعلانُهُ قبلَ إحكامِه - “What weakens a plan is announcing it before making it solid.”" },
        { k: "03 · WORD MEANING",
          b: "<em>Wahy</em> means the stitches of a leather waterskin coming loose and leaking. <em>Iḥkām</em> means tightening the stitches to make it hold. The image behind the quote is a waterskin whose seams haven't been tightened yet." }
      ]
    }
  }
];

window.FA_MANIFESTO = {
  tr: {
    greeting: "Merhaba,",
    body: "Fikir ağacıma hoş geldin. Kendimi bildim bileli yazmayı ve yazdıklarımı paylaşmayı seven bir insanım. Bu zamana kadar önce Discord'daki felsefe ve kitap sunucularında, sonrasında Reddit'te, en sonunda da Medium'da yazılarımı paylaştım. Yıllar sonra yazmaktan çok \"kendimi ifade etme\" kavramına yakın olduğumu fark ettim. Hatta yabancı bir dilde bile kendimi \"Celilce\" ifade edebildiğimi gördüm. Burada sana göstermek istediğim şey; bilgilerden ya da yakaladığım detaylardan ziyade, olguların bana nasıl etki ettiği ve bunları nasıl içselleştirdiğim. Ben bana benzeyen insanların içeriklerini, sanatlarını gördüğümde kıpır kıpır oluyorum; dilerim aynı etkiyi ben de muhataplarında bırakabilirim.",
    hint: "Lütfen yön tuşlarınızı kullanın."
  },
  en: {
    greeting: "Hello,",
    body: "Welcome to my idea tree. For as long as I can remember, I've been someone who loves writing and sharing what I write. Up until now, I shared my writing first on philosophy and book servers on Discord, then on Reddit, and finally on Medium. Years later, I realized I'm closer to the idea of \"expressing myself\" than to writing itself. I even saw that I could express myself in \"Celil-ish\" in a foreign language. What I want to show you here isn't information or the details I've caught, but how things affect me and how I internalize them. When I see the content and art of people like me, I get all giddy inside; I hope I can leave the same effect on the people I reach.",
    hint: "Please use your arrow keys."
  }
};

window.FA_WRITINGS = [
  {
    id: "zirh-ve-kimlik",
    trackKey: "beach",
    media: "assets/writings/eredin-mask.webp",
    ambient: "assets/writings/eredin-face.webp",
    video: null,
    fit: "cover",
    focal: "40% 28%",
    titleStyle: "monumental",
    bgDeep: "#14060c",
    accent: "#ef7a42",
    border: "rgba(255, 138, 76, 0.46)",
    glow: "rgba(255, 110, 48, 0.55)",
    soft: "rgba(255, 114, 53, 0.24)",
    particleMode: "embers",
    tr: {
      date: "21 AĞUSTOS 2026",
      flair: "Sadece içimi döküyorum",
      titleHtml: `Kendini yüceltmek hayatta kalmanı sağlayabilir <em>ama sonrasında hayatını mahvedebilir.</em>`,
      preview: `Dışarıdan sürekli “Sen değersizsin.” mesajı geliyorsa, içerideki ses de buna karşı “Hayır, ben değerliyim.” diye daha yüksek sesle konuşmaya başlıyor...`,
      bodyHtml: `
        <p>İnsan egosunun aldığı her darbeyi kötü bir şey olarak görmüyorum. Hatta bazen tam tersine, egonun kendisini savunmaya almasının gerekli olduğunu düşünüyorum. Sürekli küçümsendiğinizi, dışlandığınızı veya değersiz hissettirildiğinizi düşünün. Bir süre sonra zihniniz buna karşı doğal olarak bir savunma geliştirmeye başlıyor.</p>

        <div class="art-quote">Dışarıdan sürekli <strong>“Sen değersizsin.”</strong> mesajı geliyorsa, içerideki ses de buna karşı <strong>“Hayır, ben değerliyim.”</strong> diye daha yüksek sesle konuşmaya başlıyor.</div>

        <p>Normal şartlarda belki hiç ihtiyaç duymayacağınız kadar kendinizi övmeye, başarılarınızı öne çıkarmaya, diğer insanların sizin hakkınızdaki düşüncelerini küçümsemeye başlayabiliyorsunuz. İlk bakışta kibir gibi görünen bazı davranışların altında aslında yaralanmış bir benliği koruma çabası bulunabiliyor. Psikolojide bunu <strong>özsaygının korunması (self-esteem maintenance)</strong>, <strong>telafi (compensation)</strong> ve bunun daha ileri bir biçimi olan <strong>aşırı telafi (overcompensation)</strong> gibi kavramlarla açıklamak mümkün. Yani zihnin yaptığı şey tamamen anlamsız değil. Benlik algısına sürekli saldırı geliyorsa sistem bir çeşit karşı ağırlık oluşturuyor.</p>

        <p>Amma velakin bu tehdit artık varolmadığın da varlığını korumaya devam ettiğin de bizim aleyhimize bir durum olmaya başlıyor çünkü sizi bir dönem ayakta tutan <strong>“Kimseye ihtiyacım yok, kimsenin ne düşündüğü umurumda değil, ben zaten yeterince iyiyim.”</strong> düşünceleri zamanla savunma olmaktan çıkıp kimliğinizin bir parçasına dönüşebiliyor. Başlangıçta sizi başkalarının saldırılarından koruyan şey, bu sefer insanların size yaklaşmasını engellemeye başlıyor.</p>

        <p>Bunu çok iyi anlatan ve bana da ilham olan yıllar önce izlediğim <a href="https://www.youtube.com/watch?v=n3Xv_g3g-mA" target="_blank" rel="noopener" class="inline-link">çok güzel bir video var</a>, merak etmeyin uzun ve kompleks değil, sıkılmadan tüketebilirsiniz.</p>

        <p>Bu konudan çok yere bağlantı oluşturabilirim, başka sublarda insanları stalkladığım da, aşırı narsistden tut, aşırı self-devaluation yapana kadar örnekler mevcut, bir işe yarayacağını düşündüğüm de belki o noktaya da BARMAK basarız.</p>
      `
    },
    en: {
      date: "AUGUST 21, 2026",
      flair: "Just getting this off my chest",
      titleHtml: `Glorifying yourself might help you survive, <em>but it can ruin your life later.</em>`,
      preview: `If you keep hearing “You’re worthless” from the outside, the voice inside starts talking back even louder: “No, I have value.”...`,
      bodyHtml: `
        <p>I don’t see every hit to the human ego as a bad thing. Honestly, sometimes it’s the exact opposite: I think the ego actually needs to defend itself. Imagine constantly being looked down on, left out, or made to feel worthless. After a while, your mind naturally starts building a defense against it.</p>

        <div class="art-quote">If you keep getting the message <strong>“You’re worthless”</strong> from the outside, the voice inside starts talking back even louder: <strong>“No, I have value.”</strong></div>

        <p>You might start praising yourself, highlighting what you’ve achieved, and brushing off what other people think of you way more than you normally ever would. Underneath behavior that looks like arrogance at first, there is often just an effort to protect a wounded sense of self. In psychology, this can be explained through ideas like <strong>self-esteem maintenance</strong>, <strong>compensation</strong>, and its stronger form, <strong>overcompensation</strong>. So what the mind is doing isn’t meaningless at all. When how you see yourself is constantly under attack, the system builds a counterweight.</p>

        <p>But then again, when that threat no longer exists and you still keep protecting it, it starts working against us, because the thoughts that once kept you standing, like <strong>“I don’t need anyone, I don’t care what anyone thinks, I’m already good enough,”</strong> can stop being a defense over time and turn into part of your identity. What first protected you from other people’s attacks now starts keeping people from getting close to you.</p>

        <p>There is a <a href="https://www.youtube.com/watch?v=n3Xv_g3g-mA" target="_blank" rel="noopener" class="inline-link">great video</a> I watched years ago that explains this really well and gave me inspiration too. Don’t worry, it’s not long or complicated, so you can watch it without getting bored.</p>

        <p>I could link this topic to a lot of places; when I stalk people on other subs, there are examples all the way from extreme narcissists to people doing extreme self-devaluation. When I think it’ll actually be useful, maybe we’ll put a FINGUR on that point too.</p>
      `
    }
  },
  {
    id: "bekleme-odasi",
    trackKey: "olumedogru",
    media: "assets/writings/nighthawks.png",
    ambient: "assets/writings/nighthawks.png",
    video: null,
    fit: "cover",
    focal: "64% 46%",
    titleStyle: "noir",
    bgDeep: "#061014",
    accent: "#e8c468",
    border: "rgba(243, 207, 122, 0.44)",
    glow: "rgba(234, 179, 8, 0.46)",
    soft: "rgba(243, 207, 122, 0.20)",
    particleMode: "nighthawks",
    tr: {
      date: "11 AĞUSTOS 2026",
      flair: "Yalnızlık Hakkında",
      titleHtml: `Yalnızlığı bir <em>bekleme odası</em> gibi yaşamak.`,
      preview: `“Belki de yalnızlığı bekleme odası gibi algılıyorsun: Birileri hayatıma girince asıl hayat başlayacak.” Eğer yalnızken hayatımı kurmayı ertelersem...`,
      bodyHtml: `
        <p>Geçenlerde yalnızlık üzerine düşünürken aklıma şöyle bir cümle geldi:</p>
        <div class="art-quote"><strong>“Belki de yalnızlığı bekleme odası gibi algılıyorsun: Birileri hayatıma girince asıl hayat başlayacak.”</strong></div>
        <p>Bu cümle benim kafamda bir şeyleri yerine oturttu. Çünkü yalnızlığın kendisinden ne kadar rahatsız olduğumdan artık emin değilim. Daha çok yalnızken hayatımı askıya alıyor gibiyim. Ders çalışacağım, bir şeyler öğreneceğim, yazacağım, dışarı çıkacağım, kendim için bir şey yapacağım ama sanki bunların hepsinden önce birinin gelmesi gerekiyor.</p>
        <p>Bazen tek başımayken saatlerce hiçbir şey yapmadan birileriyle konuşma ihtiyacı hissediyorum. İlginç olan şu ki biriyle konuştuğumda da o kişiye sürekli ihtiyacım olmuyor. Biraz sohbet etmek, birinin orada olduğunu bilmek yetiyor ve sonra gayet rahat kendi yaptığım şeye dönebiliyorum.</p>
        <p>Ama burada garip bir paradoks var. Eğer yalnızken hayatımı kurmayı ertelersem, birilerinin dahil olmak isteyeceği bir hayatı da kuramıyorum. Başka insanlar bu hayatı başlatan kişiler değil de zaten devam eden bir hayata sonradan dahil olan kişiler olabilir. Belki mesele yalnızlığı sevmeyi öğrenmek bile değildir; sadece <strong>yalnızken de hayatın devam ettiğini kabullenmek</strong> olabilir.</p>
      `
    },
    en: {
      date: "AUGUST 11, 2026",
      flair: "About Loneliness",
      titleHtml: `Living loneliness like a <em>waiting room</em>.`,
      preview: `“Maybe you see loneliness like a waiting room: real life will start once someone enters my life.” If I put off building my life while I’m alone...`,
      bodyHtml: `
        <p>The other day, while I was thinking about loneliness, a sentence came to mind:</p>
        <div class="art-quote"><strong>“Maybe you see loneliness like a waiting room: real life will start once someone enters my life.”</strong></div>
        <p>That sentence made something click in my head. Because I’m not even sure anymore how much loneliness itself actually bothers me. It feels more like I put my life on hold when I’m alone. I want to study, learn things, write, go outside, do something for myself, yet it feels like someone has to show up before any of that can happen.</p>
        <p>Sometimes when I’m by myself, I spend hours doing nothing, just feeling the need to talk to someone. The interesting part is that once I do talk to someone, I don’t even need them around all the time. Chatting for a little while and knowing someone is there is enough, and right after that I can easily go back to doing my own thing.</p>
        <p>Still, there is a strange paradox here. If I put off building my life while I’m alone, I also don’t build a life that anyone would want to become part of. Other people might not be the ones who start your life, just the ones who join a life that is already going on. Maybe the point isn’t even learning to love being alone; maybe it’s just <strong>accepting that life is already going on while you’re alone.</strong></p>
      `
    }
  }
];
