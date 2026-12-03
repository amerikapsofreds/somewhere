import { useEffect, useState } from 'react';

const KEY = 'somewhere-atlas-journal-v1';
function readJournal() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
  catch { return []; }
}

export function useJournal() {
  const [saved, setSaved] = useState(readJournal);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (error) { console.warn('[AMERICA APP] Gezi defteri tarayıcıya kaydedilemedi:', error); } }, [saved]);
  const isSaved = (id) => saved.some((item) => item.id === id);
  const toggle = (destination) => setSaved((current) => current.some((item) => item.id === destination.id)
    ? current.filter((item) => item.id !== destination.id)
    : [...current, { id: destination.id, savedAt: Date.now() }]);
  const remove = (id) => setSaved((current) => current.filter((item) => item.id !== id));
  return { saved, isSaved, toggle, remove };
}
