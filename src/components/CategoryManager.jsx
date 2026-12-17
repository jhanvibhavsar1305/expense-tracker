
import { useState } from 'react'

function CategoryManager({ categories, addCategory }) {
  const [newCategory, setNewCategory] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    const name = newCategory.trim()

    if (!name) {
      alert('Please enter a category name.')
      return
    }

    if (categories.some(
      (category) => category.toLowerCase() === name.toLowerCase()
    )) {
      alert('This category already exists.')
      return
    }

    addCategory(name)
    setNewCategory('')
  }
return (
  <section className="section">
    <h2>Manage Categories</h2>

    <form onSubmit={handleSubmit}>
      <label>New Category Name</label>

      <input
        type="text"
        placeholder="Enter category name"
        value={newCategory}
        onChange={(e) => setNewCategory(e.target.value)}
        required
      />

      <button type="submit">Add Category</button>
    </form>

    <div className="category-list">
      {categories.map((category) => (
        <span className="category-tag" key={category}>
          {category}
        </span>
      ))}
    </div>
  </section>
)
}

export default CategoryManager
