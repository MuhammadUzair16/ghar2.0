import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, BadgeCheck, MapPin, Search, Sparkles, Wifi } from "lucide-react";
import { LISTINGS, rs } from "../data";
import { Counter, EASE, Magnetic, SplitWords } from "./motion";

const QUERIES = [
  "20k tak girls hostel, achi WiFi, gate se 10 minute",
  "2-seater flat G-13, solar backup",
  "boys hostel H-12 with mess under 18k",
];

function TypeLine() {
  const reduce = useReducedMotion();
  const [q, setQ] = useState(0);
  const [n, setN] = useState(reduce ? QUERIES[0].length : 0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (reduce) return;
    const full = QUERIES[q];
    let t: number;
    if (!del && n < full.length) t = window.setTimeout(() => setN(n + 1), 38);
    else if (!del) t = window.setTimeout(() => setDel(true), 2200);
    else if (n > 0) t = window.setTimeout(() => setN(n - 1), 16);
    else {
      setDel(false);
      setQ((q + 1) % QUERIES.length);
      return;
    }
    return () => clearTimeout(t);
  }, [n, del, q, reduce]);
  return (
    <p className="ask">
      <Sparkles size={14} />
      <span>{QUERIES[q].slice(0, n)}</span>
      <i className="caret" />
    </p>
  );
}

const STREETS_H = [64, 128, 200, 264, 336];
const STREETS_V = [60, 140, 230, 310, 400];

function HeroMap({ active }: { active: number }) {
  const l = LISTINGS[active];
  return (
    <svg className="hmap" viewBox="0 0 460 380" aria-hidden>
      <defs>
        <radialGradient id="campus" cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor="#10b981" stopOpacity=".35" />
          <stop offset="1" stopColor="#10b981" stopOpacity="0" />
        </radialGradient>
      </defs>
      {STREETS_H.map((y, i) => (
        <motion.line key={`h${i}`} x1="0" x2="460" y1={y} y2={y} className="hmap__st"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.3 + i * 0.08, ease: EASE }} />
      ))}
      {STREETS_V.map((x, i) => (
        <motion.line key={`v${i}`} y1="0" y2="380" x1={x} x2={x} className="hmap__st"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.5 + i * 0.08, ease: EASE }} />
      ))}
      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, duration: 0.8, ease: EASE }} style={{ transformOrigin: "265px 115px" }}>
        <circle cx="265" cy="115" r="110" fill="url(#campus)" />
        <rect x="200" y="70" width="130" height="90" rx="10" className="hmap__campus" />
        <text x="265" y="120" textAnchor="middle" className="hmap__lbl">NUST H-12</text>
      </motion.g>
      {[["G1", 260, 164], ["G2", 300, 128], ["G3", 230, 160]].map(([t, x, y], i) => (
        <motion.g key={t as string} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 + i * 0.1 }}>
          <circle cx={x as number} cy={y as number} r="4" fill="#0b1220" stroke="#34d399" strokeWidth="1.5" />
        </motion.g>
      ))}
      {["H-13", "G-13", "H-12", "G-11"].map((t, i) => (
        <text key={t} x={[390, 40, 300, 40][i]} y={[40, 360, 360, 40][i]} className="hmap__sec">{t}</text>
      ))}

      <AnimatePresence mode="wait">
        <motion.g key={l.id}>
          <motion.path d={l.route} className="hmap__route" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.25 }} />
          <circle r="4" fill="#34d399">
            <animateMotion dur="2.4s" repeatCount="indefinite" path={l.route} begin="1.3s" />
          </circle>
        </motion.g>
      </AnimatePresence>

      {LISTINGS.map((p, i) => {
        const on = i === active;
        return (
          <motion.g key={p.id} initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 1.3 + i * 0.15 }}>
            <g transform={`translate(${p.pin.x},${p.pin.y})`}>
              {on && <circle r="16" className="hmap__ping" />}
              <motion.g animate={{ scale: on ? 1.15 : 1 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
                <rect x="-26" y="-34" width="52" height="22" rx="11" className={on ? "hmap__pin on" : "hmap__pin"} />
                <text y="-19" textAnchor="middle" className="hmap__pt">{(p.cost / 1000).toFixed(1)}k</text>
                <circle r="3.5" className={on ? "hmap__dot on" : "hmap__dot"} />
              </motion.g>
            </g>
          </motion.g>
        );
      })}
    </svg>
  );
}

function HeroVisual() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const l = LISTINGS[active];
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const fx = useSpring(useTransform(mx, [-0.5, 0.5], [-18, 18]), { stiffness: 120, damping: 18 });
  const fy = useSpring(useTransform(my, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 18 });
  const ax = useTransform(fx, (v) => -v * 0.8);
  const ay = useTransform(fy, (v) => -v * 0.8);
  const bx = useTransform(fx, (v) => v * 1.2);
  const by = useTransform(fy, (v) => v * 1.2);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % LISTINGS.length), 4200);
    return () => clearInterval(id);
  }, [reduce]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <motion.div
      className="hv"
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
    >
      <motion.div className="hv__stage" style={{ rotateX: rx, rotateY: ry }}>
        <div className="hv__map">
          <div className="hv__bar">
            <span className="dots"><i /><i /><i /></span>
            <span className="hv__url"><Search size={12} /> hostelhub.pk/search?sector=h-13</span>
            <span className="live"><i />Live</span>
          </div>
          <HeroMap active={active} />
        </div>

        <motion.div className="hv__card" style={{ x: fx, y: fy }}>
          <AnimatePresence mode="wait">
            <motion.div key={l.id} initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(6px)" }} transition={{ duration: 0.45, ease: EASE }}>
              <div className="hv__img">
                <img src={l.img} alt="" />
                <span className={`grade g-${l.grade.replace("+", "p")}`}>{l.grade}</span>
              </div>
              <div className="hv__body">
                <div className="hv__name">{l.name} <BadgeCheck size={15} className="vf" /></div>
                <div className="hv__meta"><MapPin size={12} /> {l.sector} · {l.walk}</div>
                <div className="hv__row">
                  <div>
                    <b>{rs(l.cost)}</b>
                    <small>true cost / month</small>
                  </div>
                  <span className="hv__free"><i />{l.free} {l.free === 1 ? "bed" : "beds"} free</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.div className="hv__chip hv__chip--a" style={{ x: ax, y: ay }}
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6, type: "spring", stiffness: 200, damping: 16 }}>
          <span className="ico ico--ok"><BadgeCheck size={14} /></span>
          <div><b>Field verified</b><small>12 Oct 2026</small></div>
        </motion.div>
        <motion.div className="hv__chip hv__chip--b" style={{ x: bx, y: by }}
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.8, type: "spring", stiffness: 200, damping: 16 }}>
          <span className="ico"><Wifi size={14} /></span>
          <div><b>{l.wifi} Mbps</b><small>tested on site</small></div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const sx = useMotionValue(-999);
  const sy = useMotionValue(-999);
  const glow = useMotionTemplate`radial-gradient(260px circle at ${sx}px ${sy}px, #000, transparent 70%)`;

  return (
    <section
      id="top"
      ref={ref}
      className="hero"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        sx.set(e.clientX - r.left);
        sy.set(e.clientY - r.top);
      }}
    >
      <div className="hero__grid-bg" aria-hidden />
      <motion.div className="hero__spot" style={{ maskImage: glow, WebkitMaskImage: glow }} aria-hidden />

      <div className="wrap hero__in">
        <div className="hero__copy">
          <motion.a href="#join" className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <span className="pulse" /> Now onboarding hostels around NUST H-12 <ArrowRight size={13} />
          </motion.a>
          <h1>
            <SplitWords text="Find your nest" delay={0.1} />
            <br />
            <SplitWords text="near NUST." delay={0.3} accent="near NUST." />
          </h1>
          <motion.p className="hero__lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}>
            Verified hostels and flats around H-12, rated by real students. See the true monthly cost before you call anyone.
          </motion.p>

          <motion.form
            className="sbar"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.85 }}
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById("join")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <label>
              <span>Area</span>
              <select defaultValue="H-13">
                <option>H-12</option><option>H-13</option><option>G-13 / G-14</option><option>G-11 / G-12</option>
              </select>
            </label>
            <label>
              <span>Budget</span>
              <select defaultValue="15">
                <option value="10">Under Rs 15k</option><option value="15">Rs 15k – 25k</option><option value="25">Rs 25k+</option>
              </select>
            </label>
            <label>
              <span>For</span>
              <select defaultValue="Girls"><option>Girls</option><option>Boys</option></select>
            </label>
            <Magnetic>
              <button type="submit" className="btn btn--brand sbar__go" aria-label="Search">
                <Search size={18} />
              </button>
            </Magnetic>
          </motion.form>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
            <TypeLine />
          </motion.div>

          <motion.dl className="hero__stats" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 1.2 } } }}>
            {[
              [5, "sectors at launch"],
              [10, "factor Report Card"],
              [100, "% listings verified"],
            ].map(([n, t]) => (
              <motion.div key={t as string} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
                <dt><Counter to={n as number} /></dt>
                <dd>{t}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
