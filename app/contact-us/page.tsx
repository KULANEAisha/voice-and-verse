import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  alternates: { canonical: "/contact-us" },
};

export default function ContactUsPage() {
  return (
    <>
<div className="phead"><div className="wrap"><span className="eyebrow">Contact us</span><h1>Let’s <em>talk</em></h1><p>Questions, school visits, donations, partnerships: we read every message.</p></div></div>
<div className="pg"><div className="wrap two">
<div><h2>Write to us</h2><p>Email is the best way to reach us.</p><a className="biglink" href="mailto:Youth.voiceorganization0@gmail.com">Youth.voiceorganization0@gmail.com</a><p style={{ marginTop: "26px" }}>Prefer to share your thoughts anonymously? <a href="https://docs.google.com/forms/d/e/1FAIpQLSfh5RB91YfxMFjkmaJcjn9_lYlyLsWVGPjqZ2upmihXBPSaQw/viewform" target="_blank" rel="noopener" style={{ color: "var(--coral)", fontWeight: "700" }}>Take our survey</a>.</p></div>
<ContactForm />
</div></div>
    </>
  );
}
