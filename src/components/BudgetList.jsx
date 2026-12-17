
function BudgetList({ categories, budgets, expenses, updateBudget }) {
  return (
    <section className="section">
      <h2>Category Budgets</h2>

      {categories.map((category) => {
        const budget = budgets[category] || 0

        const spent = expenses
          .filter((expense) => expense.category === category)
          .reduce((total, expense) => total + expense.amount, 0)

        const remaining = budget - spent

        const percentage = budget > 0
          ? Math.min((spent / budget) * 100, 100)
          : 0

        return (
          <div className="budget-item" key={category}>
            <h3>{category}</h3>

            <input
  type="number"
  min="0.01"
  step="0.01"
  placeholder="Enter budget amount"
  onBlur={(e) => updateBudget(category, e.target.value)}
/>

            <p>Budget: ${budget.toFixed(2)}</p>
            <p>Spent: ${spent.toFixed(2)}</p>

            <div className="progress-bar">
              <div
                className={remaining < 0 ? 'progress over' : 'progress'}
                style={{ width: `${percentage}%` }}
              />
            </div>

            {budget === 0 ? (
              <p>No budget set</p>
            ) : remaining < 0 ? (
              <p className="over-text">
                ${Math.abs(remaining).toFixed(2)} over budget
              </p>
            ) : (
              <p className="remaining-text">
                ${remaining.toFixed(2)} remaining
              </p>
            )}
          </div>
        )
      })}
    </section>
  )
}

export default BudgetList
