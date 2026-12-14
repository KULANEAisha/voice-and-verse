import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Impact Stories",
  alternates: { canonical: "/impact-stories" },
};

export default function ImpactStoriesPage() {
  return (
    <>
<div className="phead"><div className="wrap"><span className="eyebrow">Impact stories</span><h1>Our first stories are <em>on their way</em></h1><p>Youth Voice is new. We will share real stories and numbers here as our first school visits happen.</p></div></div>
<div className="pg"><div className="wrap"><h2>The change we are working towards</h2><div className="outcomes" style={{ marginTop: "30px" }}>
<div className="outcome"><h3>Young people who know themselves</h3><p>Students who can name their emotions, understand their values and ask for help when they need it.</p></div>
<div className="outcome o2"><h3>Ready for what comes next</h3><p>Students who feel prepared for the move from high school to university, work and independent life.</p></div>
<div className="outcome o3"><h3>Mentors who have been there</h3><p>A growing network of university students and professionals who share honest stories and stay in touch.</p></div></div>
<div className="safe" style={{ marginTop: "50px" }}><h3>Have a story to share?</h3><p>If Youth Voice has made a difference to you, we would love to hear it.</p><a className="btn" href="mailto:Youth.voiceorganization0@gmail.com?subject=My%20Youth%20Voice%20story">Share your story</a></div>
</div></div>
    </>
  );
}
