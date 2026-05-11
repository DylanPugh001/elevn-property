import styles from "./Pain.module.css";

const painItems = [
  {
    num: "01",
    title: "SLOW RESPONSE KILLS DEALS",
    desc: "Average SA agency responds the following morning, directionally true but the sourced figure is global. A Homeflow study found the average real estate agency response time to online enquiries was almost 4 business hours, with 48% of sales enquiries going completely unanswered.",
    stat: "Response window: 5–15 min ideal → Most agencies: 8–12 hours",
  },
  {
    num: "02",
    title: "YOUR BEST LEADS COME AFTER HOURS",
    desc: "Most property searches happen after 6pm and on weekends — when buyers are home and browsing. This is exactly when your agents aren't available. Every after-hours lead is a coin flip you're losing.",
    stat: "Peak enquiry hours: 7pm – 10pm + Saturday mornings",
  },
  {
    num: "03",
    title: "AGENTS WASTE TIME ON UNQUALIFIED LEADS",
    desc: "Your agents spend Saturdays showing properties to buyers who can't afford them, aren't pre-approved, or are just browsing. Every unqualified viewing is time stolen from a real mandate. Industry average: fewer than 3 in 100 enquiries convert to a transaction",
    stat: "Only 1 in 10 enquiries converts to a transaction",
  },
  {
    num: "04",
    title: "LEAD FOLLOW-UP IS INCONSISTENT",
    desc: "A lead that doesn't book immediately needs nurturing. Busy agents forget. CRMs go unupdated. The lead goes cold. Three months later they buy through another agency — one that followed up automatically.",
    stat: "Most agencies have zero automated follow-up sequence",
  },
];

export default function Pain() {
  return (
    <section id="pain" className={styles.pain}>
      <div className="reveal">
        <div className={styles.sectionEyebrow}>// The problem</div>
        <h2 className={styles.sectionTitle}>
          THE LEADS ARE<br />THERE. YOU'RE<br />LOSING THEM.
        </h2>
        <p className={styles.sectionBody}>
           A buyer enquires on your listing at 8pm. Studies show 48% of agency enquiries go completely unanswered — and the average response time across the industry is 15+ hours. By morning, that buyer has moved on and your listing is still sitting there.
        </p>
      </div>

      <div className={styles.painGrid}>
        {painItems.map((item) => (
          <div key={item.num} className={styles.painCard} data-num={item.num}>
            <div className={styles.painTitle}>{item.title}</div>
            <p className={styles.painDesc}>{item.desc}</p>
            <span className={styles.painStat}>{item.stat}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
