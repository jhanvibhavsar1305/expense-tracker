
function Header({ username, setUsername }) {
  return (
    <header className="header">
      <h1>My Expense Tracker</h1>
      <p>Manage your expenses and budgets easily.</p>

      <label htmlFor="username">Your Name</label>
      <input
        id="username"
        type="text"
        placeholder="Enter your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      {username.trim() && <h2>Welcome, {username}!</h2>}
    </header>
  )
}

export default Header
