import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import CategoryView from './components/CategoryView'
import SavedRecipes from './components/SavedRecipes'

export default function App() {
  return (
    <BrowserRouter>
      <div className="appContainer">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:categoryId" element={<CategoryView />} />
          <Route path="/saved" element={<SavedRecipes />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
