import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('[AMERICA APP] React render hatası:', error);
    console.error('[AMERICA APP] Component stack:', info?.componentStack || 'Bulunamadı');
  }

  render() {
    if (!this.state.error) return this.props.children;
    const message = this.state.error?.stack || this.state.error?.message || String(this.state.error);
    return (
      <main style={{ minHeight: '100vh', padding: '48px 22px', background: '#f5f3ee', color: '#152238', fontFamily: 'Arial, Helvetica, sans-serif' }}>
        <section style={{ maxWidth: 760, margin: '8vh auto', background: '#fffefa', border: '1px solid #e5e1d8', borderRadius: 14, padding: 28, boxShadow: '0 18px 55px rgba(21,34,56,.08)' }}>
          <div style={{ color: '#c8323d', fontSize: 12, fontWeight: 800, letterSpacing: '.16em' }}>AMERICA / UYGULAMA HATASI</div>
          <h1 style={{ fontSize: 'clamp(28px,5vw,42px)', margin: '14px 0 10px' }}>Sayfa açılırken bir sorun oluştu.</h1>
          <p style={{ color: '#647084', lineHeight: 1.7 }}>Bu ekran, hatayı beyaz sayfa yerine görünür kılmak için eklendi. Aşağıdaki hata metnini kopyalayıp paylaşabilirsin.</p>
          <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', maxHeight: 300, overflow: 'auto', background: '#17263c', color: '#fff', borderRadius: 9, padding: 16, fontSize: 12, lineHeight: 1.55 }}>{message}</pre>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
            <button onClick={() => window.location.reload()} style={{ border: 0, borderRadius: 7, background: '#c8323d', color: '#fff', padding: '12px 17px', fontWeight: 800, cursor: 'pointer' }}>Sayfayı yenile</button>
            <button onClick={() => { try { localStorage.clear(); } catch {} window.location.reload(); }} style={{ border: '1px solid #d8d2c8', borderRadius: 7, background: 'transparent', color: '#152238', padding: '12px 17px', fontWeight: 800, cursor: 'pointer' }}>Yerel kayıtları temizle ve yenile</button>
          </div>
        </section>
      </main>
    );
  }
}
