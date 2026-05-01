import styles from './RecipeCard.module.css'

export default function RecipeCard({
  recipe,
  categoryLabel,
  pastelColor,
  currentIndex,
  total,
  onBack,
  onLike,
  onDislike,
  onSkip,
  onHome,
}) {
  const timeLabel = recipe.cookTime ?? recipe.blendTime ?? '—'

  return (
    <>
      {/* ── Pastel Title Band ── */}
      <div
        className={styles.titleBand}
        style={{ background: pastelColor || '#e6f4e2' }}
      >
        <span className={styles.counter}>{currentIndex + 1} of {total}</span>
        <p className={styles.categoryTag}>{categoryLabel}</p>
        <h1 className={styles.recipeName}>{recipe.name}</h1>
        <div className={styles.pillRow}>
          <span className={styles.pill}>{timeLabel}</span>
          <span className={styles.pill}>{recipe.temperature}</span>
          <span className={styles.pill}>{recipe.calories} cal</span>
        </div>
      </div>

      {/* ── Ingredients + Instructions ── */}
      <div className={styles.content}>
        <div className={styles.contentGrid}>

          <div>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Ingredients</span>
              <hr className={styles.sectionLine} />
            </div>
            <ul className={styles.ingredientList}>
              {recipe.ingredients.map((item, i) => (
                <li key={i} className={styles.ingredientItem}>
                  <span className={styles.dash}>—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Instructions</span>
              <hr className={styles.sectionLine} />
            </div>
            <ol className={styles.instructionList}>
              {recipe.instructions.map((step, i) => (
                <li key={i} className={styles.instructionItem}>
                  <span className={styles.stepNum}>{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

        </div>
      </div>

      {/* ── Fixed action bar — 5 buttons ── */}
      <div className={styles.actionBar}>
        <button className={`${styles.actionBtn} ${styles.btnBack}`}    onClick={onBack}>Back</button>
        <button className={`${styles.actionBtn} ${styles.btnLike}`}    onClick={onLike}>Like</button>
        <button className={`${styles.actionBtn} ${styles.btnDislike}`} onClick={onDislike}>Dislike</button>
        <button className={`${styles.actionBtn} ${styles.btnSkip}`}    onClick={onSkip}>Skip</button>
        <button className={`${styles.actionBtn} ${styles.btnHome}`}    onClick={onHome}>Home</button>
      </div>
    </>
  )
}
