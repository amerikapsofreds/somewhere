const photo = (id, width = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=88`;

export const destinations = [
  {
    id: 'new-york', name: 'New York', state: 'New York', type: 'city', tag: 'Şehir hayatı', subtitle: 'Işıklar, sarı taksiler ve hiç bitmeyen bir tempo.',
    description: 'New York, her köşesinde başka bir hikâye saklayan dev bir şehir sahnesi. Manhattan’ın gökdelenlerinden Brooklyn’in mahalle kafelerine kadar, burada her gün başka bir ritim var.',
    story: 'Beş ayrı bölgeden oluşan New York; göç, müzik, sanat, spor ve mutfak kültürlerinin buluştuğu bir şehir. Dünyanın dört bir yanından gelen insanların hikâyeleri, sokakların karakterini oluşturuyor.',
    image: photo('photo-1485738422979-f5c462d49f74'),
    gallery: [photo('photo-1518391846015-55a9cc003b25'), photo('photo-1519608487953-e999c86e7455'), photo('photo-1496442226666-8d4d0e62e6e9'), photo('photo-1514565131-fce0801e5785'), photo('photo-1534430480872-3498386e7856')],
    videoId: 'vfB6rAlV9Xc', videoTitle: 'New York sokaklarında 4K yürüyüş', videoBy: 'HP Walking Tours',
    highlights: ['Times Square ve Broadway', 'Central Park ve Bethesda Terrace', 'Brooklyn Köprüsü', 'The High Line ve Chelsea Market', 'DUMBO ve Manhattan manzarası'],
    bestTime: 'Nisan–Haziran / Eylül–Ekim', duration: '4–6 gün', tip: 'Şehri mahalle mahalle gez. Metro kartı ve rahat yürüyüş ayakkabısı işini kolaylaştırır.', mood: 'Enerjik · Kültür · Şehir', region: 'Doğu Yakası'
  },
  {
    id: 'los-angeles', name: 'Los Angeles', state: 'California', type: 'city', tag: 'Sahil ve sinema', subtitle: 'Palmiye ağaçları, okyanus ve gün batımları.',
    description: 'Los Angeles tek bir merkezden ibaret değil; sahil mahalleleri, film stüdyoları, sanat bölgeleri ve tepelerdeki manzaralar bir araya gelince şehir kendini gösteriyor.',
    story: 'Hollywood ile dünya sinemasının merkezlerinden biri hâline gelen Los Angeles, aynı zamanda çok kültürlü mutfağı, sanat galerileri ve Pasifik kıyısındaki yaşamıyla tanınıyor.',
    image: photo('photo-1515896769750-31548aa180ed'),
    gallery: [photo('photo-1534190760961-74e8c1c5c3da'), photo('photo-1519638831568-d9897f54ed69'), photo('photo-1500534623283-312aade485b7'), photo('photo-1518837695005-2083093ee35b'), photo('photo-1533105079780-92b9be482077')],
    videoId: '3ecyAHQDsIU', videoTitle: 'Los Angeles: sahilden Hollywood’a 4K yürüyüş', videoBy: 'HP Walking Tours',
    highlights: ['Santa Monica Pier', 'Venice Beach', 'Griffith Observatory', 'Hollywood Walk of Fame', 'The Getty Center'],
    bestTime: 'Mart–Mayıs / Eylül–Kasım', duration: '3–5 gün', tip: 'Şehir çok geniş. Aynı güne Santa Monica, Downtown ve Hollywood’u sıkıştırmak yerine bölgeleri ayrı günlere böl.', mood: 'Rahat · Sahil · Yaratıcılık', region: 'Batı Yakası'
  },
  {
    id: 'san-francisco', name: 'San Francisco', state: 'California', type: 'city', tag: 'Kıyı şehri', subtitle: 'Sisli tepeler, tramvaylar ve kırmızı köprü.',
    description: 'San Francisco, yokuşlu sokakları, tarihi tramvayları, rengârenk mahalleleri ve Golden Gate manzarasıyla Amerika’nın en karakterli şehirlerinden biri.',
    story: 'Altına hücum döneminde hızla büyüyen şehir, bugün teknoloji dünyası kadar sanat, yemek ve mahalle kültürüyle de öne çıkıyor.',
    image: photo('photo-1501594907352-04cda38ebc29'),
    gallery: [photo('photo-1504805572947-34fad45aed93'), photo('photo-1519501025264-65ba15a82390'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1494522358652-f30e61a60313'), photo('photo-1519608487953-e999c86e7455')],
    highlights: ['Golden Gate Bridge', 'Alcatraz Adası', 'Fisherman’s Wharf', 'Painted Ladies', 'Lombard Street'],
    bestTime: 'Eylül–Ekim', duration: '2–4 gün', tip: 'Yaz aylarında bile sis ve rüzgâr olabilir. İnce bir ceket al; yokuşlara da hazırlıklı ol.', mood: 'Mimari · Körfez · Kültür', region: 'Batı Yakası'
  },
  {
    id: 'miami', name: 'Miami', state: 'Florida', type: 'city', tag: 'Tropik şehir', subtitle: 'Art Deco cepheler, palmiye ve turkuaz su.',
    description: 'Miami, South Beach’in pastel renkli binalarını, Latin Amerika esintili mahalleleri ve Atlantik kıyısındaki uzun sahilleri aynı şehirde buluşturuyor.',
    story: 'Karayipler ve Latin Amerika’dan gelen toplulukların etkisi Miami’nin müziğinde, mutfağında ve günlük hayatında hissediliyor. Bu yüzden şehir Amerika’nın başka hiçbir yerine benzemiyor.',
    image: photo('photo-1535498730771-e735b998cd64'),
    gallery: [photo('photo-1507525428034-b723cf961d3e'), photo('photo-1519046904884-53103b34b206'), photo('photo-1493558103817-58b2924bce98'), photo('photo-1500375592092-40eb2168fd21'), photo('photo-1518837695005-2083093ee35b')],
    videoId: 'bmyL56iKBLI', videoTitle: 'Miami Beach, Wynwood ve Little Havana turu', videoBy: 'HP Walking Tours',
    highlights: ['South Beach ve Ocean Drive', 'Wynwood Walls', 'Little Havana', 'Bayside Marketplace', 'Key Biscayne'],
    bestTime: 'Aralık–Nisan', duration: '3–4 gün', tip: 'Açık havada güneş güçlü olabilir. Sahil yürüyüşleri için sabah saatlerini tercih et.', mood: 'Renkli · Sahil · Latin ritmi', region: 'Güney'
  },
  {
    id: 'chicago', name: 'Chicago', state: 'Illinois', type: 'city', tag: 'Mimari ve müzik', subtitle: 'Göl kıyısında güçlü bir şehir silüeti.',
    description: 'Chicago, gökdelen mimarisi, blues ve caz geçmişi, derin tabak pizzası ve Michigan Gölü kıyısındaki yürüyüş yollarıyla akılda kalıyor.',
    story: 'Büyük yangının ardından yeniden inşa edilen Chicago, modern gökdelen mimarisinin öncü şehirlerinden biri oldu. Bugün nehir mimari turları şehri tanımanın en güzel yollarından.',
    image: photo('photo-1494522358652-f30e61a60313'),
    gallery: [photo('photo-1477959858617-67f85cf4f1df'), photo('photo-1494526585095-c41746248156'), photo('photo-1519608487953-e999c86e7455'), photo('photo-1519501025264-65ba15a82390'), photo('photo-1500534623283-312aade485b7')],
    highlights: ['Millennium Park ve Cloud Gate', 'Chicago Riverwalk', 'Navy Pier', 'Art Institute of Chicago', 'Willis Tower Skydeck'],
    bestTime: 'Mayıs–Ekim', duration: '2–4 gün', tip: 'Mimari tekne turu, şehrin silüetini ve tarihini bir arada görmek için harika bir başlangıç.', mood: 'Mimari · Müzik · Göl', region: 'Orta Batı'
  },
  {
    id: 'las-vegas', name: 'Las Vegas', state: 'Nevada', type: 'city', tag: 'Işıklar ve eğlence', subtitle: 'Çölün ortasında hiç sönmeyen neonlar.',
    description: 'Las Vegas, The Strip boyunca sıralanan dev otelleri, ışıklı caddeleri, gösterileri ve çevresindeki sıra dışı çöl manzaralarıyla tam bir görsel şölen.',
    story: 'Mojave Çölü’nde küçük bir demiryolu kasabası olarak başlayan Las Vegas, 20. yüzyılda eğlence ve konaklama dünyasının en bilinen merkezlerinden birine dönüştü.',
    image: photo('photo-1605833556294-ea5c7a74f57d'),
    gallery: [photo('photo-1514320291840-2e0a9bf2a9ae'), photo('photo-1549924231-f129b911e442'), photo('photo-1518684079-3c830dcef090'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1474044159687-1ee9f3a51722')],
    videoId: 'I0s0xVRERs0', videoTitle: 'Las Vegas Strip ve Downtown 4K turu', videoBy: 'HP Walking Tours',
    highlights: ['Las Vegas Strip', 'Bellagio Fıskiyeleri', 'Fremont Street', 'The Sphere', 'Red Rock Canyon'],
    bestTime: 'Mart–Mayıs / Eylül–Kasım', duration: '2–3 gün', tip: 'Gündüz çevredeki doğa parklarını, akşam ise Strip’i keşfet. Yazın çöl sıcağını hafife alma.', mood: 'Neon · Eğlence · Çöl', region: 'Batı Yakası'
  },
  {
    id: 'seattle', name: 'Seattle', state: 'Washington', type: 'city', tag: 'Kahve ve doğa', subtitle: 'Deniz, dağ ve kahve kokan sokaklar.',
    description: 'Seattle; su kıyısındaki şehir manzarası, kahve kültürü, Pike Place Market ve çevresindeki yemyeşil doğayla kendine özgü bir Kuzeybatı havası taşıyor.',
    story: 'Grunge müzik sahnesi ve teknoloji şirketleriyle tanınan Seattle, aynı zamanda feribotları, pazarları ve yürüyüş rotalarıyla da keşfedilmeyi bekliyor.',
    image: photo('photo-1502175353174-a7a70e73b362'),
    gallery: [photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1473448912268-2022ce9509d8'), photo('photo-1511497584788-876760111969'), photo('photo-1464822759023-fed622ff2c3b'), photo('photo-1500534623283-312aade485b7')],
    highlights: ['Pike Place Market', 'Space Needle', 'Chihuly Garden and Glass', 'Ferry ile Elliott Bay', 'Kerry Park manzarası'],
    bestTime: 'Haziran–Eylül', duration: '2–3 gün', tip: 'Yağmur ihtimaline karşı hafif bir yağmurluk bulundur; feribot yolculuklarını da programa ekle.', mood: 'Kahve · Kıyı · Yeşil', region: 'Kuzeybatı'
  },
  {
    id: 'new-orleans', name: 'New Orleans', state: 'Louisiana', type: 'city', tag: 'Müzik ve kültür', subtitle: 'Caz, balkonlar ve Fransız Mahallesi.',
    description: 'New Orleans’ın sokaklarında caz müziği, demir balkonlu tarihi binalar ve Creole mutfağı iç içe geçiyor. Amerika’nın en kendine has şehirlerinden biri.',
    story: 'Fransız, İspanyol, Afrika ve Karayip kültürlerinin izleri şehrin mimarisinden yemeklerine kadar her yerde görülüyor. Canlı müzik burada yalnızca bir etkinlik değil, gündelik hayatın parçası.',
    image: photo('photo-1501436513145-30f24e19fcc4'),
    gallery: [photo('photo-1518732714860-b62714ce0c59'), photo('photo-1497493292307-31c376b6e479'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1519608487953-e999c86e7455'), photo('photo-1492684223066-81342ee5ff30')],
    highlights: ['French Quarter', 'Jackson Square', 'Frenchmen Street', 'Garden District', 'Mississippi Nehri kıyısı'],
    bestTime: 'Şubat–Mayıs / Ekim–Kasım', duration: '2–3 gün', tip: 'Müzik için Frenchmen Street’e uğra. Şehir mutfağını keşfetmek için küçük yerel lokantalara şans ver.', mood: 'Caz · Tarih · Mutfak', region: 'Güney'
  },
  {
    id: 'washington-dc', name: 'Washington, D.C.', state: 'District of Columbia', type: 'city', tag: 'Tarih ve müzeler', subtitle: 'Anıtlar, geniş caddeler ve müzeler.',
    description: 'Amerika’nın başkenti Washington, D.C.; National Mall boyunca sıralanan anıtları, müzeleri ve tarihi mahalleleriyle bir açık hava tarih kitabı gibi.',
    story: 'Şehir, ülkenin federal başkenti olarak planlandı. Smithsonian müzelerinin birçoğunun ücretsiz olması, Washington’ı kültür ve tarih meraklıları için özel kılıyor.',
    image: photo('photo-1501466044931-62695aada8e9'),
    gallery: [photo('photo-1529107386315-e1a2ed48a620'), photo('photo-1533929736458-ca588d08c8be'), photo('photo-1494522358652-f30e61a60313'), photo('photo-1519501025264-65ba15a82390'), photo('photo-1500534623283-312aade485b7')],
    highlights: ['Lincoln Memorial', 'National Mall', 'Smithsonian müzeleri', 'U.S. Capitol', 'Georgetown'],
    bestTime: 'Mart–Mayıs / Eylül–Kasım', duration: '2–3 gün', tip: 'Müzelere ve anıtlara zaman ayır. National Mall düşündüğünden daha uzun; rahat ayakkabı önemli.', mood: 'Tarih · Müze · Mimari', region: 'Doğu Yakası'
  },
  {
    id: 'boston', name: 'Boston', state: 'Massachusetts', type: 'city', tag: 'Tarih ve üniversiteler', subtitle: 'Tuğla sokaklar ve New England havası.',
    description: 'Boston, tarihi mahalleleri, üniversite atmosferi ve deniz kıyısındaki yürüyüş yollarıyla Amerika’nın eski dünya hissi veren şehirlerinden.',
    story: 'Amerikan Devrimi’nin önemli olaylarına sahne olan Boston, bugün Harvard ve MIT gibi üniversitelerle güçlü bir akademik kimliğe de sahip.',
    image: photo('photo-1501979376754-59a06247a9d2'),
    gallery: [photo('photo-1513635269975-59663e0ac1ad'), photo('photo-1519501025264-65ba15a82390'), photo('photo-1494522358652-f30e61a60313'), photo('photo-1500534623283-312aade485b7'), photo('photo-1519608487953-e999c86e7455')],
    highlights: ['Freedom Trail', 'Boston Common', 'Beacon Hill', 'Harvard Square', 'Boston Harborwalk'],
    bestTime: 'Mayıs–Ekim', duration: '2–3 gün', tip: 'Freedom Trail rotası, şehir tarihini yürüyerek keşfetmenin kolay ve keyifli yolu.', mood: 'Tarih · Üniversite · Sahil', region: 'Doğu Yakası'
  },
  {
    id: 'san-diego', name: 'San Diego', state: 'California', type: 'city', tag: 'Sahil yaşamı', subtitle: 'Güneşli sahiller ve rahat Kaliforniya ruhu.',
    description: 'San Diego; uzun sahilleri, La Jolla kıyıları, tarihi Gaslamp Quarter bölgesi ve neredeyse yıl boyu süren ılıman havasıyla öne çıkıyor.',
    story: 'Meksika sınırına yakın konumu, San Diego’ya iki kültürün etkisini taşıyan canlı bir mutfak ve mahalle atmosferi kazandırıyor.',
    image: photo('photo-1519046904884-53103b34b206'),
    gallery: [photo('photo-1507525428034-b723cf961d3e'), photo('photo-1473116763249-2faaef81ccda'), photo('photo-1500375592092-40eb2168fd21'), photo('photo-1493558103817-58b2924bce98'), photo('photo-1518837695005-2083093ee35b')],
    highlights: ['La Jolla Cove', 'Balboa Park', 'Coronado Beach', 'Gaslamp Quarter', 'Sunset Cliffs'],
    bestTime: 'Mart–Mayıs / Eylül–Kasım', duration: '2–4 gün', tip: 'Gün batımı için Sunset Cliffs ve sahil hattını plana mutlaka ekle.', mood: 'Sahil · Rahat · Açık hava', region: 'Batı Yakası'
  },
  {
    id: 'honolulu', name: 'Honolulu', state: 'Hawaii', type: 'city', tag: 'Ada hayatı', subtitle: 'Waikiki, volkanik tepeler ve Pasifik.',
    description: 'Honolulu, Hawaii’nin ada yaşamını; Waikiki sahilini, Diamond Head manzarasını ve Pasifik’in turkuaz tonlarını bir araya getiriyor.',
    story: 'Hawaii’nin başkenti olan Honolulu, yerli Hawaii kültürü ile Pasifik’in farklı topluluklarının izlerini taşıyor. Şehir gezisi ile doğa kaçamağı burada birbirinden ayrılmıyor.',
    image: photo('photo-1500375592092-40eb2168fd21'),
    gallery: [photo('photo-1507525428034-b723cf961d3e'), photo('photo-1542259009477-d625272157b7'), photo('photo-1484291470158-b8f8d608850d'), photo('photo-1518837695005-2083093ee35b'), photo('photo-1493558103817-58b2924bce98')],
    highlights: ['Waikiki Beach', 'Diamond Head', 'Hanauma Bay', 'Iolani Palace', 'North Shore'],
    bestTime: 'Nisan–Haziran / Eylül–Kasım', duration: '4–6 gün', tip: 'Ada içinde araba kiralamak uzak plajları ve manzara noktalarını keşfetmeyi kolaylaştırır.', mood: 'Ada · Okyanus · Doğa', region: 'Pasifik'
  },
  {
    id: 'grand-canyon', name: 'Grand Canyon', state: 'Arizona', type: 'nature', tag: 'Milli park', subtitle: 'Zamanın şekillendirdiği devasa kanyon.',
    description: 'Colorado Nehri’nin milyonlarca yılda şekillendirdiği Grand Canyon, katman katman uzanan kızıl kayalıklarıyla dünyanın en etkileyici doğal manzaralarından biri.',
    story: 'Grand Canyon National Park, manzara noktaları, yürüyüş rotaları ve Colorado Nehri’ne inen patikalarıyla doğa tutkunlarına çok farklı ölçeklerde deneyimler sunuyor.',
    image: photo('photo-1474044159687-1ee9f3a51722'),
    gallery: [photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1511497584788-876760111969'), photo('photo-1464822759023-fed622ff2c3b'), photo('photo-1472396961693-142e6e269027'), photo('photo-1549880338-65ddcdfd017b')],
    highlights: ['Mather Point', 'Yavapai Geology Museum', 'Desert View Watchtower', 'South Kaibab Trail', 'Hopi Point gün batımı'],
    bestTime: 'Mart–Mayıs / Eylül–Ekim', duration: '1–3 gün', tip: 'Gün doğumu ve gün batımı ışığı kayalıkların renklerini değiştirir. Yazın su ve sıcaklık planlamasını ciddiye al.', mood: 'Doğa · Manzara · Yürüyüş', region: 'Güneybatı'
  },
  {
    id: 'yosemite', name: 'Yosemite', state: 'California', type: 'nature', tag: 'Milli park', subtitle: 'Granite kayalıklar, dev sekoyalar ve şelaleler.',
    description: 'Yosemite Vadisi, dev granit duvarları, yüksek şelaleleri ve sekoya ormanlarıyla Kaliforniya’nın en unutulmaz doğa duraklarından.',
    story: 'Yosemite, doğa koruma tarihinin önemli yerlerinden biri. Parkın vadisi ve yüksek dağ yolları, mevsime göre bambaşka manzaralar sunuyor.',
    image: photo('photo-1472396961693-142e6e269027'),
    gallery: [photo('photo-1473448912268-2022ce9509d8'), photo('photo-1511497584788-876760111969'), photo('photo-1464822759023-fed622ff2c3b'), photo('photo-1500534623283-312aade485b7'), photo('photo-1474044159687-1ee9f3a51722')],
    highlights: ['Tunnel View', 'Yosemite Falls', 'Glacier Point', 'Mariposa Grove', 'Mirror Lake'],
    bestTime: 'Mayıs–Ekim', duration: '2–3 gün', tip: 'Park içindeki servisleri ve sezonluk yol kapanışlarını kontrol et. Gün doğumunda Tunnel View çok etkileyici.', mood: 'Dağ · Orman · Şelale', region: 'Batı Yakası'
  },
  {
    id: 'yellowstone', name: 'Yellowstone', state: 'Wyoming / Montana / Idaho', type: 'nature', tag: 'Milli park', subtitle: 'Gayzerler, vahşi yaşam ve uçsuz bucaksız doğa.',
    description: 'Yellowstone; renkli termal havuzları, gayzerleri, ormanları ve vahşi yaşamıyla Amerika’nın en sıra dışı milli parklarından.',
    story: 'Dünyanın ilk milli parkı olarak 1872’de koruma altına alınan Yellowstone, jeotermal alanları ve geniş ekosistemiyle benzersiz bir doğal laboratuvar gibi.',
    image: photo('photo-1464822759023-fed622ff2c3b'),
    gallery: [photo('photo-1472396961693-142e6e269027'), photo('photo-1511497584788-876760111969'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1473448912268-2022ce9509d8'), photo('photo-1500534623283-312aade485b7')],
    highlights: ['Old Faithful', 'Grand Prismatic Spring', 'Mammoth Hot Springs', 'Lamar Valley', 'Grand Canyon of the Yellowstone'],
    bestTime: 'Mayıs–Eylül', duration: '3–4 gün', tip: 'Vahşi hayvanlara yaklaşma; park kurallarına ve güvenli mesafelere uy. Bölgeler arası sürüş mesafeleri uzun olabilir.', mood: 'Vahşi yaşam · Jeotermal · Doğa', region: 'Kuzeybatı'
  },
  {
    id: 'antelope-canyon', name: 'Antelope Canyon', state: 'Arizona', type: 'nature', tag: 'Doğa harikası', subtitle: 'Işığın kızıl kumtaşına çizdiği kıvrımlar.',
    description: 'Antelope Canyon’un dar geçitleri, kıvrımlı kumtaşı duvarları ve tepeden süzülen ışığıyla fotoğraf meraklılarının en çok hayalini kurduğu yerlerden.',
    story: 'Navajo Nation arazisinde bulunan kanyon, rehberli turlarla ziyaret ediliyor. Işığın ve gölgelerin görünümü günün saatine ve sezona göre değişiyor.',
    image: photo('photo-1549880338-65ddcdfd017b'),
    gallery: [photo('photo-1474044159687-1ee9f3a51722'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1464822759023-fed622ff2c3b'), photo('photo-1511497584788-876760111969'), photo('photo-1473448912268-2022ce9509d8')],
    highlights: ['Upper Antelope Canyon', 'Lower Antelope Canyon', 'Horseshoe Bend', 'Lake Powell', 'Glen Canyon'],
    bestTime: 'Mart–Mayıs / Eylül–Ekim', duration: 'Yarım–1 gün', tip: 'Kanyona yalnızca yetkili rehberlerle girilebilir. Tur rezervasyonunu önceden yapmak iyi olur.', mood: 'Fotoğraf · Kanyon · Işık', region: 'Güneybatı'
  },
  {
    id: 'zion', name: 'Zion National Park', state: 'Utah', type: 'nature', tag: 'Milli park', subtitle: 'Kızıl kayalıkların arasından geçen patikalar.',
    description: 'Zion, yüksek kumtaşı duvarları, dar kanyonları ve Virgin Nehri boyunca uzanan yürüyüş rotalarıyla Utah’ın en çarpıcı doğa duraklarından.',
    story: 'Parkın en bilinen rotaları arasında Angels Landing ve The Narrows bulunuyor. Bazı patikalar izin, uygun ekipman veya hava koşulu kontrolü gerektiriyor.',
    image: photo('photo-1473448912268-2022ce9509d8'),
    gallery: [photo('photo-1464822759023-fed622ff2c3b'), photo('photo-1472396961693-142e6e269027'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1511497584788-876760111969'), photo('photo-1474044159687-1ee9f3a51722')],
    highlights: ['The Narrows', 'Angels Landing', 'Canyon Overlook Trail', 'Emerald Pools', 'Zion-Mount Carmel Highway'],
    bestTime: 'Nisan–Mayıs / Eylül–Ekim', duration: '1–3 gün', tip: 'Bazı popüler parkurlarda izin gerekir. Mevsimsel servis düzenini ve park duyurularını gezi öncesi kontrol et.', mood: 'Kanyon · Yürüyüş · Macera', region: 'Güneybatı'
  },
  {
    id: 'niagara-falls', name: 'Niagara Şelaleleri', state: 'New York', type: 'nature', tag: 'Doğa harikası', subtitle: 'Suyun ve sisin içinden yükselen dev manzara.',
    description: 'Niagara Şelaleleri, dev su kütlesinin yarattığı uğultu ve sis bulutuyla Kuzey Amerika’nın en etkileyici doğal duraklarından.',
    story: 'Amerika ve Kanada sınırındaki şelaleler, farklı seyir noktalarından ve tekne turlarından izlenebiliyor. Her iki kıyı da farklı bir manzara sunuyor.',
    image: photo('photo-1518837695005-2083093ee35b'),
    gallery: [photo('photo-1500375592092-40eb2168fd21'), photo('photo-1473116763249-2faaef81ccda'), photo('photo-1519046904884-53103b34b206'), photo('photo-1507525428034-b723cf961d3e'), photo('photo-1493558103817-58b2924bce98')],
    highlights: ['Maid of the Mist', 'Cave of the Winds', 'Niagara Falls State Park', 'Prospect Point', 'Niagara Gorge'],
    bestTime: 'Mayıs–Ekim', duration: '1–2 gün', tip: 'Tekne turlarında ıslanabilirsin; verilen yağmurluklara rağmen su geçirmez bir katman iyi fikir.', mood: 'Şelale · Manzara · Aile', region: 'Doğu Yakası'
  },
  {
    id: 'route-66', name: 'Route 66', state: 'Illinois → California', type: 'roadtrip', tag: 'Efsanevi yol', subtitle: 'Amerika’nın açık yollarında uzun bir macera.',
    description: 'Route 66, küçük kasabaları, eski benzin istasyonları, neon tabelaları ve uçsuz bucaksız yollarıyla klasik Amerikan yol gezisi hayalinin simgesi.',
    story: '1926’da açılan tarihi rota, Chicago’dan başlayıp Kaliforniya’daki Santa Monica’ya kadar uzanan yolculuk kültürünün en tanınmış simgelerinden biri.',
    image: photo('photo-1500530855697-b586d89ba3ee'),
    gallery: [photo('photo-1474044159687-1ee9f3a51722'), photo('photo-1464822759023-fed622ff2c3b'), photo('photo-1511497584788-876760111969'), photo('photo-1473448912268-2022ce9509d8'), photo('photo-1500534623283-312aade485b7')],
    highlights: ['Chicago başlangıç noktası', 'Oklahoma ve Texas durakları', 'New Mexico çöl manzaraları', 'Arizona’daki tarihi kasabalar', 'Santa Monica Pier bitişi'],
    bestTime: 'Nisan–Haziran / Eylül–Ekim', duration: '2–3 hafta', tip: 'Rotanın tamamı için esnek zaman ayır. Küçük kasabalardaki tarihi durakları atlama; yolun ruhu oralarda.', mood: 'Yol · Americana · Özgürlük', region: 'Birden fazla eyalet'
  }
  ,{
    id: 'philadelphia', name: 'Philadelphia', state: 'Pennsylvania', type: 'city', tag: 'Amerikan tarihi', subtitle: 'Eski sokaklar, bağımsızlık hikâyeleri ve şehir enerjisi.',
    description: 'Philadelphia, Amerika’nın kuruluş hikâyesinde önemli bir yere sahip. Tarihi sokakları, müzeleri, pazarları ve büyük şehir enerjisiyle keşfetmeye değer.',
    story: 'Bağımsızlık Bildirgesi ve Anayasa’nın imzalandığı şehir olarak bilinen Philadelphia, tarihi merkezinin yanında sanat, spor ve yeme içme kültürüyle de canlı.',
    image: photo('photo-1519671482749-fd09be7ccebf'),
    gallery: [photo('photo-1501466044931-62695aada8e9'), photo('photo-1529107386315-e1a2ed48a620'), photo('photo-1519501025264-65ba15a82390'), photo('photo-1494522358652-f30e61a60313'), photo('photo-1533929736458-ca588d08c8be')],
    highlights: ['Independence Hall', 'Liberty Bell', 'Philadelphia Museum of Art', 'Reading Terminal Market', 'Old City'],
    bestTime: 'Nisan–Haziran / Eylül–Ekim', duration: '1–3 gün', tip: 'Tarihi merkez yürüyerek gezilebilir. Reading Terminal Market’te yerel lezzetlere zaman ayır.', mood: 'Tarih · Sanat · Yemek', region: 'Doğu Yakası'
  },
  {
    id: 'austin', name: 'Austin', state: 'Texas', type: 'city', tag: 'Müzik ve yaşam', subtitle: 'Canlı müzik, geniş gökyüzü ve Teksas ruhu.',
    description: 'Austin, canlı müzik mekânları, göl kıyısı yürüyüşleri, food truck kültürü ve rahat atmosferiyle Teksas’ın en sevilen şehirlerinden.',
    story: '“Live Music Capital of the World” olarak anılan Austin, festivalleri, yaratıcı toplulukları ve teknoloji dünyasıyla Teksas’ın klasik imajından farklı bir yüz sunuyor.',
    image: photo('photo-1531218150217-54595bc2b934'),
    gallery: [photo('photo-1500534623283-312aade485b7'), photo('photo-1492684223066-81342ee5ff30'), photo('photo-1519608487953-e999c86e7455'), photo('photo-1519501025264-65ba15a82390'), photo('photo-1500530855697-b586d89ba3ee')],
    highlights: ['South Congress Avenue', 'Lady Bird Lake', 'Texas State Capitol', 'Zilker Park', 'Live music venues'],
    bestTime: 'Mart–Mayıs / Eylül–Kasım', duration: '2–3 gün', tip: 'Akşam canlı müzik mekânlarına göz at; gündüz Lady Bird Lake çevresini keşfet.', mood: 'Müzik · Açık hava · Genç', region: 'Güney'
  },
  {
    id: 'nashville', name: 'Nashville', state: 'Tennessee', type: 'city', tag: 'Country müziği', subtitle: 'Canlı müzik sokakları ve Güney misafirperverliği.',
    description: 'Nashville, country müziğiyle özdeşleşmiş sahneleri, plak dükkânları, tarihî mekânları ve Güney mutfağıyla ritmi yüksek bir şehir.',
    story: 'Müzik kayıt stüdyoları ve sahneleri sayesinde Nashville, Amerikan müzik tarihinde önemli bir yer tutuyor. Şehrin merkezinde akşamları müzik neredeyse her kapıdan duyuluyor.',
    image: photo('photo-1492684223066-81342ee5ff30'),
    gallery: [photo('photo-1516280440614-37939bbacd81'), photo('photo-1506157786151-b8491531f063'), photo('photo-1514525253161-7a46d19cd819'), photo('photo-1493225457124-a3eb161ffa5f'), photo('photo-1501386761578-eac5c94b800a')],
    highlights: ['Broadway müzik caddesi', 'Country Music Hall of Fame', 'Ryman Auditorium', 'The Parthenon', 'Centennial Park'],
    bestTime: 'Nisan–Haziran / Eylül–Ekim', duration: '2–3 gün', tip: 'Canlı müzik için yalnızca ana caddeye bağlı kalma; daha küçük sahnelerde de çok iyi performanslar var.', mood: 'Müzik · Güney · Gece hayatı', region: 'Güney'
  },
  {
    id: 'denver', name: 'Denver', state: 'Colorado', type: 'city', tag: 'Dağ şehri', subtitle: 'Şehir hayatından Rocky Dağları’na kısa bir kaçış.',
    description: 'Denver, modern şehir merkezini Rocky Dağları’nın eteklerindeki açık hava yaşamıyla buluşturuyor. Müzeler, parklar ve dağ rotaları bir arada.',
    story: 'Eski bir maden kasabası olarak büyüyen Denver, bugün sanat bölgeleri ve spor kültürünün yanında doğaya kolay erişimiyle de ilgi görüyor.',
    image: photo('photo-1464822759023-fed622ff2c3b'),
    gallery: [photo('photo-1472396961693-142e6e269027'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1473448912268-2022ce9509d8'), photo('photo-1511497584788-876760111969'), photo('photo-1500534623283-312aade485b7')],
    highlights: ['Red Rocks Amphitheatre', 'Union Station', 'Denver Art Museum', 'Rocky Mountain National Park', 'Larimer Square'],
    bestTime: 'Mayıs–Ekim', duration: '2–4 gün', tip: 'Şehirde gezerken yüksek rakımı ve dağlara doğru değişen hava koşullarını hesaba kat.', mood: 'Dağ · Şehir · Açık hava', region: 'Batı / Rocky Dağları'
  },
  {
    id: 'orlando', name: 'Orlando', state: 'Florida', type: 'city', tag: 'Tema parkları', subtitle: 'Eğlence parkları ve güneşli Florida günleri.',
    description: 'Orlando, tema parkları ve aile eğlencesiyle tanınsa da gölleri, bahçeleri ve şehir merkezindeki mahalleleriyle daha fazlasını sunuyor.',
    story: 'Central Florida’da yer alan Orlando, Walt Disney World ve Universal Orlando gibi büyük eğlence merkezleriyle dünyanın dört bir yanından ziyaretçi çekiyor.',
    image: photo('photo-1513875528452-39400945934d'),
    gallery: [photo('photo-1500534623283-312aade485b7'), photo('photo-1507525428034-b723cf961d3e'), photo('photo-1493558103817-58b2924bce98'), photo('photo-1500375592092-40eb2168fd21'), photo('photo-1518837695005-2083093ee35b')],
    highlights: ['Walt Disney World', 'Universal Orlando Resort', 'Lake Eola Park', 'Kennedy Space Center', 'Harry P. Leu Gardens'],
    bestTime: 'Mart–Mayıs / Ekim–Aralık', duration: '3–5 gün', tip: 'Tema parkları için bilet ve park planını önceden yap. Florida’da öğleden sonra yağmurları görülebilir.', mood: 'Eğlence · Aile · Güneş', region: 'Güney'
  },
  {
    id: 'bryce-canyon', name: 'Bryce Canyon', state: 'Utah', type: 'nature', tag: 'Milli park', subtitle: 'Gökyüzüne uzanan taş kuleler ve kızıl amfitiyatro.',
    description: 'Bryce Canyon, hoodoo adı verilen ince kaya sütunlarıyla dolu doğal bir amfitiyatro. Gün doğumunda kayalıkların rengi sürekli değişiyor.',
    story: 'Bryce Canyon’un sıra dışı kaya oluşumları, milyonlarca yıllık donma-çözülme ve erozyon süreçleriyle şekillendi. Seyir noktaları ve yürüyüş parkurları manzarayı farklı açılardan gösteriyor.',
    image: photo('photo-1511497584788-876760111969'),
    gallery: [photo('photo-1474044159687-1ee9f3a51722'), photo('photo-1549880338-65ddcdfd017b'), photo('photo-1464822759023-fed622ff2c3b'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1473448912268-2022ce9509d8')],
    highlights: ['Sunrise Point', 'Sunset Point', 'Navajo Loop Trail', 'Bryce Point', 'Natural Bridge'],
    bestTime: 'Mayıs–Eylül', duration: '1–2 gün', tip: 'Yüksek rakım nedeniyle sabahları serin olabilir. Gün doğumunu izlemek için erken çık.', mood: 'Kaya oluşumları · Yürüyüş · Manzara', region: 'Güneybatı'
  },
  {
    id: 'arches', name: 'Arches National Park', state: 'Utah', type: 'nature', tag: 'Milli park', subtitle: 'Çölün ortasında doğal taş kemerler.',
    description: 'Arches National Park, rüzgâr ve erozyonun şekillendirdiği iki binden fazla doğal taş kemeriyle gerçeküstü bir çöl manzarası sunuyor.',
    story: 'Parkta kısa seyir noktalarından uzun yürüyüş parkurlarına kadar farklı seçenekler var. Delicate Arch, Amerika’nın en tanınan doğal simgelerinden biri.',
    image: photo('photo-1549880338-65ddcdfd017b'),
    gallery: [photo('photo-1474044159687-1ee9f3a51722'), photo('photo-1464822759023-fed622ff2c3b'), photo('photo-1500530855697-b586d89ba3ee'), photo('photo-1511497584788-876760111969'), photo('photo-1472396961693-142e6e269027')],
    highlights: ['Delicate Arch', 'Double Arch', 'The Windows Section', 'Landscape Arch', 'Balanced Rock'],
    bestTime: 'Mart–Mayıs / Eylül–Ekim', duration: '1–2 gün', tip: 'Yazın sıcaklık çok yükselir. Yürüyüşleri sabah erken saatlere al ve yanında yeterli su bulundur.', mood: 'Çöl · Jeoloji · Fotoğraf', region: 'Güneybatı'
  },
  {
    id: 'monument-valley', name: 'Monument Valley', state: 'Arizona / Utah', type: 'nature', tag: 'Batı manzarası', subtitle: 'Amerikan Batısı denince akla gelen o silüet.',
    description: 'Monument Valley’in kızıl kumtaşı oluşumları, geniş çöl ufku ve dramatik kaya sütunları, Amerikan Batısı’nın en tanıdık manzaralarından.',
    story: 'Navajo Nation sınırları içinde yer alan vadi, yerli Navajo topluluklarının kültürel ve doğal mirasının önemli bir parçası. Bölgeyi keşfederken yerel rehberlerin turları tercih edilebilir.',
    image: photo('photo-1500530855697-b586d89ba3ee'),
    gallery: [photo('photo-1474044159687-1ee9f3a51722'), photo('photo-1549880338-65ddcdfd017b'), photo('photo-1464822759023-fed622ff2c3b'), photo('photo-1511497584788-876760111969'), photo('photo-1473448912268-2022ce9509d8')],
    highlights: ['Mittens and Merrick Butte', 'John Ford’s Point', 'Artist’s Point', 'Valley Drive', 'Navajo guided tours'],
    bestTime: 'Nisan–Mayıs / Eylül–Ekim', duration: 'Yarım–1 gün', tip: 'Bölge Navajo Nation arazisindedir. Kültürel alanlara saygı göster ve rehberli tur seçeneklerini incele.', mood: 'Çöl · Kültür · Fotoğraf', region: 'Güneybatı'
  }
];

export const getDestination = (id) => destinations.find((place) => place.id === id);
export const cities = destinations.filter((place) => place.type === 'city');
export const natureSpots = destinations.filter((place) => place.type === 'nature' || place.type === 'roadtrip');
