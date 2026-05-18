"use client";
import { ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "@/components/providers/ThemeProvider";
import { ActivityFeed } from "@/components/layout/ActivityFeed";
import { AICopilot } from "@/components/layout/AICopilot";

const NAV = [
  {
    group: "Command",
    items: [
      { href: "/dashboard", label: "Executive Dashboard", icon: "⊞" },
      { href: "/impact", label: "Business Impact", icon: "↗" },
      { href: "/roadmap", label: "Transformation Roadmap", icon: "→" },
    ],
  },
  {
    group: "Systems",
    items: [
      { href: "/systems", label: "Systems Registry", icon: "◉", badge: "7" },
      { href: "/map", label: "Connection Map", icon: "⬡" },
      { href: "/dataflow", label: "Data Flow", icon: "≋" },
    ],
  },
  {
    group: "Intelligence",
    items: [
      { href: "/ai-intelligence", label: "AI Intelligence", icon: "✦", badge: "4" },
      { href: "/monitoring", label: "Ops Monitoring", icon: "⏱", badge: "2", badgeType: "critical" },
      { href: "/data", label: "Data Intelligence", icon: "▦" },
      { href: "/team", label: "Team & Ownership", icon: "◎" },
    ],
  },
  {
    group: "Reports",
    items: [{ href: "/reports", label: "Weekly Reports", icon: "≡" }],
  },
];

export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggle } = useTheme();
  const [feedOpen, setFeedOpen] = useState(true);
  const [copilotOpen, setCopilotOpen] = useState(false);

  const currentLabel =
    NAV.flatMap((g) => g.items).find((i) => i.href === pathname)?.label ||
    (pathname.startsWith("/systems/") ? "System Detail" : "Dashboard");

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* ── Sidebar ── */}
      <nav
        style={{
          width: 220, flexShrink: 0, background: "var(--bg-1)",
          borderRight: "1px solid var(--border)",
          display: "flex", flexDirection: "column", height: "100vh",
          position: "sticky", top: 0, zIndex: 200,
        }}
      >
        {/* Logo */}
        <div style={{
          padding: "0 16px", height: 52, display: "flex", alignItems: "center", gap: 10,
          borderBottom: "1px solid var(--border)", flexShrink: 0,
        }}>
          <div style={{
            width: 26, height: 26, borderRadius: 6, flexShrink: 0,
            background: "linear-gradient(135deg, var(--accent), var(--purple))",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "var(--font-syne)", fontSize: 10, fontWeight: 800, color: "#fff",
          }}>EP</div>
          <div>
            <div style={{ fontFamily: "var(--font-syne)", fontSize: 12, fontWeight: 700, color: "var(--text-0)" }}>
              EDICOM PILOT
            </div>
            <div style={{ fontSize: 8, color: "var(--text-3)", letterSpacing: "1.5px", textTransform: "uppercase" }}>
              Command Center
            </div>
          </div>
        </div>

        {/* Nav */}
        <div style={{ flex: 1, overflowY: "auto", padding: "10px 8px" }}>
          {NAV.map((group) => (
            <div key={group.group} style={{ marginBottom: 18 }}>
              <div style={{
                fontSize: 8, letterSpacing: "2px", textTransform: "uppercase",
                color: "var(--text-3)", padding: "4px 8px", marginBottom: 3,
                fontWeight: 600, fontFamily: "var(--font-dm-mono)",
              }}>
                {group.group}
              </div>
              {group.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={{
                      display: "flex", alignItems: "center", gap: 8,
                      padding: "6px 8px", borderRadius: 6,
                      color: active ? "var(--accent-2)" : "var(--text-2)",
                      background: active ? "var(--accent-glow)" : "transparent",
                      fontSize: 12, fontWeight: active ? 500 : 400,
                      textDecoration: "none", transition: "all .15s",
                      position: "relative", marginBottom: 1,
                    }}
                  >
                    {active && (
                      <div style={{
                        position: "absolute", left: -8, top: "50%", transform: "translateY(-50%)",
                        width: 2, height: 14, background: "var(--accent)", borderRadius: "0 2px 2px 0",
                      }} />
                    )}
                    <span style={{ fontSize: 13, opacity: active ? 1 : 0.7 }}>{item.icon}</span>
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {item.badge && (
                      <span style={{
                        fontSize: 8.5, fontWeight: 700, padding: "1px 5px", borderRadius: 99,
                        background: item.badgeType === "critical" ? "var(--coral-dim)" : "var(--accent-glow)",
                        color: item.badgeType === "critical" ? "var(--coral)" : "var(--accent-2)",
                      }}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* User */}
        <div style={{ padding: "10px 8px", borderTop: "1px solid var(--border)", flexShrink: 0 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8, padding: "6px 8px",
            borderRadius: 6, cursor: "pointer",
          }}>
            <div style={{
              width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
              background: "linear-gradient(135deg, var(--accent), var(--purple))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 9, fontWeight: 700, color: "#fff",
            }}>DG</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 500, color: "var(--text-1)" }}>Direction Générale</div>
              <div style={{ fontSize: 9, color: "var(--text-3)" }}>Executive Access</div>
            </div>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--green)", flexShrink: 0 }} className="pulse" />
          </div>
        </div>
      </nav>

      {/* ── Main ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
        {/* Topbar */}
        <div style={{
          height: 52, flexShrink: 0, background: "var(--bg-1)",
          borderBottom: "1px solid var(--border)",
          display: "flex", alignItems: "center", gap: 12, padding: "0 20px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              style={{ fontSize: 11, color: "var(--text-2)", cursor: "pointer", fontFamily: "var(--font-syne)", fontWeight: 600 }}
              onClick={() => router.push("/dashboard")}
            >EDICOM PILOT</span>
            <span style={{ color: "var(--text-3)", fontSize: 10 }}>›</span>
            <span style={{ fontSize: 11, color: "var(--text-0)", fontFamily: "var(--font-syne)", fontWeight: 700 }}>
              {currentLabel}
            </span>
          </div>

          {/* Center live indicator */}
          <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 5,
              padding: "3px 10px", borderRadius: 99,
              background: "var(--green-dim)", border: "1px solid rgba(62,207,142,0.2)",
              fontSize: 9, color: "var(--green)", fontWeight: 600, letterSpacing: "0.5px",
            }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--green)" }} className="pulse" />
              LIVE · Synced 2s ago
            </div>
          </div>

          {/* Right controls */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* Theme toggle */}
            <div style={{
              display: "flex", alignItems: "center", gap: 2, padding: 3,
              borderRadius: 99, background: "var(--bg-3)", border: "1px solid var(--border)",
            }}>
              {["dark", "light"].map((t) => (
                <button
                  key={t}
                  onClick={toggle}
                  style={{
                    width: 24, height: 24, borderRadius: 99, border: "none",
                    background: theme === t ? "var(--bg-1)" : "transparent",
                    cursor: "pointer", fontSize: 12,
                    boxShadow: theme === t ? "var(--shadow)" : "none",
                    transition: "all .2s",
                  }}
                >
                  {t === "dark" ? "🌙" : "☀️"}
                </button>
              ))}
            </div>

            <button
              onClick={() => setFeedOpen(!feedOpen)}
              style={{
                width: 28, height: 28, borderRadius: 6, border: "1px solid var(--border-2)",
                background: feedOpen ? "var(--accent-glow)" : "transparent",
                cursor: "pointer", fontSize: 13, color: "var(--text-2)",
              }}
              title="Activity Feed"
            >
              ≋
            </button>

            <button
              onClick={() => setCopilotOpen(true)}
              style={{
                display: "flex", alignItems: "center", gap: 5,
                padding: "4px 12px", borderRadius: 6, border: "none",
                background: "var(--accent)", color: "#fff",
                fontSize: 11, fontWeight: 500, cursor: "pointer",
              }}
            >
              ✦ AI Copilot
            </button>
          </div>
        </div>

        {/* Workspace */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          <div style={{ flex: 1, overflowY: "auto", padding: 20 }} className="page-in">
            {children}
          </div>

          {feedOpen && (
            <div style={{
              width: 260, flexShrink: 0,
              borderLeft: "1px solid var(--border)",
              background: "var(--bg-1)",
              display: "flex", flexDirection: "column",
              overflow: "hidden",
            }}>
              <ActivityFeed />
            </div>
          )}
        </div>
      </div>

      {/* AI Copilot */}
      <AICopilot open={copilotOpen} onClose={() => setCopilotOpen(false)} />
    </div>
  );
}
