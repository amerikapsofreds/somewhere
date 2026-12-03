import { Link } from 'react-router-dom';
import FlagLogo from './FlagLogo';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-main wrap">
      <div className="footer-brand-block">
        <Link to="/" className="brand footer-brand"><FlagLogo /><span className="brand-wordmark"><strong>AMERICA</strong><small>GİTMEDEN ÖNCE KEŞFET</small></span></Link>
        <p>Amerika’ya henüz gidemeyenler için, biraz daha yakından bakma fırsatı.</p>
        <span className="footer-sticker">MADE FOR THE DREAMERS <span>✦</span></span>
      </div>
      <div className="footer-column"><b>KEŞFET</b><Link to="/kesfet">Tüm keşifler</Link><Link to="/sehirler">Amerikan şehirleri</Link><Link to="/dogal-guzellikler">Doğa ve rotalar</Link><Link to="/amerika">Amerika rehberi</Link></div>
      <div className="footer-column"><b>PROJE</b><Link to="/hikayemiz">Hikâyemiz</Link><Link to="/gezi-defterim">Gezi defterim</Link><a href="https://www.pexels.com/search/videos/usa%20travel/" target="_blank" rel="noreferrer">Video arşivi <ArrowUpRight size={13}/></a></div>
      <div className="footer-side-note"><span>USA / 001</span><p>Uzak dediğin yer,<br/>bir fotoğraf kadar<br/>yakın olabilir.</p></div>
    </div>
    <div className="footer-bottom wrap"><span>© {new Date().getFullYear()} America — Keşif hiç bitmesin.</span><span className="made-by">MADE BY <b>REALEXANTOS</b></span><span className="footer-bottom-right">TÜRKİYE’DEN, AMERİKA’YA BİR SELAM.</span></div>
  </footer>;
}
