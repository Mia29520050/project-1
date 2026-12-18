import React, { useState } from "react";
import { Link } from "react-router-dom";

const STORIES = [
  { company: "Intercom", category: "Sales", stat: "+19% reply rate", quote: "Loom transforms cold outreach into warm, human conversations." },
  { company: "LaunchDarkly", category: "Engineering", stat: "40% fewer syncs", quote: "Engineers ship faster when PR walkthroughs replace status meetings." },
  { company: "Brex", category: "Operations", stat: "3 hrs/wk saved", quote: "Async updates keep our distributed finance and ops teams aligned." },
  { company: "Postclick", category: "Design", stat: "2× faster reviews", quote: "Designers share Figma prototypes with rich voiceover context." },
  { company: "MetaLab", category: "Design", stat: "100% async handoff", quote: "Clients love clear Loom walkthroughs of every milestone." },
  { company: "Braze", category: "Sales", stat: "28% faster onboarding", quote: "New reps ramp quickly using our searchable Loom library." },
];

const FILTERS = ["All", "Sales", "Engineering", "Design", "Operations"];

export const CustomersPage: React.FC = () => {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? STORIES : STORIES.filter((s) => s.category === filter);

  return (
    <main style={{ paddingBottom: "96px" }}>
      <section style={{ padding: "80px 24px 48px", textAlign: "center" }}>
        <div className="loom-container" style={{ maxWidth: "820px" }}>
          <h1 className="heading-hero">200,000+ companies communicate better with Loom</h1>
          <p style={{ marginTop: "16px", fontSize: "18px", color: "var(--lns-color-grey6)" }}>
            21M+ people across 190 countries use Loom to collaborate asynchronously.
          </p>
        </div>
      </section>

      <section className="loom-container">
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap", marginBottom: "40px" }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              style={{
                padding: "10px 18px",
                borderRadius: "9999px",
                fontSize: "14px",
                fontWeight: 600,
                backgroundColor: filter === f ? "#1868DB" : "#F0F1F2",
                color: filter === f ? "#FFFFFF" : "var(--ds-text)",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "22px",
          }}
        >
          {visible.map((story) => (
            <div
              key={story.company}
              style={{
                backgroundColor: "#F8F8F8",
                borderRadius: "24px",
                padding: "30px",
                border: "1px solid var(--ds-border)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "18px",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                  <span style={{ fontWeight: 800, fontSize: "16px" }}>{story.company}</span>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      backgroundColor: "#E9F2FE",
                      color: "#1868DB",
                      padding: "4px 10px",
                      borderRadius: "9999px",
                    }}
                  >
                    {story.category}
                  </span>
                </div>
                <div style={{ fontSize: "24px", fontWeight: 700, color: "#1868DB", marginBottom: "10px" }}>
                  {story.stat}
                </div>
                <p style={{ margin: 0, color: "var(--ds-text-subtle)", lineHeight: 1.55 }}>
                  “{story.quote}”
                </p>
              </div>
              <Link to="/signup" style={{ fontWeight: 600, color: "#1868DB", fontSize: "14px" }}>
                Read customer story →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
