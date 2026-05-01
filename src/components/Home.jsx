import { useNavigate } from 'react-router-dom'
import styles from './Home.module.css'

const CATEGORIES = [
  { label: 'Crock Pot Recipes',        count: '50 slow-cooked meals with meat', path: '/category/crockpot'   },
  { label: 'Fruit Smoothies',          count: '25 fresh blended drinks',         path: '/category/smoothie'   },
  { label: 'Vegetarian Meals',         count: '50 plant-forward dishes',         path: '/category/vegetarian' },
  { label: 'High Protein Meals',       count: '50 recipes with meat',            path: '/category/protein'    },
  { label: 'Meals Under 800 Calories', count: '50 balanced, lighter recipes',    path: '/category/lowcal'     },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <main>
      {/* CSS Summer Landscape */}
      <div className={styles.cover} aria-hidden="true">
        <div className={styles.sun} />
        <div className={styles.cloudOne} />
        <div className={styles.cloudTwo} />
        <div className={styles.hillBack} />
        <div className={styles.hillMid} />
        <div className={styles.hillFront} />
        <div className={styles.treeLeft} />
        <div className={styles.treeCenter} />
        <div className={styles.treeRight} />
      </div>

      <div className={styles.intro}>
        <h1 className={styles.title}>Simple Summer Meals &amp; Smoothies</h1>
        <hr className={styles.rule} />
        <p className={styles.subtitle}>A Seasonal Collection</p>
      </div>

      <section className={styles.categories}>
        <p className={styles.sectionLabel}>Browse Categories</p>
        <div className={styles.grid}>
          {CATEGORIES.map(({ label, count, path }) => (
            <div
              key={path}
              className={styles.card}
              onClick={() => navigate(path)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && navigate(path)}
            >
              <div className={styles.accentBar} />
              <div className={styles.cardBody}>
                <div className={styles.cardText}>
                  <span className={styles.cardName}>{label}</span>
                  <span className={styles.cardCount}>{count}</span>
                </div>
                <span className={styles.chevron}>›</span>
              </div>
            </div>
          ))}
        </div>
        <button
          className={styles.savedBtn}
          onClick={() => navigate('/saved')}
        >
          Saved Recipes
        </button>
      </section>
    </main>
  )
}
