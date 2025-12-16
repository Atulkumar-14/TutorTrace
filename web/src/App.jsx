import { useState } from 'react'

const API_BASE = 'http://127.0.0.1:8000'

export default function App() {
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const formatTime = (s) => {
    const t = parseInt(s, 10) || 0
    const m = Math.floor(t / 60)
    const sec = t % 60
    return `${m}:${String(sec).padStart(2, '0')}`
  }

  async function onSearch(e) {
    e.preventDefault()
    setError('')
    if (!question.trim()) return
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      })
      if (!res.ok) throw new Error('Request failed')
      const data = await res.json()
      setResult(data)
    } catch (err) {
      print(err)
      setError('Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh pointer-events-none" />
      <div className="relative mx-auto max-w-5xl px-6 py-16">
        <header className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-white/10 grid place-items-center shadow-[0_0_20px_rgba(31,151,255,0.35),0_0_60px_rgba(31,151,255,0.25)]">
              <span className="text-xl">🎓</span>
            </div>
            <div className="text-2xl font-semibold tracking-tight">TutorTrace</div>
          </div>
          <a
            className="text-sm text-white/70 hover:text-white transition"
            href="https://www.youtube.com/show/VLPLFs4vir_WsTwCrTf_-NjTgt1foROcMC18?sbp=KgtVanRPR1BKMFVSTUAB"
            target="_blank"
            rel="noreferrer"
          >
            Playlist
          </a>
        </header>

        <section className="rounded-2xl bg-white/5 backdrop-blur border border-white/10 shadow-[0_0_20px_rgba(31,151,255,0.35),0_0_60px_rgba(31,151,255,0.25)] p-8">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Find where concepts are taught in long videos
          </h1>
          <p className="mt-3 text-white/70">
            Ask about space exploration. Get exact timestamps, video titles, and a tutor-style explanation.
          </p>

          <form onSubmit={onSearch} className="mt-8 flex flex-col md:flex-row gap-3">
            <input
              className="flex-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ask a question about space exploration..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <button className="inline-flex items-center justify-center rounded-xl bg-blue-500 text-white px-6 py-3 font-medium hover:bg-blue-600 active:bg-blue-700 transition" disabled={loading}>
              {loading ? 'Searching…' : 'Search'}
            </button>
          </form>
        </section>

        {error ? (
          <div className="mt-6 rounded-2xl bg-white/5 backdrop-blur border border-white/10 shadow-[0_0_20px_rgba(31,151,255,0.35),0_0_60px_rgba(31,151,255,0.25)] p-4 text-red-300">{error}</div>
        ) : null}

        {!!result && (
          <section className="mt-10 grid md:grid-cols-12 gap-6">
            <div className="md:col-span-7 rounded-2xl bg-white/5 backdrop-blur border border-white/10 shadow-[0_0_20px_rgba(31,151,255,0.35),0_0_60px_rgba(31,151,255,0.25)] p-6">
              <div className="flex items-center justify-between">
                <div className="text-lg font-medium">Where it’s explained</div>
                <a
                  href={result.source_link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-white/70 hover:text-white transition"
                >
                  Open playlist
                </a>
              </div>
              <div className="mt-4 space-y-4">
                {result.chunks?.map((c, i) => (
                  <div key={i} className="rounded-xl bg-white/3 border border-white/10 p-4">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{c.title}</div>
                      <div className="text-xs text-white/60">
                        {formatTime(c.start)} - {formatTime(c.end)}
                      </div>
                    </div>
                    <div className="mt-2 text-white/80 text-sm leading-relaxed">
                      {c.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-5 rounded-2xl bg-white/5 backdrop-blur border border-white/10 shadow-[0_0_20px_rgba(31,151,255,0.35),0_0_60px_rgba(31,151,255,0.25)] p-6">
              <div className="text-lg font-medium">Tutor explanation</div>
              <div className="mt-3 text-white/80 whitespace-pre-wrap break-all leading-relaxed overflow-x-hidden">
                {result.tutor}
              </div>
            </div>
          </section>
        )}
      </div>

      <div className="absolute -bottom-40 left-0 right-0 h-80 blur-3xl opacity-60 pointer-events-none" style={{background: 'radial-gradient(closest-side, rgba(31,151,255,0.35), transparent)'}} />
    </div>
  )
}
