import { Link } from 'react-router-dom';
import { ArrowUpRight, Bookmark } from 'lucide-react';
import { motion } from 'motion/react';
import Photo from './Photo';
import SaveButton from './SaveButton';

export default function PlaceCard({ place, index = 0, variant = 'standard' }) {
  return <motion.article className={`place-card place-card-${variant}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .45, delay: Math.min(index * .045, .22) }}>
    <Link to={`/yer/${place.id}`} className="place-card-link">
      <div className="place-card-photo"><Photo src={place.image} alt={`${place.name} manzarası`} /><span className="place-card-tag">{place.tag}</span><span className="place-card-open"><ArrowUpRight size={20}/></span></div>
      <div className="place-card-copy"><div className="place-card-meta"><span>{place.state}</span><span>{place.region}</span></div><h3>{place.name}</h3><p>{place.subtitle}</p></div>
    </Link>
    <div className="place-card-save"><SaveButton destination={place} compact /></div>
  </motion.article>;
}
