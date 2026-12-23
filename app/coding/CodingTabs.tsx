"use client";

import { useState } from "react";

const TABS = [
  { key: "basic", label: "📘 바이브코딩(기초)", src: "/vibe-guide/index.html" },
  { key: "pro", label: "🚀 바이브코딩(전문)", src: "/vibe-guide/pro.html" },
  { key: "ai", label: "🧠 AI 구조", src: "/vibe-guide/ai-chips.html" },
];

export default function CodingTabs() {
  const [tab, setTab] = useState(TABS[0].key);
  const cur = TABS.find((t) => t.key === tab) ?? TABS[0];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 16px" }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
        {TABS.map((t) => {
          const on = t.key === tab;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                border: on ? "1px solid #ff6b35" : "1px solid #ffffff40",
                background: on ? "#ff6b35" : "#ffffff14",
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                cursor: "pointer",
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <iframe
        key={cur.key}
        src={cur.src}
        title={cur.label}
        style={{
          width: "100%",
          height: "85vh",
          border: "1px solid #cbd5e1",
          borderRadius: 10,
          background: "#fff",
        }}
      />
      <p style={{ fontSize: 12, color: "#94a3b8", margin: "8px 0 0", textAlign: "center" }}>
        화면이 안 보이면{" "}
        <a href={cur.src} target="_blank" rel="noopener noreferrer" style={{ color: "#cbd5e1", textDecoration: "underline" }}>
          여기서 새 창으로 열기
        </a>
      </p>
    </div>
  );
}
