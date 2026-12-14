import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Our Purpose",
  alternates: { canonical: "/purpose" },
};

export default function PurposePage() {
  return (
    <>
<div className="phead"><div className="wrap"><span className="eyebrow">Our purpose</span><h1>Prepared for exams is not the same as <em>prepared for life</em></h1><p>Why Youth Voice exists, who we are, and how we keep young people safe.</p></div></div>
<div className="pg" id="s-why"><div className="wrap two">
<div><h2>Why we exist</h2><p>A student can leave high school with the grades for university and still feel unprepared for living alone, failing a first exam, making new friends, or knowing when they are overwhelmed.</p><p>Schools do the academic work well. We add the part that is easy to miss: understanding your emotions, building healthy relationships, handling pressure, and seeing the options beyond the usual ones.</p></div>
<div><p className="pull">Young people should not have to figure everything out on their own.</p><p>We are close in age to the move from high school to university ourselves. That is why we listen first, and why our mentors say: “I have been where you are, and this is what I learned.”</p></div>
</div></div>
<div className="pg alt" id="s-pillars"><div className="wrap"><h2>Five pillars of <em style={{ color: "var(--plum)" }}>youth development</em></h2><div className="pillars" style={{ marginTop: "30px" }}>
<div className="pillar"><h3>Self</h3><em>Do I understand myself?</em><p>Emotional awareness, confidence, identity and values.</p></div>
<div className="pillar"><h3>Connection</h3><em>Can I relate to others healthily?</em><p>Communication, empathy, boundaries and friendship.</p></div>
<div className="pillar"><h3>Growth</h3><em>Can I handle challenges?</em><p>Resilience, decisions, failure and pressure.</p></div>
<div className="pillar"><h3>World</h3><em>Do I understand the world around me?</em><p>Peer influence, social media, justice and community.</p></div>
<div className="pillar"><h3>Future</h3><em>Where might I go next?</em><p>Careers, scholarships, money skills and goals.</p></div></div></div></div>
<div className="pg" id="s-safety"><div className="wrap"><div className="safe"><h2>The safety of every young person comes first</h2><p style={{ margin: "0" }}>All activities follow child-protection standards and are run together with the school or institution. They cover consent, confidentiality, supervision and reporting. Mentorship does not replace psychological, medical, legal or child-protection services, so we refer young people on when they need specialist help.</p></div></div></div>
<div className="pg alt" id="s-team"><div className="wrap"><h2>Our team</h2><p>We bring together criminal justice and psychology: the environments young people grow up in, and the inner experiences that shape how they respond.</p><div className="people" style={{ marginTop: "28px" }}>
<div className="person"><b>Khadija Kassim Farah</b><span>CEO / Executive Director</span><p>Strategy, partnerships and leadership.</p></div>
<div className="person"><b>Huda Ibrahim Haithar</b><span>Secretary</span><p>Records, meetings and communication.</p></div>
<div className="person"><b>Rahma Ilyas</b><span>Operations &amp; Coordination Lead</span><p>Logistics and day-to-day delivery.</p></div>
<div className="person"><b>Aisha Kulane</b><span>Technology &amp; Digital Strategy Lead</span><p>Website, registration and mentorship databases.</p></div>
<div className="person"><b>Anisa Ibrahim Haithar</b><span>Legal Advisor</span><p>Compliance, safeguarding and data protection.</p></div></div></div></div>
    </>
  );
}
