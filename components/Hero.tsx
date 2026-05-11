"use client";

import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.heroGridBg}></div>

      <div className={styles.heroContent}>
        <div className={styles.heroTag}>SA Property Automation — Gauteng-Based</div>

        <h1 className={styles.heroHeadline}>
          STOP LOSING<br />
          PROPERTY<br />
          <span className={styles.accent}>LEADS.</span>
        </h1>

        <p className={styles.heroSub}>
          We build <strong>WhatsApp automation systems</strong> for South African estate agencies. Every enquiry responded to in 60 seconds. Every lead qualified automatically. Viewings booked while your agents sleep.
        </p>

        <div className={styles.heroActions}>
          <a
            href="https://calendly.com/dylan-elevn/30min"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnPrimary}
          >
            Book Free 20-Min Call →
          </a>
          <a href="#how" className={styles.btnSecondary}>
            See How It Works
          </a>
        </div>
      </div>

      <div className={styles.videoContainer}>
        <div className={styles.videoPlaceholder}>
          <div className={styles.videoIcon}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </div>
          <div className={styles.videoText}>Watch Demo</div>
          <div className={styles.videoSubtext}>See the system in action</div>
        </div>
      </div>

      <div className={styles.heroStats}>
        <div className={styles.statItem}>
          <div className={styles.statVal}>60s</div>
          <div className={styles.statLabel}>Average enquiry response time vs. hours manually</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statVal}>78%</div>
          <div className={styles.statLabel}>Of buyers go with the first agent who responds</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statVal}>24/7</div>
          <div className={styles.statLabel}>Lead capture — evenings, weekends, public holidays</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statVal}>4,080+</div>
          <div className={styles.statLabel}>SA agencies. Most with zero automation in place</div>
        </div>
      </div>
    </section>
  );
}