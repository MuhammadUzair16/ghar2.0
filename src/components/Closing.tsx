import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, BarChart3, BellRing, Check, Plus, Receipt } from "lucide-react";
import { FAQS, SECTIONS } from "../data";
import { Logo } from "./Nav";
import { Counter, EASE, Magnetic, Reveal, SplitWords } from "./motion";

const VIEWS = [30, 38, 34, 48, 46, 60, 70, 88];
const LEADS = [
  ["Hamza R.", "2-seater · visit Sat", "New"],
  ["Usman K.", "Single · token paid", "Paid"],
  ["Saad M.", "2-seater · move-in Mon", "Confirmed"],
];

function Dashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const run = useInView(ref, { once: true, amount: 0.4 });
  const w = 300, h = 90;
  const pts = VIEWS.map((v, i) => [(i / (VIEWS.length - 1)) * w, h - (v / 100) * h]);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const C = 2 * Math.PI * 34;

  return (
    <motion.div ref={ref} className="dash" initial={{ opacity: 0, y: 40, rotateX: 8 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1, ease: EASE }}>
      <div className="dash__top">
        <div><small>Tariq Residency · H-13</small><b>Overview</b></div>
        <span className="pill-ok"><i />Verified</span>
      </div>
      <div className="dash__g">
        <div className="dash__c dash__occ">
          <svg viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="34" className="ring__t" />
            <motion.circle cx="40" cy="40" r="34" className="ring__v" strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={run ? { strokeDashoffset: C * 0.2 } : {}} transition={{ duration: 1.6, ease: EASE }} />
          </svg>
          <div><b>{run ? <Counter to={80} /> : 0}%</b><small>occupancy</small></div>
        </div>
        <div className="dash__c">
          <div className="dash__ch"><small>Listing views</small><span className="up">+159%</span></div>
          <svg viewBox={`0 0 ${w} ${h}`} className="spark" preserveAspectRatio="none">
            <defs>
              <linearGradient id="sg" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#34d399" stopOpacity=".35" />
                <stop offset="1" stopColor="#34d399" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path d={`${d} L${w},${h} L0,${h} Z`} fill="url(#sg)" initial={{ opacity: 0 }} animate={run ? { opacity: 1 } : {}} transition={{ delay: 1, duration: 0.8 }} />
            <motion.path d={d} fill="none" stroke="#34d399" strokeWidth="2" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={run ? { pathLength: 1 } : {}} transition={{ duration: 1.6, ease: EASE, delay: 0.2 }} />
          </svg>
        </div>
      </div>
      <ul className="dash__leads">
        {LEADS.map(([n, t, s], i) => (
          <motion.li key={n} initial={{ opacity: 0, x: 24 }} animate={run ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.8 + i * 0.15, duration: 0.6, ease: EASE }}>
            <span className="av">{n[0]}</span>
            <div><b>{n}</b><small>{t}</small></div>
            <em className={s === "New" ? "new" : "ok"}>{s}</em>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export function Owners() {
  const perks: [ReactNode, string, string][] = [
    [<BellRing size={16} />, "Direct student leads", "Students reach you directly, with visits booked in your calendar."],
    [<Receipt size={16} />, "Rent receipts & agreements", "Digital receipts, reminders and a standard agreement PDF."],
    [<BarChart3 size={16} />, "Occupancy at a glance", "Every bed, every lead, every review in one dashboard."],
  ];
  return (
    <section className="sec sec--dark" id="owners">
      <div className="glow-top" aria-hidden />
      <div className="wrap own">
        <div className="own__copy">
          <Reveal><span className="kicker kicker--dark">For owners</span></Reveal>
          <h2><SplitWords text="Fill empty beds without the middleman." accent="without the middleman." /></h2>
          <ul className="own__list">
            {perks.map(([ic, t, d], i) => (
              <motion.li key={t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.1, duration: 0.7, ease: EASE }}>
                <span className="own__ic">{ic}</span>
                <div><b>{t}</b><p>{d}</p></div>
              </motion.li>
            ))}
          </ul>
          <Reveal delay={0.3}>
            <Magnetic>
              <a href="#join" className="btn btn--brand btn--lg">List your property free <ArrowRight size={16} /></a>
            </Magnetic>
          </Reveal>
        </div>
        <Dashboard />
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec" id="faq">
      <div className="wrap faqw">
        <header className="sh">
          <Reveal><span className="kicker">FAQ</span></Reveal>
          <h2><SplitWords text="Questions, answered." /></h2>
          <Reveal delay={0.1}><p>Still curious? Write to <a href="mailto:hello@hostelhub.pk">hello@hostelhub.pk</a></p></Reveal>
        </header>
        <div className="faq">
          {FAQS.map(([q, a], i) => (
            <Reveal key={q} delay={i * 0.06}>
              <div className={`faq__i ${open === i ? "on" : ""}`}>
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  {q}
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.3, ease: EASE }}><Plus size={18} /></motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                      <p>{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const ROLES = [
  ["student", "Student", "yourname@seecs.edu.pk"],
  ["owner", "Owner", "Phone or email"],
  ["parent", "Parent", "Phone or email"],
] as const;

export function Cta() {
  const [role, setRole] = useState<(typeof ROLES)[number][0]>("student");
  const [val, setVal] = useState("");
  const [done, setDone] = useState(false);
  const ph = ROLES.find((r) => r[0] === role)![2];

  return (
    <section className="cta" id="join">
      <div className="cta__grid" aria-hidden />
      <div className="cta__orb" aria-hidden />
      <div className="wrap cta__in">
        <Reveal><span className="kicker kicker--dark">Early access</span></Reveal>
        <h2><SplitWords text="Your next home near NUST starts here." accent="starts here." /></h2>
        <Reveal delay={0.15}><p>Join the waitlist. We open sector by sector, starting with H-12 and H-13.</p></Reveal>

        <Reveal delay={0.25} className="cta__form">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="ok" className="cta__ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
                <span><Check size={18} strokeWidth={3} /></span>
                You're on the list. We'll be in touch soon.
              </motion.div>
            ) : (
              <motion.form key="f" exit={{ opacity: 0, y: -10 }} onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
                <div className="seg">
                  {ROLES.map(([k, l]) => (
                    <button type="button" key={k} onClick={() => setRole(k)} className={role === k ? "on" : ""}>
                      {role === k && <motion.span layoutId="segpill" className="seg__pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                      <span>{l}</span>
                    </button>
                  ))}
                </div>
                <div className="cta__f">
                  <input required type={role === "student" ? "email" : "text"} value={val} onChange={(e) => setVal(e.target.value)} placeholder={ph} aria-label="Contact" />
                  <button className="btn btn--brand" type="submit">Join waitlist <ArrowRight size={16} /></button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__in">
        <Logo />
        <nav>
          {SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`}>{s.label}</a>)}
        </nav>
        <span>© 2026 HostelHub · H-12, Islamabad</span>
      </div>
    </footer>
  );
}
