import styles from "./Barriers.module.css";

const barriers = [
  {
    num: "01",
    title: "WRONG TOOL FOR THE WRONG PROBLEM",
    body: "Most AI tools are built for US or European markets. They don't account for SA's WhatsApp-first communication culture, POPIA requirements, or Property24's lead format. We built this specifically for the SA property market.",
    tag: "→ SA-NATIVE BY DESIGN",
    featured: true,
  },
  {
    num: "02",
    title: "ROI IS UNCLEAR BEFORE COMMITTING",
    body: "Agencies are asked to spend R30k–R80k on a system before seeing a single result. That's why we built the 14-day pilot. You see real leads handled by real automation before committing to a retainer.",
    tag: "→ SEE RESULTS IN 14 DAYS",
  },
  {
    num: "03",
    title: "POPIA & WHATSAPP COMPLIANCE",
    body: "SA's Protection of Personal Information Act requires proper consent capture for automated communication. Our system handles POPIA consent natively — every interaction is auditable and compliant.",
    tag: "→ FULLY POPIA COMPLIANT",
  },
  {
    num: "04",
    title: "TOO COMPLEX TO ADOPT",
    body: "Your agents don't learn new software. The system connects to their existing WhatsApp Business number. Nothing changes for them except they start receiving warm lead summaries instead of raw enquiries.",
    tag: "→ ZERO AGENT TRAINING REQUIRED",
  },
  {
    num: "05",
    title: "NO VISIBILITY INTO WHAT'S WORKING",
    body: "Most agencies have no data on lead volume, response times, or source quality. Our system gives the principal a complete dashboard — so you can see exactly what the automation is doing and what it's delivering.",
    tag: "→ FULL REPORTING INCLUDED",
  },
  {
    num: "06",
    title: "SLOW TO DEPLOY",
    body: "Traditional tech projects take months. Your pilot goes live within 5 business days of sign-off. We handle the setup, the WhatsApp API configuration, and the Property24 lead feed integration. You focus on selling.",
    tag: "→ LIVE IN 5 BUSINESS DAYS",
  },
];

export default function Barriers() {
  return (
    <section id="barriers" className={styles.barriers}>
      <div className="reveal">
        <div className={styles.sectionEyebrow}>// Why most agencies struggle with AI</div>
        <h2 className={styles.sectionTitle}>
          HIDDEN BARRIERS<br />OF AI SUCCESS
        </h2>
        <p className={styles.sectionBody}>
          Most agencies know they need to modernise. Most have tried something — and it didn't stick. Here's why, and what we do differently.
        </p>
      </div>

      <div className={styles.barriersGrid}>
        {barriers.map((b) => (
          <div
            key={b.num}
            className={`${styles.barrierCard} ${b.featured ? styles.featured : ""}`}
          >
            <div className={styles.barrierNum}>// {b.num}</div>
            <div className={styles.barrierTitle}>{b.title}</div>
            <p className={styles.barrierBody}>{b.body}</p>
            <span className={styles.barrierTag}>{b.tag}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
