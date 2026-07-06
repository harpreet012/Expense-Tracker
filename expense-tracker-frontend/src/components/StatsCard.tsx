import { Card } from "@/components/ui/card";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

interface StatsCardProps {
  title: string;
  value: string;
  icon: ReactNode;
}

/**
 * Extracts a leading numeric portion (with optional $ and decimals) from the
 * value string so it can be animated, while preserving prefix/suffix text
 * exactly as passed in (e.g. "$1234.50" -> prefix "$", number 1234.50, suffix "").
 */
function parseValue(value: string) {
  const match = value.match(/^([^\d-]*)(-?[\d,]+(?:\.\d+)?)(.*)$/);

  if (!match) return { prefix: "", number: null, suffix: value };

  const [, prefix, numStr, suffix] = match;
  const number = parseFloat(numStr.replace(/,/g, ""));

  return { prefix, number: Number.isNaN(number) ? null : number, suffix };
}

export default function StatsCard({ title, value, icon }: StatsCardProps) {
  const { prefix, number, suffix } = parseValue(value);
  const hasDecimals = /\.\d/.test(value);

  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState(number === null ? value : "0");
  const startedRef = useRef(false);

  useEffect(() => {
    if (number === null) {
      setDisplay(value);
      return;
    }

    if (startedRef.current) return;
    startedRef.current = true;

    const controls = animate(motionValue, number, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplay(
          hasDecimals ? latest.toFixed(2) : Math.round(latest).toLocaleString(),
        );
      },
    });

    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [number]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{
        opacity: 1,
        y: [0, -6, 0],
      }}
      transition={{
        opacity: { duration: 0.5 },
        y: {
          repeat: Infinity,
          duration: 4,
          ease: "easeInOut",
        },
      }}
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      className="group"
    >
      <Card className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-2xl shadow-xl transition-all duration-300 group-hover:border-cyan-400/30 group-hover:shadow-[0_20px_50px_-16px_rgba(34,211,238,0.35)]">
        {/* Glow */}
        <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-500/20 blur-3xl transition-all duration-500 group-hover:scale-150 group-hover:bg-fuchsia-500/20" />

        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-white/60">
              {title}
            </p>

            <h2 className="mt-3 text-4xl font-bold text-white tabular-nums">
              {prefix}
              {display}
              {suffix}
            </h2>
          </div>

          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            className="rounded-2xl bg-gradient-to-br from-blue-500/30 to-cyan-400/30 p-5 backdrop-blur-xl transition-colors duration-300 group-hover:from-cyan-400/40 group-hover:to-fuchsia-400/30"
          >
            {icon}
          </motion.div>
        </div>
      </Card>
    </motion.div>
  );
}