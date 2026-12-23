'use client';

import { motion, MotionConfig, useReducedMotion, useSpring } from 'motion/react';
import { Children, type ComponentProps, type PointerEvent, type ReactNode } from 'react';
import { Link } from './lang';

const SNAP = { type: 'spring', stiffness: 420, damping: 26 } as const;
const SOFT = { type: 'spring', stiffness: 120, damping: 18 } as const;
const MotionLink = motion.create(Link);

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type PillProps = { ghost?: boolean; className?: string };
const pillClass = ({ ghost, className = '' }: PillProps) =>
  `pill ${ghost ? 'ghost' : ''} ${className}`;
const pillMotion = { whileHover: { scale: 1.04 }, whileTap: { scale: 0.95 }, transition: SNAP };

export function PillLink({
  ghost,
  className,
  ...props
}: PillProps & { href: string; children: ReactNode }) {
  return <MotionLink className={pillClass({ ghost, className })} {...pillMotion} {...props} />;
}

export function PillButton({
  ghost,
  className,
  ...props
}: PillProps & ComponentProps<typeof motion.button>) {
  return (
    <motion.button
      className={pillClass({ ghost, className })}
      {...pillMotion}
      whileHover={props.disabled ? undefined : pillMotion.whileHover}
      {...props}
    />
  );
}

/** Children stand up one after another when they scroll into view. */
export function Reveal({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <motion.div
      className={`reveal ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
      variants={{ shown: { transition: { staggerChildren: 0.08 } } }}
    >
      {Children.map(children, (child) => (
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 46, rotateX: -38, transformPerspective: 900 },
            shown: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 900, transition: SOFT },
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}

/** Leans its content toward the pointer. */
export function Lean({
  max,
  className,
  inner,
  after,
  children,
}: {
  max: number;
  className: string;
  inner?: string;
  after?: ReactNode;
  children: ReactNode;
}) {
  const still = useReducedMotion();
  const spring = { stiffness: 170, damping: 18 };
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (still || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
    rotateX.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * max);
  }
  function onPointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }
  return (
    <div className={className} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <motion.div className={inner} style={{ rotateX, rotateY, transformPerspective: 900 }}>
        {children}
      </motion.div>
      {after}
    </div>
  );
}
