"use client";
import { useState, useRef, useEffect } from "react";

interface Message { role: "user" | "ai"; text: string }

const CHIPS = [
  "Show systems with highest risk",
  "Why did qualification rate drop?",
  "Generate executive summary",
  "Show blockers affecting FMC",
  "Predict next operational risk",
  "How to improve taxonomy coverage?",
];

const AI_RESPONSES: Record<string, string> = {
  default: "Analyzing across all 7 systems... Based on current operational data I can see the following patterns. For more specific analysis, try one of the suggested queries above.",
  risk: "The 3 highest-risk systems right now:\n\n🔴 WhatsApp Lead (Health: D) — qualification rate at 34% vs 60% target. Cascading failure affects lead pipeline and RDV feed.\n\n🔴 FMC Forms (Health: C+) — 3 forms blocked, 48h delay risk on BI-Edicom dataset freshness.\n\n⚠️ Taxonomy (Health: B−) — 58% coverage below 65% routing threshold, degrading WhatsApp accuracy.",
  qualification: "The qualification rate dropped from 42% (Week 18) to 34% due to 3 compounding factors:\n\n1. Sector diversity gap — bot training underrepresents B2B Services (now 31% of leads but only 8% of training data)\n2. Taxonomy dependency — coverage at 58% causes routing mismatches counted as failures\n3. Volume spike — page views up 23% while bot capacity unchanged\n\nFix: Retrain with 500+ Services examples + raise Taxonomy to 65% first.",
  summary: "EDICOM PILOT — Executive Summary · Week 20\n\n✅ RDV Proactive is +18% above Q2 target. 847 appointments, 94% confirmation rate.\n\n⚠️ WhatsApp Lead qualification at 34% (target: 60%). Cascade risk affects 3 systems.\n\n📊 38,000 businesses enriched, 5,210 websites detected. Taxonomy at 58% — below threshold.\n\n💰 ~4.2M MAD revenue influenced. 340h saved via automation. Pipeline: 12.4M MAD.\n\n🔴 2 Critical blockers require immediate executive decision today.",
  fmc: "FMC Form System blockers:\n\n🔴 Immediate: 3 forms pending sign-off (forms #1202, #1203, #1204). Each hour increases cascade risk on BI-Edicom.\n\n📊 Downstream: BI-Edicom depends on FMC for 23% of dataset. 387 records at risk of staleness.\n\n👤 Owner: H. Radi (Operations) — currently marked away in team system.\n\nRecommended: Escalate validation to S. Benali (Data Intelligence) for emergency approval.",
  predict: "Next predicted operational risk (48–72h window):\n\n⚡ 87% probability: XY Enrichment API rate limit breach. At 78% quota with 31% of day remaining. Estimated pause: tomorrow ~14:00 without batch scheduling.\n\n📉 64% probability: WhatsApp pipeline collapse. If rate drops below 25%, routing system requires manual intervention.\n\n🏷️ 41% probability: Taxonomy confidence drop below 70% triggers auto-pause on classification engine.",
  taxonomy: "To improve Taxonomy coverage from 58% to 65%:\n\n1. Priority: Focus on B2B Services sector (largest gap, blocks WhatsApp routing)\n2. Import BI-Edicom LES500 sector tags to bootstrap classification for 387 verified businesses\n3. Enable semi-supervised learning on XY-verified business descriptions — estimated +8% coverage\n4. Timeline: With these 3 actions, 65% achievable in 10–14 days\n\nThis single fix unlocks WhatsApp routing accuracy and unblocks 2 dependent systems.",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("risk") || lower.includes("highest")) return AI_RESPONSES.risk;
  if (lower.includes("qualification") || lower.includes("drop") || lower.includes("why")) return AI_RESPONSES.qualification;
  if (lower.includes("summary") || lower.includes("executive")) return AI_RESPONSES.summary;
  if (lower.includes("fmc") || lower.includes("blocker")) return AI_RESPONSES.fmc;
  if (lower.includes("predict") || lower.includes("next")) return AI_RESPONSES.predict;
  if (lower.includes("taxonomy") || lower.includes("coverage") || lower.includes("improve")) return AI_RESPONSES.taxonomy;
  return AI_RESPONSES.default;
}

export function AICopilot({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: "Hello. I'm your AI operational assistant with full visibility across all 7 EDICOM systems. I can analyze risks, explain anomalies, and generate executive summaries. How can I help?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const send = (text?: string) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: msg }]);
    setLoading(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "ai", text: getResponse(msg) }]);
      setLoading(false);
    }, 1000 + Math.random() * 600);
  };

  return (
    <div style={{
      position: "fixed", bottom: 20, right: 20,
      width: 360, maxHeight: 540,
      background: "var(--bg-2)", border: "1px solid var(--border-3)",
      borderRadius: 18, boxShadow: "var(--shadow-lg)",
      display: "flex", flexDirection: "column", zIndex: 500,
      transform: open ? "translateY(0)" : "translateY(110%)",
      opacity: open ? 1 : 0,
      transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), opacity 0.25s ease",
      pointerEvents: open ? "all" : "none",
    }}>
      {/* Header */}
      <div style={{
        padding: "12px 16px", borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 20, height: 20, borderRadius: "50%",
            background: "linear-gradient(135deg, var(--accent), var(--purple))",
          }} className="orb-pulse" />
          <span style={{ fontFamily: "var(--font-syne)", fontSize: 12, fontWeight: 700, color: "var(--text-0)" }}>
            EDICOM AI Copilot
          </span>
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-2)", fontSize: 14 }}>✕</button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10, maxHeight: 300 }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            background: m.role === "ai" ? "var(--accent-glow)" : "var(--bg-3)",
            border: `1px solid ${m.role === "ai" ? "rgba(79,126,255,0.15)" : "var(--border)"}`,
            borderRadius: m.role === "ai" ? "10px 10px 10px 2px" : "10px 10px 2px 10px",
            padding: "9px 12px",
            fontSize: 11, color: "var(--text-1)", lineHeight: 1.55,
            alignSelf: m.role === "ai" ? "flex-start" : "flex-end",
            maxWidth: "92%",
            whiteSpace: "pre-line",
          }}>
            {m.text}
          </div>
        ))}
        {loading && (
          <div style={{
            background: "var(--accent-glow)", border: "1px solid rgba(79,126,255,0.15)",
            borderRadius: "10px 10px 10px 2px", padding: "9px 12px",
            fontSize: 11, color: "var(--text-3)", alignSelf: "flex-start",
          }}>
            Analyzing systems...
          </div>
        )}
      </div>

      {/* Quick chips */}
      <div style={{ padding: "6px 14px", display: "flex", flexWrap: "wrap", gap: 4 }}>
        {CHIPS.slice(0, 4).map((c) => (
          <button
            key={c}
            onClick={() => send(c)}
            style={{
              padding: "3px 8px", borderRadius: 99,
              background: "var(--bg-3)", border: "1px solid var(--border-2)",
              fontSize: 9.5, color: "var(--text-2)", cursor: "pointer",
              transition: "all .15s", fontFamily: "inherit",
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: "8px 14px", borderTop: "1px solid var(--border)", display: "flex", gap: 8, flexShrink: 0 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask anything about your systems..."
          style={{
            flex: 1, background: "var(--bg-3)", border: "1px solid var(--border-2)",
            borderRadius: 6, padding: "7px 10px", fontSize: 11,
            color: "var(--text-0)", outline: "none", fontFamily: "inherit",
          }}
        />
        <button
          onClick={() => send()}
          style={{
            width: 28, height: 28, borderRadius: 6, border: "none",
            background: "var(--accent)", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="1.5">
            <path d="M1 6h10M7 2l4 4-4 4" />
          </svg>
        </button>
      </div>
    </div>
  );
}
