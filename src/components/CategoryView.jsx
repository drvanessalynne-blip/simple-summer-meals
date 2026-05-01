import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { crockpotRecipes } from '../data/crockpotRecipes'
import { smoothieRecipes } from '../data/smoothieRecipes'
import { vegetarianRecipes } from '../data/vegetarianRecipes'
import { proteinRecipes } from '../data/proteinRecipes'
import { lowCalRecipes } from '../data/lowCalRecipes'
import RecipeCard from './RecipeCard'
import styles from './CategoryView.module.css'

const categoryMap = {
  crockpot:   { recipes: crockpotRecipes,   label: 'CROCK POT · WITH MEAT',   pastelColor: '#fdf0e0' },
  smoothie:   { recipes: smoothieRecipes,   label: 'FRUIT SMOOTHIES',          pastelColor: '#fce8f0' },
  vegetarian: { recipes: vegetarianRecipes, label: 'VEGETARIAN MEALS',         pastelColor: '#fef6e0' },
  protein:    { recipes: proteinRecipes,    label: 'HIGH PROTEIN · WITH MEAT', pastelColor: '#eaf5e0' },
  lowcal:     { recipes: lowCalRecipes,     label: 'UNDER 800 CALORIES',       pastelColor: '#e8f0fc' },
}

function saveRecipe(key, recipe, categoryLabel, categoryId) {
  const existing = JSON.parse(localStorage.getItem(key) || '[]')
  if (existing.some(r => r.id === recipe.id)) return
  const toSave = { ...recipe, categoryLabel, categoryId }
  localStorage.setItem(key, JSON.stringify([...existing, toSave]))
}

export default function CategoryView() {
  const { categoryId } = useParams()
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)

  const entry = categoryMap[categoryId]
  if (!entry) return null

  const { recipes, label, pastelColor } = entry
  const total = recipes.length

  const advance  = () => setIndex(i => (i + 1) % total)
  const goBack   = () => setIndex(i => (i - 1 + total) % total)

  const handleLike = () => {
    saveRecipe('liked_recipes', recipes[index], label, categoryId)
    advance()
  }

  const handleDislike = () => {
    saveRecipe('disliked_recipes', recipes[index], label, categoryId)
    advance()
  }

  return (
    <div className={styles.page}>
      <RecipeCard
        recipe={recipes[index]}
        categoryLabel={label}
        pastelColor={pastelColor}
        currentIndex={index}
        total={total}
        onBack={goBack}
        onLike={handleLike}
        onDislike={handleDislike}
        onSkip={advance}
        onHome={() => navigate('/')}
      />
    </div>
  )
}
