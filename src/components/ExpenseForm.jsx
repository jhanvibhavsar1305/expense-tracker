
import { useState } from 'react'

function ExpenseForm({ categories, addExpense }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!description.trim() || Number(amount) <= 0 ||
        !Number.isFinite(Number(amount)) || !category) {
      alert('Please enter valid expense details.')
      return
    }

    addExpense({
      id: crypto.randomUUID(),
      description: description.trim(),
      amount: Number(amount),
      category: category,
      date: new Date().toISOString()
  })

    setDescription('')
    setAmount('')
    setCategory('')
  }

  return (
    <section className="section">
      <h2>Add Expense</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="description">Expense Description</label>
        <input id="description" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <label htmlFor="amount">Amount ($)</label>
        <input id="amount" type="number" min="0.01" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        <label htmlFor="category">Category</label>
        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} required>
          <option value="">Select Category</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <button type="submit">Add Expense</button>
      </form>
    </section>
  )

}

export default ExpenseForm
