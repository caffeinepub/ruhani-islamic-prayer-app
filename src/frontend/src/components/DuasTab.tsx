import { useMemo, useState } from "react";
import { CATEGORIES, type Dua, duas } from "../data/duas";

function getFavorites(): Set<number> {
  try {
    const raw = localStorage.getItem("ruhani_favorites");
    if (!raw) return new Set();
    return new Set(JSON.parse(raw) as number[]);
  } catch {
    return new Set();
  }
}

function saveFavorites(favs: Set<number>) {
  localStorage.setItem("ruhani_favorites", JSON.stringify([...favs]));
}

const CATEGORY_EMOJIS: Record<string, string> = {
  All: "✨",
  Morning: "☀️",
  Evening: "🌙",
  "After Salah": "🙏",
  Eating: "🍽️",
  Sleep: "😴",
  Home: "🏠",
  Protection: "🛡️",
  General: "💛",
  Favorites: "❤️",
};

const ALL_CATEGORIES = [...CATEGORIES, "Favorites"];

export default function DuasTab() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [favorites, setFavorites] = useState<Set<number>>(getFavorites);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveFavorites(next);
      return next;
    });
  };

  const filtered = useMemo(() => {
    let result = duas;
    if (activeCategory === "Favorites") {
      result = result.filter((d) => favorites.has(d.id));
    } else if (activeCategory !== "All") {
      result = result.filter((d) => d.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (d) =>
          d.arabic.includes(search) ||
          (d.transliteration?.toLowerCase().includes(q) ?? false) ||
          d.translation.toLowerCase().includes(q) ||
          d.source.toLowerCase().includes(q) ||
          (d.name?.toLowerCase().includes(q) ?? false),
      );
    }
    return result;
  }, [activeCategory, favorites, search]);

  return (
    <div className="flex flex-col h-full" style={{ background: "transparent" }}>
      {/* Header */}
      <div
        style={{
          padding: "20px 20px 12px",
          background:
            "linear-gradient(180deg, rgba(8,15,30,0.95) 0%, transparent 100%)",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        {/* Crescent + star SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <path d="M10 3 A7 7 0 1 1 3.5 14 A5 5 0 1 0 10 3Z" fill="#d4a843" />
          <text x="14" y="7" fontSize="6" fill="#d4a843">
            ✦
          </text>
        </svg>
        <div>
          <div
            style={{
              fontFamily: "'Amiri', serif",
              fontWeight: 700,
              fontSize: 36,
              color: "#d4a843",
              direction: "rtl",
              lineHeight: 1.2,
            }}
          >
            اَلدُّعَاء
          </div>
          <div
            style={{
              fontFamily: "'Cinzel Decorative', serif",
              fontSize: 11,
              color: "#c8b48a",
              letterSpacing: "0.25em",
              marginTop: 2,
            }}
          >
            SUPPLICATIONS
          </div>
        </div>
      </div>

      {/* Search bar */}
      <div style={{ padding: "0 16px 10px" }}>
        <div style={{ position: "relative" }}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
              pointerEvents: "none",
            }}
          >
            <circle cx="11" cy="11" r="7" stroke="#d4a843" strokeWidth="2" />
            <path
              d="M16.5 16.5 L21 21"
              stroke="#d4a843"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            data-ocid="duas.search_input"
            type="text"
            placeholder="Search duas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 14px 10px 38px",
              borderRadius: 16,
              background: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(212,168,67,0.2)",
              color: "#f5efe0",
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 300,
              fontSize: 14,
              outline: "none",
              transition: "border-color 300ms, box-shadow 300ms",
              boxSizing: "border-box",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "#d4a843";
              e.currentTarget.style.boxShadow =
                "0 0 20px rgba(212,168,67,0.15)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "rgba(212,168,67,0.2)";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
        </div>
      </div>

      {/* Category pills */}
      <div
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          padding: "0 16px 12px",
          flexShrink: 0,
        }}
      >
        {ALL_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              type="button"
              key={cat}
              data-ocid="duas.tab"
              onClick={() => setActiveCategory(cat)}
              style={{
                flexShrink: 0,
                padding: "8px 16px",
                borderRadius: 999,
                fontFamily: "'Nunito', sans-serif",
                fontWeight: isActive ? 600 : 300,
                fontSize: 13,
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s ease",
                background: isActive
                  ? "linear-gradient(135deg, #d4a843, #f0c84a)"
                  : "rgba(255,255,255,0.05)",
                color: isActive ? "#04080f" : "#c8b48a",
                border: isActive ? "none" : "1px solid rgba(212,168,67,0.2)",
              }}
            >
              {CATEGORY_EMOJIS[cat] ?? ""} {cat}
            </button>
          );
        })}
      </div>

      {/* Dua cards list */}
      <div
        className="flex-1 overflow-y-auto"
        style={{ padding: "0 14px 16px", minHeight: 0 }}
      >
        {filtered.length === 0 ? (
          <div
            data-ocid="duas.empty_state"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: 160,
              color: "#7a6e56",
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 300,
              fontSize: 14,
              gap: 8,
            }}
          >
            <span style={{ fontSize: 32 }}>🌙</span>
            <span>No duas found</span>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {filtered.map((dua, idx) => (
              <DuaCard
                key={dua.id}
                dua={dua}
                index={idx + 1}
                isFavorite={favorites.has(dua.id)}
                onToggleFavorite={() => toggleFavorite(dua.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function DuaCard({
  dua,
  index,
  isFavorite,
  onToggleFavorite,
}: {
  dua: Dua;
  index: number;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  const [heartAnimating, setHeartAnimating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleFavorite = () => {
    setHeartAnimating(true);
    setTimeout(() => setHeartAnimating(false), 320);
    onToggleFavorite();
  };

  const handleShare = () => {
    const text = [
      dua.arabic,
      dua.transliteration ? `\n${dua.transliteration}` : "",
      `\n${dua.translation}`,
      `\n— ${dua.source}`,
    ].join("");
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div
      data-ocid={`duas.item.${index}`}
      style={{
        borderRadius: 18,
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(212,168,67,0.12)",
        boxShadow: "0 2px 20px rgba(0,0,0,0.3)",
        position: "relative",
        overflow: "hidden",
        padding: "14px 14px 14px 18px",
        animation: `cardSlideUp 0.4s ease ${index * 60}ms both`,
      }}
    >
      {/* Left gold bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 3,
          background: "linear-gradient(180deg, #d4a843, #f0c84a, #d4a843)",
          borderRadius: "3px 0 0 3px",
        }}
      />

      {/* Top row: category badge + actions */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <span
          style={{
            background: "rgba(212,168,67,0.15)",
            border: "1px solid rgba(212,168,67,0.3)",
            color: "#d4a843",
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 300,
            fontSize: 11,
            padding: "2px 10px",
            borderRadius: 999,
          }}
        >
          {dua.category}
        </span>
        <div style={{ display: "flex", gap: 8 }}>
          {/* Share button */}
          <button
            type="button"
            onClick={handleShare}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: 4,
              color: copied ? "#d4a843" : "#7a6e56",
              fontSize: 14,
              lineHeight: 1,
            }}
            title="Copy to clipboard"
          >
            {copied ? "✓" : "⧉"}
          </button>
          {/* Heart button */}
          <button
            type="button"
            data-ocid="duas.toggle"
            onClick={handleFavorite}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: 4,
              animation: heartAnimating ? "heartPop 300ms ease" : undefined,
              lineHeight: 1,
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill={isFavorite ? "#d4a843" : "none"}
              aria-hidden="true"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                stroke={isFavorite ? "#d4a843" : "#7a6e56"}
                strokeWidth="1.5"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Dua name */}
      {dua.name && (
        <div
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 300,
            fontSize: 13,
            color: "#c8b48a",
            marginBottom: 8,
          }}
        >
          {dua.name}
        </div>
      )}

      {/* Arabic text */}
      <div
        style={{
          fontFamily: "'Amiri', serif",
          fontWeight: 700,
          fontSize: 28,
          color: "#ffffff",
          direction: "rtl",
          textAlign: "right",
          lineHeight: 2.0,
          textShadow: "0 0 8px rgba(212,168,67,0.3)",
          margin: "0 0 12px 0",
        }}
      >
        {dua.arabic}
      </div>

      {/* Gold divider */}
      <div
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(212,168,67,0.4), transparent)",
          margin: "8px 0",
        }}
      />

      {/* Transliteration */}
      {dua.transliteration && (
        <div
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: 13,
            color: "#d4b896",
            marginBottom: 6,
            lineHeight: 1.6,
          }}
        >
          {dua.transliteration}
        </div>
      )}

      {/* Translation */}
      <div
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontWeight: 300,
          fontSize: 14,
          color: "#e8dcc8",
          lineHeight: 1.7,
          marginBottom: 10,
        }}
      >
        {dua.translation}
      </div>

      {/* Source badge */}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <span
          style={{
            background: "#1a6b4a",
            color: "#f5efe0",
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 300,
            fontSize: 11,
            padding: "3px 10px",
            borderRadius: 999,
          }}
        >
          {dua.source}
        </span>
      </div>
    </div>
  );
}
