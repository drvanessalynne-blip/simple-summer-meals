import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RecipeCard from './RecipeCard'
import styles from './SavedRecipes.module.css'

const PASTEL_COLORS = {
  crockpot:   '#fdf0e0',
  smoothie:   '#fce8f0',
  protein:    '#eaf5e0',
  lowcal:     '#e8f0fc',
  vegetarian: '#fef6e0',
}

export default function SavedRecipes() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('liked')
  const [viewingTab, setViewingTab] = useState(null)
  const [viewingIndex, setViewingIndex] = useState(null)

  const liked    = JSON.parse(localStorage.getItem('liked_recipes')    || '[]')
  const disliked = JSON.parse(localStorage.getItem('disliked_recipes') || '[]')

  // ── Full recipe view ──
  if (viewingIndex !== null) {
    const list   = viewingTab === 'liked' ? liked : disliked
    const recipe = list[viewingIndex]
    const total  = list.length
    return (
      <RecipeCard
        recipe={recipe}
        categoryLabel={recipe.categoryLabel ?? ''}
        pastelColor={PASTEL_COLORS[recipe.categoryId] ?? '#e6f4e2'}
        currentIndex={viewingIndex}
        total={total}
        onBack={()  => setViewingIndex(i => (i - 1 + total) % total)}
        onSkip={()  => setViewingIndex(i => (i + 1) % total)}
        onLike={()  => {}}
        onDislike={() => {}}
        onHome={()  => setViewingIndex(null)}
      />
    )
  }

  // ── Saved list view ──
  const currentList = activeTab === 'liked' ? liked : disliked

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <button className={styles.homeBtn} onClick={() => navigate('/')}>← Home</button>
        <h1 className={styles.title}>Saved Recipes</h1>
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'liked' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('liked')}
        >
          Liked ({liked.length})
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'disliked' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('disliked')}
        >
          Disliked ({disliked.length})
        </button>
      </div>

      <div className={styles.list}>
        {currentList.length === 0 ? (
          <p className={styles.empty}>
            {activeTab === 'liked'
              ? 'Recipes you like will appear here'
              : 'Recipes you dislike will appear here'}
          </p>
        ) : (
          currentList.map((recipe, i) => (
            <div key={recipe.id ?? i} className={styles.card}>
              <div className={styles.cardMeta}>
                <p className={styles.cardCategory}>{recipe.categoryLabel}</p>
                <h2 className={styles.cardName}>{recipe.name}</h2>
                <span className={styles.cardPill}>
                  {recipe.cookTime ?? recipe.blendTime ?? '—'}
                </span>
              </div>
              <button
                className={styles.viewBtn}
                onClick={() => {
                  setViewingTab(activeTab)
                  setViewingIndex(i)
                }}
              >
                View Recipe
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
