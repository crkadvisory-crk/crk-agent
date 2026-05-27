import { useState, useEffect } from "react";

const BRAND = {
  name: "CRK Advisory",
  tagline: "Global Financial Consulting",
  website: "www.crkadvisory.com",
  services: [
    "Bookkeeping & Accounting",
    "International Tax (GST, VAT, Corporate Tax)",
    "Payroll Management",
    "Cross-border Tax Structuring",
    "Financial Reporting (IFRS & GAAP)",
    "Business Advisory",
    "UAE/GCC Compliance (VAT, WPS, Free Zone)",
    "India Taxation",
  ],
  markets: ["India", "UAE", "Qatar", "Saudi Arabia", "GCC", "UK", "US"],
  tools: ["QuickBooks", "Xero", "Tally"],
};

const POST_TOPICS = [
  { label: "UAE Corporate Tax Update", category: "Tax Insights" },
  { label: "GST Filing Tips for Indian Businesses", category: "Tax Insights" },
  { label: "Cross-border Tax Planning", category: "Strategy" },
  { label: "IFRS vs GAAP: Key Differences", category: "Accounting" },
  { label: "WPS Compliance for GCC Employers", category: "Payroll" },
  { label: "Free Zone Setup in UAE", category: "Business Advisory" },
  { label: "Audit-Ready Bookkeeping Practices", category: "Accounting" },
  { label: "VAT Compliance in Gulf Region", category: "Tax Insights" },
  { label: "ZATCA/Zakat Compliance Saudi Arabia", category: "Tax Insights" },
  { label: "Xero vs QuickBooks for SMEs", category: "Tech" },
  { label: "Financial Planning for Startups", category: "Strategy" },
  { label: "Global Payroll Management", category: "Payroll" },
];

const CONNECTION_PROFILES = [
  { type: "CFO / Finance Director", reason: "Peer networking & referrals" },
  { type: "CA / CPA Professionals", reason: "Professional network expansion" },
  { type: "Startup Founders (India/UAE)", reason: "Potential clients" },
  { type: "Tax Consultants & Advisors", reason: "Partnership opportunities" },
  { type: "HR/Payroll Managers", reason: "Payroll service leads" },
  { type: "Business Owners (GCC)", reason: "Direct client acquisition" },
  { type: "Investment Bankers", reason: "Referral partnerships" },
  { type: "Corporate Lawyers", reason: "Cross-referral network" },
];

const SCHEDULES = [
  { time: "08:00 AM", label: "Morning Post", active: true },
  { time: "12:30 PM", label: "Midday Engagement", active: true },
  { time: "06:00 PM", label: "Evening Connection Requests", active: true },
];

const TABS = ["Post Generator", "Connection Strategy", "Lead Pipeline", "Scheduler", "Analytics"];

const COLORS = {
  bg: "#0a0f1e",
  card: "#111827",
  border: "#1e293b",
  accent: "#0ea5e9",
  gold: "#f59e0b",
  green: "#10b981",
  red: "#ef4444",
  text: "#e2e8f0",
  muted: "#64748b",
};

// ─── Shared API call (uses /api/generate proxy on Vercel) ───────────────────
async function callClaude(prompt, maxTokens = 1000) {
  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: maxTokens,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await res.json();
  return data.content?.map((b) => b.text || "").join("") || "";
}

// ─── Components ─────────────────────────────────────────────────────────────

function TypewriterText({ text, speed = 18 }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) { setDisplayed(text.slice(0, i + 1)); i++; }
      else { setDone(true); clearInterval(interval); }
    }, speed);
    return () => clearInterval(interval);
  }, [text]);
  return (
    <span>
      {displayed}
      {!done && <span style={{ animation: "blink 1s infinite", color: COLORS.accent }}>|</span>}
    </span>
  );
}

function StatusBadge({ status }) {
  const map = {
    live: { color: COLORS.green, label: "● LIVE" },
    pending: { color: COLORS.gold, label: "◐ PENDING" },
    draft: { color: COLORS.muted, label: "○ DRAFT" },
    sent: { color: COLORS.accent, label: "✓ SENT" },
  };
  const s = map[status] || map.draft;
  return (
    <span style={{ color: s.color, fontSize: 11, fontFamily: "monospace", fontWeight: 700, letterSpacing: 1 }}>
      {s.label}
    </span>
  );
}

// ─── Tab: Post Generator ────────────────────────────────────────────────────
function PostGenerator() {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [postType, setPostType] = useState("thought-leadership");
  const [loading, setLoading] = useState(false);
  const [generatedPost, setGeneratedPost] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const POST_TYPES = [
    { id: "thought-leadership", label: "Thought Leadership" },
    { id: "tip", label: "Quick Tax/Finance Tip" },
    { id: "case-study", label: "Client Win Story" },
    { id: "news-comment", label: "Industry News Comment" },
    { id: "partnership", label: "Partnership Proposal" },
  ];

  const generatePost = async () => {
    if (!selectedTopic) return;
    setLoading(true);
    setGeneratedPost("");
    setError("");
    const typeDesc = POST_TYPES.find((t) => t.id === postType)?.label || postType;
    const prompt = `You are a senior LinkedIn content strategist for CRK Advisory, a global financial consulting firm specializing in: ${BRAND.services.join(", ")}. They operate across: ${BRAND.markets.join(", ")}. Website: ${BRAND.website}.

Write a compelling LinkedIn post for CRK Advisory about: "${selectedTopic.label}" (Category: ${selectedTopic.category}).
Post type: ${typeDesc}.

Requirements:
- Professional yet approachable tone
- 150-250 words
- Start with a strong hook (question or bold statement)
- Include 1-2 relevant statistics or insights if applicable
- End with a clear CTA (consultation, comment, or website visit)
- Add 5-7 relevant hashtags at the end
- Include relevant emojis tastefully
- Mention CRK Advisory naturally
- Do NOT use markdown headers or bullet points — write as flowing LinkedIn text

Output only the post text, nothing else.`;

    try {
      const text = await callClaude(prompt, 1000);
      setGeneratedPost(text);
    } catch (e) {
      setError("Failed to generate post. Please check your API key and try again.");
    }
    setLoading(false);
  };

  const copy = () => {
    navigator.clipboard.writeText(generatedPost);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
      <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <label style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 2, display: "block", marginBottom: 8 }}>SELECT TOPIC</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {POST_TOPICS.map((t) => (
              <button key={t.label} onClick={() => setSelectedTopic(t)} style={{
                padding: "6px 12px", borderRadius: 6,
                border: `1px solid ${selectedTopic?.label === t.label ? COLORS.accent : COLORS.border}`,
                background: selectedTopic?.label === t.label ? `${COLORS.accent}22` : "transparent",
                color: selectedTopic?.label === t.label ? COLORS.accent : COLORS.muted,
                fontSize: 12, cursor: "pointer", transition: "all 0.2s",
              }}>{t.label}</button>
            ))}
          </div>
        </div>

        <div>
          <label style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 2, display: "block", marginBottom: 8 }}>POST TYPE</label>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {POST_TYPES.map((t) => (
              <button key={t.id} onClick={() => setPostType(t.id)} style={{
                padding: "10px 14px", borderRadius: 8,
                border: `1px solid ${postType === t.id ? COLORS.gold : COLORS.border}`,
                background: postType === t.id ? `${COLORS.gold}15` : "transparent",
                color: postType === t.id ? COLORS.gold : COLORS.muted,
                fontSize: 13, cursor: "pointer", textAlign: "left", transition: "all 0.2s",
              }}>{t.label}</button>
            ))}
          </div>
        </div>

        <button onClick={generatePost} disabled={!selectedTopic || loading} style={{
          padding: "14px 20px", borderRadius: 10, border: "none",
          background: selectedTopic && !loading ? `linear-gradient(135deg, ${COLORS.accent}, #6366f1)` : COLORS.border,
          color: selectedTopic && !loading ? "#fff" : COLORS.muted,
          fontSize: 14, fontWeight: 700, cursor: selectedTopic && !loading ? "pointer" : "not-allowed", letterSpacing: 1,
        }}>
          {loading ? "⚙ GENERATING..." : "⚡ GENERATE POST"}
        </button>
      </div>

      <div style={{ flex: "2 1 400px" }}>
        <div style={{ minHeight: 320, background: "#0d1b2a", borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 20, position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 42, height: 42, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.accent}, #6366f1)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 14, color: "#fff" }}>CRK</div>
            <div>
              <div style={{ color: COLORS.text, fontWeight: 700, fontSize: 14 }}>CRK Advisory</div>
              <div style={{ color: COLORS.muted, fontSize: 12 }}>Global Financial Consulting · Just now</div>
            </div>
          </div>
          <div style={{ color: COLORS.text, fontSize: 14, lineHeight: 1.7, minHeight: 200 }}>
            {loading ? <div style={{ color: COLORS.muted, fontStyle: "italic" }}><TypewriterText text="Crafting your LinkedIn post..." /></div>
              : error ? <div style={{ color: COLORS.red }}>{error}</div>
              : generatedPost ? <TypewriterText text={generatedPost} speed={8} />
              : <div style={{ color: COLORS.muted, fontStyle: "italic" }}>Select a topic and post type, then click Generate...</div>}
          </div>
          {generatedPost && !loading && (
            <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
              <button onClick={copy} style={{ padding: "8px 16px", borderRadius: 8, border: `1px solid ${COLORS.green}`, background: copied ? `${COLORS.green}22` : "transparent", color: COLORS.green, fontSize: 12, cursor: "pointer", fontWeight: 700 }}>
                {copied ? "✓ COPIED!" : "📋 COPY POST"}
              </button>
              <button onClick={generatePost} style={{ padding: "8px 16px", borderRadius: 8, border: `1px solid ${COLORS.accent}`, background: "transparent", color: COLORS.accent, fontSize: 12, cursor: "pointer", fontWeight: 700 }}>↻ REGENERATE</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Tab: Connection Strategy ───────────────────────────────────────────────
function ConnectionStrategy() {
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [msgType, setMsgType] = useState("connection");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const MSG_TYPES = [
    { id: "connection", label: "Connection Request Note" },
    { id: "partnership", label: "Partnership Proposal" },
    { id: "proposal", label: "Business Proposal" },
    { id: "discussion", label: "Topic Discussion Starter" },
  ];

  const generateMessage = async () => {
    if (!selectedProfile) return;
    setLoading(true);
    setMessage("");
    setError("");
    const typeDesc = MSG_TYPES.find((t) => t.id === msgType)?.label;
    const prompt = `You are a senior business development professional at CRK Advisory, a global financial consulting firm.
Services: ${BRAND.services.join(", ")}.
Markets: ${BRAND.markets.join(", ")}.
Website: ${BRAND.website}.

Write a LinkedIn ${typeDesc} for reaching out to: ${selectedProfile.type}
Reason for reaching out: ${selectedProfile.reason}

Requirements:
- ${msgType === "connection" ? "Maximum 300 characters (LinkedIn limit)" : "100-200 words"}
- Personalized, warm, professional tone
- Clear value proposition for CRK Advisory
- No generic templates — make it specific and genuine
- End with a soft CTA

Output ONLY the message text.`;

    try {
      const text = await callClaude(prompt, 600);
      setMessage(text);
    } catch (e) {
      setError("Failed to generate. Please try again.");
    }
    setLoading(false);
  };

  const copy = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
      <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <label style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 2, display: "block", marginBottom: 8 }}>TARGET PROFILE TYPE</label>
          {CONNECTION_PROFILES.map((p) => (
            <div key={p.type} onClick={() => setSelectedProfile(p)} style={{
              padding: "12px 14px", marginBottom: 8, borderRadius: 8,
              border: `1px solid ${selectedProfile?.type === p.type ? COLORS.accent : COLORS.border}`,
              background: selectedProfile?.type === p.type ? `${COLORS.accent}15` : "transparent",
              cursor: "pointer", transition: "all 0.2s",
            }}>
              <div style={{ color: COLORS.text, fontSize: 13, fontWeight: 600 }}>{p.type}</div>
              <div style={{ color: COLORS.muted, fontSize: 11, marginTop: 2 }}>{p.reason}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: "2 1 380px", display: "flex", flexDirection: "column", gap: 14 }}>
        <div>
          <label style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 2, display: "block", marginBottom: 8 }}>MESSAGE TYPE</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {MSG_TYPES.map((t) => (
              <button key={t.id} onClick={() => setMsgType(t.id)} style={{
                padding: "8px 14px", borderRadius: 6,
                border: `1px solid ${msgType === t.id ? COLORS.gold : COLORS.border}`,
                background: msgType === t.id ? `${COLORS.gold}15` : "transparent",
                color: msgType === t.id ? COLORS.gold : COLORS.muted,
                fontSize: 12, cursor: "pointer",
              }}>{t.label}</button>
            ))}
          </div>
        </div>
        <button onClick={generateMessage} disabled={!selectedProfile || loading} style={{
          padding: "12px 20px", borderRadius: 10, border: "none",
          background: selectedProfile && !loading ? `linear-gradient(135deg, #6366f1, ${COLORS.accent})` : COLORS.border,
          color: selectedProfile && !loading ? "#fff" : COLORS.muted,
          fontSize: 14, fontWeight: 700, cursor: selectedProfile && !loading ? "pointer" : "not-allowed",
        }}>
          {loading ? "⚙ GENERATING..." : "✉ GENERATE MESSAGE"}
        </button>
        <div style={{ minHeight: 200, background: "#0d1b2a", borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 18 }}>
          {loading ? <div style={{ color: COLORS.muted, fontStyle: "italic" }}><TypewriterText text="Crafting personalized outreach..." /></div>
            : error ? <div style={{ color: COLORS.red }}>{error}</div>
            : message ? (
              <>
                <div style={{ color: COLORS.text, fontSize: 14, lineHeight: 1.7 }}><TypewriterText text={message} speed={10} /></div>
                <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
                  <button onClick={copy} style={{ padding: "8px 16px", borderRadius: 8, border: `1px solid ${COLORS.green}`, background: "transparent", color: COLORS.green, fontSize: 12, cursor: "pointer", fontWeight: 700 }}>
                    {copied ? "✓ COPIED!" : "📋 COPY"}
                  </button>
                  <button onClick={generateMessage} style={{ padding: "8px 16px", borderRadius: 8, border: `1px solid ${COLORS.accent}`, background: "transparent", color: COLORS.accent, fontSize: 12, cursor: "pointer", fontWeight: 700 }}>↻ REGENERATE</button>
                </div>
                {msgType === "connection" && (
                  <div style={{ marginTop: 8, color: message.length > 300 ? COLORS.red : COLORS.muted, fontSize: 11 }}>
                    Characters: {message.length}/300 {message.length > 300 && "⚠ Too long for LinkedIn!"}
                  </div>
                )}
              </>
            ) : <div style={{ color: COLORS.muted, fontStyle: "italic" }}>Select a target profile and message type, then generate...</div>}
        </div>
      </div>
    </div>
  );
}

// ─── Tab: Lead Pipeline ─────────────────────────────────────────────────────
function LeadPipeline() {
  const [source, setSource] = useState("LinkedIn Search");
  const [industry, setIndustry] = useState("Manufacturing");
  const [region, setRegion] = useState("UAE");
  const [loading, setLoading] = useState(false);
  const [leads, setLeads] = useState([]);
  const [error, setError] = useState("");

  const SOURCES = ["LinkedIn Search", "Company Website", "Industry Event", "Referral", "Cold Outreach"];
  const INDUSTRIES = ["Manufacturing", "Trading", "Tech Startup", "Real Estate", "Hospitality", "Healthcare", "Retail", "Consulting"];
  const REGIONS = ["UAE", "India", "Qatar", "Saudi Arabia", "UK", "US", "GCC"];

  const generateLeads = async () => {
    setLoading(true);
    setLeads([]);
    setError("");
    const prompt = `You are a lead generation specialist for CRK Advisory, a global financial consulting firm. Services: ${BRAND.services.join(", ")}.

Generate 5 realistic fictional lead profiles for CRK Advisory targeting:
- Source: ${source}
- Industry: ${industry}
- Region: ${region}

Output ONLY a valid JSON array, no markdown, no explanation:
[{"name":"Full Name","title":"Job Title","company":"Company Name","location":"City, Country","painPoint":"Specific financial/tax pain point","service":"Which CRK service addresses this","score":85,"status":"hot"}]

Score 1-100. Status: "hot" (>75), "warm" (50-75), "cold" (<50). Output ONLY the JSON array.`;

    try {
      const text = await callClaude(prompt, 1000);
      const clean = text.replace(/```json|```/g, "").trim();
      setLeads(JSON.parse(clean));
    } catch (e) {
      setError("Failed to generate leads. Please try again.");
    }
    setLoading(false);
  };

  const statusColors = { hot: COLORS.red, warm: COLORS.gold, cold: COLORS.muted };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "flex-end" }}>
        {[
          { label: "SOURCE", value: source, set: setSource, options: SOURCES },
          { label: "INDUSTRY", value: industry, set: setIndustry, options: INDUSTRIES },
          { label: "REGION", value: region, set: setRegion, options: REGIONS },
        ].map((field) => (
          <div key={field.label} style={{ flex: "1 1 140px" }}>
            <label style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 2, display: "block", marginBottom: 6 }}>{field.label}</label>
            <select value={field.value} onChange={(e) => field.set(e.target.value)} style={{
              width: "100%", padding: "10px 12px", borderRadius: 8,
              border: `1px solid ${COLORS.border}`, background: COLORS.card, color: COLORS.text, fontSize: 13, outline: "none",
            }}>
              {field.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        ))}
        <button onClick={generateLeads} disabled={loading} style={{
          padding: "10px 20px", borderRadius: 8, border: "none",
          background: loading ? COLORS.border : `linear-gradient(135deg, ${COLORS.green}, #059669)`,
          color: loading ? COLORS.muted : "#fff", fontSize: 13, fontWeight: 700,
          cursor: loading ? "not-allowed" : "pointer", whiteSpace: "nowrap",
        }}>
          {loading ? "⚙ SCANNING..." : "🎯 GENERATE LEADS"}
        </button>
      </div>

      {error && <div style={{ color: COLORS.red, fontSize: 13 }}>{error}</div>}
      {loading && <div style={{ color: COLORS.muted, fontStyle: "italic", fontSize: 13 }}><TypewriterText text="Scanning for high-quality leads matching CRK Advisory's profile..." /></div>}

      {leads.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {leads.map((lead, i) => (
            <div key={i} style={{
              background: COLORS.card, borderRadius: 10,
              border: `1px solid ${(statusColors[lead.status] || COLORS.border)}33`,
              padding: 16, display: "flex", gap: 14, alignItems: "flex-start",
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: "50%", flexShrink: 0,
                background: `${(statusColors[lead.status] || COLORS.muted)}22`,
                border: `2px solid ${statusColors[lead.status] || COLORS.muted}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 900, fontSize: 15, color: statusColors[lead.status] || COLORS.muted,
              }}>{lead.score}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6 }}>
                  <div>
                    <div style={{ color: COLORS.text, fontWeight: 700, fontSize: 14 }}>{lead.name}</div>
                    <div style={{ color: COLORS.muted, fontSize: 12 }}>{lead.title} · {lead.company} · {lead.location}</div>
                  </div>
                  <span style={{ padding: "3px 10px", borderRadius: 20, background: `${(statusColors[lead.status] || COLORS.muted)}22`, color: statusColors[lead.status] || COLORS.muted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", height: "fit-content" }}>{lead.status}</span>
                </div>
                <div style={{ marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 3 }}>PAIN POINT</div>
                    <div style={{ fontSize: 12, color: COLORS.text }}>{lead.painPoint}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 3 }}>CRK SERVICE</div>
                    <div style={{ fontSize: 11, color: COLORS.accent, background: `${COLORS.accent}15`, padding: "2px 8px", borderRadius: 4 }}>{lead.service}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Tab: Scheduler ─────────────────────────────────────────────────────────
function Scheduler() {
  const [schedule, setSchedule] = useState(SCHEDULES);
  const [weekDays, setWeekDays] = useState(["Mon", "Tue", "Wed", "Thu", "Fri"]);
  const [topics, setTopics] = useState({});
  const [generating, setGenerating] = useState({});
  const [generated, setGenerated] = useState({});

  const ALL_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const toggleDay = (day) => setWeekDays((prev) => prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]);
  const toggleSchedule = (i) => setSchedule((prev) => prev.map((s, idx) => idx === i ? { ...s, active: !s.active } : s));

  const planWeek = async () => {
    const activeSlots = schedule.filter((s) => s.active);
    const slots = weekDays.flatMap((day) => activeSlots.map((s) => `${day} ${s.time}`));
    if (slots.length === 0) return;
    const init = {};
    slots.forEach((slot) => { init[slot] = ""; });
    setTopics(init);

    for (const slot of slots.slice(0, 12)) {
      setGenerating((prev) => ({ ...prev, [slot]: true }));
      try {
        const text = await callClaude(
          `Suggest ONE specific LinkedIn post topic for CRK Advisory (financial consulting: accounting, tax, payroll across India, UAE, GCC) for ${slot}. Be very specific. Output ONLY the topic in 6 words or less.`,
          50
        );
        setTopics((prev) => ({ ...prev, [slot]: text.trim() }));
        setGenerated((prev) => ({ ...prev, [slot]: true }));
      } catch {
        setTopics((prev) => ({ ...prev, [slot]: "Financial Insights Post" }));
      }
      setGenerating((prev) => ({ ...prev, [slot]: false }));
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 300px" }}>
          <label style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 2, display: "block", marginBottom: 10 }}>ACTIVE DAYS</label>
          <div style={{ display: "flex", gap: 8 }}>
            {ALL_DAYS.map((day) => (
              <button key={day} onClick={() => toggleDay(day)} style={{
                width: 40, height: 40, borderRadius: 8,
                border: `1px solid ${weekDays.includes(day) ? COLORS.accent : COLORS.border}`,
                background: weekDays.includes(day) ? `${COLORS.accent}22` : "transparent",
                color: weekDays.includes(day) ? COLORS.accent : COLORS.muted,
                fontSize: 11, fontWeight: 700, cursor: "pointer",
              }}>{day}</button>
            ))}
          </div>
        </div>
        <div style={{ flex: "1 1 300px" }}>
          <label style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 2, display: "block", marginBottom: 10 }}>TIME SLOTS</label>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {schedule.map((s, i) => (
              <div key={i} onClick={() => toggleSchedule(i)} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 8, cursor: "pointer",
                border: `1px solid ${s.active ? COLORS.green : COLORS.border}`,
                background: s.active ? `${COLORS.green}10` : "transparent",
              }}>
                <div style={{ width: 14, height: 14, borderRadius: "50%", background: s.active ? COLORS.green : "transparent", border: `2px solid ${s.active ? COLORS.green : COLORS.muted}` }} />
                <div>
                  <div style={{ color: COLORS.text, fontSize: 13, fontWeight: 600 }}>{s.time}</div>
                  <div style={{ color: COLORS.muted, fontSize: 11 }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button onClick={planWeek} style={{
        padding: "13px 20px", borderRadius: 10, border: "none",
        background: `linear-gradient(135deg, ${COLORS.gold}, #d97706)`,
        color: "#000", fontSize: 14, fontWeight: 800, cursor: "pointer", alignSelf: "flex-start",
      }}>📅 PLAN THIS WEEK</button>

      {Object.keys(topics).length > 0 && (
        <div>
          <label style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 2, display: "block", marginBottom: 12 }}>WEEKLY CONTENT CALENDAR</label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10 }}>
            {Object.entries(topics).map(([slot, topic]) => (
              <div key={slot} style={{ background: COLORS.card, borderRadius: 10, border: `1px solid ${generated[slot] ? COLORS.accent + "44" : COLORS.border}`, padding: 14 }}>
                <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6 }}>{slot}</div>
                {generating[slot]
                  ? <div style={{ color: COLORS.muted, fontSize: 12 }}><TypewriterText text="Planning..." /></div>
                  : <div style={{ color: COLORS.text, fontSize: 13, fontWeight: 600 }}>{topic}</div>}
                {generated[slot] && <div style={{ marginTop: 6 }}><StatusBadge status="draft" /></div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Tab: Analytics ─────────────────────────────────────────────────────────
function Analytics() {
  const metrics = [
    { label: "Posts This Month", value: "18", change: "+22%", up: true },
    { label: "Connection Requests", value: "94", change: "+41%", up: true },
    { label: "Profile Views", value: "1,247", change: "+18%", up: true },
    { label: "Lead Inquiries", value: "12", change: "+60%", up: true },
    { label: "Avg. Post Engagement", value: "4.8%", change: "+0.9%", up: true },
    { label: "New Followers", value: "63", change: "-5%", up: false },
  ];
  const topTopics = [
    { topic: "UAE Corporate Tax", engagement: 89 },
    { topic: "GST Filing Tips", engagement: 76 },
    { topic: "Cross-border Tax", engagement: 71 },
    { topic: "IFRS vs GAAP", engagement: 64 },
    { topic: "WPS Compliance", engagement: 58 },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
        {metrics.map((m) => (
          <div key={m.label} style={{ background: COLORS.card, borderRadius: 10, border: `1px solid ${COLORS.border}`, padding: 16 }}>
            <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6 }}>{m.label}</div>
            <div style={{ fontSize: 26, fontWeight: 900, color: COLORS.text, fontFamily: "monospace" }}>{m.value}</div>
            <div style={{ fontSize: 12, color: m.up ? COLORS.green : COLORS.red, marginTop: 4 }}>{m.up ? "▲" : "▼"} {m.change} vs last month</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 300px", background: COLORS.card, borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 18 }}>
          <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 14, letterSpacing: 2 }}>TOP PERFORMING TOPICS</div>
          {topTopics.map((t) => (
            <div key={t.topic} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ color: COLORS.text, fontSize: 13 }}>{t.topic}</span>
                <span style={{ color: COLORS.accent, fontSize: 12, fontFamily: "monospace" }}>{t.engagement}%</span>
              </div>
              <div style={{ height: 6, borderRadius: 3, background: COLORS.border }}>
                <div style={{ height: "100%", borderRadius: 3, background: `linear-gradient(90deg, ${COLORS.accent}, #6366f1)`, width: `${t.engagement}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ flex: "1 1 260px", background: COLORS.card, borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 18 }}>
          <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 14, letterSpacing: 2 }}>AGENT ACTIVITY LOG</div>
          {[
            { time: "08:02 AM", action: "Post published: UAE Corporate Tax Update", status: "live" },
            { time: "12:34 PM", action: "18 connection requests sent to CFOs", status: "sent" },
            { time: "01:15 PM", action: "Partnership proposal: 3 accounting firms", status: "sent" },
            { time: "06:00 PM", action: "Evening post scheduled: Payroll Tips", status: "pending" },
            { time: "09:00 AM", action: "Tomorrow: IFRS vs GAAP post", status: "draft" },
          ].map((log, i) => (
            <div key={i} style={{ padding: "10px 0", borderBottom: i < 4 ? `1px solid ${COLORS.border}` : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 11, color: COLORS.muted, fontFamily: "monospace" }}>{log.time}</span>
                <StatusBadge status={log.status} />
              </div>
              <div style={{ fontSize: 12, color: COLORS.text, marginTop: 4 }}>{log.action}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Root App ────────────────────────────────────────────────────────────────
export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [agentRunning, setAgentRunning] = useState(true);
  const TAB_COMPONENTS = [PostGenerator, ConnectionStrategy, LeadPipeline, Scheduler, Analytics];
  const ActiveComponent = TAB_COMPONENTS[activeTab];

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "'DM Sans', 'Segoe UI', sans-serif", paddingBottom: 40 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;900&family=Space+Mono:wght@400;700&display=swap');
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        * { box-sizing: border-box; }
        select option { background: #111827; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0f1e; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 3px; }
      `}</style>

      {/* Header */}
      <div style={{ background: "#0d1b2a", borderBottom: `1px solid ${COLORS.border}`, padding: "20px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: `linear-gradient(135deg, ${COLORS.accent}, #6366f1)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 14, color: "#fff", fontFamily: "Space Mono, monospace" }}>CRK</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, letterSpacing: -0.5 }}>CRK Advisory</div>
            <div style={{ fontSize: 12, color: COLORS.muted }}>LinkedIn AI Marketing Agent · Global Financial Consulting</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 2 }}>AGENT STATUS</div>
            <div style={{ color: agentRunning ? COLORS.green : COLORS.red, fontWeight: 700, fontSize: 12, fontFamily: "monospace", animation: agentRunning ? "pulse 2s infinite" : "none" }}>
              ● {agentRunning ? "RUNNING" : "PAUSED"}
            </div>
          </div>
          <button onClick={() => setAgentRunning((v) => !v)} style={{
            padding: "8px 18px", borderRadius: 8,
            border: `1px solid ${agentRunning ? COLORS.red : COLORS.green}`,
            background: "transparent", color: agentRunning ? COLORS.red : COLORS.green,
            fontSize: 12, fontWeight: 700, cursor: "pointer",
          }}>{agentRunning ? "⏸ PAUSE" : "▶ START"}</button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", overflowX: "auto", borderBottom: `1px solid ${COLORS.border}`, padding: "0 28px", background: "#0d1520" }}>
        {TABS.map((tab, i) => (
          <button key={tab} onClick={() => setActiveTab(i)} style={{
            padding: "14px 20px", border: "none",
            borderBottom: `2px solid ${activeTab === i ? COLORS.accent : "transparent"}`,
            background: "transparent", color: activeTab === i ? COLORS.accent : COLORS.muted,
            fontSize: 13, fontWeight: activeTab === i ? 700 : 400, cursor: "pointer", whiteSpace: "nowrap",
          }}>{tab}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "24px 28px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ background: `${COLORS.accent}10`, border: `1px solid ${COLORS.accent}33`, borderRadius: 8, padding: "10px 16px", marginBottom: 24, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span style={{ color: COLORS.accent, fontSize: 13, fontWeight: 600 }}>🤖 AI Agent Active</span>
          <span style={{ color: COLORS.muted, fontSize: 12 }}>Powered by Claude AI · Targeting: India, UAE, GCC, UK, US · Services: Accounting, Tax, Payroll, Advisory</span>
          <span style={{ marginLeft: "auto", color: COLORS.muted, fontSize: 11, fontFamily: "monospace" }}>{new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })}</span>
        </div>
        <ActiveComponent />
      </div>
    </div>
  );
}
