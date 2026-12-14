import React, { useState, useMemo } from "react";

const DEFAULT_TEMPLATE = `<h2>Offer Letter — {{company}}</h2>
<p>Dear <strong>{{candidateName}}</strong>,</p>
<p>We are excited to welcome you as <strong>{{role}}</strong> starting <strong>{{startDate}}</strong>.</p>`;

export default function App() {
  const [template, setTemplate] = useState<string>(DEFAULT_TEMPLATE);
  const [vars, setVars] = useState<Record<string, string>>({
    company: "Acme Tech",
    candidateName: "Naveen Singh Saini",
    role: "Technical Lead",
    startDate: "January 2027",
  });

  const insertToken = (key: string) => setTemplate((prev) => `${prev} {{${key}}}`);

  const renderedHtml = useMemo(
    () =>
      Object.entries(vars).reduce(
        (acc, [key, val]) => acc.replaceAll(`{{${key}}}`, val || `[${key}]`),
        template
      ),
    [template, vars]
  );

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 960, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Rich-Text Template & Variable Studio</h1>
      <p style={{ color: "#555" }}>Click a variable chip to inject dynamic placeholders and inspect live output.</p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {Object.keys(vars).map((key) => (
          <button key={key} onClick={() => insertToken(key)} style={{ padding: "6px 12px", cursor: "pointer" }}>
            + {`{{${key}}}`}
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <h3>Variables & HTML Template</h3>
          {Object.entries(vars).map(([k, v]) => (
            <div key={k} style={{ marginBottom: 8 }}>
              <label style={{ display: "inline-block", width: 130, fontWeight: 600 }}>{k}:</label>
              <input
                value={v}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setVars({ ...vars, [k]: e.target.value })}
                style={{ padding: 6, width: "60%" }}
              />
            </div>
          ))}
          <textarea
            rows={8}
            value={template}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setTemplate(e.target.value)}
            style={{ width: "100%", marginTop: 8, padding: 8, fontFamily: "monospace" }}
          />
        </div>
        <div>
          <h3>Live Rendered Preview</h3>
          <div
            style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16, minHeight: 220, background: "#fafafa" }}
            dangerouslySetInnerHTML={{ __html: renderedHtml }}
          />
        </div>
      </div>
    </div>
  );
}
