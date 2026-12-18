import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { BadgeCheck, Check, Footprints, ShieldCheck, Users } from "lucide-react";
import { MARQUEE, STATEMENT } from "../data";
import { Counter, EASE, Reveal, SplitWords, spotlight } from "./motion";

export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">
        {items.map((t, i) => (
          <span key={i}>
            <i />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const start = i / n;
  const opacity = useTransform(p, [start, start + 1.5 / n], [0.14, 1]);
  return (
    <span className="st__w">
      <motion.span style={{ opacity }}>{w}</motion.span>{" "}
    </span>
  );
}

/** Words light up one by one as the paragraph scrolls through the viewport. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = STATEMENT.split(" ");
  return (
    <section className="st">
      <div className="wrap">
        <span className="kicker">Why HostelHub</span>
        <p ref={ref} className="st__p">
          {words.map((w, i) => (
            <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />
          ))}
        </p>
      </div>
    </section>
  );
}

/* ---------------- Feature tiles ---------------- */

function useLoop(len: number, ms: number, run: boolean) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!run || reduce) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % len), ms);
    return () => clearInterval(id);
  }, [len, ms, run, reduce]);
  return i;
}

const FACTORS: [string, number][] = [["Wi-Fi", 92], ["Power backup", 90], ["Security", 96], ["Food", 80]];

function GradeViz({ run }: { run: boolean }) {
  const C = 2 * Math.PI * 52;
  return (
    <div className="gv">
      <svg viewBox="0 0 120 120" className="gv__ring">
        <circle cx="60" cy="60" r="52" className="gv__track" />
        <motion.circle cx="60" cy="60" r="52" className="gv__val" strokeDasharray={C}
          initial={{ strokeDashoffset: C }} animate={run ? { strokeDashoffset: C * 0.12 } : {}} transition={{ duration: 1.6, ease: EASE }} />
      </svg>
      <motion.div className="gv__g" initial={{ scale: 0.5, opacity: 0 }} animate={run ? { scale: 1, opacity: 1 } : {}} transition={{ delay: 0.9, type: "spring", stiffness: 260, damping: 14 }}>
        A
      </motion.div>
      <ul className="gv__bars">
        {FACTORS.map(([t, v], i) => (
          <li key={t}>
            <span>{t}</span>
            <i><motion.b initial={{ width: 0 }} animate={run ? { width: `${v}%` } : {}} transition={{ duration: 1.2, delay: 0.3 + i * 0.12, ease: EASE }} /></i>
          </li>
        ))}
      </ul>
    </div>
  );
}

const CHECKS = ["Owner CNIC matched", "Geo-tagged photos", "Wi-Fi tested · 48 Mbps", "CCTV & guard confirmed"];

function VerifyViz({ run }: { run: boolean }) {
  return (
    <ul className="vv">
      {CHECKS.map((c, i) => (
        <motion.li key={c} initial={{ opacity: 0, x: -12 }} animate={run ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 + i * 0.25, duration: 0.5, ease: EASE }}>
          <motion.span className="vv__t" initial={{ scale: 0 }} animate={run ? { scale: 1 } : {}} transition={{ delay: 0.45 + i * 0.25, type: "spring", stiffness: 400, damping: 15 }}>
            <Check size={11} strokeWidth={3} />
          </motion.span>
          {c}
        </motion.li>
      ))}
    </ul>
  );
}

function CostViz() {
  return (
    <div className="cv">
      <div className="cv__ad">Advertised <s>Rs 15,000</s></div>
      <div className="cv__t"><Counter from={15000} to={24500} format={(n) => "Rs " + Math.round(n).toLocaleString("en-PK")} duration={1.8} /></div>
      <div className="cv__bar">
        {[45, 25, 10, 8, 12].map((w, i) => (
          <motion.i key={i} style={{ flexBasis: `${w}%` }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.12, duration: 0.6, ease: EASE }} />
        ))}
      </div>
      <div className="cv__l"><span>Rent</span><span>Mess</span><span>Bills</span><span>Backup</span><span>Deposit</span></div>
    </div>
  );
}

function BedsViz({ run }: { run: boolean }) {
  const reduce = useReducedMotion();
  const [beds, setBeds] = useState(() => Array.from({ length: 24 }, (_, i) => ([2, 7, 11, 17, 20].includes(i) ? "f" : i === 14 ? "r" : "o")));
  const [flash, setFlash] = useState(-1);
  useEffect(() => {
    if (!run || reduce) return;
    const id = window.setInterval(() => {
      const k = Math.floor(Math.random() * 24);
      setFlash(k);
      setBeds((b) => b.map((s, i) => (i === k && s !== "r" ? (s === "o" ? "f" : "o") : s)));
    }, 1400);
    return () => clearInterval(id);
  }, [run, reduce]);
  const free = beds.filter((b) => b === "f").length;
  return (
    <div className="bv">
      <div className="bv__grid">
        {beds.map((s, i) => (
          <motion.i key={i} className={`bed bed--${s}`} initial={{ scale: 0 }} animate={run ? { scale: flash === i ? [1, 1.35, 1] : 1 } : {}} transition={{ delay: flash === i ? 0 : i * 0.02, duration: 0.4 }} />
        ))}
      </div>
      <div className="bv__n">
        <AnimatePresence mode="popLayout">
          <motion.b key={free} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }}>{free}</motion.b>
        </AnimatePresence>
        <span>beds free right now</span>
      </div>
    </div>
  );
}

function WalkViz({ run }: { run: boolean }) {
  return (
    <div className="wv">
      <svg viewBox="0 0 220 90">
        <path d="M14 70 H90 V26 H200" className="wv__base" />
        <motion.path d="M14 70 H90 V26 H200" className="wv__route" initial={{ pathLength: 0 }} animate={run ? { pathLength: 1 } : {}} transition={{ duration: 1.6, ease: EASE, delay: 0.2 }} />
        <circle cx="14" cy="70" r="6" className="wv__a" />
        <motion.g initial={{ scale: 0 }} animate={run ? { scale: 1 } : {}} transition={{ delay: 1.6, type: "spring", stiffness: 300, damping: 14 }} style={{ transformOrigin: "200px 26px" }}>
          <rect x="186" y="14" width="28" height="24" rx="6" className="wv__g" />
          <text x="200" y="30" textAnchor="middle" className="wv__gt">G2</text>
        </motion.g>
      </svg>
      <div className="wv__t"><b><Counter to={8} /> min</b><span>walk to gate · lit route</span></div>
    </div>
  );
}

function ParentViz({ run }: { run: boolean }) {
  const on = useLoop(2, 2600, run) === 1 || !run;
  return (
    <div className="pv">
      <div className="pv__who">
        <span className="pv__av">A</span>
        <span className="pv__av pv__av--2">M</span>
      </div>
      <div className="pv__row">
        <span>Parent approval</span>
        <button className={`pv__sw ${on ? "on" : ""}`} aria-hidden tabIndex={-1}>
          <motion.i layout transition={{ type: "spring", stiffness: 500, damping: 30 }} />
        </button>
      </div>
      <AnimatePresence mode="wait">
        <motion.span key={String(on)} className={`pv__s ${on ? "ok" : ""}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
          {on ? "Co-approved by parent" : "Waiting for parent"}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function Tile({ className = "", icon, title, text, children, i }: { className?: string; icon: ReactNode; title: string; text: string; children: (run: boolean) => ReactNode; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const run = useInView(ref, { once: true, amount: 0.45 });
  return (
    <motion.article
      ref={ref}
      className={`tile ${className}`}
      onMouseMove={spotlight}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE, delay: (i % 3) * 0.08 }}
    >
      <div className="tile__viz">{children(run)}</div>
      <div className="tile__txt">
        <span className="tile__ico">{icon}</span>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </motion.article>
  );
}

export function Features() {
  return (
    <section className="sec sec--soft" id="features">
      <div className="wrap">
        <header className="sh">
          <Reveal><span className="kicker">Features</span></Reveal>
          <h2><SplitWords text="Everything listings leave out." accent="leave out." /></h2>
          <Reveal delay={0.15}><p>Six things that make choosing a place near NUST simple, honest and safe.</p></Reveal>
        </header>

        <div className="bento">
          <Tile i={0} className="tile--wide" icon={<BadgeCheck size={16} />} title="Hostel Report Card" text="Graded A+ to D by verified residents on ten things that matter.">
            {(run) => <GradeViz run={run} />}
          </Tile>
          <Tile i={1} icon={<ShieldCheck size={16} />} title="Physically verified" text="A real person checks every place before it goes live.">
            {(run) => <VerifyViz run={run} />}
          </Tile>
          <Tile i={2} icon={<span className="rs">Rs</span>} title="True monthly cost" text="Rent plus every hidden charge, as one honest number.">
            {() => <CostViz />}
          </Tile>
          <Tile i={3} className="tile--wide" icon={<span className="dotlive" />} title="Live bed vacancy" text="See exactly which bed is free, updated by owners in one tap.">
            {(run) => <BedsViz run={run} />}
          </Tile>
          <Tile i={4} icon={<Footprints size={16} />} title="Walk-to-gate score" text="Minutes to the nearest NUST gate and how safe the route is at night.">
            {(run) => <WalkViz run={run} />}
          </Tile>
          <Tile i={5} className="tile--wide2" icon={<Users size={16} />} title="Parent mode" text="Parents see safety details and co-approve the booking from anywhere.">
            {(run) => <ParentViz run={run} />}
          </Tile>
        </div>
      </div>
    </section>
  );
}
