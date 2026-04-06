import { useSettings } from "../contexts/SettingsContext";

const TARGETS: Array<33 | 99 | 100> = [33, 99, 100];

function Toggle({
  on,
  onToggle,
  ocid,
}: { on: boolean; onToggle: () => void; ocid: string }) {
  return (
    <button
      type="button"
      data-ocid={ocid}
      onClick={onToggle}
      role="switch"
      aria-checked={on}
      style={{
        width: 52,
        height: 30,
        borderRadius: 15,
        background: on ? "#1a7a5e" : "#2a3a3a",
        border: "none",
        cursor: "pointer",
        position: "relative",
        transition: "background 0.3s ease",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: "absolute",
          width: 22,
          height: 22,
          borderRadius: "50%",
          background: "#f5efe0",
          top: 4,
          left: on ? 26 : 4,
          transition: "left 0.3s ease",
          boxShadow: "0 1px 4px rgba(0,0,0,0.4)",
        }}
      />
    </button>
  );
}

function SectionHeader({ children }: { children: string }) {
  return (
    <div
      style={{
        fontFamily: "'Nunito', sans-serif",
        fontWeight: 300,
        fontSize: 11,
        textTransform: "uppercase",
        letterSpacing: "0.15em",
        color: "#d4a843",
        marginBottom: 8,
        paddingLeft: 4,
      }}
    >
      ✦ {children}
    </div>
  );
}

function GlassCard({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(212,168,67,0.12)",
        borderRadius: 16,
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}

function SettingRow({
  label,
  subLabel,
  right,
}: { label: string; subLabel?: string; right: React.ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "16px 16px",
        borderBottom: "1px solid rgba(212,168,67,0.06)",
      }}
    >
      <div>
        <div
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 300,
            fontSize: 15,
            color: "#f5efe0",
            marginBottom: 2,
          }}
        >
          {label}
        </div>
        {subLabel && (
          <div
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 200,
              fontSize: 11,
              color: "#7a6e56",
            }}
          >
            {subLabel}
          </div>
        )}
      </div>
      {right}
    </div>
  );
}

export default function SettingsTab() {
  const {
    vibrationEnabled,
    setVibrationEnabled,
    soundEnabled,
    setSoundEnabled,
    defaultTarget,
    setDefaultTarget,
  } = useSettings();

  return (
    <div className="flex flex-col h-full" style={{ background: "transparent" }}>
      <div
        className="flex-1 overflow-y-auto"
        style={{ minHeight: 0, padding: "20px 16px 16px" }}
      >
        {/* App branding card */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "28px 16px 20px",
            marginBottom: 24,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(212,168,67,0.15)",
            borderRadius: 20,
          }}
        >
          {/* Crescent icon */}
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
            style={{ marginBottom: 10 }}
          >
            <path
              d="M24 6 A18 18 0 1 1 6 30 A13 13 0 1 0 24 6Z"
              fill="#d4a843"
            />
          </svg>
          <div
            style={{
              fontFamily: "'Cinzel Decorative', serif",
              fontSize: 22,
              color: "#f5efe0",
              marginBottom: 8,
            }}
          >
            Ruhani
          </div>
          <span
            style={{
              background: "#1a6b4a",
              color: "#ffffff",
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 300,
              fontSize: 11,
              padding: "3px 12px",
              borderRadius: 999,
            }}
          >
            v1.0
          </span>
        </div>

        {/* Tasbeeh settings */}
        <div style={{ marginBottom: 20 }}>
          <SectionHeader>Tasbeeh Settings</SectionHeader>
          <GlassCard>
            <SettingRow
              label="Vibration"
              subLabel="Haptic feedback on each tap"
              right={
                <Toggle
                  on={vibrationEnabled}
                  onToggle={() => setVibrationEnabled(!vibrationEnabled)}
                  ocid="settings.switch"
                />
              }
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px 16px",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontWeight: 300,
                    fontSize: 15,
                    color: "#f5efe0",
                    marginBottom: 2,
                  }}
                >
                  Sound
                </div>
                <div
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontWeight: 200,
                    fontSize: 11,
                    color: "#7a6e56",
                  }}
                >
                  Audio feedback — coming soon
                </div>
              </div>
              <Toggle
                on={soundEnabled}
                onToggle={() => setSoundEnabled(!soundEnabled)}
                ocid="settings.switch"
              />
            </div>
          </GlassCard>
        </div>

        {/* Default target */}
        <div style={{ marginBottom: 20 }}>
          <SectionHeader>Default Target</SectionHeader>
          <GlassCard>
            <div style={{ padding: 16 }}>
              <div
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 200,
                  fontSize: 12,
                  color: "#7a6e56",
                  marginBottom: 12,
                }}
              >
                Counter target for new dhikr sessions
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                {TARGETS.map((t) => {
                  const isSelected = defaultTarget === t;
                  return (
                    <button
                      type="button"
                      key={t}
                      data-ocid="settings.toggle"
                      onClick={() => setDefaultTarget(t)}
                      style={{
                        flex: 1,
                        padding: "12px 0",
                        borderRadius: 12,
                        fontFamily: "'Nunito', sans-serif",
                        fontWeight: isSelected ? 700 : 300,
                        fontSize: 15,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        background: isSelected
                          ? "linear-gradient(135deg, #d4a843, #f0c84a)"
                          : "rgba(255,255,255,0.05)",
                        color: isSelected ? "#04080f" : "#c8b48a",
                        border: isSelected
                          ? "none"
                          : "1px solid rgba(212,168,67,0.2)",
                      }}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* App info */}
        <div style={{ marginBottom: 20 }}>
          <SectionHeader>About</SectionHeader>
          <GlassCard>
            <div
              style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 200,
                  fontSize: 12,
                  color: "#7a6e56",
                  lineHeight: 1.6,
                }}
              >
                All content sourced from the Holy Quran and authentic Hadith
                collections (Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud,
                Sunan at-Tirmidhi)
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Bottom blessing */}
        <div
          style={{
            textAlign: "center",
            padding: "16px 0 8px",
          }}
        >
          <div
            style={{
              fontFamily: "'Amiri', serif",
              fontWeight: 700,
              fontSize: 22,
              color: "#d4a843",
              direction: "rtl",
              marginBottom: 8,
            }}
          >
            بَارَكَ اللَّهُ فِيكُمْ
          </div>
          <div
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontStyle: "italic",
              fontWeight: 300,
              fontSize: 13,
              color: "#c8b48a",
            }}
          >
            Made with love for the Ummah 🤲
          </div>
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", paddingBottom: 8 }}>
          <p
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 200,
              fontSize: 11,
              color: "#7a6e56",
            }}
          >
            © {new Date().getFullYear()}. Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#d4a843" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
