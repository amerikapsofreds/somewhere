import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Camera, Check, Clipboard, Coffee, Compass, Lightbulb, Map, Sparkles, Trophy } from 'lucide-react';
import { cityExtras } from '../data/cityExtras';

const TASK_KEY = 'america-city-missions-v1';

function readTasks(cityId) {
  try {
    const all = JSON.parse(localStorage.getItem(TASK_KEY) || '{}');
    return Array.isArray(all[cityId]) ? all[cityId] : [];
  } catch {
    return [];
  }
}

export default function CityPlayground({ place }) {
  const extra = cityExtras[place.id];
  const [done, setDone] = useState(() => readTasks(place.id));
  const [days, setDays] = useState(2);
  const [plan, setPlan] = useState(false);
  const [answer, setAnswer] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const all = JSON.parse(localStorage.getItem(TASK_KEY) || '{}');
      all[place.id] = done;
      localStorage.setItem(TASK_KEY, JSON.stringify(all));
    } catch (error) {
      console.warn('[AMERICA] Görevler kaydedilemedi:', error);
    }
  }, [done, place.id]);

  const itinerary = useMemo(() => {
    const stops = [...(place.highlights || []), ...(extra?.photoSpots || []), ...(extra?.food || [])];
    return Array.from({ length: days }, (_, dayIndex) => ({
      day: dayIndex + 1,
      stops: [0, 1, 2].map((slot) => stops[(dayIndex * 3 + slot) % Math.max(stops.length, 1)]).filter(Boolean),
    }));
  }, [days, extra, place.highlights]);

  if (!extra) return null;

  const completed = done.length;
  const progress = Math.round((completed / extra.missions.length) * 100);
  const toggleTask = (task) => setDone((current) => current.includes(task) ? current.filter((item) => item !== task) : [...current, task]);
  const copyPlan = async () => {
    const text = `${place.name} gezi taslağım\n\n${itinerary.map((day) => `Gün ${day.day}\n${day.stops.map((stop, i) => `${i + 1}. ${stop}`).join('\n')}`).join('\n\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return <section className="city-playground wrap">
    <div className="playground-heading">
      <span className="eyebrow"><Sparkles size={14}/> ŞEHİRDE BİRAZ TAKILALIM</span>
      <h2>Haritaya bakmak güzel.<br/><span>Bir plan yapmak daha güzel.</span></h2>
      <p>{place.name} için küçük keşif oyunları, yerel tatlar ve kendine göre şekillendirebileceğin mini bir rota hazırladık.</p>
    </div>

    <div className="city-fun-grid">
      <motion.article className="fun-panel mission-panel" whileHover={{ y: -4 }} transition={{ duration: .2 }}>
        <div className="fun-panel-top"><span className="fun-icon coral"><Trophy size={19}/></span><span className="fun-label">KEŞİF GÖREVLERİ</span><b>{completed}/{extra.missions.length}</b></div>
        <h3>Mini görevlerini<br/>tamamla!</h3>
        <p>Şehrin ruhunu yakalamak için küçük hedefler. Tamamladıklarını işaretle, ilerlemen burada kalsın.</p>
        <div className="mission-progress"><span style={{ width: `${progress}%` }}/></div>
        <div className="mission-progress-copy"><span>{progress}% tamamlandı</span><span>{completed === extra.missions.length ? 'Şehir kâşifi oldun!' : `${extra.missions.length - completed} görev kaldı`}</span></div>
        <div className="mission-list">{extra.missions.map((task, index) => <label key={task} className={done.includes(task) ? 'mission-done' : ''}><input type="checkbox" checked={done.includes(task)} onChange={() => toggleTask(task)}/><span className="mission-check"><Check size={13}/></span><span>{task}</span></label>)}</div>
        {completed === extra.missions.length && <motion.div className="mission-reward" initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }}><Sparkles size={15}/> {place.name} keşif rozeti açıldı!</motion.div>}
      </motion.article>

      <motion.article className="fun-panel quiz-panel" whileHover={{ y: -4 }} transition={{ duration: .2 }}>
        <div className="fun-panel-top"><span className="fun-icon blue"><Lightbulb size={19}/></span><span className="fun-label">1 DAKİKALIK ŞEHİR TESTİ</span><b>QUIZ</b></div>
        <h3>Acaba bu şehri<br/>ne kadar tanıyorsun?</h3>
        <p className="quiz-question">{extra.quiz.question}</p>
        <div className="quiz-options">{extra.quiz.options.map((option, index) => <button key={option} onClick={() => setAnswer(index)} className={answer === index ? (index === extra.quiz.answer ? 'correct' : 'incorrect') : ''} disabled={answer !== null}>{String.fromCharCode(65 + index)} <span>{option}</span>{answer === index && (index === extra.quiz.answer ? <Check size={16}/> : '×')}</button>)}</div>
        <AnimatePresence>{answer !== null && <motion.div className={`quiz-feedback ${answer === extra.quiz.answer ? 'is-correct' : 'is-wrong'}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><b>{answer === extra.quiz.answer ? 'Bildin, helal! ✨' : 'Bu sefer olmadı!'}</b><span>{extra.quiz.note}</span></motion.div>}</AnimatePresence>
        <button className="quiz-again" onClick={() => setAnswer(null)}>{answer === null ? 'Cevabını seç' : 'Tekrar dene'}</button>
      </motion.article>

      <motion.article className="fun-panel taste-panel" whileHover={{ y: -4 }} transition={{ duration: .2 }}>
        <div className="fun-panel-top"><span className="fun-icon yellow"><Coffee size={19}/></span><span className="fun-label">YEREL LEZZETLER</span><b>YUM!</b></div>
        <h3>Şunu yemeden<br/>dönmek yok.</h3>
        <p>Şehirdeyken tadına bakmak isteyebileceğin birkaç klasik.</p>
        <div className="taste-list">{extra.food.map((food, index) => <div key={food}><span>0{index + 1}</span><b>{food}</b><Sparkles size={14}/></div>)}</div>
        <div className="fun-note"><Lightbulb size={15}/><span>{extra.funFact}</span></div>
      </motion.article>
    </div>

    <div className="city-itinerary">
      <div className="itinerary-copy"><span className="eyebrow"><Map size={14}/> KENDİ ROTANI KUR</span><h3>“Bir günüm olsa…”<br/><span>Nasıl gezerdim?</span></h3><p>Kaç gün ayıracağını seç. Sana başlangıç için minik bir gezi taslağı çıkaralım; sonra istediğin gibi değiştir.</p><div className="day-picker" role="group" aria-label="Gezi günü sayısı">{[1, 2, 3].map((count) => <button key={count} onClick={() => { setDays(count); setPlan(false); }} className={days === count ? 'active' : ''}>{count} {count === 1 ? 'gün' : 'gün'}</button>)}</div><button className="make-plan-button" onClick={() => setPlan(true)}><Compass size={17}/> Bana bir rota çıkar <span>↗</span></button></div>
      <div className="itinerary-result">
        <AnimatePresence mode="wait">
          {!plan ? <motion.div className="itinerary-empty" key="empty" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}><span className="itinerary-doodle">✳</span><b>Bir şehir, bir sürü ihtimal.</b><p>Gün sayını seç ve kendi küçük Amerika planını oluştur.</p></motion.div> : <motion.div className="itinerary-days" key={`plan-${days}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <div className="itinerary-result-head"><b>{place.name} için {days} günlük taslak</b><button onClick={copyPlan}><Clipboard size={14}/>{copied ? 'Kopyalandı' : 'Planı kopyala'}</button></div>
            {itinerary.map((day) => <div className="itinerary-day" key={day.day}><span>GÜN 0{day.day}</span><div>{day.stops.map((stop, index) => <p key={`${day.day}-${index}`}><i>{['09:30', '13:00', '17:30'][index]}</i>{stop}</p>)}</div></div>)}
            <small className="itinerary-disclaimer">Bu, ilham vermek için hazırlanmış esnek bir taslaktır; saat ve ulaşımı gitmeden önce kontrol et.</small>
          </motion.div>}
        </AnimatePresence>
      </div>
    </div>

    <div className="photo-hunt-strip"><div className="photo-hunt-icon"><Camera size={20}/></div><div><b>Fotoğraf avına çık!</b><span>{extra.photoSpots.join('  ·  ')}</span></div><span className="photo-hunt-stamp">{place.name.toUpperCase()} / PHOTO HUNT</span></div>
  </section>;
}
