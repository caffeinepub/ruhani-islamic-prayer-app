import { useEffect, useRef, useState } from "react";
import DuasTab from "./components/DuasTab";
import SettingsTab from "./components/SettingsTab";
import TasbeehTab from "./components/TasbeehTab";
import { SettingsProvider } from "./contexts/SettingsContext";

type Tab = "tasbeeh" | "duas" | "settings";

// ─── Islamic Background ─────────────────────────────────────────────────────
const STARS = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 85}%`,
  size: Math.random() > 0.5 ? 2 : 1,
  duration: `${2 + Math.random() * 3}s`,
  delay: `${Math.random() * 4}s`,
}));

function IslamicBackground() {
  return (
    <>
      {/* Star field */}
      {STARS.map((s) => (
        <div
          key={s.id}
          style={{
            position: "fixed",
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "#ffffff",
            animation: `twinkle ${s.duration} ease-in-out ${s.delay} infinite`,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
      ))}

      {/* Islamic geometric watermark SVG */}
      <svg
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 0,
          opacity: 0.04,
        }}
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="islamicStar"
            x="0"
            y="0"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <polygon
              points="30,5 33.5,22 50,15 38.5,27 55,30 38.5,33 50,45 33.5,38 30,55 26.5,38 10,45 21.5,33 5,30 21.5,27 10,15 26.5,22"
              fill="#d4a843"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamicStar)" />
      </svg>

      {/* Radial center glow */}
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(212,168,67,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Mosque dome silhouette */}
      <svg
        viewBox="0 0 480 80"
        preserveAspectRatio="xMidYMax meet"
        style={{
          position: "fixed",
          bottom: 60,
          left: 0,
          right: 0,
          width: "100%",
          height: 80,
          pointerEvents: "none",
          zIndex: 1,
          opacity: 0.6,
        }}
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left minaret */}
        <rect x="60" y="20" width="18" height="60" fill="#0a1a20" />
        <ellipse cx="69" cy="20" rx="9" ry="14" fill="#0a1a20" />
        <rect x="65" y="6" width="8" height="14" fill="#0a1a20" />
        {/* Right minaret */}
        <rect x="402" y="20" width="18" height="60" fill="#0a1a20" />
        <ellipse cx="411" cy="20" rx="9" ry="14" fill="#0a1a20" />
        <rect x="407" y="6" width="8" height="14" fill="#0a1a20" />
        {/* Main dome */}
        <ellipse cx="240" cy="50" rx="130" ry="50" fill="#0a1a20" />
        <rect x="110" y="50" width="260" height="30" fill="#0a1a20" />
        {/* Small domes */}
        <ellipse cx="160" cy="52" rx="40" ry="28" fill="#0a1a20" />
        <ellipse cx="320" cy="52" rx="40" ry="28" fill="#0a1a20" />
      </svg>
    </>
  );
}

// ─── Splash Screen ───────────────────────────────────────────────────────────
const SPLASH_LETTERS = "RUHANI".split("");

function SplashScreen({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState(0);
  const [fading, setFading] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 0);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 1600);
    const t4 = setTimeout(() => setPhase(4), 2000);
    const t5 = setTimeout(() => setFading(true), 2800);
    const t6 = setTimeout(() => {
      if (!done.current) {
        done.current = true;
        onDone();
      }
    }, 3200);
    return () => {
      [t1, t2, t3, t4, t5, t6].forEach(clearTimeout);
    };
  }, [onDone]);

  const crescentPath = "M 60,30 A 30,30 0 1,1 60,90 A 22,22 0 1,0 60,30";
  const circumference = 320;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#000000",
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 0,
        opacity: fading ? 0 : 1,
        transition: "opacity 400ms ease",
      }}
    >
      {/* Crescent + stars */}
      <div
        style={{
          position: "relative",
          width: 120,
          height: 120,
          marginBottom: 24,
        }}
      >
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          role="img"
          aria-label="Crescent moon"
        >
          {/* Crescent moon drawn via stroke animation */}
          <path
            d={crescentPath}
            fill="none"
            stroke="#d4a843"
            strokeWidth="3"
            strokeLinecap="round"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: phase >= 1 ? 0 : circumference,
              transition: "stroke-dashoffset 1.5s ease-in-out",
            }}
          />
        </svg>
        {/* Decorative stars */}
        {phase >= 1 &&
          [
            { x: 10, y: 10, d: "0.3s" },
            { x: 100, y: 15, d: "0.5s" },
            { x: 15, y: 90, d: "0.7s" },
            { x: 95, y: 85, d: "0.9s" },
            { x: 108, y: 50, d: "1.1s" },
          ].map((s) => (
            <span
              key={s.x + s.y}
              style={{
                position: "absolute",
                left: s.x,
                top: s.y,
                color: "#d4a843",
                fontSize: 10,
                animation: `starAppear 0.4s ease ${s.d} both`,
              }}
            >
              ✦
            </span>
          ))}
      </div>

      {/* Arabic name */}
      <div
        style={{
          fontFamily: "'Amiri', serif",
          fontWeight: 700,
          fontSize: 52,
          color: "#d4a843",
          textShadow:
            "0 0 30px rgba(212,168,67,0.8), 0 0 60px rgba(212,168,67,0.4)",
          direction: "rtl",
          opacity: phase >= 2 ? 1 : 0,
          transform: phase >= 2 ? "translateY(0)" : "translateY(10px)",
          transition: "opacity 600ms ease, transform 600ms ease",
          marginBottom: 8,
        }}
      >
        رُوحَانِي
      </div>

      {/* English name letter by letter */}
      <div
        style={{
          display: "flex",
          gap: 4,
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: 18,
          color: "#c8b48a",
          letterSpacing: "0.4em",
          marginBottom: 32,
          height: 28,
        }}
      >
        {phase >= 3 &&
          SPLASH_LETTERS.map((letter, i) => (
            <span
              key={letter}
              style={{
                animation: `letterAppear 0.3s ease ${i * 80}ms both`,
                display: "inline-block",
              }}
            >
              {letter}
            </span>
          ))}
      </div>

      {/* Bismillah */}
      <div
        style={{
          fontFamily: "'Amiri', serif",
          fontSize: 18,
          color: "#c8b48a",
          direction: "rtl",
          opacity: phase >= 4 ? 1 : 0,
          transition: "opacity 600ms ease",
          position: "absolute",
          bottom: 60,
        }}
      >
        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
      </div>
    </div>
  );
}

// ─── Custom Nav Icons ────────────────────────────────────────────────────────
function TasbeehIcon({ color }: { color: string }) {
  const beadAngles = Array.from({ length: 8 }, (_, i) => (i * 360) / 8);
  const r = 9;
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {beadAngles.map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 12 + r * Math.cos(rad);
        const cy = 12 + r * Math.sin(rad);
        return (
          <circle
            key={angle}
            cx={cx}
            cy={cy}
            r={i === 6 ? 2.2 : 1.5}
            stroke={color}
            strokeWidth="1.2"
            fill="none"
          />
        );
      })}
      <circle
        cx="12"
        cy="22"
        r="2"
        stroke={color}
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  );
}

function DuasIcon({ color }: { color: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 5 C8 3 4 4 3 6 L3 19 C4 17 8 16 12 18"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M12 5 C16 3 20 4 21 6 L21 19 C20 17 16 16 12 18"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <line x1="12" y1="5" x2="12" y2="18" stroke={color} strokeWidth="1.2" />
    </svg>
  );
}

function SettingsIcon({ color }: { color: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 8.5 L13.5 5 L12 3.5 L10.5 5 L12 8.5Z M15.5 10.5 L19 9.5 L19.5 7.5 L17.5 7 L15.5 10.5Z M15.5 13.5 L19 14.5 L19.5 16.5 L17.5 17 L15.5 13.5Z M12 15.5 L13.5 19 L12 20.5 L10.5 19 L12 15.5Z M8.5 13.5 L5 14.5 L4.5 16.5 L6.5 17 L8.5 13.5Z M8.5 10.5 L5 9.5 L4.5 7.5 L6.5 7 L8.5 10.5Z"
        stroke={color}
        strokeWidth="1.2"
        strokeLinejoin="round"
        fill="none"
      />
      <circle
        cx="12"
        cy="12"
        r="3"
        stroke={color}
        strokeWidth="1.4"
        fill="none"
      />
    </svg>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
const NAV_ITEMS: Array<{ id: Tab; label: string }> = [
  { id: "tasbeeh", label: "Tasbeeh" },
  { id: "duas", label: "Duas" },
  { id: "settings", label: "Settings" },
];

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("tasbeeh");
  const [tabKey, setTabKey] = useState(0);

  const handleTabChange = (id: Tab) => {
    if (id !== activeTab) {
      setActiveTab(id);
      setTabKey((k) => k + 1);
    }
  };

  return (
    <SettingsProvider>
      {/* Global background */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "linear-gradient(180deg, #04080f 0%, #080f1e 100%)",
          zIndex: 0,
        }}
      />
      <IslamicBackground />

      {/* Splash */}
      {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}

      {/* Main app */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 2,
          opacity: showSplash ? 0 : 1,
          transition: "opacity 300ms ease",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 480,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Tab content */}
          <div
            key={tabKey}
            style={{
              flex: 1,
              overflow: "hidden",
              minHeight: 0,
              animation: "tabSlideIn 280ms ease",
            }}
          >
            {activeTab === "tasbeeh" && <TasbeehTab />}
            {activeTab === "duas" && <DuasTab />}
            {activeTab === "settings" && <SettingsTab />}
          </div>

          {/* Bottom Navigation */}
          <nav
            style={{
              display: "flex",
              background: "#020810",
              paddingBottom: "env(safe-area-inset-bottom, 0px)",
              position: "relative",
              zIndex: 10,
            }}
          >
            {/* Gold gradient separator line */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 1,
                background:
                  "linear-gradient(90deg, transparent 0%, #d4a843 30%, #f0c84a 50%, #d4a843 70%, transparent 100%)",
              }}
            />
            {NAV_ITEMS.map(({ id, label }) => {
              const isActive = activeTab === id;
              const iconColor = isActive ? "#d4a843" : "rgba(245,239,224,0.35)";
              return (
                <button
                  type="button"
                  key={id}
                  data-ocid={`nav.${id}.link`}
                  onClick={() => handleTabChange(id)}
                  className="flex-1 flex flex-col items-center justify-center py-3 gap-1"
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    position: "relative",
                  }}
                >
                  {/* Active glow oval */}
                  {isActive && (
                    <div
                      style={{
                        position: "absolute",
                        top: 6,
                        width: 40,
                        height: 28,
                        background: "rgba(212,168,67,0.15)",
                        borderRadius: "50%",
                        filter: "blur(8px)",
                        pointerEvents: "none",
                      }}
                    />
                  )}
                  {id === "tasbeeh" && <TasbeehIcon color={iconColor} />}
                  {id === "duas" && <DuasIcon color={iconColor} />}
                  {id === "settings" && <SettingsIcon color={iconColor} />}
                  <span
                    style={{
                      fontFamily: "'Nunito', sans-serif",
                      fontWeight: 300,
                      fontSize: 11,
                      color: isActive ? "#d4a843" : "rgba(245,239,224,0.35)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </SettingsProvider>
  );
}
