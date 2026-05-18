"use client";
import { useRouter } from "next/navigation";
import { SYSTEMS } from "@/lib/data";
import {
  KpiCard, Panel, PanelHeader, PanelTitle, PanelBody,
  AlertCard, Badge, ProgressBar, SectionHeader, Sparkline,
} from "@/components/ui";

const KPIS = [
  { label: "Active Systems", value: "7", sub: "/7", delta: "All Online", up: true, color: "#4F7EFF" },
  { label: "Businesses Enriched", value: "38k", delta: "+2,140 this week", up: true, color: "#00D4AA" },
  { label: "Leads Generated", value: "1,847", delta: "+312 MTD", up: true, color: "#F5A623" },
  { label: "AI Confidence", value: "87%", delta: "+3.2% vs last", up: true, color: "#9B6DFF" },
  { label: "Transformation", value: "64%", delta: "On Track", up: true, color: "#FF6B6B" },
];

const PROGRESS_COLORS = ["blue", "teal", "green", "coral", "amber", "purple", "gray"];

const TIMELINE = [
  { date: "APR 01", text: "RDV Proactive — Phase 1 launched", done: true },
  { date: "APR 14", text: "BI-Edicom LES500 data collection began", done: true },
  { date: "MAY 02", text: "XY Enrichment map intelligence live", done: true },
  { date: "MAY 18", text: "WhatsApp Bot AI qualification training", active: true },
  { date: "JUN 01", text: "Taxonomy coverage target: 80%", done: false },
  { date: "JUL 01", text: "Platform integration — Q3 milestone", done: false },
];

export default function Dashboard() {
  const router = useRouter();

  return (
    <div>
      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10, marginBottom: 18 }}>
        {KPIS.map((k) => (
          <KpiCard key={k.label} label={k.label} value={k.value} sub={k.sub} delta={k.delta} up={k.up} glowColor={k.color} />
        ))}
      </div>

      {/* Alerts + Transform */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14, marginBottom: 14 }}>
        <div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontFamily: "var(--font-syne)", fontSize: 12, fontWeight: 700, color: "var(--coral)", marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
              <span>🔴</span> Critical Operational Alerts
            </div>
            <AlertCard
              type="critical"
              title="CRITICAL — WhatsApp qualification rate at 34%"
              body="Below 60% target. Lead routing failures spiking. Immediate intervention on AI training dataset required."
              meta="WhatsApp Lead System · 2 min ago · Severity: P0"
              onClick={() => router.push("/systems/whatsapp")}
            />
            <AlertCard
              type="critical"
              title="CRITICAL — FMC Form System validation backlog"
              body="3 forms blocked pending Operations sign-off. 48h delay risk on BI-Edicom downstream workflows."
              meta="FMC Form System · 8 min ago · Severity: P0"
              onClick={() => router.push("/systems/fmc")}
            />
            <AlertCard
              type="warning"
              title="WARNING — XY Enrichment API rate limit at 78%"
              body="Map API quota risk. Batch scheduling overnight recommended before 14:00 cutoff."
              meta="XY Enrichment · 24 min ago · Severity: P1"
              onClick={() => router.push("/systems/xy")}
            />
            <AlertCard
              type="warning"
              title="WARNING — Taxonomy B2B coverage below 65% threshold"
              body="Current: 58%. WhatsApp routing accuracy degrading — 2 systems affected downstream."
              meta="Taxonomy System · 1h ago · Severity: P1"
              onClick={() => router.push("/systems/taxonomy")}
            />
            <AlertCard
              type="success"
              title="RDV Proactive — 47 appointments confirmed today"
              body="On track to exceed Q2 target by +18%. All systems operational and performing well."
              meta="RDV Proactive · 3h ago · Severity: INFO"
            />
          </div>

          {/* AI Insights row */}
          <SectionHeader title="AI Intelligence Signals" action="View All" onAction={() => router.push("/ai-intelligence")} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
            {[
              { label: "Opportunity", color: "var(--teal)", bg: "var(--teal-dim)", border: "rgba(0,212,170,0.2)", conf: "87%", title: "147 dormant WhatsApp leads match verified XY profiles — reactivation potential", body: "Cross-system: 68% conversion probability on Industrie leads. Est. +34 RDV, ~230k MAD pipeline.", systems: ["WhatsApp","XY","RDV"] },
              { label: "Anomaly", color: "var(--amber)", bg: "var(--amber-dim)", border: "rgba(245,166,35,0.25)", conf: "94%", title: "XY data quality dropped 8pts — failures concentrated in Casablanca-Est zone", body: "Manual review recommended for 312 records flagged since Tuesday.", systems: ["XY Enrichment"] },
              { label: "Prediction", color: "var(--purple)", bg: "var(--purple-dim)", border: "rgba(155,109,255,0.2)", conf: "91%", title: "RDV Proactive on track to exceed Q2 by +18% if velocity maintained", body: "Model projects 1,240 total appointments by end of quarter. Scale team to capture full opportunity.", systems: ["RDV Proactive"] },
            ].map((ins) => (
              <div key={ins.label} style={{
                background: ins.bg, border: `1px solid ${ins.border}`,
                borderRadius: 10, padding: 12,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: ins.color, letterSpacing: "0.5px", textTransform: "uppercase" }}>
                    ✦ {ins.label}
                  </div>
                  <span style={{ fontSize: 9, color: "var(--text-3)" }}>{ins.conf} conf.</span>
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--text-0)", marginBottom: 5, lineHeight: 1.4 }}>{ins.title}</div>
                <div style={{ fontSize: 9.5, color: "var(--text-2)", lineHeight: 1.5 }}>{ins.body}</div>
                <div style={{ marginTop: 8, display: "flex", gap: 5, flexWrap: "wrap" }}>
                  {ins.systems.map((s) => (
                    <span key={s} style={{
                      fontSize: 8.5, padding: "2px 6px", borderRadius: 99,
                      background: "var(--accent-glow)", color: "var(--accent-2)",
                      border: "1px solid rgba(79,126,255,0.2)",
                    }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Transformation Progress */}
          <Panel>
            <PanelHeader>
              <PanelTitle>Transformation Progress</PanelTitle>
              <Badge type="building">Q2 · 2025</Badge>
            </PanelHeader>
            <PanelBody>
              {SYSTEMS.map((s, i) => (
                <div key={s.id} style={{ marginBottom: 10, cursor: "pointer" }} onClick={() => router.push(`/systems/${s.id}`)}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--text-2)", marginBottom: 4 }}>
                    <span>{s.name}</span>
                    <span style={{ fontFamily: "var(--font-dm-mono)", color: s.progress < 50 ? "var(--coral)" : "var(--text-0)" }}>{s.progress}%</span>
                  </div>
                  <ProgressBar value={s.progress} color={PROGRESS_COLORS[i % PROGRESS_COLORS.length]} />
                </div>
              ))}
            </PanelBody>
          </Panel>

          {/* Timeline */}
          <Panel>
            <PanelHeader><PanelTitle>Execution Timeline</PanelTitle></PanelHeader>
            <PanelBody style={{ padding: "12px 16px" }}>
              <div style={{ position: "relative", paddingLeft: 16 }}>
                <div style={{ position: "absolute", left: 4, top: 0, bottom: 0, width: 1, background: "var(--border-2)" }} />
                {TIMELINE.map((t) => (
                  <div key={t.date} style={{ position: "relative", paddingBottom: 12, paddingLeft: 16 }}>
                    <div style={{
                      position: "absolute", left: -11, top: 3,
                      width: 9, height: 9, borderRadius: "50%",
                      border: `1.5px solid ${t.done ? "var(--teal)" : t.active ? "var(--accent)" : "var(--border-2)"}`,
                      background: t.done ? "var(--teal)" : t.active ? "var(--accent)" : "var(--bg-3)",
                      boxShadow: t.active ? "0 0 0 3px var(--accent-glow)" : "none",
                    }} />
                    <div style={{ fontSize: 8.5, color: "var(--text-3)", fontFamily: "var(--font-dm-mono)", marginBottom: 1 }}>{t.date}</div>
                    <div style={{ fontSize: 10.5, color: t.active ? "var(--accent-2)" : "var(--text-1)" }}>{t.text}{t.active ? " ←" : ""}</div>
                  </div>
                ))}
              </div>
            </PanelBody>
          </Panel>

          {/* Weekly Summary */}
          <Panel>
            <PanelHeader><PanelTitle>Week 20 Snapshot</PanelTitle></PanelHeader>
            <PanelBody style={{ padding: "10px 16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 8 }}>
                {[
                  { v: "+2,140", l: "Enriched", c: "var(--teal)" },
                  { v: "+47", l: "RDV Today", c: "var(--green)" },
                  { v: "+312", l: "Leads MTD", c: "var(--accent-2)" },
                  { v: "2", l: "Blockers", c: "var(--coral)" },
                ].map((s) => (
                  <div key={s.l} style={{ background: "var(--bg-3)", borderRadius: 8, padding: "10px 12px", border: "1px solid var(--border)" }}>
                    <div style={{ fontFamily: "var(--font-syne)", fontSize: 18, fontWeight: 700, color: s.c, letterSpacing: -0.5 }}>{s.v}</div>
                    <div style={{ fontSize: 9, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: 2 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </PanelBody>
          </Panel>
        </div>
      </div>

      {/* Systems Quick View */}
      <SectionHeader title="Systems Health Overview" action="Full Registry" onAction={() => router.push("/systems")} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 8 }}>
        {SYSTEMS.map((s) => (
          <div
            key={s.id}
            onClick={() => router.push(`/systems/${s.id}`)}
            style={{
              background: "var(--bg-2)", border: "1px solid var(--border)",
              borderRadius: 10, padding: "12px 10px", cursor: "pointer",
              textAlign: "center", transition: "all .2s",
            }}
          >
            <div style={{ fontSize: 20, marginBottom: 5 }}>{s.icon}</div>
            <div style={{ fontSize: 9.5, fontWeight: 600, color: "var(--text-0)", marginBottom: 4, lineHeight: 1.2 }}>{s.name}</div>
            <div style={{ fontFamily: "var(--font-syne)", fontSize: 14, fontWeight: 700, color: s.color, marginBottom: 6 }}>{s.progress}%</div>
            <ProgressBar value={s.progress} color="#4F7EFF" height={2} />
            <div style={{ marginTop: 6 }}>
              <Badge type={s.status}>{s.status}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
