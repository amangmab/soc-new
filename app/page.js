'use client'

import { useState, useEffect, useRef } from "react"

const SITE_NAME = "soc.new"
const TAGLINE = "The entry-level cybersecurity resource hub built by someone still in the trenches."

function useTypingEffect(text, speed = 40, startDelay = 0) {
  const [displayed, setDisplayed] = useState("")
  const [started, setStarted] = useState(false)
  useEffect(() => {
    const delayTimer = setTimeout(() => setStarted(true), startDelay)
    return () => clearTimeout(delayTimer)
  }, [startDelay])
  useEffect(() => {
    if (!started) return
    if (displayed.length < text.length) {
      const timer = setTimeout(() => setDisplayed(text.slice(0, displayed.length + 1)), speed)
      return () => clearTimeout(timer)
    }
  }, [displayed, text, speed, started])
  return displayed
}

function Counter({ end, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  useEffect(() => {
    if (!visible) return
    let start = 0
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) { setCount(end); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [visible, end, duration])
  return <span ref={ref}>{count}{suffix}</span>
}

function Cursor() {
  const [on, setOn] = useState(true)
  useEffect(() => { const t = setInterval(() => setOn(v => !v), 530); return () => clearInterval(t) }, [])
  return <span style={{ color: "#00ffc8", fontWeight: 700, opacity: on ? 1 : 0 }}>▌</span>
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", h)
    return () => window.removeEventListener("scroll", h)
  }, [])
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 clamp(1.5rem, 4vw, 4rem)",
      height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(8,10,16,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0,255,200,0.08)" : "1px solid transparent",
      transition: "all 0.3s ease",
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: "#00ffc8", fontSize: 14, opacity: 0.5 }}>~/</span>
        <span style={{ color: "#e2e8f0", fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em" }}>{SITE_NAME}</span>
      </div>
      <div style={{ display: "flex", gap: "clamp(1rem, 3vw, 2.5rem)", alignItems: "center", fontSize: 13 }}>
        {["Labs", "Resources", "Job Board", "Kit"].map(item => (
          <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} style={{
            color: "#94a3b8", textDecoration: "none", transition: "color 0.2s", cursor: "pointer"
          }}
            onMouseEnter={e => e.target.style.color = "#00ffc8"}
            onMouseLeave={e => e.target.style.color = "#94a3b8"}
          >{item}</a>
        ))}
        <a href="#kit" style={{
          background: "rgba(0,255,200,0.1)", border: "1px solid rgba(0,255,200,0.3)",
          color: "#00ffc8", padding: "6px 16px", borderRadius: 6, textDecoration: "none",
          fontSize: 13, fontWeight: 600, transition: "all 0.2s", cursor: "pointer"
        }}>Get the Kit →</a>
      </div>
    </nav>
  )
}

function Hero() {
  const typed = useTypingEffect("$ whoami --aspiring-soc-analyst", 45, 500)
  const [fadeIn, setFadeIn] = useState(false)
  useEffect(() => { setTimeout(() => setFadeIn(true), 300) }, [])
  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "120px clamp(1.5rem, 6vw, 8rem) 80px", position: "relative", overflow: "hidden"
    }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(0,255,200,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,200,0.03) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 70%)"
      }} />
      <div style={{
        position: "absolute", top: "15%", right: "10%", width: 500, height: 500,
        background: "radial-gradient(circle, rgba(0,255,200,0.06) 0%, transparent 70%)",
        borderRadius: "50%", filter: "blur(40px)", pointerEvents: "none"
      }} />
      <div style={{
        opacity: fadeIn ? 1 : 0, transform: fadeIn ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)", maxWidth: 800
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: "clamp(14px, 2vw, 16px)",
          color: "#64748b", marginBottom: 24, display: "flex", alignItems: "center", gap: 4
        }}>
          <span style={{ color: "#00ffc8", opacity: 0.7 }}>{typed}</span>
          {typed.length < "$ whoami --aspiring-soc-analyst".length && <Cursor />}
        </div>
        <h1 style={{
          fontFamily: "'Space Grotesk', 'Inter', sans-serif",
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 800,
          lineHeight: 1.05, letterSpacing: "-0.03em", color: "#f1f5f9", margin: "0 0 24px 0"
        }}>
          Stop studying.<br />
          <span style={{ color: "#00ffc8" }}>Start detecting.</span>
        </h1>
        <p style={{
          fontSize: "clamp(1rem, 2.2vw, 1.25rem)", color: "#94a3b8",
          lineHeight: 1.6, maxWidth: 580, margin: "0 0 40px 0", fontFamily: "'Inter', sans-serif"
        }}>
          {TAGLINE} Hands-on lab configs, KQL queries, detection rules, resume
          templates, and a curated job board for the Baltimore-DC corridor and beyond.
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <a href="#kit" style={{
            background: "#00ffc8", color: "#080a10", padding: "14px 32px",
            borderRadius: 8, textDecoration: "none", fontWeight: 700, fontSize: 15,
            fontFamily: "'Inter', sans-serif",
            boxShadow: "0 0 30px rgba(0,255,200,0.2), 0 0 60px rgba(0,255,200,0.1)",
            transition: "all 0.25s", cursor: "pointer", border: "none"
          }}>Get the SOC Starter Kit — $49</a>
          <a href="#labs" style={{
            background: "transparent", color: "#e2e8f0", padding: "14px 32px",
            borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 15,
            fontFamily: "'Inter', sans-serif",
            border: "1px solid rgba(255,255,255,0.12)", transition: "all 0.25s", cursor: "pointer"
          }}>Browse Free Labs ↓</a>
        </div>
      </div>
    </section>
  )
}

function StatsBar() {
  return (
    <section style={{
      display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: 1, background: "rgba(0,255,200,0.05)",
      borderTop: "1px solid rgba(0,255,200,0.08)", borderBottom: "1px solid rgba(0,255,200,0.08)"
    }}>
      {[
        { value: 12, suffix: "+", label: "Lab Walkthroughs" },
        { value: 50, suffix: "+", label: "KQL Detection Rules" },
        { value: 200, suffix: "+", label: "Curated Job Listings" },
        { value: 4.0, suffix: " GPA", label: "Built by a Student" }
      ].map((s, i) => (
        <div key={i} style={{ padding: "32px 24px", textAlign: "center", background: "rgba(8,10,16,0.6)" }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: 32,
            fontWeight: 800, color: "#00ffc8", marginBottom: 6
          }}><Counter end={s.value} suffix={s.suffix} /></div>
          <div style={{
            fontFamily: "'Inter', sans-serif", fontSize: 13,
            color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em"
          }}>{s.label}</div>
        </div>
      ))}
    </section>
  )
}

const LABS = [
  { title: "Wazuh Mini SOC Lab", tags: ["SIEM", "MITRE ATT&CK", "Ubuntu"], desc: "Full SOC environment with Wazuh manager, agents, and custom correlation rules. Detect brute force, privilege escalation, and lateral movement.", status: "FREE" },
  { title: "Active Directory Attack & Defense", tags: ["AD", "Kerberoasting", "BloodHound"], desc: "Build a vulnerable AD environment, attack it with real TTPs, then defend it. Covers Kerberoasting, AS-REP roasting, DCSync, and Golden Ticket.", status: "FREE" },
  { title: "Vulnerability Management with Nessus + Azure", tags: ["Nessus", "Azure VMs", "Remediation"], desc: "Spin up vulnerable Azure VMs, scan with Tenable Nessus, prioritize findings, and document the remediation lifecycle.", status: "FREE" },
  { title: "Azure Sentinel Detection Engineering", tags: ["KQL", "Sentinel", "Analytics Rules"], desc: "Ingest logs into Azure Sentinel, write KQL queries, build analytics rules, and create automated playbooks for incident response.", status: "KIT" },
  { title: "SOC Analyst Triage Simulator", tags: ["Incident Response", "Triage", "PCAP"], desc: "Practice real alert triage workflows. Analyze PCAPs, correlate log sources, determine true vs false positives, and write incident reports.", status: "KIT" },
  { title: "OT/ICS Security Foundations", tags: ["SCADA", "Modbus", "NIST 800-82"], desc: "Introduction to OT/ICS security concepts. Covers Purdue Model, SCADA protocols, and critical infrastructure threat landscape.", status: "KIT" }
]

function LabCard({ lab, index }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{
      background: hovered ? "rgba(0,255,200,0.03)" : "rgba(255,255,255,0.02)",
      border: `1px solid ${hovered ? "rgba(0,255,200,0.2)" : "rgba(255,255,255,0.06)"}`,
      borderRadius: 12, padding: 28, transition: "all 0.3s ease",
      transform: hovered ? "translateY(-4px)" : "translateY(0)", cursor: "pointer", position: "relative", overflow: "hidden"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#64748b", opacity: 0.6 }}>LAB-{String(index + 1).padStart(3, "0")}</span>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700,
          color: lab.status === "FREE" ? "#00ffc8" : "#f59e0b",
          background: lab.status === "FREE" ? "rgba(0,255,200,0.1)" : "rgba(245,158,11,0.1)",
          padding: "3px 10px", borderRadius: 4
        }}>{lab.status}</span>
      </div>
      <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 700, color: "#f1f5f9", margin: "0 0 12px 0", lineHeight: 1.3 }}>{lab.title}</h3>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#94a3b8", lineHeight: 1.6, margin: "0 0 20px 0" }}>{lab.desc}</p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {lab.tags.map(tag => (
          <span key={tag} style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#64748b",
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)",
            padding: "4px 10px", borderRadius: 4
          }}>{tag}</span>
        ))}
      </div>
    </div>
  )
}

function Labs() {
  return (
    <section id="labs" style={{ padding: "100px clamp(1.5rem, 6vw, 8rem)" }}>
      <div style={{ marginBottom: 56, maxWidth: 600 }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#00ffc8", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16, display: "block" }}>// Hands-on Labs</span>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#f1f5f9", margin: "0 0 16px 0", lineHeight: 1.1 }}>Real configs. Real attacks. Real detections.</h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#64748b", lineHeight: 1.6, margin: 0 }}>Every lab comes with full setup instructions, config files, MITRE ATT&CK mappings, and detection rules you can deploy in your own environment.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 20 }}>
        {LABS.map((lab, i) => <LabCard key={i} lab={lab} index={i} />)}
      </div>
    </section>
  )
}

function DetectionRules() {
  const rules = [
    { name: "Brute Force RDP Detection", severity: "HIGH", technique: "T1110.001" },
    { name: "Suspicious PowerShell Execution", severity: "CRITICAL", technique: "T1059.001" },
    { name: "Kerberoasting Activity", severity: "HIGH", technique: "T1558.003" },
    { name: "Lateral Movement via PsExec", severity: "CRITICAL", technique: "T1021.002" },
    { name: "Data Exfiltration over DNS", severity: "MEDIUM", technique: "T1048.003" },
    { name: "Privilege Escalation via Token Manipulation", severity: "HIGH", technique: "T1134.001" },
  ]
  const severityColor = { CRITICAL: "#ef4444", HIGH: "#f59e0b", MEDIUM: "#3b82f6" }
  return (
    <section id="resources" style={{ padding: "100px clamp(1.5rem, 6vw, 8rem)", background: "rgba(0,255,200,0.01)", borderTop: "1px solid rgba(0,255,200,0.06)" }}>
      <div style={{ marginBottom: 48, maxWidth: 600 }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#00ffc8", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16, display: "block" }}>// Detection Library</span>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#f1f5f9", margin: "0 0 16px 0", lineHeight: 1.1 }}>KQL queries you can actually use.</h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#64748b", lineHeight: 1.6, margin: 0 }}>Copy-paste detection rules mapped to MITRE ATT&CK. Each one tested in a live Sentinel workspace.</p>
      </div>
      <div style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, overflow: "hidden", fontFamily: "'JetBrains Mono', monospace" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ef4444" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#f59e0b" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#22c55e" }} />
          <span style={{ fontSize: 12, color: "#64748b", marginLeft: 12 }}>detection_rules.kql</span>
        </div>
        {rules.map((rule, i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "1fr 100px 120px",
            padding: "14px 20px", borderBottom: i < rules.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
            alignItems: "center", fontSize: 13, gap: 16
          }}>
            <span style={{ color: "#e2e8f0" }}>{rule.name}</span>
            <span style={{ color: severityColor[rule.severity], fontSize: 11, fontWeight: 700, textAlign: "center" }}>{rule.severity}</span>
            <span style={{ color: "#64748b", fontSize: 11, background: "rgba(255,255,255,0.04)", padding: "3px 8px", borderRadius: 4, textAlign: "center" }}>{rule.technique}</span>
          </div>
        ))}
        <div style={{ padding: "14px 20px", textAlign: "center" }}>
          <span style={{ color: "#00ffc8", fontSize: 12, cursor: "pointer" }}>View all 50+ rules →</span>
        </div>
      </div>
    </section>
  )
}

function Kit() {
  const includes = [
    { icon: "📦", title: "Full Lab Configs", desc: "Docker compose files, Wazuh configs, Sentinel templates" },
    { icon: "🔍", title: "50+ KQL Detection Rules", desc: "Tested queries mapped to MITRE ATT&CK techniques" },
    { icon: "📄", title: "Resume + Cover Letter Templates", desc: "Tailored for SOC/IR/OT roles with NIST and MITRE framing" },
    { icon: "🎯", title: "Interview Prep Pack", desc: "Scenario-based questions, triage walkthroughs, log analysis exercises" },
    { icon: "🗺️", title: "Cert Roadmap", desc: "Priority-ranked certification path: Security+, SC-200, CySA+, and beyond" },
    { icon: "⚡", title: "Claude Code Security Skills", desc: "Pre-built skill files for cybersecurity workflows and automation" },
  ]
  return (
    <section id="kit" style={{ padding: "100px clamp(1.5rem, 6vw, 8rem)", borderTop: "1px solid rgba(0,255,200,0.06)" }}>
      <div style={{
        maxWidth: 900, margin: "0 auto",
        background: "linear-gradient(135deg, rgba(0,255,200,0.04) 0%, rgba(0,100,200,0.04) 100%)",
        border: "1px solid rgba(0,255,200,0.12)", borderRadius: 20,
        padding: "clamp(2rem, 5vw, 4rem)", position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: -100, right: -100, width: 300, height: 300,
          background: "radial-gradient(circle, rgba(0,255,200,0.08) 0%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none"
        }} />
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#f59e0b", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16, display: "block" }}>// The Kit</span>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 800, color: "#f1f5f9", margin: "0 0 8px 0", lineHeight: 1.15 }}>SOC Starter Kit</h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#94a3b8", lineHeight: 1.6, margin: "0 0 36px 0", maxWidth: 520 }}>Everything I wish I had when I started. Lab configs, detection rules, job search templates, interview prep, all in one bundle.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 16, marginBottom: 40 }}>
          {includes.map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: 16, background: "rgba(0,0,0,0.2)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.04)" }}>
              <span style={{ fontSize: 22, flexShrink: 0, marginTop: 2 }}>{item.icon}</span>
              <div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, color: "#e2e8f0", marginBottom: 4 }}>{item.title}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#64748b", lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <div>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 48, fontWeight: 800, color: "#00ffc8" }}>$49</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#64748b", marginLeft: 8 }}>one-time</span>
          </div>
          <button style={{
            background: "#00ffc8", color: "#080a10", padding: "16px 40px", borderRadius: 10,
            border: "none", fontWeight: 700, fontSize: 16, fontFamily: "'Inter', sans-serif",
            cursor: "pointer", boxShadow: "0 0 40px rgba(0,255,200,0.25)", transition: "all 0.25s"
          }}>Get the Kit →</button>
        </div>
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#475569", margin: "20px 0 0 0" }}>Instant download. Lifetime updates. No subscription.</p>
      </div>
    </section>
  )
}

function EmailCapture() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  return (
    <section style={{ padding: "80px clamp(1.5rem, 6vw, 8rem)", borderTop: "1px solid rgba(0,255,200,0.06)", textAlign: "center" }}>
      <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 700, color: "#f1f5f9", margin: "0 0 12px 0" }}>Get weekly dispatches from the SOC grind.</h3>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: "#64748b", margin: "0 0 32px 0" }}>New detection rules, lab writeups, job market intel, and what I'm learning each week.</p>
      {!submitted ? (
        <div style={{ display: "flex", gap: 12, maxWidth: 460, margin: "0 auto", flexWrap: "wrap", justifyContent: "center" }}>
          <input type="email" placeholder="analyst@soc.new" value={email} onChange={e => setEmail(e.target.value)}
            style={{
              flex: "1 1 260px", padding: "14px 20px", background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#e2e8f0",
              fontSize: 14, fontFamily: "'JetBrains Mono', monospace", outline: "none"
            }} />
          <button onClick={() => { if (email) setSubmitted(true) }}
            style={{
              padding: "14px 28px", background: "rgba(0,255,200,0.1)",
              border: "1px solid rgba(0,255,200,0.3)", borderRadius: 8,
              color: "#00ffc8", fontWeight: 600, fontSize: 14,
              fontFamily: "'Inter', sans-serif", cursor: "pointer"
            }}>Subscribe</button>
        </div>
      ) : (
        <div style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: 14, color: "#00ffc8",
          padding: 20, background: "rgba(0,255,200,0.05)", borderRadius: 8,
          maxWidth: 460, margin: "0 auto"
        }}>✓ You're in. First dispatch incoming.</div>
      )}
    </section>
  )
}

function Footer() {
  return (
    <footer style={{
      padding: "40px clamp(1.5rem, 6vw, 8rem)", borderTop: "1px solid rgba(255,255,255,0.04)",
      display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16
    }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "#475569" }}>
        <span style={{ color: "#00ffc8", opacity: 0.5 }}>~/</span>{SITE_NAME} — Built with Claude Code
      </div>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#334155" }}>
        © {new Date().getFullYear()} — All rights reserved.
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <>
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
        background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)",
        pointerEvents: "none", zIndex: 9999
      }} />
      <Nav />
      <Hero />
      <StatsBar />
      <Labs />
      <DetectionRules />
      <Kit />
      <EmailCapture />
      <Footer />
    </>
  )
}
