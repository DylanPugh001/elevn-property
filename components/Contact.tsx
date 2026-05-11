"use client";

import { useEffect } from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.contactEyebrow}>// Let's talk</div>
      <h2 className={styles.contactHeadline}>
        BOOK YOUR<br />FREE <span className={styles.accent}>20-MIN</span><br />CALL.
      </h2>

      <div
        className="calendly-inline-widget"
        data-url="https://calendly.com/dylan-elevn/30min?hide_event_type_details=1&hide_gdpr_banner=1"
        style={{ minWidth: 320, height: 700 }}
      />

      <div className={styles.contactNote}>
        Based in Johannesburg · Currently onboarding Gauteng pilot clients · POPIA compliant · 5-day setup
      </div>
    </section>
  );
}
