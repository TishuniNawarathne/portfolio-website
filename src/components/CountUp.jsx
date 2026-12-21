import { useEffect, useRef, useState } from "react";

/**
 * CountUp Component
 * Smoothly animates a numeric stat from 0 to its target value using
 * requestAnimationFrame with cubic ease-out timing when scrolled into view.
 *
 * @param {object} props
 * @param {number} props.target - Final numeric value to count up to (e.g. 100).
 * @param {string} [props.suffix=""] - Optional suffix displayed after the number (e.g. "+").
 * @param {number} [props.duration=1200] - Animation duration in milliseconds.
 */
export default function CountUp({ target, suffix = "", duration = 1200 }) {
  const [displayValue, setDisplayValue] = useState(0);
  const elementRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const node = elementRef.current;
    if (!node) return;

    // Respect reduced-motion accessibility preferences
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const frame = requestAnimationFrame(() => setDisplayValue(target));
      return () => cancelAnimationFrame(frame);
    }

    const startCounting = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const startTime = performance.now();

      const step = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Smooth cubic ease-out curve for executive feel
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentCount = Math.round(eased * target);

        setDisplayValue(currentCount);

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startCounting();
          observer.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}
