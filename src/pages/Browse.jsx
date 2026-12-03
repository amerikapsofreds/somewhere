import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowUpRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import PlaceCard from '../components/PlaceCard';
import Photo from '../components/Photo';
import { destinations, cities, natureSpots } from '../data/destinations';

const filters = [
  { id: 'all', label: 'Hepsi' }, { id: 'city', label: 'Şehirler' }, { id: 'nature', label: 'Milli parklar & doğa' }, { id: 'roadtrip', label: 'Yol rotaları' }
];

export default function Browse({ mode = 'all' }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(mode === 'city' ? 'city' : mode === 'nature' ? 'nature' : 'all');
  const [sort, setSort] = useState('featured');
  const shown = useMemo(() => {
    let results = destinations.filter((place) => {
      const typeOk = filter === 'all' || (filter === 'nature' ? place.type === 'nature' || place.type === 'roadtrip' : place.type === filter);
      const text = `${place.name} ${place.state} ${place.tag} ${place.region}`.toLocaleLowerCase('tr');
      return typeOk && text.includes(query.toLocaleLowerCase('tr'));
    });
    if (sort === 'az') results = [...results].sort((a,b) => a.name.localeCompare(b.name, 'tr'));
    if (sort === 'za') results = [...results].sort((a,b) => b.name.localeCompare(a.name, 'tr'));
    return results;
  }, [filter, query, sort]);

  const pageTitle = mode === 'city' ? <>Amerikan <span>şehirleri.</span></> : mode === 'nature' ? <>Açık yol, büyük <span>manzara.</span></> : <>Amerika'nın her köşesinde <span>başka bir hikâye.</span></>;
  const pageText = mode === 'city' ? 'New York’un enerjisinden Miami’nin sahillerine, şehir şehir Amerika’yı keşfet.' : mode === 'nature' ? 'Milli parklar, kanyonlar, şelaleler ve Amerika’nın efsanevi yolları.' : 'Şehirler, milli parklar, sahiller ve efsanevi rotalar. Merak ettiğin yeri bul, fotoğraflarına göz at.';
  const heroPlace = mode === 'nature' ? natureSpots[0] : mode === 'city' ? cities[0] : destinations[0];

  return <div className="browse-page page-content">
    <section className="browse-hero wrap">
      <div className="browse-title-block"><span className="eyebrow">THE UNITED STATES / TRAVEL FILES</span><h1>{pageTitle}</h1><p>{pageText}</p><div className="browse-hero-meta"><span><b>{mode === 'city' ? cities.length : mode === 'nature' ? natureSpots.length : destinations.length}</b> keşif noktası</span><span/><span>FOTOĞRAFLAR · VİDEOLAR · HİKÂYELER</span></div></div>
      <Link to={`/yer/${heroPlace.id}`} className="browse-feature-image"><Photo src={heroPlace.image} alt={heroPlace.name}/><div><small>ÖNE ÇIKAN DURAK</small><b>{heroPlace.name}</b><span>Yeri keşfet <ArrowUpRight size={15}/></span></div></Link>
    </section>
    <section className="wrap browse-content">
      <div className="browse-toolbar">
        <div className="browse-search"><Search size={18}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Şehir, eyalet veya yer ara..."/>{query && <button onClick={()=>setQuery('')} aria-label="Aramayı temizle"><X size={16}/></button>}</div>
        <label className="browse-sort"><SlidersHorizontal size={16}/><span>Sırala</span><select value={sort} onChange={(e)=>setSort(e.target.value)}><option value="featured">Öne çıkanlar</option><option value="az">A'dan Z'ye</option><option value="za">Z'den A'ya</option></select></label>
      </div>
      <div className="filter-chips" role="group" aria-label="Keşif türü filtresi">{filters.map((item)=><button key={item.id} onClick={()=>setFilter(item.id)} className={filter===item.id?'active':''}>{item.label}</button>)}</div>
      <div className="browse-results-head"><div><span className="eyebrow">KEŞİF KATALOĞU</span><h2>{filter === 'city' ? 'Şehir şehir Amerika' : filter === 'nature' ? 'Doğanın en güzel kareleri' : filter === 'roadtrip' ? 'Yollar ve rotalar' : 'Nereye gitmek istersin?'}</h2></div><span>{shown.length} YER GÖSTERİLİYOR</span></div>
      {shown.length ? <div className="browse-grid">{shown.map((place,index)=><PlaceCard key={place.id} place={place} index={index}/>)}</div> : <div className="browse-empty"><Search size={28}/><h3>Bu isimde bir yer bulamadık.</h3><p>Başka bir şehir, eyalet veya kategori deneyebilirsin.</p><button onClick={()=>{setQuery('');setFilter('all')}}>Filtreleri temizle</button></div>}
    </section>
    <section className="browse-bottom-note"><div className="wrap"><span>AMERICA IS BIGGER THAN YOU THINK.</span><p>Bu atlas büyümeye devam edecek. Yeni şehirler, küçük kasabalar, sahiller ve yol hikâyeleri eklenecek.</p><Link to="/hikayemiz">Bu projenin hikâyesi <ArrowUpRight size={15}/></Link></div></section>
  </div>;
}
