import Image from "next/image";
import styles from "./Team.module.css";

const team = [
  {
    image: "/image.png",
    imageAlt: "Dylan Pugh",
    name: "DYLAN PUGH",
    role: "// Co-Founder · AI Architect",
    bio: "The mind behind our intelligent systems — designing the AI infrastructure, model architecture, and technical strategy that powers every solution we build.",
    link: "https://www.linkedin.com/in/dylan-thomas-pughhh",
  },
  {
    image: "/image copy.png",
    imageAlt: "Kundani Phupheli",
    name: "KUNDANI PHUPHELI",
    role: "// Co-Founder · Automation Engineer",
    bio: " The engineer behind our automation stack — building the pipelines, workflows, and integrations that eliminate manual work and make operations run themselves.",
    link: "https://www.linkedin.com/in/kundani-phupheli/",
  },
];

export default function Team() {
  return (
    <section id="team" className={styles.team}>
      <div className={styles.teamInner}>
        <div className="reveal">
          <div className={styles.sectionEyebrow}>// The team</div>
          <h2 className={styles.sectionTitle}>
            BUILT BY PEOPLE<br />WHO'VE DONE IT<br />AT SCALE.
          </h2>
          <p className={styles.sectionBody}>
            Before Elevn, we spent 3+ years inside enterprise AI implementation — building and deploying automation systems for real businesses across marketing, financial services, and EV infrastructure.
          </p>
        </div>

        <div className={styles.teamGrid}>
          {team.map((t) => (
            <div key={t.name} className={styles.teamCard}>
              <div className={styles.teamAvatar}>
                <Image
                  src={t.image}
                  alt={t.imageAlt}
                  width={120}
                  height={120}
                  className={styles.teamImage}
                />
              </div>
              <div className={styles.teamName}>{t.name}</div>
              <div className={styles.teamRole}>{t.role}</div>
              <p className={styles.teamBio}>{t.bio}</p>
              <a
                href={t.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.teamLink}
              >
                ↗ LinkedIn
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}