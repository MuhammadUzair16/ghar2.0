import { useId, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SECTIONS, SECTION_IDS } from "../data";
import { useScrollSpy } from "../hooks/useScrollSpy";

export function Logo() {
  const id = useId().replace(/:/g, "");
  return (
    <a href="#top" className="logo" aria-label="HostelHub home">
      <svg className="logo__mark" viewBox="0 0 40 40" width="32" height="32" aria-hidden>
        <defs>
          <linearGradient id={`${id}f`} x1="10" y1="16" x2="30" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#064e3b" />
            <stop offset=".5" stopColor="#047857" />
            <stop offset="1" stopColor="#34d399" />
          </linearGradient>
          <linearGradient id={`${id}r`} x1="10" y1="6" x2="30" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#a7f3d0" />
            <stop offset="1" stopColor="#10b981" />
          </linearGradient>
          <clipPath id={`${id}c`}>
            <rect x="6.5" y="0" width="27" height="40" />
          </clipPath>
        </defs>
        {/* Custom folded-ribbon H + roof — free-standing mark, no app-icon box */}
        <path d="M10 16 30 26" stroke={`url(#${id}f)`} strokeWidth="6.5" clipPath={`url(#${id}c)`} />
        <path d="M10 34V16" stroke="#10b981" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M30 34V16" stroke="#10b981" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M10 16 20 7.2 30 16" fill="none" stroke={`url(#${id}r)`} strokeWidth="6.5" strokeLinejoin="miter" strokeLinecap="butt" />
      </svg>
      <span>
        Hostel<b>Hub</b>
      </span>
    </a>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [dark, setDark] = useState(true);
  const active = useScrollSpy(SECTION_IDS);
  const { scrollY, scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    setHidden(y > 480 && y > prev && !open);
    setDark(
      Array.from(document.querySelectorAll(".hero, .sec--dark, .cta")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 32 && r.bottom > 32;
      }),
    );
  });

  return (
    <motion.header
      className={`nav ${solid || open ? "nav--solid" : ""} ${dark && !open ? "nav--dark" : ""}`}
      animate={{ y: hidden ? -90 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.i className="nav__bar" style={{ scaleX: bar }} aria-hidden />
      <div className="wrap nav__in">
        <Logo />
        <nav className={`nav__links ${open ? "open" : ""}`} aria-label="Primary">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={active === s.id ? "on" : ""} onClick={() => setOpen(false)}>
              {active === s.id && <motion.span layoutId="navpill" className="nav__pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span>{s.label}</span>
            </a>
          ))}
        </nav>
        <div className="nav__cta">
          <a href="#join" className="btn btn--ghost btn--sm hide-sm">
            List a property
          </a>
          <a href="#join" className="btn btn--brand btn--sm">
            Get early access
          </a>
          <button className="nav__burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={open ? "x" : "m"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
                {open ? <X size={18} /> : <Menu size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
