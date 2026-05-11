import styles from "./Pricing.module.css";

const tiers = [
  {
    tier: "// Entry",
    name: "PILOT",
    price: "R6,000",
    period: "Once-off · 14 days · No commitment",
    features: [
      "WhatsApp bot setup and connected",
      "1 lead source (Property24 or website)",
      "Basic qualification flow (4 questions)",
      "Agent notification on each lead",
      "Google Sheet lead log",
      "Live within 5 business days",
    ],
    featured: false,
  },
  {
    tier: "// 1–10 agents",
    name: "STARTER",
    price: "R3,500",
    period: "per month + R4,500 setup",
    features: [
      "Full qualification flow",
      "1 lead source integrated",
      "Agent routing and notification",
      "Google Sheet CRM dashboard",
      "Monthly performance report",
      "POPIA consent capture built-in",
    ],
    featured: false,
  },
  {
    tier: "// 10–30 agents · Most popular",
    name: "GROWTH",
    price: "R7,500",
    period: "per month + R8,000 setup",
    features: [
      "Multi-source capture (P24 + PP + website)",
      "Listing cross-match from full catalogue",
      "Calendar booking integration",
      "Automated nurture sequences",
      "Full lead dashboard + analytics",
      "Monthly optimisation review",
    ],
    featured: true,
  },
  {
    tier: "// 30+ agents or multi-branch",
    name: "PRO",
    price: "R12,000",
    period: "per month + R15,000 setup",
    features: [
      "Everything in Growth",
      "Facebook + Instagram lead integration",
      "New listing broadcasts to past enquiries",
      "Multi-branch agent routing",
      "CRM integration (HubSpot / Pipedrive)",
      "Priority support + bi-weekly call",
    ],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.pricing}>
      <div className="reveal">
        <div className={styles.sectionEyebrow}>// Transparent pricing</div>
        <h2 className={styles.sectionTitle}>
          STRAIGHTFORWARD<br />PRICING IN ZAR.
        </h2>
        <p className={styles.sectionBody}>
          No surprise costs. No enterprise contracts. Start with a 14-day pilot, see results, then decide. WhatsApp API usage costs are included in the monthly retainer.
        </p>
      </div>

      <div className={styles.pricingGrid}>
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`${styles.priceCard} ${t.featured ? styles.featured : ""}`}
          >
            <div className={styles.priceTier}>{t.tier}</div>
            <div className={styles.priceName}>{t.name}</div>
            <div className={`${styles.priceVal} ${!t.featured ? styles.tierPrice : ""}`}>
              {t.price}
            </div>
            <div className={styles.pricePeriod}>{t.period}</div>
            <div className={styles.priceDivider} style={t.featured ? { background: "rgba(0,0,0,0.15)" } : {}}></div>
            {t.features.map((f, i) => (
              <div key={i} className={styles.priceFeature}>{f}</div>
            ))}
            <div className={styles.priceCta}>
              <a
                href="https://calendly.com/dylan-elevn/30min"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.priceBtn}
              >
                {t.name === "PILOT" ? "Start Pilot →" : "Book a Call →"}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
