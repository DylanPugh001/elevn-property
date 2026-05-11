"use client";

import { useEffect } from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  useEffect(() => {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const href = link.getAttribute("href");
        if (href && href.startsWith("#")) {
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }
      });
    });
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={styles.footerBrand}>ELEVN.</div>
      <div className={styles.footerLinks}>
        <a href="#how">How It Works</a>
        <a href="#cases">Results</a>
        <a
          href="https://calendly.com/dylan-elevn/30min"
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a Call
        </a>
        <a
          href="https://www.linkedin.com/company/elevngroup/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </div>
      <div className={styles.footerCopy}>© 2026 Elevn. Johannesburg, SA.</div>
    </footer>
  );
}
