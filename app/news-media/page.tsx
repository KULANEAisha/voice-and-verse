import type { Metadata } from "next";
import NewsCards from "@/components/NewsCards";

export const metadata: Metadata = {
  title: "News & Media",
  alternates: { canonical: "/news-media" },
};

export default function NewsMediaPage() {
  return (
    <>
<div className="phead"><div className="wrap"><span className="eyebrow">News &amp; media</span><h1>Our <em>news</em></h1><p>The latest from Youth Voice and our socials.</p></div></div>
<div className="pg"><div className="wrap"><div className="ngrid"><NewsCards /></div>
<div className="safe" style={{ marginTop: "50px" }}><h3>Media enquiries</h3><p>Writing about youth mentorship in Kenya? We would be glad to talk.</p><a className="btn out" href="mailto:Youth.voiceorganization0@gmail.com?subject=Media%20enquiry">Contact us</a></div></div></div>
    </>
  );
}
