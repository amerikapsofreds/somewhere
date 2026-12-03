import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, MapPin, X, ChevronLeft, ChevronRight, Play, Camera } from 'lucide-react';
import { getDestination, destinations } from '../data/destinations';
import SaveButton from '../components/SaveButton';
import Photo from '../components/Photo';
import PlaceCard from '../components/PlaceCard';
import CityPlayground from '../components/CityPlayground';

export default function DestinationDetail() {
  const { destinationId } = useParams();
  const place = getDestination(destinationId);
  const [activePhoto, setActivePhoto] = useState(null);
  if (!place) return <Navigate to="/kesfet" replace />;
  const related = destinations.filter((item) => item.id !== place.id && (item.type === place.type || item.region === place.region)).slice(0,3);
  const videoSearch = encodeURIComponent(`${place.name} ${place.state} USA travel 4K walking tour`);
  const photos = [place.image, ...(place.gallery || [])];
  const currentIndex = activePhoto === null ? -1 : activePhoto;
  const movePhoto = (step) => setActivePhoto((current) => (current + step + photos.length) % photos.length);

  return <div className="destination-page page-content">
    <div className="destination-hero">
      <Photo src={place.image} alt={`${place.name} manzarası`} loading="eager"/>
      <div className="destination-hero-overlay"/>
      <div className="destination-hero-top wrap"><Link to={place.type==='city'?'/sehirler':'/dogal-guzellikler'} className="back-to-results"><ArrowLeft size={16}/> Geri dön</Link><span>UNITED STATES OF AMERICA <i>✦</i> {place.state.toUpperCase()}</span></div>
      <div className="destination-hero-copy wrap"><span className="destination-tag">{place.tag} <i>·</i> {place.region}</span><h1>{place.name}<span>.</span></h1><p>{place.subtitle}</p><div className="destination-hero-actions"><SaveButton destination={place}/><a href={`https://www.youtube.com/results?search_query=${videoSearch}`} target="_blank" rel="noreferrer" className="hero-youtube-link"><Play size={14} fill="currentColor"/> Videoları bul</a></div></div>
      <div className="destination-hero-index"><b>USA</b><span>FIELD NOTES / {String(destinations.findIndex((d)=>d.id===place.id)+1).padStart(2,'0')}</span></div>
    </div>

    <section className="wrap destination-intro-section">
      <div className="destination-intro-main"><span className="eyebrow">BU YERİ TANI</span><h2>{place.description}</h2><p>{place.story}</p><div className="destination-vibe">{place.mood.split(' · ').map((tag)=><span key={tag}>{tag}</span>)}</div></div>
      <aside className="destination-facts"><div><CalendarDays size={18}/><span><small>GİTMEK İÇİN İYİ ZAMAN</small><b>{place.bestTime}</b></span></div><div><Clock3 size={18}/><span><small>ÖNERİLEN SÜRE</small><b>{place.duration}</b></span></div><div><MapPin size={18}/><span><small>BÖLGE / EYALET</small><b>{place.state}</b></span></div></aside>
    </section>

    <section className="wrap destination-gallery-section">
      <div className="section-head compact-head"><div><span className="eyebrow"><Camera size={14}/> FOTOĞRAF ALBÜMÜ</span><h2>{place.name}<span>, kare kare.</span></h2><p>Bu yerin farklı açıları, detayları ve atmosferi.</p></div><span className="gallery-count">{String(photos.length).padStart(2,'0')} FOTOĞRAF</span></div>
      <div className="destination-gallery">
        {photos.slice(0,5).map((src,index)=><button type="button" key={`${place.id}-${index}`} onClick={()=>setActivePhoto(index)} className={`gallery-photo gallery-photo-${index+1}`} aria-label={`${place.name} fotoğrafını büyüt`}><Photo src={src} alt={`${place.name} fotoğraf ${index+1}`}/><span>{String(index+1).padStart(2,'0')}</span></button>)}
      </div>
    </section>

    <section className="destination-video-section">
      <div className="wrap destination-video-layout">
        <div className="destination-video-copy"><span className="eyebrow light-eyebrow"><Play size={13}/> VİDEOYA GEÇ</span><h2>Fotoğraflar güzel.<br/><span>Hareketli hâli başka.</span></h2><p>{place.videoTitle || `${place.name} sokakları, manzaraları ve gezginlerin çektiği videolar.`} Videoyu aç, biraz daha yakından gör.</p><a href={`https://www.youtube.com/results?search_query=${videoSearch}`} target="_blank" rel="noreferrer" className="video-search-button">Daha fazla video bul <ArrowUpRight size={16}/></a></div>
        <div className="destination-video-frame">
          {place.videoId ? <><div className="video-embed"><iframe src={`https://www.youtube-nocookie.com/embed/${place.videoId}?rel=0&modestbranding=1`} title={place.videoTitle || `${place.name} gezi videosu`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div><div className="destination-video-caption"><span>{place.videoTitle}</span><small>{place.videoBy}</small></div></> : <a className="video-search-placeholder" href={`https://www.youtube.com/results?search_query=${videoSearch}`} target="_blank" rel="noreferrer"><Photo src={place.gallery?.[0] || place.image} alt={`${place.name} video önizlemesi`}/><span className="video-search-play"><Play size={24} fill="currentColor"/></span><b>{place.name} videolarını izle</b><small>YouTube'da gezi videolarını aç <ArrowUpRight size={14}/></small></a>}
        </div>
      </div>
    </section>

    <section className="wrap destination-highlights-section">
      <div className="highlights-heading"><span className="eyebrow">GİDİNCE GÖRÜLECEKLER</span><h2>Listenin başına <span>bunları yaz.</span></h2><p>{place.name} gezisine başlarken gözden kaçırmaman gereken duraklar.</p></div>
      <div className="highlight-list">{place.highlights.map((item,index)=><motion.div key={item} initial={{opacity:0,x:-14}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:index*.055}}><span>0{index+1}</span><b>{item}</b><ArrowUpRight size={17}/></motion.div>)}</div>
      <div className="local-tip"><div className="local-tip-label">YEREL NOT / 01</div><div><b>Küçük bir ipucu</b><p>{place.tip}</p></div></div>
    </section>

    {place.type === 'city' && <CityPlayground place={place} />}

    <section className="wrap related-section"><div className="section-head"><div><span className="eyebrow">YOLCULUK DEVAM ETSİN</span><h2>Şunlara da <span>göz at.</span></h2></div><Link to="/kesfet" className="text-arrow">Tüm keşifler <ArrowUpRight size={17}/></Link></div><div className="related-grid">{related.map((item,index)=><PlaceCard key={item.id} place={item} index={index}/>)}</div></section>

    <AnimatePresence>{activePhoto !== null && <motion.div className="photo-lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActivePhoto(null)}>
      <button className="lightbox-close" onClick={()=>setActivePhoto(null)} aria-label="Kapat"><X/></button><button className="lightbox-arrow lightbox-prev" onClick={(e)=>{e.stopPropagation();movePhoto(-1)}} aria-label="Önceki fotoğraf"><ChevronLeft/></button><motion.div className="lightbox-image-wrap" initial={{scale:.96,y:8}} animate={{scale:1,y:0}} onClick={(e)=>e.stopPropagation()}><Photo src={photos[currentIndex]} alt={`${place.name} büyütülmüş fotoğraf`}/><span>{String(currentIndex+1).padStart(2,'0')} / {String(photos.length).padStart(2,'0')} · {place.name.toUpperCase()}</span></motion.div><button className="lightbox-arrow lightbox-next" onClick={(e)=>{e.stopPropagation();movePhoto(1)}} aria-label="Sonraki fotoğraf"><ChevronRight/></button>
    </motion.div>}</AnimatePresence>
  </div>;
}
