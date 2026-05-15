import styles from "./TrustBar.module.css";

const trustItems = [
  "POPIA Compliant",
  "WhatsApp Business API Certified",
  "Property24 + Private Property Integration",
  "South African Team",
  "14-Day Pilot — No Commitment",
];

export default function TrustBar() {
  return (
    <div className={styles.trustBar}>
      {trustItems.map((item, i) => (
        <div key={i} className={styles.trustItem}>
          <div className={styles.trustDot}></div>
          {item}
        </div>
      ))}
    </div>
  );
}
