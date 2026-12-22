import { useRef, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
function resample(src: number[], n: number) {
  if (!src.length) return Array(n).fill(0);
  return Array.from({ length: n }, (_, i) => {
    const a = Math.floor((i * src.length) / n);
    const b = Math.max(a + 1, Math.floor(((i + 1) * src.length) / n));
    let m = 0;
    for (let k = a; k < b && k < src.length; k++) m = Math.max(m, src[k]);
    return m;
  });
}

const fmt = (ms: number) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/* ── play into pause, drawn ─────────────────────────────────
   The same two quadrilaterals, wound the same way: the pause's
   bars, and the play triangle split down its own axis. */
const PLAY = [
  [7, 4, 13, 7.6, 13, 16.4, 7, 20],
  [13, 7.6, 19, 12, 19, 12, 13, 16.4],
];
const PAUSE = [
  [7, 5, 10.5, 5, 10.5, 19, 7, 19],
  [13.5, 5, 17, 5, 17, 19, 13.5, 19],
];

function PlayMark({ on }: { on: boolean }) {
  const [t, setT] = useState(on ? 1 : 0);
  const now = useRef(t);
  now.current = t;
  useEffect(() => {
    const from = now.current;
    const to = on ? 1 : 0;
    const t0 = performance.now();
    let raf = 0;
    const step = (ts: number) => {
      const u = Math.min(1, (ts - t0) / 220);
      setT(from + (to - from) * (1 - Math.pow(1 - u, 4)));
      if (u < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [on]);
  const d = PLAY.map((q, k) => {
    const p = q.map((v, i) => (v + (PAUSE[k][i] - v) * t).toFixed(2));
    return `M${p[0]} ${p[1]}L${p[2]} ${p[3]}L${p[4]} ${p[5]}L${p[6]} ${p[7]}Z`;
  }).join("");
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={d}
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* the capsule filled, the stand drawn: solid like the play
   mark it becomes a clip beside, rather than lucide's outline */
function Roll({ text, up }: { text: string; up: boolean }) {
  const chars = text.split("");
  /* places counted from the right, so a new leading digit does not
     shift the keys of the ones already there */
  return (
    <span className="ctx-roll" aria-hidden="true">
      {chars.map((c, i) => {
        const place = chars.length - 1 - i;
        if (!/[0-9]/.test(c))
          return (
            <span key={`s${place}`} className="ctx-sym">
              {c}
            </span>
          );
        return (
          <span key={`p${place}`} className="ctx-wheel">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={c}
                className="ctx-digit"
                initial={{
                  y: up ? "0.18em" : "-0.18em",
                  opacity: 0,
                  filter: "blur(2px)",
                }}
                animate={{ y: "0em", opacity: 1, filter: "blur(0px)" }}
                exit={{
                  opacity: 0,
                  filter: "blur(2px)",
                  transition: { duration: 0.16 },
                }}
                transition={{
                  duration: 0.5,
                  ease: [0.34, 1.45, 0.64, 1],
                  delay: i * 0.07,
                }}
              >
                {c}
              </motion.span>
            </AnimatePresence>
          </span>
        );
      })}
    </span>
  );
}

export function VoiceNote({ url, blob }: { url: string; blob: Blob }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, play] = useState(false),
    [bars, levels] = useState<number[]>([]),
    [p, set] = useState(0),
    [duration, time] = useState(0);
  useEffect(() => {
    let active = true;
    blob.arrayBuffer().then((data) => {
      const raw = new Int16Array(
          data,
          44,
          Math.floor((data.byteLength - 44) / 2),
        ),
        peaks = [];
      for (let j = 0; j < raw.length; j += 48)
        peaks.push(Math.abs(raw[j]) / 32768);
      if (active) levels(resample(peaks, 48));
    });
    return () => {
      active = false;
    };
  }, [blob]);
  return (
    <div className="voice">
      <audio
        src={url}
        ref={audio}
        onLoadedMetadata={(e) => time(e.currentTarget.duration)}
        onPlay={() => play(true)}
        onPause={() => play(false)}
        onTimeUpdate={(e) =>
          set(e.currentTarget.currentTime / (e.currentTarget.duration || 1))
        }
      />
      <button
        aria-label={playing ? "Pause" : "Play"}
        onClick={() =>
          playing ? audio.current?.pause() : audio.current?.play()
        }
      >
        <PlayMark on={playing} />
      </button>
      <div className="wave">
        {bars.map((v, i) => (
          <i
            key={i}
            style={{
              height: Math.max(4, Math.min(38, v * 64)),
              background: i < 48 * p ? "var(--blue)" : "var(--muted)",
            }}
          />
        ))}
        <input
          type="range"
          aria-label="Position"
          max="1"
          step=".001"
          value={p}
          onChange={(e) =>
            (audio.current!.currentTime = Number(e.target.value) * duration)
          }
        />
      </div>
      <span>{fmt((p ? p : 1) * duration * 1000)}</span>
    </div>
  );
}
export function ContextMeter({ bytes }: { bytes: number }) {
  const pct = (bytes / 10485760) * 100;
  return (
    <div className="meter">
      <div>
        {Array.from({ length: 50 }, (_, i) => (
          <motion.i
            key={i}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: i * 0.005 }}
            style={{ background: i * 2 < pct ? "#409eff" : "#ffffff30" }}
          />
        ))}
      </div>
      <span aria-label={Math.ceil(pct) + "%"}>
        <Roll text={Math.ceil(pct) + "%"} up={true} /> of 10 MB
      </span>
    </div>
  );
}
