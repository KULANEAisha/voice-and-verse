import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Get Involved",
  alternates: { canonical: "/get-involved" },
};

export default function GetInvolvedPage() {
  return (
    <>
<div className="phead"><div className="wrap"><span className="eyebrow">Get involved</span><h1>Help a young person <em>find their voice</em></h1><p>However you want to help, there is a place for you.</p></div></div>
<div className="pg"><div className="wrap"><div className="grid2">
<div className="card feat" id="s-donate"><h3>Donate</h3><p>We are just starting out, so every gift goes to the basics: reaching our first schools with trained mentors, materials and safe, supervised sessions. We will share how funds are used.</p><a className="btn" href="mailto:Youth.voiceorganization0@gmail.com?subject=Supporting%20Youth%20Voice">Give now</a></div>
<div className="card " id="s-school"><h3>Invite us to your school</h3><p>Tell us what your students are dealing with and we will plan a session with you. We work with your school and never replace your counsellors.</p><a className="btn out" href="mailto:Youth.voiceorganization0@gmail.com?subject=School%20visit">Request a visit</a></div>
<div className="card " id="s-mentor"><h3>Become a mentor</h3><p>University students, graduates and professionals: share your honest story and help a young person see what is possible.</p><a className="btn out" href="mailto:Youth.voiceorganization0@gmail.com?subject=Volunteer%20mentor">Sign up</a></div>
<div className="card " id="s-partner"><h3>Partner with us</h3><p>Universities, companies, children’s homes and youth organisations: let’s build something that lasts beyond a single event.</p><a className="btn out" href="mailto:Youth.voiceorganization0@gmail.com?subject=Partnership">Start a conversation</a></div>
</div>
<div className="safe" style={{ marginTop: "40px" }}><h3>Not ready to commit? Take our survey.</h3><p>Tell us what young people need and help shape what we build.</p><a className="btn teal" href="https://docs.google.com/forms/d/e/1FAIpQLSfh5RB91YfxMFjkmaJcjn9_lYlyLsWVGPjqZ2upmihXBPSaQw/viewform" target="_blank" rel="noopener">Take the survey</a></div>
</div></div>
    </>
  );
}
