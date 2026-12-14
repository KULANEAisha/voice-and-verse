import NewsSlider from "@/components/NewsSlider";

export default function HomePage() {
  return (
    <>
<div className="hero">
<img src="/hero.jpg" alt="Four smiling young people taking a group selfie on a grassy field" />
<div className="inner">
<h1>Know yourself, <em>own your voice</em></h1>
<p>A youth mentorship programme in Kenya helping young people understand themselves, build life skills, and prepare for life beyond the classroom.</p>
<div className="cta"><a className="btn" href="mailto:Youth.voiceorganization0@gmail.com?subject=Supporting%20Youth%20Voice">Donate</a><a className="btn out" href="/programs">Explore our work</a></div>
</div>
<div className="survey"><div><b>Help shape Youth Voice</b><span>Take our survey and tell us what young people need.</span></div><a className="btn teal" href="https://docs.google.com/forms/d/e/1FAIpQLSfh5RB91YfxMFjkmaJcjn9_lYlyLsWVGPjqZ2upmihXBPSaQw/viewform" target="_blank" rel="noopener">Take the survey</a></div>
</div>
<section id="impact" style={{ background: "var(--white)" }}><div className="wrap">
<div className="head rv"><span className="eyebrow">Our impact</span><h2>The change we are <em>working towards</em></h2>
<p>Youth Voice is new, and we would rather show you real results than big promises. This is what every session is built to achieve. Our first numbers and stories will appear here as we visit our first schools.</p></div>
<div className="outcomes rv">
<div className="outcome"><h3>Young people who know themselves</h3><p>Students who can name their emotions, understand their values and ask for help when they need it.</p></div>
<div className="outcome o2"><h3>Ready for what comes next</h3><p>Students who feel prepared for the move from high school to university, work and independent life.</p></div>
<div className="outcome o3"><h3>Mentors who have been there</h3><p>A growing network of university students and professionals who share honest stories and stay in touch.</p></div>
</div>
</div></section>
<section id="pillars"><div className="wrap">
<div className="head rv"><span className="eyebrow">What we do</span><h2>Five pillars of <em>youth development</em></h2></div>
<div className="pillars rv">
<div className="pillar"><h3>Self</h3><p>Understanding yourself</p></div>
<div className="pillar"><h3>Connection</h3><p>Understanding others</p></div>
<div className="pillar"><h3>Growth</h3><p>Developing life skills</p></div>
<div className="pillar"><h3>World</h3><p>Understanding the world around you</p></div>
<div className="pillar"><h3>Future</h3><p>Thinking about what comes next</p></div>
</div>
</div></section>
<section id="involved" style={{ paddingTop: "0" }}><div className="wrap">
<div className="head rv"><span className="eyebrow">Take part</span><h2>Ways to <em>get involved</em></h2></div>
<div className="cards rv">
<div className="card feat"><h3>Donate</h3><p>We are just starting out, so every gift goes to the basics: reaching our first schools with trained mentors, materials and safe, supervised sessions.</p><a className="btn" href="mailto:Youth.voiceorganization0@gmail.com?subject=Supporting%20Youth%20Voice">Give now</a></div>
<div className="card"><h3>Invite us to your school</h3><p>Tell us what your students need and we will plan a session with you.</p><a className="btn out" href="mailto:Youth.voiceorganization0@gmail.com?subject=School%20visit">Request a visit</a></div>
<div className="card"><h3>Become a mentor</h3><p>Share your honest story and help a young person see what is possible.</p><a className="btn out" href="mailto:Youth.voiceorganization0@gmail.com?subject=Volunteer%20mentor">Sign up</a></div>
</div>
</div></section>
<section id="about" className="mission"><div className="wrap rv">
<h2>Being prepared for exams is not the same as being <em>prepared for life</em></h2>
<div><p>Youth Voice works alongside schools, universities and children’s homes, from high school through to university, to bridge that gap with honest conversations, mentorship and practical life skills.</p>
<a className="btn out" href="mailto:Youth.voiceorganization0@gmail.com">Talk to us</a></div>
</div></section>
<section id="news" className="news"><div className="wrap">
<div className="rv"><span className="eyebrow">From our socials</span><h2>Our <em>news</em></h2>
<a className="btn teal" href="/news-media">More news</a></div>
<NewsSlider />
</div></section>
    </>
  );
}
