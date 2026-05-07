import styles from "@/components/public/projects/project-details.module.css";

type ProjectDetailsProps = {
  clientName?: string | null;
  industry?: string | null;
  stack?: string | null;
  year?: string | null;
  externalUrl?: string | null;
};

const entries = [
  { key: "clientName", label: "Client" },
  { key: "industry", label: "Industry" },
  { key: "stack", label: "Stack" },
  { key: "year", label: "Year" },
] as const;

export function ProjectDetails({ clientName, industry, stack, year, externalUrl }: ProjectDetailsProps) {
  const values = { clientName, industry, stack, year };
  const visibleEntries = entries.filter((entry) => values[entry.key]);
  const stackTokens = stack
    ?.split(",")
    .map((token) => token.trim())
    .filter(Boolean) ?? [];

  if (visibleEntries.length === 0 && !externalUrl) {
    return null;
  }

  return (
    <section className={styles.details}>
      <div className={styles.grid} data-count={visibleEntries.length + (externalUrl ? 1 : 0)}>
        {visibleEntries.map((entry) => (
          <div key={entry.key} className={styles.item}>
            <p className={styles.label}>{entry.label}</p>
            {entry.key === "stack" && stackTokens.length > 0 ? (
              <div className={styles.stackList}>
                {stackTokens.map((token) => (
                  <span key={token} className={styles.stackToken}>
                    {token}
                  </span>
                ))}
              </div>
            ) : (
              <p className={styles.value}>{values[entry.key]}</p>
            )}
          </div>
        ))}
        {externalUrl ? (
          <div className={styles.item}>
            <p className={styles.label}>External URL</p>
            <a
              href={externalUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.link}
            >
              Visit project
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
