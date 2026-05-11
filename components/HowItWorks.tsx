import styles from "./HowItWorks.module.css";

const steps = [
  {
    num: "01",
    title: "Lead Captured From Any Source",
    desc: "Property24, Private Property, your website, WhatsApp Business link, signboard QR, Facebook/Instagram ads — all feed into one unified system. Nothing falls through the cracks.",
  },
  {
    num: "02",
    title: "Instant Personalised WhatsApp Response",
    desc: "Within 60 seconds, the buyer gets a WhatsApp message that references the specific property they enquired about. Not a generic \"thanks for contacting us.\" A contextual, professional opening.",
  },
  {
    num: "03",
    title: "AI Qualifies the Lead Over WhatsApp",
    desc: "4 conversational questions: buying or renting? Budget? Bond pre-approval? Timeline? Answers stored automatically. No human involvement until the lead is confirmed qualified.",
  },
  {
    num: "04",
    title: "Cross-Matches Your Full Listing Catalogue",
    desc: "Based on the buyer's answers, the system surfaces 1–2 other relevant listings from your full agency inventory. One enquiry becomes full agency exposure.",
  },
  {
    num: "05",
    title: "Books the Viewing or Enters Nurture",
    desc: "Qualified leads get a calendar link to book directly with the assigned agent. Unqualified or early-stage leads enter an automated follow-up sequence: 7 days, 14 days, 30 days.",
  },
  {
    num: "06",
    title: "Agent Gets a Warm Lead Summary",
    desc: "Your agent receives a WhatsApp notification: name, number, property interest, budget, bond status, timeline. They arrive at the viewing knowing exactly who they're meeting.",
  },
  {
    num: "07",
    title: "Everything Logged. Principal Has Full Visibility.",
    desc: "Every lead, every conversation, every booking — logged automatically. Monthly report shows total leads, response times, source breakdown, and conversion rates. Full picture, zero admin.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className={styles.how}>
      <div className={styles.howInner}>
        <div className={styles.howHeader}>
          <div>
            <div className={styles.sectionEyebrow}>// The solution</div>
            <h2 className={styles.sectionTitle}>HOW THE SYSTEM WORKS</h2>
          </div>
          <p className={styles.sectionBody}>
            One system. Every lead source. Agency-wide. Responds in 60 seconds. Qualifies automatically. Books viewings. Notifies your agent with a warm lead summary — before they've had their morning coffee.
          </p>
        </div>

        <div className={styles.howSteps}>
          {steps.map((step) => (
            <div key={step.num} className={styles.step}>
              <div className={styles.stepNum}>{step.num}</div>
              <div className={styles.stepContent}>
                <div className={styles.stepTitle}>{step.title}</div>
                <div className={styles.stepDesc}>{step.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
