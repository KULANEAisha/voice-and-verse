import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Programs",
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  return (
    <>
<div className="phead"><div className="wrap"><span className="eyebrow">Programs</span><h1>Conversations, <em>not lectures</em></h1><p>We meet students where they are, from primary school through Form 4, with sessions built for each stage.</p></div></div>
<div className="pg"><div className="wrap"><div className="grid3">
<div className="card " id="s-visits"><h3>School visits</h3><p>Small-group discussions, storytelling and role-play led by university students and young professionals.</p></div>
<div className="card " id="s-panels"><h3>Career and mentor panels</h3><p>Professionals in law, medicine, tech, finance, the arts and more share the real story behind their careers, including the setbacks.</p></div>
<div className="card " id="s-homes"><h3>Children’s homes and community</h3><p>Mentorship, creative activities and carefully planned support that pairs material help with human connection.</p></div>
</div>
<div className="card feat" id="s-future" style={{ marginTop: "24px" }}><h3>Where we are going</h3><p>Follow-up mentorship circles, a mentor network for students moving from high school to university, and community service projects led by the young people themselves.</p></div>
</div></div>
    </>
  );
}
