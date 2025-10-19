import './App.css'

function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[var(--color-bg)] text-[var(--color-fg)]">
      <h1 className="text-3xl font-bold">Hello Tailwind ✨</h1>
      <button className="rounded-[var(--radius-md)] bg-[var(--color-primary)] px-[var(--space-4)] py-2 text-white shadow-[var(--shadow-1)] hover:bg-[var(--color-primary-hover)]">
        Click me
      </button>
    </div>
  )
}

export default App
