import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
export default function NotFound() {
  return <div className="not-found page-content"><span>404 / YOL KAYBOLDU</span><Compass size={44}/><h1>Bu sokak <em>haritada yok.</em></h1><p>Aradığın sayfayı bulamadık. Ama keşfedilecek başka çok yer var.</p><Link to="/" className="button button-primary"><ArrowLeft size={16}/> Ana sayfaya dön</Link></div>;
}
