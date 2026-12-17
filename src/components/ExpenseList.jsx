
import { useState } from 'react'
import ExpenseItem from './ExpenseItem.jsx'

function ExpenseList({ expenses, deleteExpense }) {
  const [filter, setFilter] = useState('')
  const [sort, setSort] = useState('newest')

  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount, 0
  )

  const categories = [...new Set(
    expenses.map((expense) => expense.category)
  )]

  const visibleExpenses = expenses
    .filter((expense) =>
      filter === '' || expense.category === filter
    )
    .sort((a, b) => {
      if (sort === 'highest') return b.amount - a.amount
      if (sort === 'lowest') return a.amount - b.amount

      if (sort === 'oldest') {
        return (Date.parse(a.date) || 0) -
          (Date.parse(b.date) || 0)
      }

      return (Date.parse(b.date) || 0) -
        (Date.parse(a.date) || 0)
    })

  return (
    <section className="section">
      <h2>Expense List</h2>

      <div className="total-expenses">
        <p>Total Expenses</p>
        <h2>${total.toFixed(2)}</h2>
      </div>

      <div className="filter-controls">
        <div>
          <label>Filter by Category</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Sort by</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="highest">Highest Amount</option>
            <option value="lowest">Lowest Amount</option>
          </select>
        </div>
      </div>

      {visibleExpenses.length === 0 ? (
        <p>No matching expenses.</p>
      ) : (
        visibleExpenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            deleteExpense={deleteExpense}
          />
        ))
      )}
    </section>
  )
}

export default ExpenseList
