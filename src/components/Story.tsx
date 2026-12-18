import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { BadgeCheck, CalendarCheck, Lock, MapPin, MessageCircle, Search, Wifi, Zap } from "lucide-react";
import { STEPS } from "../data";
import { EASE, Reveal, SplitWords } from "./motion";

const screenAnim = {
  initial: { opacity: 0, y: 24, scale: 0.97, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, y: -24, scale: 0.97, filter: "blur(8px)" },
  transition: { duration: 0.5, ease: EASE },
};

const item = (i: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.15 + i * 0.08, duration: 0.45, ease: EASE },
});

function ScreenSearch() {
  return (
    <motion.div className="scr" {...screenAnim}>
      <div className="scr__search"><Search size={13} /> girls hostel, H-13, under 25k</div>
      {[["Al-Noor Girls Hostel", "A", "24,500", "H-13 · 8 min"], ["Scholars Flat Share", "A+", "17,200", "G-13 · 12 min"], ["Margalla Residency", "B", "19,800", "H-12 · 6 min"]].map(([n, g, c, w], i) => (
        <motion.div key={n} className="scr__item" {...item(i)}>
          <span className={`grade sm g-${g.replace("+", "p")}`}>{g}</span>
          <div><b>{n}</b><small><MapPin size={10} /> {w}</small></div>
          <em>Rs {c}</em>
        </motion.div>
      ))}
    </motion.div>
  );
}

function ScreenCompare() {
  const rows: [string, string, string][] = [["Grade", "A", "A+"], ["Wi-Fi", "48 Mbps", "65 Mbps"], ["Backup", "Solar", "Solar + UPS"], ["True cost", "24,500", "17,200"]];
  return (
    <motion.div className="scr" {...screenAnim}>
      <div className="scr__h">Compare</div>
      <div className="scr__cmp">
        <span />
        <b>Al-Noor</b>
        <b>Scholars</b>
        {rows.map(([k, a, b], i) => (
          <motion.div key={k} className="scr__cmpr" {...item(i)}>
            <span>{k}</span><em>{a}</em><em className="win">{b}</em>
          </motion.div>
        ))}
      </div>
      <motion.div className="scr__note" {...item(5)}><Wifi size={12} /><Zap size={12} /> measured by our field team</motion.div>
    </motion.div>
  );
}

function ScreenVisit() {
  return (
    <motion.div className="scr" {...screenAnim}>
      <div className="scr__h">Al-Noor Girls Hostel</div>
      <motion.div className="bubble" {...item(0)}>Is a 2-seater free from January?</motion.div>
      <motion.div className="bubble bubble--r" {...item(1)}>Yes, bed 2 in room 102. Want to visit?</motion.div>
      <motion.div className="scr__visit" {...item(2)}>
        <CalendarCheck size={18} />
        <div><b>Visit booked</b><small>Sat, 16:00 · reminder set</small></div>
      </motion.div>
      <motion.div className="scr__note" {...item(3)}><MessageCircle size={12} /> your number stays private</motion.div>
    </motion.div>
  );
}

function ScreenMoveIn() {
  return (
    <motion.div className="scr scr--center" {...screenAnim}>
      <motion.div className="done" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 14 }}>
        <BadgeCheck size={34} />
      </motion.div>
      <motion.b className="done__t" {...item(1)}>Bed reserved</motion.b>
      <motion.small {...item(2)}>Room 102 · Bed 2 · Al-Noor</motion.small>
      <motion.div className="scr__token" {...item(3)}>
        <Lock size={14} />
        <div><b>Rs 5,000 token</b><small>held by HostelHub until move-in</small></div>
      </motion.div>
    </motion.div>
  );
}

const SCREENS = [ScreenSearch, ScreenCompare, ScreenVisit, ScreenMoveIn];

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useMotionValueEvent(scrollYProgress, "change", (p) => setStep(Math.min(STEPS.length - 1, Math.max(0, Math.floor(p * STEPS.length)))));
  const Screen = SCREENS[step];

  return (
    <section className="sec" id="how">
      <div className="wrap">
        <header className="sh sh--center">
          <Reveal><span className="kicker">How it works</span></Reveal>
          <h2><SplitWords text="From search to move-in, in four steps." accent="four steps." /></h2>
        </header>

        <div className="story" ref={ref}>
          <div className="story__steps">
            <div className="story__line"><motion.i style={{ scaleY: line }} /></div>
            {STEPS.map((s, i) => (
              <motion.div key={s.k} className={`story__step ${i === step ? "on" : ""}`} animate={{ opacity: i === step ? 1 : 0.35 }} transition={{ duration: 0.4 }}>
                <span className="story__n">{String(i + 1).padStart(2, "0")} · {s.k}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </motion.div>
            ))}
          </div>

          <div className="story__sticky">
            <div className="phone">
              <div className="phone__notch" />
              <div className="phone__bar">
                <span>9:41</span>
                <div className="phone__dots">
                  {STEPS.map((_, i) => <i key={i} className={i === step ? "on" : ""} />)}
                </div>
              </div>
              <div className="phone__screen">
                <AnimatePresence mode="wait">
                  <Screen key={step} />
                </AnimatePresence>
              </div>
            </div>
            <div className="phone__glow" />
          </div>
        </div>
      </div>
    </section>
  );
}
