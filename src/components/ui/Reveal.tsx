"use client";

import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";

/**
 * Scroll reveals for the marketing surfaces.
 *
 * All three shapes share one observer and fire once — re-animating on every
 * scroll-by is an interface fighting its reader. The motion itself is CSS
 * (see globals.css), so it runs off the main thread and stays smooth while
 * the page is still loading images.
 */
function useInView<T extends HTMLElement>(rootMargin = "0px 0px -12% 0px") {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, visible };
}

/** Soft rise. For blocks of copy and grouped cards. */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref}
      data-visible={visible}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/**
 * Clip-path wipe. For imagery — the frame reads as being uncovered rather
 * than faded up, which is the difference between "a photo loaded" and "a
 * photo was placed".
 */
export function RevealClip({
  children,
  delay = 0,
  duration,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const { ref, visible } = useInView<HTMLDivElement>("0px 0px -8% 0px");

  /**
   * The clip lives on an inner layer, never on the observed element.
   *
   * IntersectionObserver accounts for a target's own `clip-path` when it
   * computes the intersection rect, so an element that starts at
   * `inset(0 0 100% 0)` reports itself as not intersecting — and can never
   * trigger the reveal that would uncover it. Observing the unclipped wrapper
   * breaks the deadlock.
   */
  return (
    <div ref={ref} className={className}>
      <div
        data-visible={visible}
        className="reveal-clip absolute inset-0"
        style={{
          transitionDelay: `${delay}ms`,
          ...(duration ? { transitionDuration: `${duration}ms` } : {}),
        }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Display type rising out of its own mask, one line at a time.
 *
 * The travel is vertical, so it mirrors for free in Arabic. Each line is its
 * own overflow-hidden block; the stagger between them is short (70ms) because
 * long stagger reads as the page being slow rather than considered.
 */
export function MaskedLines({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  stagger = 70,
  as: Tag = "span",
}: {
  lines: { text: string; className?: string }[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  as?: ElementType;
}) {
  const { ref, visible } = useInView<HTMLElement>("0px");

  return (
    <Tag ref={ref} data-visible={visible} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`mask-line ${lineClassName}`}>
          <span
            className={line.className}
            style={{ transitionDelay: `${delay + i * stagger}ms` }}
          >
            {line.text}
          </span>
        </span>
      ))}
    </Tag>
  );
}
