import { Link } from 'react-router-dom';
import { ArrowUpRight, Bookmark, Trash2, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { destinations } from '../data/destinations';
import { useJournal } from '../hooks/useJournal';
import Photo from '../components/Photo';

export default function Journal() {
  const { saved, remove } = useJournal();
  const items = saved.map((entry) => destinations.find((place) => place.id === entry.id)).filter(Boolean);
  return <div className="journal-page page-content"><div className="wrap">
    <div className="journal-intro"><div><span className="eyebrow">YOUR AMERICAN WISHLIST</span><h1>Bir gün <span>gideceklerim.</span></h1><p>İçine sinen şehirleri ve manzaraları kaydet. Bu liste, belki bir gün gerçek bir yol haritasına dönüşür.</p></div><div className="journal-count"><Bookmark size={20}/><b>{String(items.length).padStart(2,'0')}</b><small>KAYITLI YER</small></div></div>
    <div className="journal-toolbar"><span>GEZİ DEFTERİM / KİŞİSEL LİSTE</span><Link to="/kesfet">Yeni yerler keşfet <ArrowUpRight size={15}/></Link></div>
    <AnimatePresence mode="popLayout">{items.length ? <div className="journal-grid">{items.map((place,index)=><motion.article className="journal-card" key={place.id} layout initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.96}} transition={{duration:.25}}><Link to={`/yer/${place.id}`} className="journal-card-link"><div className="journal-image"><Photo src={place.image} alt={place.name}/><span>{String(index+1).padStart(2,'0')}</span></div><div className="journal-copy"><small>{place.state} · {place.tag}</small><h2>{place.name}</h2><p>{place.subtitle}</p><b>YERİ İNCELE <ArrowUpRight size={14}/></b></div></Link><button className="journal-remove" onClick={()=>remove(place.id)} aria-label={`${place.name} kaydını sil`}><Trash2 size={16}/></button></motion.article>)}</div> : <motion.div className="journal-empty" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}}><div className="journal-empty-icon"><Bookmark size={30}/></div><span className="eyebrow">İLK SAYFA HENÜZ BOŞ</span><h2>Bir yer seç.<br/><span>Hayalini kaydet.</span></h2><p>Şehir veya doğa sayfalarında yer alan yer imi simgesine dokun. Kaydettiğin her şey burada birikecek.</p><Link to="/kesfet" className="button button-red">İlk durağımı seç <ArrowUpRight size={16}/></Link></motion.div>}</AnimatePresence>
    <div className="journal-bottom-note"><MapPin size={16}/><span>Kaydedilen yerler bu tarayıcıda saklanır. Üyelik gerekmez.</span></div>
  </div></div>;
}
