import { Fragment, useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, type Variants } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
};

export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Reveals children once when scrolled into view. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={{ ...fadeUp, show: { ...(fadeUp.show as object), transition: { duration: 0.8, ease: EASE, delay } } }}
    >
      {children}
    </motion.div>
  );
}

/** Splits a heading into words that rise in one after another. */
export function SplitWords({ text, className, delay = 0, accent }: { text: string; className?: string; delay?: number; accent?: string }) {
  const words = text.split(" ");
  return (
    <motion.span className={className} initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger(0.06, delay)}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="sw">
            <motion.span
              className={accent && accent.split(" ").includes(w) ? "grad" : undefined}
              variants={{
                hidden: { y: "110%", opacity: 0, rotate: 4 },
                show: { y: "0%", opacity: 1, rotate: 0, transition: { duration: 0.9, ease: EASE } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </motion.span>
  );
}

/** Counts up to `to` when visible. */
export function Counter({ to, from = 0, format = (n: number) => Math.round(n).toLocaleString("en-US"), duration = 1.6 }: {
  to: number; from?: number; format?: (n: number) => string; duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : from);
  useEffect(() => {
    if (!inView) return;
    if (reduce) return setV(to);
    const c = animate(from, to, { duration, ease: EASE, onUpdate: setV });
    return () => c.stop();
  }, [inView, to, from, duration, reduce]);
  return <span ref={ref}>{format(v)}</span>;
}

/** Element drifts toward the cursor while hovered. */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });
  const onMove = (e: MouseEvent<HTMLSpanElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  return (
    <motion.span className="magnetic" style={{ x: sx, y: sy }} onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.span>
  );
}

/** Tracks the cursor inside a card and exposes it as --mx / --my for a spotlight. */
export function spotlight(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}
