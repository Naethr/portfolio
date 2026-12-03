import type { PortfolioTranslations } from "@/data/translations";
import styles from "./about-section.module.css";

export function AboutDetails({ questions }: { questions: PortfolioTranslations["about"]["questions"] }) {
  return (
    <div className={`${styles.questions} reveal-item`}>
      {questions.map(({ question, answer }, index) => (
        <details key={index} name="about-questions" className={styles.item}>
          <summary className={styles.question}>
            <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span>{question}</span>
            <span className={styles.symbol} aria-hidden="true" />
          </summary>
          <p className={styles.answer}>{answer}</p>
        </details>
      ))}
    </div>
  );
}
