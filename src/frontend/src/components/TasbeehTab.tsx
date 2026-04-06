import { useCallback, useEffect, useRef, useState } from "react";
import { useSettings } from "../contexts/SettingsContext";

const DHIKR_PRESETS = [
  {
    id: 1,
    arabic: "سُبْحَانَ اللَّهِ",
    transliteration: "SubhanAllah",
    meaning: "Glory be to Allah",
    target: 33,
  },
  {
    id: 2,
    arabic: "الْحَمْدُ لِلَّهِ",
    transliteration: "Alhamdulillah",
    meaning: "All praise is for Allah",
    target: 33,
  },
  {
    id: 3,
    arabic: "اللَّهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    target: 34,
  },
  {
    id: 4,
    arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ",
    transliteration: "La ilaha illallah",
    meaning: "There is no god but Allah",
    target: 100,
  },
  {
    id: 5,
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    transliteration: "Astaghfirullah",
    meaning: "I seek forgiveness from Allah",
    target: 100,
  },
];

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface ConfettiItem {
  id: number;
  left: string;
  delay: string;
}

const OUTER_R = 132;
const PROGRESS_R = 118;
const INNER_R = 105;
const SVG_SIZE = 290;
const CX = SVG_SIZE / 2;

export default function TasbeehTab() {
  const { vibrationEnabled } = useSettings();
  const [selectedId, setSelectedId] = useState(1);
  const [count, setCount] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [confetti] = useState<ConfettiItem[]>(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      delay: `${Math.random() * 1000}ms`,
    })),
  );
  const [tapping, setTapping] = useState(false);
  const celebrationTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rippleCounter = useRef(0);

  const selected =
    DHIKR_PRESETS.find((d) => d.id === selectedId) ?? DHIKR_PRESETS[0];
  const progressFraction = Math.min(count / selected.target, 1);
  const progressCircumference = 2 * Math.PI * PROGRESS_R;
  const strokeDashoffset = progressCircumference * (1 - progressFraction);

  const handleTap = useCallback(() => {
    if (celebrating) return;
    const rippleId = ++rippleCounter.current;
    setRipples((prev) => [...prev, { id: rippleId, x: 0, y: 0 }]);
    setTimeout(
      () => setRipples((prev) => prev.filter((r) => r.id !== rippleId)),
      620,
    );
    setTapping(true);
    setTimeout(() => setTapping(false), 200);
    if (vibrationEnabled && navigator.vibrate) navigator.vibrate(30);
    const newCount = count + 1;
    if (newCount >= selected.target) {
      setCount(selected.target);
      setSessionTotal((prev) => prev + selected.target);
      setCelebrating(true);
      if (celebrationTimeout.current) clearTimeout(celebrationTimeout.current);
      celebrationTimeout.current = setTimeout(() => {
        const nextIdx = DHIKR_PRESETS.findIndex((d) => d.id === selectedId);
        const next = DHIKR_PRESETS[(nextIdx + 1) % DHIKR_PRESETS.length];
        setSelectedId(next.id);
        setCount(0);
        setCelebrating(false);
      }, 2000);
    } else {
      setCount(newCount);
    }
  }, [count, selected.target, vibrationEnabled, celebrating, selectedId]);

  const handleReset = () => {
    if (celebrationTimeout.current) clearTimeout(celebrationTimeout.current);
    setCount(0);
    setCelebrating(false);
  };

  const handlePresetChange = (id: number) => {
    setSelectedId(id);
    setCount(0);
    setCelebrating(false);
  };

  useEffect(() => {
    return () => {
      if (celebrationTimeout.current) clearTimeout(celebrationTimeout.current);
    };
  }, []);

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: "transparent", position: "relative" }}
    >
      {/* Celebration Overlay */}
      {celebrating && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(212,168,67,0.12)",
            animation: "goldScreenGlow 2s ease forwards",
            pointerEvents: "none",
          }}
        >
          {/* Confetti */}
          {confetti.map((c) => (
            <span
              key={c.id}
              style={{
                position: "absolute",
                top: 0,
                left: c.left,
                color: "#f0c84a",
                fontSize: 16,
                animation: `confettiFall 2s ease ${c.delay} both`,
              }}
            >
              ✦
            </span>
          ))}
          {/* MashaAllah text */}
          <div
            style={{
              fontFamily: "'Amiri', serif",
              fontWeight: 700,
              fontSize: 52,
              color: "#f0c84a",
              textShadow:
                "0 0 40px rgba(240,200,74,0.8), 0 0 80px rgba(212,168,67,0.4)",
              direction: "rtl",
              animation: "fadeInUp 0.5s ease",
              textAlign: "center",
            }}
          >
            مَا شَاءَ اللَّهُ
          </div>
        </div>
      )}

      {/* Header */}
      <div
        style={{
          padding: "20px 20px 8px",
          textAlign: "center",
          position: "relative",
        }}
      >
        {/* Session total */}
        <div
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 300,
            fontSize: 12,
            color: "#c8b48a",
          }}
        >
          Session: {sessionTotal}
        </div>

        {/* Current dhikr */}
        <div
          style={{
            fontFamily: "'Amiri', serif",
            fontWeight: 700,
            fontSize: 42,
            color: "#f5efe0",
            direction: "rtl",
            textShadow: "0 0 20px rgba(212,168,67,0.6)",
            lineHeight: 1.4,
            marginBottom: 4,
          }}
        >
          {selected.arabic}
        </div>
        <div
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: 16,
            color: "#c8b48a",
            marginBottom: 2,
          }}
        >
          {selected.transliteration}
        </div>
        <div
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 300,
            fontSize: 13,
            color: "#7a6e56",
          }}
        >
          {selected.meaning}
        </div>
      </div>

      {/* 3-Ring Counter System */}
      <div
        className="flex flex-col items-center flex-1 justify-center"
        style={{ minHeight: 0, paddingTop: 8 }}
      >
        <div
          style={{
            position: "relative",
            width: SVG_SIZE,
            height: SVG_SIZE,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* SVG Rings */}
          <svg
            width={SVG_SIZE}
            height={SVG_SIZE}
            aria-hidden="true"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Ring 1 - outer rotating */}
            <g
              style={{
                transformOrigin: `${CX}px ${CX}px`,
                animation: "rotateRing 12s linear infinite",
              }}
            >
              <circle
                cx={CX}
                cy={CX}
                r={OUTER_R}
                fill="none"
                stroke="#d4a843"
                strokeWidth="1.5"
                opacity="0.5"
              />
              {[0, 90, 180, 270].map((angle) => {
                const rad = ((angle - 90) * Math.PI) / 180;
                const x = CX + OUTER_R * Math.cos(rad);
                const y = CX + OUTER_R * Math.sin(rad);
                return (
                  <text
                    key={angle}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="10"
                    fill="#d4a843"
                  >
                    ✦
                  </text>
                );
              })}
            </g>

            {/* Ring 2 - progress track */}
            <circle
              cx={CX}
              cy={CX}
              r={PROGRESS_R}
              fill="none"
              stroke="#0a1420"
              strokeWidth="8"
              transform={`rotate(-90 ${CX} ${CX})`}
            />
            {/* Ring 2 - progress arc */}
            <circle
              cx={CX}
              cy={CX}
              r={PROGRESS_R}
              fill="none"
              stroke="url(#goldGrad)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={progressCircumference}
              strokeDashoffset={strokeDashoffset}
              transform={`rotate(-90 ${CX} ${CX})`}
              style={{ transition: "stroke-dashoffset 0.4s ease" }}
            />

            {/* Ring 3 - inner glow */}
            <circle
              cx={CX}
              cy={CX}
              r={INNER_R}
              fill="none"
              stroke="rgba(212,168,67,0.2)"
              strokeWidth="2"
              style={{ animation: "pulseGlow 2s ease-in-out infinite" }}
            />

            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d4a843" />
                <stop offset="100%" stopColor="#f0c84a" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center circle tap button */}
          <button
            type="button"
            data-ocid="tasbeeh.primary_button"
            onClick={handleTap}
            style={{
              width: 210,
              height: 210,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at center, #0a1a2e 0%, #04080f 70%)",
              border: "1px solid rgba(212,168,67,0.3)",
              boxShadow:
                "0 0 40px rgba(212,168,67,0.15), inset 0 0 40px rgba(0,0,0,0.5)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              animation: tapping ? "tapBounce 200ms ease" : undefined,
              zIndex: 2,
            }}
          >
            {/* Ripple effects */}
            {ripples.map((r) => (
              <div
                key={r.id}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  borderRadius: "50%",
                  background: "rgba(212,168,67,0.3)",
                  animation: "rippleOut 600ms ease-out forwards",
                  pointerEvents: "none",
                }}
              />
            ))}

            {/* Counter number with flip animation */}
            <div
              style={{
                overflow: "hidden",
                height: 100,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                key={count}
                style={{
                  fontFamily: "system-ui, sans-serif",
                  fontWeight: 700,
                  fontSize: count >= 100 ? 72 : 90,
                  color: "#f5efe0",
                  lineHeight: 1,
                  animation: "numberFlip 200ms ease-out",
                  display: "block",
                }}
              >
                {count}
              </span>
            </div>

            <div
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: 18,
                color: "#d4a843",
                lineHeight: 1,
                marginTop: -4,
              }}
            >
              / {selected.target}
            </div>
          </button>
        </div>

        {/* Reset button */}
        <button
          type="button"
          data-ocid="tasbeeh.secondary_button"
          onClick={handleReset}
          style={{
            marginTop: 16,
            padding: "8px 24px",
            borderRadius: 999,
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 300,
            fontSize: 13,
            color: "#c8b48a",
            background: "transparent",
            border: "1px solid rgba(212,168,67,0.2)",
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>

      {/* Dhikr chips */}
      <div style={{ padding: "8px 0 12px" }}>
        <div
          style={{
            display: "flex",
            gap: 10,
            overflowX: "auto",
            padding: "4px 16px",
          }}
        >
          {DHIKR_PRESETS.map((d) => {
            const isSelected = selectedId === d.id;
            return (
              <button
                type="button"
                key={d.id}
                data-ocid="tasbeeh.tab"
                onClick={() => handlePresetChange(d.id)}
                style={{
                  flexShrink: 0,
                  padding: "8px 16px",
                  borderRadius: 999,
                  background: isSelected
                    ? "rgba(212,168,67,0.15)"
                    : "rgba(255,255,255,0.06)",
                  backdropFilter: "blur(12px)",
                  border: isSelected
                    ? "1px solid #d4a843"
                    : "1px solid rgba(255,255,255,0.12)",
                  boxShadow: isSelected
                    ? "0 0 15px rgba(212,168,67,0.2)"
                    : "none",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 2,
                  transition: "all 0.2s ease",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Amiri', serif",
                    fontSize: 18,
                    color: isSelected ? "#f5efe0" : "#c8b48a",
                    direction: "rtl",
                  }}
                >
                  ✦ {d.arabic}
                </span>
                <span
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontWeight: 300,
                    fontSize: 11,
                    color: "#c8b48a",
                  }}
                >
                  {d.transliteration}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
