import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Bookmark, ChevronDown } from 'lucide-react';
import FlagLogo from './FlagLogo';

const links = [
  { to: '/kesfet', label: 'Tüm keşifler' },
  { to: '/sehirler', label: 'Şehirler' },
  { to: '/dogal-guzellikler', label: 'Doğa & rotalar' },
  { to: '/amerika', label: 'Amerika rehberi' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="header-inner">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <FlagLogo />
        <span className="brand-wordmark"><strong>AMERICA</strong><small>GİTMEDEN ÖNCE KEŞFET</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="Ana menü">
        {links.map(({ to, label }) => <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{label}</NavLink>)}
      </nav>
      <div className="header-actions">
        <Link to="/gezi-defterim" className="header-saved"><Bookmark size={16}/><span>Kaydettiklerim</span></Link>
        <Link to="/kesfet" className="header-cta">Keşfe başla <span>↗</span></Link>
      </div>
      <button className="mobile-menu-button" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>
      {open && <motion.div className="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
        {links.map(({ to, label }) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}>{label}<span>↗</span></NavLink>)}
        <Link to="/gezi-defterim" onClick={() => setOpen(false)} className="mobile-nav-link">Gezi defterim <Bookmark size={16}/></Link>
        <p>50 eyalet. Sayısız hikâye. Bir sürü yol.</p>
      </motion.div>}
    </AnimatePresence>
  </header>;
}
