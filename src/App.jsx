import { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Browse from './pages/Browse';
import DestinationDetail from './pages/DestinationDetail';
import Journal from './pages/Journal';
import Story from './pages/Story';
import America from './pages/America';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [pathname]);
  return null;
}

function PageFrame({ children }) {
  return <motion.main className="page-frame" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .28, ease: 'easeOut' }}>{children}</motion.main>;
}

export default function App() {
  const location = useLocation();
  return <div className="app-shell">
    <ScrollToTop />
    <Header />
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageFrame><Home /></PageFrame>} />
        <Route path="/kesfet" element={<PageFrame><Browse mode="all" /></PageFrame>} />
        <Route path="/sehirler" element={<PageFrame><Browse mode="city" /></PageFrame>} />
        <Route path="/dogal-guzellikler" element={<PageFrame><Browse mode="nature" /></PageFrame>} />
        <Route path="/amerika" element={<PageFrame><America /></PageFrame>} />
        <Route path="/yer/:destinationId" element={<PageFrame><DestinationDetail /></PageFrame>} />
        <Route path="/gezi-defterim" element={<PageFrame><Journal /></PageFrame>} />
        <Route path="/hikayemiz" element={<PageFrame><Story /></PageFrame>} />
        <Route path="/ulkeler" element={<Navigate to="/amerika" replace />} />
        <Route path="/ulkeler/usa" element={<Navigate to="/amerika" replace />} />
        <Route path="/kesfet/3d" element={<Navigate to="/kesfet" replace />} />
        <Route path="*" element={<PageFrame><NotFound /></PageFrame>} />
      </Routes>
    </AnimatePresence>
    <Footer />
  </div>;
}
