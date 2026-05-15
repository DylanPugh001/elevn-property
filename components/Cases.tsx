"use client";

import { useState } from "react";
import styles from "./Cases.module.css";

const caseStudies = [
  {
    client: "The Email Marketers",
    industry: "Marketing Agency · USA",
    description: "We reduced 4-hour tasks to 15 minutes across 27 automation pipelines — eliminating 100+ hours of weekly manual work for a 30+ client operation through custom AI systems and end-to-end campaign automation.",
    metrics: [
      { val: "100+", label: "hours saved weekly" },
      { val: "27", label: "Pipelines Built" },
      { val: "3x", label: "ROI return" },
    ],
  },
  {
    client: "Chazemo EV",
    industry: "EV Infrastructure · Portugal",
    description: "We built a business intelligence platform for EV charging stations in Portugal — automating subscription management for 600+ clients, recovering significant uncollected revenue, and delivering a complete brand identity and market entry strategy from scratch.",
    metrics: [
      { val: "600+", label: "Clients Automated" },
      { val: "50+", label: "Target developers identified" },
    ],
  },
  {
    client: "Diaspo",
    industry: "Financial Services · Angola",
    description: "Built a RAG-powered AI chatbot trained on proprietary financial data and automated core CRM workflows. Client response times dropped from hours to seconds. Manual processing was reduced by 70%, enabling the team to handle significantly higher client volume without adding headcount.",
    metrics: [
      { val: "70%", label: "Reduction in manual processing" },
      { val: "hrs → s", label: "Client response time improvement" },
      { val: "RAG", label: "Powered AI chatbot deployment" },
      { val: "2x", label: "Increase in client volume handled" },
    ],
  },
];

export default function Cases() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i === caseStudies.length - 1 ? 0 : i + 1));
  const prev = () => setIndex((i) => (i === 0 ? caseStudies.length - 1 : i - 1));

  const current = caseStudies[index];

  return (
    <section id="cases" className={styles.cases}>
      <div className={styles.casesInner}>
        <div className={styles.casesLayout}>
          <div className="reveal">
            <div className={styles.sectionEyebrow}>// Case studies</div>
            <h2 className={styles.sectionTitle}>
              CASE STUDIES.
            </h2>
            <p className={styles.sectionBody}>
              Before founding Elevn, our team spent 3+ years embedded inside Digiton.ai, one of Portugal's leading AI implementation agencies — building and deploying AI systems for real marketing agency clients across reporting automation, campaign operations, and client workflow design.
            </p>
            <p className={styles.sectionBody} style={{ marginTop: 16 }}>
              The work presented represents projects Dylan and Kundi led or contributed to directly during that time.
            </p>
          </div>

          <div className="reveal">
            <div className={styles.carousel}>
              <div className={styles.carouselHeader}>
                <div>
                  <div className={styles.caseClient}>{current.client}</div>
                  <div className={styles.caseIndustry}>{current.industry}</div>
                </div>
                <div className={styles.carouselArrows}>
                  <button onClick={prev} className={styles.arrow} aria-label="Previous case study">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>
                  <button onClick={next} className={styles.arrow} aria-label="Next case study">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </div>
              </div>

              <p className={styles.caseBody}>{current.description}</p>
              <div className={styles.caseMetrics}>
                {current.metrics.map((m, i) => (
                  <div key={i} className={styles.metric}>
                    <div className={styles.metricVal}>{m.val}</div>
                    <div className={styles.metricLabel}>{m.label}</div>
                  </div>
                ))}
              </div>

              <div className={styles.carouselDots}>
                {caseStudies.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
                    aria-label={`Go to case study ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.pilotNote}>
          <p className={styles.pilotNoteText}>
            <strong>Ready to be our next case study?</strong>           
            </p>
          <a
            href="https://calendly.com/dylan-elevn/30min"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnPrimary}
          >
            Start Your Pilot →
          </a>
        </div>
      </div>
    </section>
  );
}
