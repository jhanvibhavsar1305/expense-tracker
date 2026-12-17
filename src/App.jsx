
import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import ExpenseForm from './components/ExpenseForm.jsx'
import ExpenseList from './components/ExpenseList.jsx'
import CategoryManager from './components/CategoryManager.jsx'
import BudgetList from './components/BudgetList.jsx'
import './App.css'

function loadSavedData() {
  try {
    return JSON.parse(
      localStorage.getItem('expenseTracker')
    ) || {}
  } catch {
    return {}
  }
}

function App() {
  const [savedData] = useState(loadSavedData)

  const [username, setUsername] = useState(
    savedData.username ?? ''
  )

  const [expenses, setExpenses] = useState(
    savedData.expenses ?? []
  )

  const [categories, setCategories] = useState(
    savedData.categories ?? [
      'Food',
      'Transportation',
      'Housing',
      'Entertainment'
    ]
  )

  const [budgets, setBudgets] = useState(
    savedData.budgets ?? {}
  )

  useEffect(() => {
    localStorage.setItem(
      'expenseTracker',
      JSON.stringify({
        username,
        expenses,
        categories,
        budgets
      })
    )
  }, [username, expenses, categories, budgets])

  function addExpense(newExpense) {
    setExpenses((previousExpenses) => [
      ...previousExpenses,
      newExpense
    ])
  }

  function deleteExpense(id) {
    setExpenses((previousExpenses) =>
      previousExpenses.filter(
        (expense) => expense.id !== id
      )
    )
  }

  function addCategory(name) {
    setCategories((previousCategories) => [
      ...previousCategories,
      name
    ])
  }

  function updateBudget(category, value) {
    const amount = Number(value)

    if (!Number.isFinite(amount) || amount <= 0) {
      alert('Please enter a valid budget amount.')
      return
    }

    setBudgets((previousBudgets) => ({
      ...previousBudgets,
      [category]: amount
    }))
  }

  return (
    <div className="app">
      <Header
        username={username}
        setUsername={setUsername}
      />

      <ExpenseForm
        categories={categories}
        addExpense={addExpense}
      />

      <CategoryManager
        categories={categories}
        addCategory={addCategory}
      />

      <BudgetList
        categories={categories}
        budgets={budgets}
        expenses={expenses}
        updateBudget={updateBudget}
      />

      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
      />
    </div>
  )
}

export default App
