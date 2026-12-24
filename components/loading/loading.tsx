import styles from "./loading.module.css";

const counts = Array.from({ length: 11 }, (_, i) => i);

export default function Loading() {
  return (
    <div className={styles.base}>
      <div className={styles.layer} />
      <div className={styles.loading}>
        <div className={styles.counterWrapper} data-text="10COUNT">
          <div className={styles.counterFrame}>
            <div className={styles.counter}>
              {counts.map((count) => (
                <div key={count}>{count}</div>
              ))}
            </div>
          </div>
          <span>C</span>
          <span>O</span>
          <span>U</span>
          <span>N</span>
          <span>T</span>
        </div>
      </div>
    </div>
  );
}
