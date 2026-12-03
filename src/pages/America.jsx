import { Link } from 'react-router-dom';
import { ArrowUpRight, Landmark, Map, Mountain, Route, Sun } from 'lucide-react';
import Photo from '../components/Photo';
import PlaceCard from '../components/PlaceCard';
import { destinations, cities, natureSpots } from '../data/destinations';

const regions = [
  { name: 'Doğu Yakası', intro: 'Büyük şehirler, tarih ve sahil kasabaları.', places: ['new-york','boston','philadelphia','washington-dc','niagara-falls'], image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1400&q=85' },
  { name: 'Batı Yakası', intro: 'Okyanus yolları, Kaliforniya ve büyük manzaralar.', places: ['los-angeles','san-francisco','san-diego','denver','yosemite'], image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1400&q=85' },
  { name: 'Güney & Florida', intro: 'Sıcak hava, müzik, renkli sokaklar ve sahiller.', places: ['miami','new-orleans','austin','nashville','orlando','honolulu'], image: 'https://images.unsplash.com/photo-1535498730771-e735b998cd64?auto=format&fit=crop&w=1400&q=85' },
  { name: 'Güneybatı & Çöl', intro: 'Kızıl kayalar, milli parklar ve açık yollar.', places: ['grand-canyon','antelope-canyon','zion','bryce-canyon','arches','monument-valley','las-vegas','route-66'], image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=1400&q=85' },
  { name: 'Kuzeybatı & Dağlar', intro: 'Ormanlar, dağ gölleri ve vahşi doğa.', places: ['seattle','yellowstone','denver','yosemite'], image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85' },
];

export default function America() {
  return <div className="america-page page-content">
    <section className="america-hero"><Photo src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=2200&q=90" alt="Amerika gecesi" loading="eager"/><div className="america-hero-shade"/><div className="wrap america-hero-copy"><span className="eyebrow light-eyebrow">UNITED STATES OF AMERICA</span><h1>50 eyalet.<br/><span>Tek bir büyük hikâye.</span></h1><p>Amerika’yı şehirleri, doğası, kültürü ve kilometrelerce uzanan yollarıyla tanı.</p><Link to="/kesfet" className="button button-red">Keşiflere göz at <ArrowUpRight size={17}/></Link></div></section>
    <section className="wrap america-facts"><div><Landmark/><b>Washington, D.C.</b><small>Başkent</small></div><div><Map/><b>50 eyalet</b><small>Birbirinden farklı bölgeler</small></div><div><Mountain/><b>Milli parklar</b><small>Doğanın açık hava müzesi</small></div><div><Route/><b>Road trip</b><small>Amerikan yol kültürü</small></div></section>
    <section className="wrap america-regions"><div className="section-head"><div><span className="eyebrow">BÖLGE BÖLGE AMERİKA</span><h2>Ülkeyi <span>parçalara ayırıp keşfet.</span></h2><p>Her bölgenin ayrı bir havası var. İlgi duyduğun yerden başlayabilirsin.</p></div></div><div className="regions-grid">{regions.map((region,index)=><article className="region-card" key={region.name}><Link to={`/yer/${region.places[0]}`} className="region-card-image"><Photo src={region.image} alt={region.name}/><span>0{index+1}</span></Link><div className="region-card-copy"><h3>{region.name}</h3><p>{region.intro}</p><div>{region.places.map((id)=>{const p=destinations.find((d)=>d.id===id);return <Link key={id} to={`/yer/${id}`}>{p.name}</Link>})}</div></div></article>)}</div></section>
    <section className="america-feature-band"><div className="wrap america-feature-inner"><div><span className="eyebrow light-eyebrow">ŞEHİRLER VE DOĞA</span><h2>Bir tarafta şehir ışıkları,<br/><span>diğer tarafta sonsuz yollar.</span></h2><p>Amerika’nın en güzel tarafı, bir sonraki manzaranın her zaman bambaşka olabilmesi.</p></div><div className="america-feature-stats"><span><b>{cities.length}</b> şehir dosyası</span><span><b>{natureSpots.length}</b> doğa ve rota dosyası</span><span><b>{destinations.length}</b> keşif noktası</span></div></div></section>
    <section className="wrap america-picks"><div className="section-head"><div><span className="eyebrow">İLK KEZ GİDECEKLERE</span><h2>Amerika’ya ilk bakış için <span>5 fikir.</span></h2></div></div><div className="america-picks-grid">{['new-york','los-angeles','grand-canyon','miami','route-66'].map((id,index)=>{const p=destinations.find((d)=>d.id===id);return <PlaceCard key={id} place={p} index={index}/>})}</div></section>
  </div>;
}
