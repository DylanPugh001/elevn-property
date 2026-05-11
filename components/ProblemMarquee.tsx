import styles from "./ProblemMarquee.module.css";

const problems = [
  "Lead came in at 8pm. Response at 9am. Buyer already booked elsewhere.",
  "78% of buyers go with the first agent who responds",
  "Property24 sends your leads to 3 other agencies simultaneously",
  "Only 1 in 10 leads converts to a transaction",
  "Average response time: hours. Yours should be seconds.",
];

export default function ProblemMarquee() {
  const doubled = [...problems, ...problems];

  return (
    <div id="problem" className={styles.problem}>
      <div className={styles.problemMarquee}>
        {doubled.map((text, i) => (
          <span key={i} className={styles.problemItem}>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
