
function ExpenseItem({ expense, deleteExpense }) {
  return (
    <div className="expense-item">
      <div>
        <h3>{expense.description}</h3>
        <p>{expense.category}</p>

        <p className="expense-date">
          {expense.date
            ? new Date(expense.date).toLocaleDateString()
            : 'Date not recorded'}
        </p>
      </div>

      <strong>${expense.amount.toFixed(2)}</strong>

      <button
        className="delete-btn"
        onClick={() => deleteExpense(expense.id)}
      >
        Delete
      </button>
    </div>
  )
}

export default ExpenseItem
