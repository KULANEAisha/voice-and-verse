"use client";

import { SITE } from "@/lib/site";

export default function ContactForm() {
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Message from ${data.get("name")}`);
    const body = encodeURIComponent(String(data.get("message")));
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="cform" onSubmit={send}>
      <div>
        <label htmlFor="cn">Your name</label>
        <input id="cn" name="name" required />
      </div>
      <div>
        <label htmlFor="cm">Message</label>
        <textarea id="cm" name="message" required />
      </div>
      <button className="btn" type="submit">Send message</button>
    </form>
  );
}
