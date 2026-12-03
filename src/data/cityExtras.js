export const cityExtras = {
  'new-york': {
    food: ['New York usulü ince hamurlu pizza', 'Bagel ve krem peynir', 'Klasik deli sandviçi'],
    photoSpots: ['DUMBO – Manhattan Köprüsü hizası', 'Top of the Rock – gökdelen manzarası', 'Bethesda Terrace – Central Park'],
    missions: ['Bir sarı taksiyi hareket hâlindeyken yakala', 'Metro girişlerinden birini fotoğrafla', 'Brooklyn Köprüsü’nde yürüyüş yap', 'Bir mahalle fırınından bagel dene'],
    quiz: { question: 'New York kaç ana bölgeden (borough) oluşur?', options: ['3', '5', '7'], answer: 1, note: 'Manhattan, Brooklyn, Queens, The Bronx ve Staten Island.' },
    funFact: 'Central Park, Manhattan’ın ortasında yaklaşık 3,4 km² büyüklüğünde kocaman bir yeşil mola alanı.'
  },
  'los-angeles': {
    food: ['Kore usulü BBQ', 'Taco truck tacos', 'California roll'],
    photoSpots: ['Griffith Observatory – Hollywood tabelası manzarası', 'Santa Monica Pier – gün batımı', 'Venice Canals – sakin kanallar'],
    missions: ['Pasifik kıyısında gün batımını izle', 'Bir taco truck keşfet', 'Palmiye ağaçlı bir caddeyi fotoğrafla', 'Griffith Observatory manzarasını gör'],
    quiz: { question: 'Hollywood hangi şehrin içinde yer alır?', options: ['San Diego', 'Los Angeles', 'San Francisco'], answer: 1, note: 'Hollywood, Los Angeles şehrinin ünlü mahallelerinden biridir.' },
    funFact: 'Los Angeles tek bir merkezden ibaret değil; farklı mahalleleri arasında gezerken şehir hissi sık sık değişir.'
  },
  'san-francisco': {
    food: ['Sourdough ekmeğinde clam chowder', 'Mission usulü burrito', 'Dungeness yengeci'],
    photoSpots: ['Golden Gate Bridge – Battery Spencer', 'Painted Ladies – Alamo Square', 'Lombard Street – kıvrımlı yol'],
    missions: ['Bir cable car yolculuğu yap', 'Golden Gate’i iki farklı açıdan fotoğrafla', 'Fisherman’s Wharf’ta deniz havası al', 'Bir sourdough ekmeği dene'],
    quiz: { question: 'San Francisco’nun ikonik kırmızı köprüsünün adı ne?', options: ['Brooklyn Bridge', 'Golden Gate Bridge', 'Bay Bridge'], answer: 1, note: 'Golden Gate Bridge, şehrin en tanınan simgelerinden.' },
    funFact: 'Şehrin meşhur sisine yerel halk tarafından “Karl” lakabı takılmıştır.'
  },
  'miami': {
    food: ['Cuban sandwich', 'Key lime pie', 'Cuban coffee (cafecito)'],
    photoSpots: ['Ocean Drive – Art Deco cepheler', 'Wynwood Walls – sokak sanatı', 'South Pointe Park – sahil ve tekneler'],
    missions: ['Pastel renkli Art Deco binaları fotoğrafla', 'Little Havana’da cafecito dene', 'Wynwood’da bir duvar resmi bul', 'Sahilde gün batımına kal'],
    quiz: { question: 'Miami’nin Little Havana bölgesi en çok hangi kültürle anılır?', options: ['Küba kültürü', 'İskandinav kültürü', 'Japon kültürü'], answer: 0, note: 'Little Havana, Küba ve Latin Amerika etkilerinin güçlü hissedildiği bir mahalle.' },
    funFact: 'Miami’de İngilizcenin yanında İspanyolca da günlük yaşamda çok sık duyulur.'
  },
  'chicago': {
    food: ['Chicago deep-dish pizza', 'Chicago-style hot dog', 'Italian beef sandwich'],
    photoSpots: ['Cloud Gate (“The Bean”)', 'Chicago Riverwalk – köprü manzarası', '360 Chicago – göl ve şehir silüeti'],
    missions: ['Nehir mimari turunu listene ekle', 'Cloud Gate’te yansımanı yakala', 'Michigan Gölü kıyısında yürü', 'Deep-dish pizza dene'],
    quiz: { question: 'Cloud Gate heykelinin halk arasındaki takma adı ne?', options: ['The Bean', 'The Mirror', 'The Drop'], answer: 0, note: 'Parlak fasulye biçimi nedeniyle herkes ona “The Bean” diyor.' },
    funFact: 'Chicago Nehri’nin akış yönü 1900 yılında büyük bir mühendislik projesiyle tersine çevrildi.'
  },
  'las-vegas': {
    food: ['Shrimp cocktail', 'All-you-can-eat buffet deneyimi', 'Downtown’da neon temalı diner klasiği'],
    photoSpots: ['Welcome to Fabulous Las Vegas tabelası', 'The LINQ Promenade – High Roller', 'Fremont Street – ışık tavanı'],
    missions: ['Neon tabelalardan bir koleksiyon fotoğrafı oluştur', 'Bellagio fıskiyelerini izle', 'Fremont Street’i keşfet', 'Gündüz Red Rock Canyon’a zaman ayır'],
    quiz: { question: 'Las Vegas hangi çöl bölgesinde bulunur?', options: ['Mojave Çölü', 'Sahra Çölü', 'Gobi Çölü'], answer: 0, note: 'Şehir, Mojave Çölü’nün ortasında gelişmiştir.' },
    funFact: 'Las Vegas Strip’in büyük bölümü teknik olarak Las Vegas şehir sınırlarının dışında, Paradise bölgesindedir.'
  },
  'seattle': {
    food: ['Pike Place Market’te deniz ürünleri', 'Seattle-style teriyaki', 'Yerel kavuruculardan filtre kahve'],
    photoSpots: ['Kerry Park – Space Needle ve skyline', 'Pike Place Market tabelası', 'Gas Works Park – göl kıyısı'],
    missions: ['Pike Place Market’i dolaş', 'Bir bağımsız kahve dükkânı keşfet', 'Feribotla körfeze açıl', 'Space Needle’ı farklı bir parktan fotoğrafla'],
    quiz: { question: 'Seattle’ın en bilinen gözlem kulesi hangisi?', options: ['CN Tower', 'Space Needle', 'One World Trade Center'], answer: 1, note: 'Space Needle, 1962 Dünya Fuarı için inşa edildi.' },
    funFact: 'Seattle’ın Pike Place Market’i 1907’den beri açık ve hâlâ yerel pazar kültürünün merkezlerinden biri.'
  },
  'new-orleans': {
    food: ['Beignet ve café au lait', 'Gumbo', 'Po’boy sandviçi'],
    photoSpots: ['French Quarter – demir balkonlar', 'Jackson Square – St. Louis Cathedral', 'Frenchmen Street – canlı müzik gecesi'],
    missions: ['Bir caz performansı dinle', 'French Quarter’da balkon detaylarını fotoğrafla', 'Beignet dene', 'Mississippi kıyısında gün batımını izle'],
    quiz: { question: 'New Orleans hangi müzik türünün doğduğu şehirlerden biri olarak kabul edilir?', options: ['Caz', 'Disco', 'Grunge'], answer: 0, note: 'New Orleans, cazın gelişiminde merkezi bir rol oynadı.' },
    funFact: 'Şehirdeki Fransız, İspanyol, Afrika ve Karayip etkileri mimariden müziğe kadar her yerde hissedilir.'
  },
  'washington-dc': {
    food: ['Half-smoke sosisli', 'Ethiopian mutfağı', 'Union Market’te farklı sokak lezzetleri'],
    photoSpots: ['Lincoln Memorial – yansıma havuzu', 'Jefferson Memorial – Tidal Basin', 'Library of Congress – iç mimari'],
    missions: ['National Mall boyunca yürüyüş yap', 'Smithsonian müzelerinden birini seç', 'Tidal Basin çevresini fotoğrafla', 'Bir anıtı akşam ışıklarında gör'],
    quiz: { question: 'Washington, D.C. hangi eyaletin parçasıdır?', options: ['Virginia', 'Maryland', 'Hiçbiri; federal bölgedir'], answer: 2, note: 'District of Columbia bir eyalet değil, federal bölgedir.' },
    funFact: 'Smithsonian kurumuna bağlı müzelerin çoğunda genel giriş ücretsizdir.'
  },
  'boston': {
    food: ['New England clam chowder', 'Lobster roll', 'Boston cream pie'],
    photoSpots: ['Acorn Street – Beacon Hill', 'Boston Public Garden', 'Charles River Esplanade – skyline'],
    missions: ['Freedom Trail’in bir bölümünü yürü', 'Beacon Hill’in tuğla sokaklarını fotoğrafla', 'Bir lobster roll dene', 'Boston Common’da mola ver'],
    quiz: { question: 'Boston’ı tarihî açıdan ünlü yapan yürüyüş rotası hangisi?', options: ['Freedom Trail', 'Pacific Crest Trail', 'Appalachian Trail'], answer: 0, note: 'Freedom Trail, Amerikan Devrimi ile bağlantılı tarihî durakları birleştirir.' },
    funFact: 'Boston Common, 1634’te kuruldu ve ABD’nin en eski halka açık parklarından biri kabul ediliyor.'
  },
  'san-diego': {
    food: ['California fish taco', 'Carne asada fries', 'Acai bowl'],
    photoSpots: ['La Jolla Cove – deniz ve kayalıklar', 'Sunset Cliffs – altın saat', 'Balboa Park – Spanish Village'],
    missions: ['La Jolla kıyısında deniz aslanlarını uzaktan gözlemle', 'Sunset Cliffs’te gün batımına kal', 'Bir fish taco dene', 'Balboa Park’ta mimari keşfe çık'],
    quiz: { question: 'San Diego hangi ülkenin sınırına yakındır?', options: ['Kanada', 'Meksika', 'Küba'], answer: 1, note: 'San Diego, ABD-Meksika sınırının hemen kuzeyinde.' },
    funFact: 'San Diego’nun iklimi ve kıyı kültürü, Güney Kaliforniya yaşam tarzının en belirgin örneklerinden.'
  },
  'honolulu': {
    food: ['Poke bowl', 'Shave ice', 'Spam musubi'],
    photoSpots: ['Diamond Head – Waikiki manzarası', 'Waikiki Beach – gün doğumu', 'Hanauma Bay – seyir noktası'],
    missions: ['Diamond Head yürüyüşünü planla', 'Poke dene', 'Waikiki’de gün doğumunu izle', 'Hawaii kültürünü anlatan bir müze veya etkinlik keşfet'],
    quiz: { question: 'Honolulu hangi adada bulunur?', options: ['Maui', 'Oahu', 'Kauai'], answer: 1, note: 'Honolulu, Hawaii takımadalarının Oahu adasında.' },
    funFact: 'Hawaii, ABD’de resmi olarak iki dilin kullanıldığı eyaletlerden biridir: İngilizce ve Hawaii dili.'
  },
  'philadelphia': {
    food: ['Philly cheesesteak', 'Soft pretzel', 'Roast pork sandwich'],
    photoSpots: ['Rocky Steps – Philadelphia Museum of Art', 'Boathouse Row – Schuylkill Nehri', 'Magic Gardens – mozaikler'],
    missions: ['Independence Hall çevresini keşfet', 'Reading Terminal Market’te bir şeyler tat', 'Rocky Steps’te fotoğraf çek', 'Bir sokak muralı bul'],
    quiz: { question: 'Bağımsızlık Bildirgesi 1776’da hangi şehirde kabul edildi?', options: ['Boston', 'Philadelphia', 'New York'], answer: 1, note: 'Philadelphia, ABD’nin kuruluş tarihi açısından çok önemli bir şehir.' },
    funFact: 'Philadelphia Museum of Art merdivenleri, Rocky filmleriyle popüler kültürün ikonik duraklarından biri oldu.'
  },
  'austin': {
    food: ['Breakfast taco', 'Texas barbecue brisket', 'Queso ve tortilla chips'],
    photoSpots: ['Congress Avenue Bridge – gün batımı', 'South Congress – renkli tabelalar', 'Mount Bonnell – şehir manzarası'],
    missions: ['Canlı müzik dinle', 'Bir food truck keşfet', 'Lady Bird Lake çevresinde yürü', 'Texas barbecue dene'],
    quiz: { question: 'Austin hangi eyaletin başkentidir?', options: ['Texas', 'Arizona', 'New Mexico'], answer: 0, note: 'Austin, Texas eyaletinin başkentidir.' },
    funFact: 'Austin, “Live Music Capital of the World” sloganıyla canlı müzik kültürünü sahiplenir.'
  },
  'nashville': {
    food: ['Nashville hot chicken', 'Biscuits & gravy', 'Meat-and-three tarzı tabak'],
    photoSpots: ['Broadway – neon ve canlı müzik', 'Ryman Auditorium', 'John Seigenthaler Pedestrian Bridge'],
    missions: ['Broadway’de canlı müzik dinle', 'Country Music Hall of Fame’i listeye ekle', 'Hot chicken dene', 'Ryman Auditorium’u gör'],
    quiz: { question: 'Nashville en çok hangi müzik türüyle özdeşleşir?', options: ['Country', 'Reggae', 'Techno'], answer: 0, note: 'Nashville, country müzik endüstrisinin en önemli merkezlerinden.' },
    funFact: 'Nashville’de canlı müzik yalnızca büyük salonlarda değil, pek çok küçük sahnede de gün boyu duyulur.'
  },
  'denver': {
    food: ['Colorado green chile', 'Bison burger', 'Rocky Mountain trout'],
    photoSpots: ['Red Rocks Amphitheatre', 'Union Station', 'City Park – dağ manzaralı skyline'],
    missions: ['Red Rocks’u gün ışığında gör', 'Union Station’da mola ver', 'Rocky Mountain manzaralı bir fotoğraf çek', 'Yerel green chile dene'],
    quiz: { question: 'Denver’a takılan “Mile High City” lakabı neyi anlatır?', options: ['Deniz seviyesinden yaklaşık bir mil yüksekte olmasını', 'Bir mil uzunluğunda olmasını', 'Dağların arasında olmasını'], answer: 0, note: 'Denver’ın rakımı deniz seviyesinden yaklaşık bir mil yüksektir.' },
    funFact: 'Colorado State Capitol binasının batı basamaklarından biri deniz seviyesinden tam bir mil yüksekliği işaretler.'
  },
  'orlando': {
    food: ['Florida citrus tatlıları', 'Cuban sandwich', 'Gator bites (yerel menülerde)'],
    photoSpots: ['Lake Eola Park – şehir silüeti', 'Disney ikonları ve tematik sokaklar', 'Harry P. Leu Gardens'],
    missions: ['Tema parkı için bir günlük plan yap', 'Lake Eola çevresinde yürü', 'Bir Florida turunçgil tatlısı dene', 'Tema parkı dışında bir mahalle keşfet'],
    quiz: { question: 'Orlando hangi eyalette bulunur?', options: ['California', 'Florida', 'Georgia'], answer: 1, note: 'Orlando, Florida’nın merkezinde yer alır.' },
    funFact: 'Orlando, büyük tema parklarıyla bilinse de göller, bahçeler ve yerel mahalleleriyle de keşfedilebilir.'
  }
};
