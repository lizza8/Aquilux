"use client";

import { motion } from "framer-motion";

type TelemetryHUDProps = {
  altitude: number;
  speed: number;
  status: string;
};

export function TelemetryHUD({ altitude, speed, status }: TelemetryHUDProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass-panel rounded-2xl px-5 py-4 text-sm text-white/80"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/50">
        <span>Telemetry</span>
        <span>{status}</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4 text-white">
        <div>
          <div className="text-2xl font-semibold">{altitude.toLocaleString()}m</div>
          <div className="text-xs uppercase tracking-[0.2em] text-white/60">Altitude</div>
        </div>
        <div>
          <div className="text-2xl font-semibold">{speed.toLocaleString()}km/h</div>
          <div className="text-xs uppercase tracking-[0.2em] text-white/60">Velocity</div>
        </div>
      </div>
    </motion.div>
  );
}
