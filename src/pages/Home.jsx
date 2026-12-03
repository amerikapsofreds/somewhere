import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Play, MapPin, Camera, Compass, Star, Shuffle, Sparkles } from 'lucide-react';
import FlagLogo from '../components/FlagLogo';
import Photo from '../components/Photo';
import PlaceCard from '../components/PlaceCard';
import { destinations, cities, natureSpots } from '../data/destinations';

const heroImage = 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=2400&q=90';
const favorites = ['new-york', 'los-angeles', 'miami', 'grand-canyon'].map((id) => destinations.find((place) => place.id === id));

export default function Home() {
  const [surpriseId, setSurpriseId] = useState('new-york');
  const surprisePlace = destinations.find((place) => place.id === surpriseId) || destinations[0];
  const pickSurprise = () => {
    const options = destinations.filter((place) => place.id !== surpriseId);
    const next = options[Math.floor(Math.random() * options.length)];
    setSurpriseId(next.id);
  };

  return <>
    <section className="home-hero">
      <div className="home-hero-photo"><Photo src={heroImage} alt="Amerika şehir manzarası" loading="eager" /></div>
      <div className="home-hero-shade" />
      <div className="hero-top-note"><FlagLogo small/><span>THE AMERICAN DREAM, ONE FRAME AT A TIME</span></div>
      <div className="home-hero-content wrap">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75 }}>
          <span className="hero-kicker"><i/> AMERİKA'YA BİR PENCERE</span>
          <h1>Bir gün<br/><span>orada</span><br/>olmak için.</h1>
          <p>New York’un kalabalık caddelerinden Kaliforniya’nın okyanus kıyılarına… Amerika’yı fotoğraflar, videolar ve şehir hikâyeleriyle keşfet.</p>
          <div className="hero-button-row"><Link to="/kesfet" className="button button-red">Amerika'yı keşfet <ArrowUpRight size={18}/></Link><Link to="/hikayemiz" className="hero-story-link">Bu projenin hikâyesi <ArrowRight size={16}/></Link></div>
        </motion.div>
      </div>
      <div className="hero-photo-caption"><span>01 / 50</span><span>NEW YORK · UNITED STATES</span></div>
      <div className="hero-scroll"><span/> AŞAĞI KAYDIR</div>
    </section>

    <section className="quick-facts wrap">
      <div className="quick-fact"><b>50</b><span>eyaletin<br/>hikâyesi</span></div>
      <div className="quick-fact"><b>01</b><span>bitmeyen<br/>Amerika hayali</span></div>
      <div className="quick-fact"><b>∞</b><span>keşfedilecek<br/>manzara</span></div>
      <div className="quick-fact quick-fact-note"><span>GÖZÜNÜN ÖNÜNDE BİR KIŞI, BİR SAHİL, BİR ŞEHİR.</span><b>Hangisinden başlayacaksın?</b></div>
    </section>

    <div className="ticker" aria-hidden="true"><div className="ticker-track">{Array.from({length: 2}, (_, i) => <span key={i}>NEW YORK <i>✦</i> CALIFORNIA <i>✦</i> FLORIDA <i>✦</i> ARIZONA <i>✦</i> NEVADA <i>✦</i> HAWAII <i>✦</i> CHICAGO <i>✦</i></span>)}</div></div>

    <section className="surprise-section wrap">
      <div className="surprise-copy"><span className="eyebrow"><Sparkles size={13}/> KÜÇÜK BİR SÜRPRİZ</span><h2>Bugün nereye<br/><span>kaçıyoruz?</span></h2><p>Karar veremiyorsan direksiyonu bize bırak. Senin için Amerika’dan rastgele bir durak seçelim.</p><button className="surprise-button" onClick={pickSurprise}><Shuffle size={16}/> Başka bir yer seç <span>✦</span></button></div>
      <motion.div key={surprisePlace.id} className="surprise-card" initial={{opacity:0,y:14,rotate:1}} animate={{opacity:1,y:0,rotate:0}} transition={{duration:.32}}><Link to={`/yer/${surprisePlace.id}`}><div className="surprise-photo"><Photo src={surprisePlace.image} alt={surprisePlace.name}/><span>{surprisePlace.type === 'city' ? 'ŞEHİR MOLASI' : 'DOĞA KAÇAMAĞI'}</span></div><div className="surprise-card-copy"><small>{surprisePlace.state} · {surprisePlace.region}</small><b>{surprisePlace.name}</b><p>{surprisePlace.subtitle}</p><span>Bu durağı keşfet <ArrowUpRight size={15}/></span></div></Link></motion.div>
    </section>

    <section className="section wrap home-featured-section">
      <div className="section-head"><div><span className="eyebrow">AMERİKA'DAN SEÇTİKLERİMİZ</span><h2>İlk bakışta <span>hayran kal.</span></h2><p>Her biri ayrı bir atmosfer. Fotoğrafların içine gir, hikâyeleri oku ve sıradaki durağını seç.</p></div><Link to="/kesfet" className="text-arrow">Tüm duraklar <ArrowUpRight size={17}/></Link></div>
      <div className="feature-grid-home">
        {favorites.map((place, i) => <PlaceCard key={place.id} place={place} index={i} variant={i === 0 ? 'large' : 'standard'} />)}
      </div>
    </section>

    <section className="city-strip-section">
      <div className="wrap city-strip-wrap">
        <div className="city-strip-heading"><span className="eyebrow light-eyebrow">ŞEHİRLERİN SESİ</span><h2>Amerika'nın<br/><span>başka bir yüzü.</span></h2><p>Her şehrin kendine ait bir kokusu, sesi ve temposu var. Bir sonraki sayfada hangisine gideceğini seç.</p><Link to="/sehirler" className="button button-light">Şehirleri gör <ArrowUpRight size={17}/></Link></div>
        <div className="city-strip-collage">
          <Link to="/yer/new-york" className="city-collage-main"><Photo src={cities[0].image} alt="New York"/><span>NEW YORK <b>↗</b></span></Link>
          <Link to="/yer/los-angeles" className="city-collage-side"><Photo src={cities[1].image} alt="Los Angeles"/><span>LOS ANGELES</span></Link>
          <Link to="/yer/miami" className="city-collage-side city-collage-bottom"><Photo src={cities[3].image} alt="Miami"/><span>MIAMI</span></Link>
        </div>
      </div>
    </section>

    <section className="section wrap nature-section">
      <div className="section-head"><div><span className="eyebrow">ŞEHİRDEN UZAKLAŞ</span><h2>Doğanın <span>Amerikan hâli.</span></h2><p>Kızıl kanyonlar, dev sekoyalar, göller ve sonsuz yollar. Amerika'nın açık hava tarafı bambaşka.</p></div><Link to="/dogal-guzellikler" className="text-arrow">Doğa rotaları <ArrowUpRight size={17}/></Link></div>
      <div className="nature-feature">
        <Link to="/yer/grand-canyon" className="nature-feature-image"><Photo src={natureSpots[0].image} alt="Grand Canyon"/><span className="nature-image-sticker">ARIZONA<br/><b>USA</b></span></Link>
        <div className="nature-feature-copy"><span className="eyebrow">01 / NATIONAL PARKS</span><h3>Doğa bazen<br/><span>kelimeleri unutturur.</span></h3><p>Grand Canyon’un uçsuz bucaksız manzarasında, Yosemite’nin dev kayalıklarında ya da Yellowstone’un sıcak su kaynaklarında kendini bambaşka bir yerde hissedeceksin.</p><Link to="/dogal-guzellikler" className="text-arrow">Tüm doğa duraklarını keşfet <ArrowUpRight size={17}/></Link></div>
      </div>
      <div className="nature-mini-grid">{natureSpots.slice(1,4).map((place,i)=><Link to={`/yer/${place.id}`} key={place.id} className="nature-mini-card"><Photo src={place.image} alt={place.name}/><span>0{i+2} · {place.state}</span><b>{place.name}</b></Link>)}</div>
    </section>

    <section className="video-feature-section">
      <div className="wrap video-feature-wrap">
        <div className="video-feature-copy"><span className="eyebrow light-eyebrow">SADECE FOTOĞRAF DEĞİL</span><h2>Biraz da<br/><span>içinde dolaş.</span></h2><p>Gerçek gezginlerin kameralarından sokak yürüyüşleri, şehir turları ve yol manzaraları. Kulaklığını tak, kendini New York’ta hisset.</p><div className="video-byline"><span className="video-live-dot"/> 4K YÜRÜYÜŞ VİDEOSU <span>·</span> NEW YORK</div></div>
        <div className="video-feature-player"><div className="video-player-top"><span><i/> ŞİMDİ İZLE</span><span>NEW YORK CITY / 4K</span></div><div className="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/vfB6rAlV9Xc?rel=0&modestbranding=1" title="New York 4K yürüyüş turu" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div><div className="video-player-bottom"><span>NEW YORK CITY WALKING TOUR</span><a href="https://www.youtube.com/watch?v=vfB6rAlV9Xc" target="_blank" rel="noreferrer">YouTube'da aç <ArrowUpRight size={14}/></a></div></div>
      </div>
    </section>

    <section className="postcard-section wrap">
      <div className="postcard-head"><div><span className="eyebrow">AMERİKA'DAN KARTPOSTALLAR</span><h2>Biriktirilecek <span>manzaralar.</span></h2></div><span className="postcard-note">SCROLL TO EXPLORE <ArrowRight size={15}/></span></div>
      <div className="postcard-row">{[destinations[4], destinations[6], destinations[12], destinations[10], destinations[15]].map((place, i)=><Link to={`/yer/${place.id}`} key={place.id} className={`postcard postcard-${i+1}`}><Photo src={place.image} alt={place.name}/><div><small>{place.state}</small><b>{place.name}</b></div></Link>)}</div>
    </section>

    <section className="story-home-section">
      <div className="story-home-photo"><Photo src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=88" alt="Ufka uzanan Amerika yolu"/></div><div className="story-home-shade"/>
      <div className="wrap story-home-content"><span className="eyebrow light-eyebrow">BU PROJE NEDEN VAR?</span><h2>Belki bugün<br/>yola çıkamıyoruz.<br/><span>Hayal kurmak serbest.</span></h2><p>Amerika’ya gitmeyi çok isteyen ama henüz gidemeyen biri olarak, bu küçük pencereyi benim gibi merak eden herkes için yaptım.</p><Link to="/hikayemiz" className="button button-light">Hikâyeyi oku <ArrowUpRight size={17}/></Link></div>
    </section>
  </>;
}
