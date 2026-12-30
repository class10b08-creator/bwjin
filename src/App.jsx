import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50 p-6 text-slate-900">
      <h1 className="text-center text-4xl font-bold">React + Vite + Tailwind CSS</h1>
      <p className="text-center text-slate-600">이진선이 만든 웹입니다.</p>
      <p className="text-center text-slate-600">배화여자대학교 컴퓨터공학과</p>
       <p className="text-center text-slate-600">좋아요 최고 - 금란</p>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="rounded-lg bg-sky-700 px-5 py-2.5 font-medium text-white hover:bg-sky-800"
      >
        클릭 횟수: {count}
      </button>
    </main>
  )
}

export default App
