'use client';

export function SocialProof() {
  const clients = [
  { name: "LINEAR.WAVE", note: "Series B fintech" },
  { name: "▲ NORTHBOUND", note: "Climate startup" },
  { name: "SPOOL", note: "Y Combinator W24" },
  { name: "ATLAS DS", note: "Design system" },
  { name: "METHOD BANK", note: "Fintech rebrand" },
  { name: "COSMIC FM", note: "Podcast network" }];

  return (
    <section className="proof" data-screen-label="02 Social Proof">
      <div className="proof-label">
        <span className="tick">◇</span>
        <span>Trusted by teams at</span>
      </div>
      <div className="proof-row">
        {clients.map((c, i) =>
        <div key={i} className="proof-item">
            <div className="proof-name" style={{ fontFamily: "ui-monospace" }}>{c.name}</div>
            <div className="proof-note">{c.note}</div>
          </div>
        )}
      </div>
    </section>);

}
