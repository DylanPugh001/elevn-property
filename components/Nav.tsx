"use client";

import { useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import styles from "./Nav.module.css";

export default function Nav() {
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
    <nav className={styles.nav}>
      <a href="#" className={styles.navLogo}>
        ELEVN<span>.</span>
      </a>
      <ul className={styles.navLinks}>
        <li><a href="#pain">The Problem</a></li>
        <li><a href="#how">How It Works</a></li>
        <li><a href="#cases">Results</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className={styles.navActions}>
        <ThemeToggle />
        <a
          href="https://calendly.com/dylan-elevn/30min"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.navCta}
        >
          Book Free Call →
        </a>
      </div>
    </nav>
  );
}
