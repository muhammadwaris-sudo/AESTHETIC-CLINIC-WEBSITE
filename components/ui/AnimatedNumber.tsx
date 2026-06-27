"use client";

import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";

export default function AnimatedNumber({
  value,
  suffix = "",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });

  return (
    <span ref={ref} className={className}>
      {inView ? (
        <CountUp end={value} duration={2} suffix={suffix} />
      ) : (
        `0${suffix}`
      )}
    </span>
  );
}
