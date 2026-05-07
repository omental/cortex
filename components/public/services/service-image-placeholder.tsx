import styles from "@/components/public/services/service-image-placeholder.module.css";

type ServiceImagePlaceholderProps = {
  label: string;
  className?: string;
};

export function ServiceImagePlaceholder({ label, className }: ServiceImagePlaceholderProps) {
  return (
    <div className={`${styles.frame}${className ? ` ${className}` : ""}`} aria-label={`${label} placeholder visual`} role="img">
      <div className={styles.surface}>
        <div className={styles.chrome}>
          <div className={styles.dots} aria-hidden="true">
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.dot} />
          </div>
          <div className={styles.bar} aria-hidden="true" />
          <div className={styles.chip} aria-hidden="true" />
        </div>

        <div className={styles.body}>
          <div className={styles.panelHero} aria-hidden="true" />

          <div className={styles.panelGrid}>
            <div className={styles.panelMain} aria-hidden="true" />

            <div className={styles.panelSide} aria-hidden="true">
              <div className={styles.tile} />
              <div className={styles.tile} />
            </div>
          </div>
        </div>

        <span className={styles.label}>{label}</span>
      </div>
    </div>
  );
}
