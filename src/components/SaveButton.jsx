import { Bookmark } from 'lucide-react';
import { useJournal } from '../hooks/useJournal';

export default function SaveButton({ destination, compact = false }) {
  const { isSaved, toggle } = useJournal();
  const active = isSaved(destination.id);
  return <button className={`save-button ${active ? 'saved' : ''} ${compact ? 'compact' : ''}`} onClick={(event) => { event.preventDefault(); event.stopPropagation(); toggle(destination); }} aria-label={active ? 'Gezi defterinden çıkar' : 'Gezi defterime ekle'}>
    <Bookmark size={16} fill={active ? 'currentColor' : 'none'} />{compact ? null : active ? 'Kaydedildi' : 'Gezi defterime ekle'}
  </button>;
}
