import React, { useState, useEffect, useRef } from 'react';

interface ImpactCounterProps {
  endValue: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export const ImpactCounter: React.FC<ImpactCounterProps> = ({
  endValue,
  prefix = '',
  suffix = '',
  duration = 2000
}) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const end = endValue;
          if (start === end) {
            setCount(end);
            return;
          }
          const stepTime = 20;
          const steps = duration / stepTime;
          const increment = (end - start) / steps;

          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, stepTime);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [endValue, duration, hasAnimated]);

  return (
    <span ref={ref} className="font-extrabold tabular-nums tracking-tight">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};
