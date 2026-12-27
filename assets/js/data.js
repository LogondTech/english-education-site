const example = (en, tr) => ({ en, tr });
const lesson = (title, duration, summary, examples) => ({ title, duration, summary, examples });

window.LINGUA_DATA = {
  courses: [
    {
      id: "a1-giris",
      level: "A1",
      category: "Başlangıç",
      title: "İngilizceye Giriş",
      description: "Kendini tanıt, sayıları kullan ve en temel zaman yapılarıyla günlük cümleler kur.",
      duration: "6 hafta",
      color: "violet",
      tip: "Cümle kurarken önce “kim, ne yapıyor, ne zaman” sorularını düşün.",
      skills: ["Temel kelime haznesi", "Present Simple", "Kişisel tanıtım"],
      outcomes: [
        "Kendini ve aileni kısaca tanıtabilmek",
        "Sayıları, saatleri ve temel günlük rutinleri söyleyebilmek",
        "Present Simple ile düzenli cümleler kurabilmek"
      ],
      curriculum: [
        lesson("Kendini tanıt", "12 dk", "İsim, ülke ve temel bilgilerle kısa bir tanıtım yap.", [
          example("Hello, my name is Elif.", "Merhaba, adım Elif."),
          example("I am from Türkiye.", "Türkiye'denim."),
          example("Nice to meet you.", "Tanıştığımıza memnun oldum.")
        ]),
        lesson("Sayılar", "15 dk", "1’den 20’ye kadar sayıları oku ve kullan.", [
          example("I am twenty-five years old.", "Yirmi beş yaşındayım."),
          example("My phone number is five five four two.", "Telefon numaram beş beş dört iki."),
          example("There are twelve students.", "On iki öğrenci var.")
        ]),
        lesson("Saatler", "14 dk", "Saati sormak ve söylemek için kalıpları öğren.", [
          example("What time is it?", "Saat kaç?"),
          example("It is half past nine.", "Saat dokuz buçuk."),
          example("The class starts at ten.", "Ders saat onda başlıyor.")
        ]),
        lesson("Aile", "16 dk", "Aile üyelerini ve sahiplik ifadelerini kullan.", [
          example("This is my sister.", "Bu benim kız kardeşim."),
          example("My parents live in Ankara.", "Ailem Ankara'da yaşıyor."),
          example("I have one brother.", "Bir erkek kardeşim var.")
        ]),
        lesson("Günlük rutin", "15 dk", "Günün rutinlerini Present Simple ile anlat.", [
          example("I get up at seven every morning.", "Her sabah saat yedide kalkarım."),
          example("I go to school by bus.", "Okula otobüsle giderim."),
          example("I go to bed at eleven.", "Saat on birde yatıyorum.")
        ]),
        lesson("Present Simple", "18 dk", "Olumlu cümle ve üçüncü tekil şahıs kullanımını gör.", [
          example("I work at a school.", "Bir okulda çalışıyorum."),
          example("She works at a hospital.", "O bir hastanede çalışıyor."),
          example("They play football on Sunday.", "Pazar günü futbol oynarlar.")
        ]),
        lesson("Olumsuz cümleler", "17 dk", "Don't ve doesn't ile olumsuz cümle kur.", [
          example("I don't drink coffee.", "Kahve içmem."),
          example("She doesn't eat meat.", "Et yemez."),
          example("We don't watch TV in the morning.", "Sabahları televizyon izlemeyiz.")
        ]),
        lesson("Temel fiiller", "16 dk", "Eat, drink, go ve have fiilleriyle pratik yap.", [
          example("I eat breakfast at eight.", "Kahvaltımı sekizde yaparım."),
          example("We go home after work.", "İşten sonra eve gideriz."),
          example("They have lunch at one.", "Öğle yemeğini birde yerler.")
        ]),
        lesson("Mülkiyet", "15 dk", "My, your, his ve her ile sahiplik anlat.", [
          example("This is my book.", "Bu benim kitabım."),
          example("That is her bag.", "Şu onun çantası."),
          example("Is this your phone?", "Bu senin telefonun mu?")
        ]),
        lesson("Günlük nesneler", "14 dk", "Ev ve sınıf eşyalarının adlarını öğren.", [
          example("There is a table in the room.", "Odada bir masa var."),
          example("I need a pen.", "Bir kaleme ihtiyacım var."),
          example("Where are my keys?", "Anahtarlarım nerede?")
        ]),
        lesson("Basit sorular", "17 dk", "Temel soru kalıplarıyla bilgi al.", [
          example("What is your name?", "Adın ne?"),
          example("Where do you live?", "Nerede oturuyorsun?"),
          example("How old are you?", "Kaç yaşındasın?")
        ]),
        lesson("Kısa diyalog", "18 dk", "Selamlaşma ve vedalaşma diyaloglarını birleştir.", [
          example("Hello, how are you?", "Merhaba, nasılsın?"),
          example("I am fine, thank you.", "İyiyim, teşekkürler."),
          example("See you later.", "Daha sonra görüşürüz.")
        ])
      ]
    },
    {
      id: "a2-gunluk",
      level: "A2",
      category: "Günlük yaşam",
      title: "Günlük İngilizce",
      description: "Alışveriş, yol tarifi ve restoran gibi günlük durumlarda kendine güvenle iletişim kur.",
      duration: "6 hafta",
      color: "teal",
      tip: "Günlük durumlarda “could” ve “would like” ile daha nazik cümleler kur.",
      skills: ["Günlük diyaloglar", "Yol tarifi", "Present Perfect"],
      outcomes: [
        "Mağaza ve restoranda nazikçe iletişim kurabilmek",
        "Yol tarifini anlayabilmek ve tarif verebilmek",
        "Geçmiş deneyimlerini Present Perfect ile anlatabilmek"
      ],
      curriculum: [
        lesson("Alışveriş", "13 dk", "Fiyat sormak ve nazikçe yardım istemek.", [
          example("Could I have a bag, please?", "Bir poşet alabilir miyim, lütfen?"),
          example("How much is this?", "Bu ne kadar?"),
          example("I would like this shirt.", "Bu gömleği almak istiyorum.")
        ]),
        lesson("Restoranda sipariş", "15 dk", "Masa, menü ve hesap isteme kalıpları.", [
          example("I would like a table for two.", "İki kişilik bir masa istiyorum."),
          example("Could we see the menu, please?", "Menüyü görebilir miyiz, lütfen?"),
          example("The bill, please.", "Hesap, lütfen.")
        ]),
        lesson("Yol tarifi", "16 dk", "Yakındaki yerleri sormak ve basit tarif vermek.", [
          example("Is there a bank near here?", "Buraya yakın bir banka var mı?"),
          example("Go straight ahead for two blocks.", "İki blok düz git."),
          example("Turn left at the traffic lights.", "Trafik ışıklarında sola dön.")
        ]),
        lesson("Ulaşım", "14 dk", "Otobüs, bilet ve peron ifadelerini öğren.", [
          example("Where is the bus stop?", "Otobüs durağı nerede?"),
          example("I need a ticket to the centre.", "Merkeze bir bilet lazım."),
          example("The train leaves from platform two.", "Tren iki numaralı perondan kalkıyor.")
        ]),
        lesson("Hava durumu", "13 dk", "Hava durumunu ve planları konuş.", [
          example("It is raining today.", "Bugün yağmur yağıyor."),
          example("It will be sunny tomorrow.", "Yarın güneşli olacak."),
          example("How is the weather in İzmir?", "İzmir'de hava nasıl?")
        ]),
        lesson("Tatil planları", "16 dk", "Going to ve present continuous ile plan yap.", [
          example("We are going to travel to Antalya.", "Antalya'ya seyahat etmeyi planlıyoruz."),
          example("I am meeting my friends tonight.", "Bu akşam arkadaşlarımla buluşuyorum."),
          example("Are you going to stay at a hotel?", "Otel mi kalacaksın?")
        ]),
        lesson("Present Perfect", "18 dk", "Geçmiş deneyimlerini Present Perfect ile anlat.", [
          example("I have visited İzmir twice.", "İzmir'i iki kez ziyaret ettim."),
          example("She has finished her homework.", "Ödevini bitirdi."),
          example("We haven't seen that film yet.", "O filmi henüz izlemedik.")
        ]),
        lesson("Past Simple", "17 dk", "Geçmişte tamamlanan eylemleri Past Simple ile anlat.", [
          example("I went to the market yesterday.", "Dün markete gittim."),
          example("We bought a new table.", "Yeni bir masa aldık."),
          example("He didn't go to work yesterday.", "Dün işe gitmedi.")
        ]),
        lesson("Sağlık", "15 dk", "Sağlık sorunlarını ve tavsiyeleri ifade et.", [
          example("I have a headache.", "Başım ağrıyor."),
          example("I need to see a doctor.", "Bir doktora görünmem gerekiyor."),
          example("I feel tired today.", "Bugün yorgun hissediyorum.")
        ]),
        lesson("Telefon görüşmesi", "16 dk", "Telefonda mesaj ve geri arama kalıpları.", [
          example("Can I take a message?", "Bir mesaj alabilir miyim?"),
          example("Could you call me back?", "Beni geri arayabilir misiniz?"),
          example("I will call you later.", "Seni sonra arayacağım.")
        ]),
        lesson("Ev ve eşyalar", "14 dk", "Ev odalarını ve eşyaları anlat.", [
          example("Our living room is small.", "Salonumuz küçük."),
          example("There are two bedrooms upstairs.", "Yukarıda iki yatak odası var."),
          example("The kitchen is next to the garden.", "Mutfak bahçenin yanında.")
        ]),
        lesson("Kısa sohbet", "18 dk", "Hafta sonu ve günlük planlar hakkında sohbet et.", [
          example("How was your weekend?", "Hafta sonun nasıldı?"),
          example("I had a great time.", "Çok eğlendim."),
          example("See you tomorrow.", "Yarın görüşürüz.")
        ])
      ]
    },
    {
      id: "b1-akici",
      level: "B1",
      category: "Konuşma",
      title: "Akıcı Konuşma",
      description: "Fikirlerini bağlaçlarla destekle, hikâye anlat ve günlük sohbetleri akıcı sürdür.",
      duration: "8 hafta",
      color: "orange",
      tip: "Fikrini önce tek cümleyle söyle, sonra because veya since ile gerekçe ekle.",
      skills: ["Fikir belirtme", "Hikâye anlatımı", "Bağlaçlar"],
      outcomes: [
        "Fikirlerini gerekçeleriyle ifade edebilmek",
        "Kısa bir olayı kronolojik olarak anlatabilmek",
        "Farklı bakış açılarını karşılaştırabilmek"
      ],
      curriculum: [
        lesson("Fikir belirtme", "17 dk", "Düşüncelerini kısa kalıplarla paylaş.", [
          example("In my opinion, daily practice matters.", "Bence düzenli pratik önemli."),
          example("I think online learning is useful.", "Çevrimiçi öğrenmenin yararlı olduğunu düşünüyorum."),
          example("Personally, I prefer mornings.", "Kişisel olarak sabahları tercih ederim.")
        ]),
        lesson("Gerekçeler", "18 dk", "Because, since ve as ile neden belirt.", [
          example("I study English because I travel often.", "Sık seyahat ettiğim için İngilizce çalışıyorum."),
          example("Since it was late, we went home.", "Geç olduğu için eve gittik."),
          example("As you asked, I sent the file.", "İstediğin gibi dosyayı gönderdim.")
        ]),
        lesson("Hikâye anlatma", "20 dk", "Bir olayı giriş, gelişme ve sonuçla anlat.", [
          example("One day I was walking home when it started to rain.", "Bir gün eve yürürken yağmur yağmaya başladı."),
          example("Meanwhile, my friend called me.", "Bu arada arkadaşım beni aradı."),
          example("Finally, we found a taxi.", "Sonunda bir taksi bulduk.")
        ]),
        lesson("Karşılaştırma", "18 dk", "İki görüş veya seçeneği karşılaştır.", [
          example("On the one hand, online courses are flexible.", "Bir yandan çevrimiçi kurslar esnek."),
          example("On the other hand, they can be isolating.", "Diğer yandan yalnızlaştırıcı olabilir."),
          example("Whereas city life is busy, village life is quiet.", "Oysa şehir hayatı yoğun, köy hayatı sessiz.")
        ]),
        lesson("Farklı görüşler", "19 dk", "Katılmadığını nazikçe belirt.", [
          example("I see your point, but I would approach it differently.", "Noktanı anlıyorum ama farklı yaklaşırdım."),
          example("That may be true, but I am not sure.", "Doğru olabilir ama emin değilim."),
          example("I agree to disagree on this one.", "Bu konuda anlaşamamayı kabul edelim.")
        ]),
        lesson("Tavsiye", "17 dk", "Tavsiye ve öneri kalıplarını kullan.", [
          example("I would recommend this course.", "Bu kursu tavsiye ederim."),
          example("You should practise every day.", "Her gün pratik yapmalısın."),
          example("If I were you, I would start with A1.", "Ben olsam A1 ile başlardım.")
        ]),
        lesson("Öneri", "18 dk", "How about ve Shall we ile öneri sun.", [
          example("How about meeting on Saturday?", "Cumartesi buluşsak nasıl olur?"),
          example("What do you think of this idea?", "Bu fikre ne dersin?"),
          example("Shall we order something to eat?", "Bir şeyler sipariş edelim mi?")
        ]),
        lesson("Gecikme ve mazeret", "16 dk", "Gecikme ve mazeret bildir.", [
          example("I'm running late.", "Gecikiyorum."),
          example("I got stuck in traffic.", "Trafiğe takıldım."),
          example("I'm afraid I can't come today.", "Maalesef bugün gelemem.")
        ]),
        lesson("Özür", "15 dk", "Kısa ve samimi özür kalıpları.", [
          example("I'm sorry about the delay.", "Gecikme için özür dilerim."),
          example("I apologize for the confusion.", "Kafa karışıklığı için özür dilerim."),
          example("My bad, I forgot the time.", "Benim hatam, saati unuttum.")
        ]),
        lesson("Telefon görüşmesi", "18 dk", "Telefonda kendini tanıt ve tekrar iste.", [
          example("Hello, this is Elif.", "Merhaba, ben Elif."),
          example("Can I speak to Mr. Demir?", "Bay Demir ile görüşebilir miyim?"),
          example("Could you repeat that, please?", "Tekrar eder misiniz, lütfen?")
        ]),
        lesson("Toplantı", "20 dk", "Toplantıda açıklama ve özet yap.", [
          example("Let me clarify the main point.", "Ana noktayı açıklayayım."),
          example("To sum up, we need more time.", "Özetle, daha fazla zamana ihtiyacımız var."),
          example("I'd like to add one more detail.", "Bir ayrıntı daha eklemek istiyorum.")
        ]),
        lesson("Günlük deyimler", "17 dk", "Doğal konuşmada sık kullanılan deyimleri öğren.", [
          example("That task is a piece of cake.", "O görev çok kolay."),
          example("Let's break the ice with a game.", "Buzları bir oyunla kıralım."),
          example("We are on the same page.", "Aynı sayfadayız, anlaştık.")
        ])
      ]
    },
    {
      id: "b2-ileri",
      level: "B2",
      category: "İleri seviye",
      title: "İleri Seviye İngilizce",
      description: "Akademik yazma, sunum ve resmi iletişimde karmaşık fikirleri net ifade et.",
      duration: "10 hafta",
      color: "blue",
      tip: "Karmaşık fikirlerde although ve however gibi bağlaçlarla denge kur.",
      skills: ["Akademik yazma", "Sunum", "Resmi iletişim"],
      outcomes: [
        "Karmaşık konularda dengeli paragraflar yazabilmek",
        "Fikirlerini planlayarak sunum yapabilmek",
        "Resmi e-postalarda uygun bir dil kullanabilmek"
      ],
      curriculum: [
        lesson("Akademik yazma", "22 dk", "Karşıt görüş ve kanıtları birleştir.", [
          example("Although the results were promising, further research is needed.", "Sonuçlar umut verici olsa da daha fazla araştırma gerekiyor."),
          example("The data suggests a positive trend.", "Veriler olumlu bir eğilime işaret ediyor."),
          example("Further research is needed to confirm this.", "Bunu doğrulamak için daha fazla araştırma gerekiyor.")
        ]),
        lesson("Sunum yapma", "24 dk", "Sunum akışını planla ve dinleyiciyi yönlendir.", [
          example("Let me begin by outlining the main arguments.", "Öncelikle temel argümanları özetleyerek başlamak istiyorum."),
          example("I'd like to highlight one important point.", "Önemli bir noktayı vurgulamak istiyorum."),
          example("To conclude, the results are encouraging.", "Sonuç olarak, sonuçlar cesaret verici.")
        ]),
        lesson("İnce tartışma dili", "21 dk", "Ölçülü ve ikna edici ifadeler kullan.", [
          example("Admittedly, the proposal has merit.", "Önerinin değerli olduğunu kabul ediyorum."),
          example("I would argue that the timeline is unrealistic.", "Zaman çizelgesinin gerçekçi olmadığını savunurum."),
          example("That raises the question of cost.", "Bu maliyet sorusunu gündeme getiriyor.")
        ]),
        lesson("Resmi e-posta", "20 dk", "Bilgi talep eden resmi e-posta yaz.", [
          example("I am writing to enquire about the workshop.", "Atölye hakkında bilgi almak için yazıyorum."),
          example("Please find the attachment for your review.", "İncelemeniz için ekte dosyayı bulabilirsiniz."),
          example("I look forward to hearing from you.", "Sizinle iletişim kurmayı dört gözle bekliyorum.")
        ]),
        lesson("Rapor yazma", "23 dk", "Rapor diliyle sonuç ve öneri sun.", [
          example("The report indicates a steady improvement.", "Rapor istikrarlı bir iyileşmeye işaret ediyor."),
          example("It is important to note the limitations.", "Sınırlılıkları not etmek önemli."),
          example("Overall, the project met its goals.", "Genel olarak proje hedeflerine ulaştı.")
        ]),
        lesson("Makale", "24 dk", "Makale giriş ve tartışma kalıpları.", [
          example("In today's society, digital skills are essential.", "Günümüz toplumunda dijital beceriler önemlidir."),
          example("It could be argued that remote work improves flexibility.", "Uzaktan çalışmanın esnekliği artırdığı savunulabilir."),
          example("Nevertheless, some challenges remain.", "Buna rağmen bazı zorluklar devam ediyor.")
        ]),
        lesson("İş e-postası", "21 dk", "Nazik iş e-postası kalıpları.", [
          example("Thank you for your message.", "Mesajınız için teşekkürler."),
          example("Could you clarify the deadline?", "Son tarihi netleştirir misiniz?"),
          example("I will get back to you tomorrow.", "Yarın size döneceğim.")
        ]),
        lesson("Sunum soruları", "22 dk", "Dinleyici sorularına güvenle yanıt ver.", [
          example("That's a great question.", "Çok iyi bir soru."),
          example("I haven't considered that angle.", "O açıyı düşünmedim."),
          example("Let me put it another way.", "Bunu başka bir şekilde söyleyeyim.")
        ]),
        lesson("Kanıt temelli tartışma", "23 dk", "Kanıt ve dengeli sonuçlarla tartış.", [
          example("That is debatable.", "Bu tartışmalı."),
          example("The evidence suggests otherwise.", "Kanıtlar bunun tersini gösteriyor."),
          example("On balance, the benefits outweigh the costs.", "Genel değerlendirmede faydalar maliyetlerden ağır basıyor.")
        ]),
        lesson("Resmi yazışma", "20 dk", "Resmi mektup açılış ve kapanışları.", [
          example("Dear Sir or Madam,", "Sayın Yetkili,"),
          example("Yours faithfully,", "Saygılarımla,"),
          example("Kind regards,", "İyi dileklerimle,")
        ]),
        lesson("Özetleme", "21 dk", "Uzun bir metni kısa ve net özetle.", [
          example("In summary, regular practice is essential.", "Özetle, düzenli pratik önemlidir."),
          example("The main point is clarity.", "Ana nokta açıklıktır."),
          example("To summarise, we need a clear plan.", "Özetlemek gerekirse net bir plana ihtiyacımız var.")
        ]),
        lesson("Fikir değiştirme", "20 dk", "Fikir ve plan değişikliği bildir.", [
          example("I was thinking about changing my schedule.", "Programımı değiştirmeyi düşünüyordum."),
          example("Perhaps we could meet earlier.", "Belki daha erken buluşabiliriz."),
          example("I've changed my mind about the date.", "Tarih konusunda fikrim değişti.")
        ])
      ]
    },
    {
      id: "speaking-club",
      level: "Speaking",
      category: "Konuşma kulübü",
      title: "Speaking Club",
      description: "Kalıpları ezberlemek yerine gerçek sohbet senaryolarıyla pratik yap.",
      duration: "5 hafta",
      color: "pink",
      tip: "Mükemmel dil bilgisi yerine anlaşılır ve akıcı cümleleri tercih et.",
      skills: ["Serbest konuşma", "Rol yapma", "Deyimler"],
      outcomes: [
        "Günlük konular hakkında kesintisiz konuşabilmek",
        "Seyahat ve hizmet senaryolarında iletişim kurabilmek",
        "Doğal deyimleri doğru bağlamda kullanabilmek"
      ],
      curriculum: [
        lesson("Günlük sohbet", "16 dk", "Haftanı ve planlarını doğal bir sohbetle anlat.", [
          example("How has your week been so far?", "Bugüne kadar haftan nasıl geçti?"),
          example("What have you been up to?", "Nelere vakit ayırdın?"),
          example("Tell me about your weekend.", "Hafta sonundan bahset.")
        ]),
        lesson("Havaalanı senaryosu", "18 dk", "Yön sormak ve yolculuk planlamak için rol yap.", [
          example("Could you tell me where the gate is?", "Çıkış kapısının nerede olduğunu söyler misiniz?"),
          example("I would like to check in.", "Check-in yapmak istiyorum."),
          example("Is this your suitcase?", "Bu senin valizin mi?")
        ]),
        lesson("Restoran rolü", "17 dk", "Sipariş ve alerji bilgisini paylaş.", [
          example("Could we see the menu?", "Menüyü görebilir miyiz?"),
          example("I am allergic to nuts.", "Kuruyemişe alerjim var."),
          example("Could we have another minute?", "Bir dakika daha alabilir miyiz?")
        ]),
        lesson("Fikirlerini savun", "20 dk", "Bir görüşü örneklerle destekle.", [
          example("That makes sense, but have you considered the cost?", "Bu mantıklı ama maliyeti düşündün mü?"),
          example("I agree with you up to a point.", "Bir noktaya kadar sana katılıyorum."),
          example("For example, my students improved quickly.", "Örneğin öğrencilerim hızlı ilerledi.")
        ]),
        lesson("Seyahat", "18 dk", "Uçuş ve seyahat planlarını konuş.", [
          example("Where are you flying to?", "Nereye uçuyorsunuz?"),
          example("I am looking forward to the trip.", "Seyahati dört gözle bekliyorum."),
          example("My flight leaves at six.", "Uçağım saat altıda kalkıyor.")
        ]),
        lesson("Arkadaş buluşması", "16 dk", "Buluşma saati ve yeri planla.", [
          example("Shall we meet at seven?", "Saat yedide buluşalım mı?"),
          example("I'll be there in ten minutes.", "On dakika içinde orada olacağım."),
          example("Let's catch up soon.", "Yakında görüşelim.")
        ]),
        lesson("Alışveriş", "17 dk", "Beden ve deneme odası hakkında soru sor.", [
          example("Do you have this in another size?", "Bunu başka bedende var mı?"),
          example("Can I try it on?", "Denebilir miyim?"),
          example("Where are the changing rooms?", "Deneme odaları nerede?")
        ]),
        lesson("Doktor rolü", "19 dk", "Belirtileri anlat ve tavsiye iste.", [
          example("I have been feeling dizzy.", "Başım dönüyormuş gibi hissediyorum."),
          example("Could you examine me?", "Beni muayene eder misiniz?"),
          example("How often should I take this?", "Bunu ne sıklıkla almalıyım?")
        ]),
        lesson("Telefon", "16 dk", "Telefonda bekleme ve geri arama.", [
          example("Hello, this is Elif.", "Merhaba, ben Elif."),
          example("Could you hold on a moment?", "Bir an bekler misiniz?"),
          example("I'll call you back.", "Sizi geri arayacağım.")
        ]),
        lesson("Günlük deyimler", "15 dk", "Doğal konuşmada kısa deyimleri kullan.", [
          example("It's not my cup of tea.", "Bu benim ilgi alanım değil."),
          example("I'm on cloud nine.", "Çok mutluyum."),
          example("Let's call it a day.", "Bugünlük bırakalım.")
        ]),
        lesson("Hikâye tamamlama", "20 dk", "Beklenmedik bir olayla hikâye kur.", [
          example("Suddenly, the lights went out.", "Aniden ışıklar söndü."),
          example("I couldn't believe my eyes.", "Gözlerime inanamadım."),
          example("After that, we called for help.", "Bundan sonra yardım çağırdık.")
        ]),
        lesson("Serbest konuşma", "22 dk", "Kendin hakkında üç farklı soru yanıtla.", [
          example("What do you usually do on weekends?", "Hafta sonları genellikle ne yaparsın?"),
          example("If you could travel anywhere, where would you go?", "Nereye gidebilseydin, nereye giderdin?"),
          example("What is your biggest goal this year?", "Bu yılın en büyük hedefi ne?")
        ])
      ]
    },
    {
      id: "grammar-master",
      level: "Grammar",
      category: "Dil bilgisi",
      title: "Grammar Master",
      description: "Zamanlar, artikeller ve şart cümlelerini örneklerle pekiştir; hatalarını azalt.",
      duration: "7 hafta",
      color: "green",
      tip: "Zamanı seçerken cümledeki zaman ifadesine bak: yesterday, since, every day.",
      skills: ["Zamanlar", "Artikeller", "Şart cümleleri"],
      outcomes: [
        "Temel zamanları doğru bağlamda seçebilmek",
        "Article kullanımındaki yaygın hataları fark edebilmek",
        "Gerçek ve hayali durumlar için şart cümleleri kurabilmek"
      ],
      curriculum: [
        lesson("Artikel kullanımı", "18 dk", "A, an ve the kullanımını karşılaştır.", [
          example("I saw a dog and a cat.", "Bir köpek ve bir kedi gördüm."),
          example("The dog was sleeping.", "Köpek uyuyordu."),
          example("She waited for an hour.", "Bir saat bekledi.")
        ]),
        lesson("Sayılabilir ve sayılamayan", "19 dk", "Some, any, much ve many ile pratik yap.", [
          example("We need some water.", "Biraz suya ihtiyacımız var."),
          example("There aren't any chairs left.", "Kalan sandalye yok."),
          example("We don't have much time.", "Çok zamanımız yok.")
        ]),
        lesson("Present Simple ve Continuous", "20 dk", "Alışkanlık ve geçici eylemi ayır.", [
          example("I work every day.", "Her gün çalışırım."),
          example("I am working on a project today.", "Bugün bir proje üzerinde çalışıyorum."),
          example("Are you listening to me?", "Beni dinliyor musun?")
        ]),
        lesson("Present Perfect ve Past Simple", "22 dk", "Deneyim ve tamamlanmış zamanı ayır.", [
          example("I have lived here since 2020.", "2020'den beri burada yaşıyorum."),
          example("I lived there in 2019.", "Orada 2019'da yaşadım."),
          example("Have you seen this film?", "Bu filmi izledin mi?")
        ]),
        lesson("Past Perfect", "21 dk", "Geçmişteki daha önceki olayı anlat.", [
          example("They had already left when we arrived.", "Biz vardığımızda gitmişlerdi."),
          example("She had finished her work before lunch.", "Öğle yemeğinden önce işini bitirmişti."),
          example("By the time we called, he had gone.", "Aradığımızda gitmişti.")
        ]),
        lesson("Gelecek zamanlar", "20 dk", "Will, going to ve present continuous ile plan yap.", [
          example("I will help you tomorrow.", "Yarın sana yardım edeceğim."),
          example("It is going to rain.", "Yağmur yağacak."),
          example("We are meeting them tonight.", "Bu akşam onlarla buluşuyoruz.")
        ]),
        lesson("Şart cümleleri", "24 dk", "Gerçek, hayali ve geçmiş durumları karşılaştır.", [
          example("If it rains, we will stay home.", "Yağmur yağarsa evde kalırız."),
          example("If I were you, I would rest.", "Ben olsam dinlenirdim."),
          example("If I had known, I would have called.", "Bilseydim arardım.")
        ]),
        lesson("Pasif yapı", "22 dk", "Eylemi yapan kişiden çok sonucu vurgula.", [
          example("The report was submitted by the team.", "Rapor ekip tarafından gönderildi."),
          example("The room is being prepared.", "Oda hazırlanıyor."),
          example("The request has been approved.", "Talep onaylandı.")
        ]),
        lesson("Relative clauses", "23 dk", "Who, which ve where ile cümleleri birleştir.", [
          example("This is the house where I grew up.", "Burası büyüdüğüm ev."),
          example("This is the book which changed my mind.", "Bu fikrimin değişmesine neden olan kitap."),
          example("She is the person who helped me.", "Bana yardım eden kişi o.")
        ]),
        lesson("Edatlar", "19 dk", "At, in ve on ile zaman ifadelerini öğren.", [
          example("The class starts at six.", "Ders saat altıda başlıyor."),
          example("I exercise in the morning.", "Sabah egzersiz yaparım."),
          example("We meet on Monday.", "Pazartesi buluşuruz.")
        ]),
        lesson("Modal fiiller", "21 dk", "Must, should, could ve might ile anlam farklarını gör.", [
          example("You must wear a helmet.", "Kask takmalısın."),
          example("You should take a break.", "Mola vermelisin."),
          example("It might rain later.", "Sonra yağmur yağabilir.")
        ]),
        lesson("Gerund ve infinitive", "22 dk", "Enjoy reading ve want to learn farkını pekiştir.", [
          example("I enjoy reading in the evening.", "Akşamları okumaktan hoşlanırım."),
          example("I want to learn English.", "İngilizce öğrenmek istiyorum."),
          example("He suggested taking a taxi.", "Taksi kullanmayı önerdi.")
        ])
      ]
    }
  ],
  quizQuestions: [
    {
      question: "She ___ to school every day.",
      options: ["go", "goes", "going", "went"],
      answer: 1,
      explanation: "Present Simple'da üçüncü tekil şahıs için fiile -s/-es eklenir: she goes."
    },
    {
      question: "I have lived in Istanbul ___ 2018.",
      options: ["for", "since", "during", "from"],
      answer: 1,
      explanation: "Belirli bir başlangıç zamanı için since, süre için for kullanılır: since 2018."
    },
    {
      question: "If I had more time, I ___ the movie.",
      options: ["would watch", "will watch", "watches", "would watches"],
      answer: 0,
      explanation: "İkinci tip şart cümlesinde sonuç would + fiil ile kurulur."
    },
    {
      question: "There isn't ___ milk in the fridge.",
      options: ["any", "some", "a", "many"],
      answer: 0,
      explanation: "Olumsuz cümlelerde sayılabilir ve sayılamayan isimlerle any kullanılır."
    },
    {
      question: "He suggested ___ a taxi.",
      options: ["taking", "to take", "take", "taken"],
      answer: 0,
      explanation: "Suggest fiilinden sonra -ing yapısı kullanılır: suggested taking."
    },
    {
      question: "I look forward to ___ you soon.",
      options: ["see", "seeing", "saw", "seen"],
      answer: 1,
      explanation: "Look forward to ifadesinden sonra -ing gelir: look forward to seeing."
    },
    {
      question: "By the time we arrived, the film ___.",
      options: ["already started", "had already started", "has already started", "would already start"],
      answer: 1,
      explanation: "Geçmişteki iki olaydan daha önceki için Past Perfect kullanılır."
    },
    {
      question: "This is the house ___ I grew up.",
      options: ["where", "which", "who", "whose"],
      answer: 0,
      explanation: "Yer bildiren relative adverb where, the house ile birlikte kullanılır."
    },
    {
      question: "She is older ___ her brother.",
      options: ["than", "then", "that", "as"],
      answer: 0,
      explanation: "Karşılaştırma sıfatlarında than kullanılır: older than."
    },
    {
      question: "They ___ to the museum yesterday.",
      options: ["go", "went", "gone", "going"],
      answer: 1,
      explanation: "Yesterday ile Past Simple kullanılır: went."
    }
  ]
};
